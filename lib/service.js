/**
 * Run registry shared by the agent tools and the settings page. One operation
 * is implemented once here; both callers use the same methods.
 */
import { access, chmod, copyFile, mkdir, mkdtemp, readFile, rename, rm, stat, statfs, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { basename, dirname, extname, isAbsolute, join, resolve, sep } from 'node:path'
import { runBatch, newRunId, listInputFiles, cleanStaleStaging, displayInputPath, provisionalName, describeError, runSummary, activeMsOf } from './pipeline.js'
import { openRecords, closeRecords } from './records.js'
import { Vault, hasVault } from './pseudonym.js'
import { createLlm, detectPrompt, verifyPrompt, adjudicatePrompt, profilePrompt } from './llm.js'
import { layout, DEFAULT_ROOT, LEGACY_DEFAULT_ROOT, RECORDS_DIR, DELIVERED_DIR, deliverStaged, stagingDir, STAGING_DIR } from './layout.js'
import { CACHE_FILE } from './replay.js'
import { readZip, writeZip, isZipPath } from './zip.js'
import { isKnownType, isPseudonym, nameLike, pseudonymSpans, scan } from './rules.js'
import { createHash } from 'node:crypto'
import { renderMarkdown } from './report.js'
import { loadDocument } from './formats.js'
import { layered } from './layers.js'
import { readFileSync } from 'node:fs'

// Installed version, shown on the page header.
const PLUGIN_VERSION = (() => {
  try { return JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version ?? '' } catch { return '' }
})()

const EDITABLE = new Set(['.txt', '.md', '.csv', '.json', '.xlsx'])

/** Whether `dir` is an output root with a records store (or a pre-0.11 index). */
async function hasRecords(dir) {
  for (const name of ['records.sqlite', 'index.json']) {
    if (await stat(join(dir, RECORDS_DIR, name)).then((info) => info.isFile(), () => false)) return true
  }
  return false
}

/** `path` under `from` (written on another computer, any separator) moved under `to`; null when it is not under it. */
function rebasePath(path, from, to) {
  if (typeof path !== 'string' || !path || typeof from !== 'string' || !from) return null
  const base = from.replace(/[\\/]+$/, '')
  if (path === base) return to
  if (!path.startsWith(base) || !/^[\\/]/.test(path.slice(base.length))) return null
  const rest = path.slice(base.length).split(/[\\/]+/).filter(Boolean)
  return rest.length ? join(to, ...rest) : to
}

/** A delivered path (always <root>/output/<name>) under the root as it is now. */
function rebaseDelivered(path, from, to) {
  if (typeof path !== 'string' || !path) return path
  const moved = rebasePath(path, from, to)
  if (moved) return moved
  if (path === to || path.startsWith(to + sep)) return path
  const name = path.split(/[\\/]+/).filter(Boolean).pop()
  return name ? join(to, DELIVERED_DIR, name) : path
}

/**
 * A batch record read from an output root that was written elsewhere (copied
 * from another computer, or the folder moved): every path the record keeps
 * under its old root is put under the root it is read from now.
 */
export function relocateRun(run, root) {
  if (!run || typeof run !== 'object' || typeof run.outputRoot !== 'string' || !run.outputRoot) return run
  const from = run.outputRoot
  if (resolve(from) === root) return run
  const move = (path) => rebasePath(path, from, root) ?? path
  const out = { ...run, outputRoot: root, movedFrom: run.movedFrom ?? from }
  if (typeof run.runDir === 'string') out.runDir = move(run.runDir)
  if (typeof run.vaultPath === 'string') out.vaultPath = move(run.vaultPath)
  if (run.output) out.output = rebaseDelivered(run.output, from, root)
  if (Array.isArray(run.outputs)) out.outputs = run.outputs.map((item) => rebaseDelivered(item, from, root))
  if (run.review && typeof run.review.dir === 'string') out.review = { ...run.review, dir: move(run.review.dir) }
  if (run.formalReport && typeof run.formalReport.path === 'string') out.formalReport = { ...run.formalReport, path: move(run.formalReport.path) }
  return out
}

/** Listed batches of a root: delivered paths under the root as it is now. */
function relocateSummaries(list, root) {
  if (!Array.isArray(list)) return list
  return list.map((item) => {
    if (!item?.output || typeof item.output !== 'string') return item
    if (item.output === root || item.output.startsWith(root + sep)) return item
    return { ...item, output: rebaseDelivered(item.output, null, root) }
  })
}

/**
 * Where one file of a finished batch sits: in the delivered result, or in
 * the run's staging folder while the batch is withheld for review.
 */
function locateDeliverable(run, relPath, runDir) {
  const parts = String(relPath).split('/')
  let top = null
  let rest = parts
  if (run.withheld) top = stagingDir(runDir)
  else if (run.outputKind === 'dir') top = run.output
  else if (run.outputKind === 'file') { top = run.output; rest = parts.slice(1) }
  else if (run.outputKind === 'multi') { top = (run.outputs ?? []).find((item) => basename(item) === parts[0]) ?? null; rest = parts.slice(1) }
  if (!top) return null
  const chain = [top, ...rest]
  const containers = chain.slice(0, -1).map((segment, index) => (isZipPath(segment) ? index : -1)).filter((index) => index >= 0)
  if (containers.length === 0) return { file: join(...chain) }
  if (containers.length > 1) return { nested: true }
  return { zip: join(...chain.slice(0, containers[0] + 1)), entry: chain.slice(containers[0] + 1).join('/') }
}

/** A deliverable (file or single-level zip entry) as a layered document. */
async function readDeliverable(where, relPath, use) {
  if (!where || where.nested) return null
  const ext = extname(relPath).toLowerCase()
  const scratch = await mkdtemp(join(tmpdir(), 'dsh-anon-read-'))
  try {
    const temp = join(scratch, `doc${ext}`)
    if (where.file) {
      await copyFile(where.file, temp); await chmod(temp, 0o600)
    } else {
      const { entries } = await readZip(where.zip)
      const target = entries.find((entry) => !entry.isDirectory && entry.name === where.entry)
      if (!target) return null
      await writeFile(temp, target.data, { mode: 0o600 })
    }
    return use(layered(await loadDocument(temp, relPath)))
  } finally {
    await rm(scratch, { recursive: true, force: true })
  }
}

const IMAGE_MIME = { 'PNG 图片': 'image/png', 'JPEG 图片': 'image/jpeg', 'GIF 图片': 'image/gif', 'BMP 图片': 'image/bmp', 'WEBP 图片': 'image/webp' }
const PREVIEW_MAX_BYTES = 4 * 1024 * 1024
/** An opaque payload as an image data URI, or null when it is not an image. */
function previewUri(payload) {
  const raw = String(payload.raw ?? '').trim()
  const uri = /^data:(image\/[\w.+-]+)((?:;[\w-]+=[^;,]*)*);base64,([\s\S]*)$/i.exec(raw)
  if (uri) {
    const mime = uri[1].toLowerCase()
    // SVG can carry script; it is not drawn.
    if (mime === 'image/svg+xml') return null
    const body = uri[3].replace(/\s+/g, '')
    return body.length * 0.75 > PREVIEW_MAX_BYTES ? { tooLarge: true } : { src: `data:${mime};base64,${body}` }
  }
  const mime = IMAGE_MIME[payload.kind]
  if (!mime || !/^[A-Za-z0-9+/=_\s-]+$/.test(raw)) return null
  const body = raw.replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/')
  return body.length * 0.75 > PREVIEW_MAX_BYTES ? { tooLarge: true } : { src: `data:${mime};base64,${body}` }
}

const IMAGE_CATEGORIES = ['signature', 'seal', 'face', 'id_document', 'scanned_text', 'medical_image', 'chart', 'logo', 'blank', 'other']
// Always identify a person, whatever the model says about the text.
const IDENTIFYING = new Set(['signature', 'seal', 'face', 'id_document'])
// Usually harmless when nothing identifying is written on them.
const HARMLESS = new Set(['chart', 'logo', 'blank', 'medical_image'])
const IMAGE_PROMPT = [
  '你在协助医疗数据去标识化的人工复核。看这张从病历中取出的图片：',
  '1. category：从 signature（手写签名）、seal（印章）、face（人脸或证件照）、id_document（身份证、医保卡等证件）、scanned_text（扫描或截图的文字页面）、medical_image（心电图、影像、病理图等）、chart（图表、表格线框）、logo（徽标、图标）、blank（空白或纯色）、other 中选一个；',
  '2. text：图中能看清的文字，原样抄写，没有就留空；',
  '3. identity：这张图能否用来认出某个具体的人（签名、带人名的印章、人脸、证件，或写有姓名、证件号、电话、住址、病历号等的文字）；',
  '4. reason：一句话说明。',
  '只输出 JSON：{"category":"…","text":"…","identity":true,"reason":"…"}',
].join('\n')

/**
 * The prompts as the models receive them, for the settings page. The data
 * part (segments / fields / candidates) is a placeholder: no record text.
 */
export function promptTexts() {
  const MARK = '\u0000DATA\u0000'
  const text = (messages, what) => messages.map((message) => message.content).join('\n\n').replace(JSON.stringify(MARK), `〔这里放${what}，JSON 格式〕`)
  return {
    detect: [
      { stage: '识别·替换', text: text(detectPrompt(MARK), '本组段落（段 id、文本、可能带字段名）') },
      { stage: '复判（核验报出的可疑项）', text: text(adjudicatePrompt(MARK), '待复判的候选（文字、类型、字段、前后文、核验给的理由）') },
      { stage: '字段画像（结构化数据按列判断）', text: text(profilePrompt(MARK), '字段信息（字段名、统计、取值样例）') },
      { stage: '图片识别（开启时）', text: `${IMAGE_PROMPT}\n\n〔这里放图片〕` },
    ],
    verify: [
      { stage: '盲审核验', text: text(verifyPrompt(MARK), '本组已脱敏的段落（段 id、文本、可能带字段名）') },
    ],
  }
}

async function classifyImage(llm, src, onCall = () => {}) {
  const started = Date.now()
  const entry = { at: new Date(started).toISOString(), stage: '图片识别', round: 1, segments: 1, ms: 0, tokens: 0, result: 'ok' }
  let reply
  try {
    reply = await llm.chatJson([{ role: 'user', content: [{ type: 'text', text: IMAGE_PROMPT }, { type: 'image_url', image_url: { url: src } }] }], {
    maxTokens: 400,
    validate: (json) => json && typeof json === 'object' && IMAGE_CATEGORIES.includes(String(json.category)),
    })
    entry.tokens = Number(reply.usage?.total_tokens ?? 0)
    entry.in = Number(reply.usage?.prompt_tokens ?? 0) || 0
    entry.out = Number(reply.usage?.completion_tokens ?? 0) || 0
    if (Number(reply.attempts) > 1) entry.attempts = reply.attempts
  } catch (error) {
    entry.result = error?.code === 'http-error' ? `http-${error.status ?? 'error'}` : String(error?.code ?? 'error')
    throw error
  } finally {
    entry.ms = Date.now() - started
    onCall(entry)
  }
  const json = reply.json
  const text = String(json.text ?? '').slice(0, 2000)
  // Identifiers in the read text count, whatever the model concluded.
  const hits = text ? scan(text).map((hit) => hit.type) : []
  return { category: String(json.category), text, identity: json.identity === true || hits.length > 0, ruleTypes: [...new Set(hits)], reason: String(json.reason ?? '').slice(0, 200) }
}

/** One review item may embed several images: the most cautious verdict wins. */
/** One image's suggestion from its verdict. */
function suggestionOf(verdict) {
  if (!verdict || verdict.error) return 'unknown'
  if (verdict.identity || IDENTIFYING.has(verdict.category)) return 'remove'
  return HARMLESS.has(verdict.category) ? 'keep' : 'unknown'
}

function mergeVerdicts(found, model, indexes = []) {
  const ok = found.filter((verdict) => verdict && !verdict.error)
  const at = new Date().toISOString()
  // Each image's own reading, by its index in the record (shown per thumbnail).
  const perImage = found.map((verdict, position) => ({ index: indexes[position] ?? position, category: verdict?.error ? null : verdict?.category ?? null, suggestion: suggestionOf(verdict), reason: verdict?.reason ?? '', error: verdict?.error ?? null }))
  if (ok.length === 0) return { suggestion: 'unknown', category: 'other', error: found.find((verdict) => verdict?.error)?.error ?? '没有可识别的图片', model, at, perImage }
  const remove = ok.find((verdict) => verdict.identity || IDENTIFYING.has(verdict.category))
  const pick = remove ?? ok[0]
  const keep = !remove && ok.every((verdict) => HARMLESS.has(verdict.category))
  return {
    suggestion: remove ? 'remove' : keep ? 'keep' : 'unknown',
    category: pick.category,
    text: ok.map((verdict) => verdict.text).filter(Boolean).join(' / ').slice(0, 2000),
    ruleTypes: [...new Set(ok.flatMap((verdict) => verdict.ruleTypes ?? []))],
    reason: pick.reason,
    model,
    at,
    perImage,
  }
}

/** What the page shows: no read text (it may hold identifiers). */
function visionForPage(entry) {
  return {
    suggestion: entry.suggestion, category: entry.category, reason: entry.reason, ruleTypes: entry.ruleTypes ?? [], hasText: Boolean(entry.text), error: entry.error ?? null,
    perImage: (entry.perImage ?? []).map((image) => ({ index: image.index, category: image.category, suggestion: image.suggestion, reason: image.reason, error: image.error })),
  }
}

/** Segment key → 1-based position in a deliverable (null when not readable). */
async function segmentPositions(where, relPath) {
  if (!where || where.nested) return null
  const ext = extname(relPath).toLowerCase()
  const scratch = await mkdtemp(join(tmpdir(), 'dsh-anon-rows-'))
  try {
    const temp = join(scratch, `doc${ext}`)
    if (where.file) {
      await copyFile(where.file, temp); await chmod(temp, 0o600)
    } else {
      const { entries } = await readZip(where.zip)
      const target = entries.find((entry) => !entry.isDirectory && entry.name === where.entry)
      if (!target) return null
      await writeFile(temp, target.data, { mode: 0o600 })
    }
    const doc = layered(await loadDocument(temp, relPath))
    if (doc.kind === 'text') return null
    return new Map(doc.leaves().map((leaf, index) => [leaf.key, index + 1]))
  } finally {
    await rm(scratch, { recursive: true, force: true })
  }
}

/**
 * Open a file (or a zip entry) as a layered document, let `edit` change it,
 * check the structure and write it back. Encoded content (base64, HTML …)
 * is edited after unwrapping and re-encoded on write. Returns edit's count.
 */
async function editDocument(where, relPath, edit) {
  const ext = extname(relPath).toLowerCase()
  const scratch = await mkdtemp(join(tmpdir(), 'dsh-anon-review-'))
  try {
    const temp = join(scratch, `doc${ext}`)
    let entries = null
    let target = null
    if (where.file) {
      await copyFile(where.file, temp); await chmod(temp, 0o600)
    } else {
      ;({ entries } = await readZip(where.zip))
      target = entries.find((entry) => !entry.isDirectory && entry.name === where.entry)
      if (!target) throw new Error('在压缩包中找不到该文件')
      await writeFile(temp, target.data, { mode: 0o600 })
    }
    const doc = layered(await loadDocument(temp, relPath))
    const count = edit(doc)
    if (count === 0) return 0
    const structure = doc.structure()
    if (!structure.ok) throw new Error(`修改后结构校验未通过：${structure.checks.filter((check) => !check.ok).map((check) => check.detail).join('；')}`)
    const out = doc.serialize()
    const bytes = Buffer.isBuffer(out) ? out : Buffer.from(out, 'utf8')
    if (where.file) {
      await writeFile(`${where.file}.review-${process.pid}`, bytes, { mode: 0o600 })
      await rename(`${where.file}.review-${process.pid}`, where.file)
    } else {
      target.data = bytes
      const packed = `${where.zip}.review-${process.pid}`
      await writeZip(packed, entries.filter((entry) => !entry.isDirectory))
      await rename(packed, where.zip)
    }
    return count
  } finally {
    await rm(scratch, { recursive: true, force: true }).catch(() => {})
  }
}

/**
 * The whole run around each occurrence of `text` (an address cut into
 * pieces: "浙江省杭州市" + "地址-7073B6" + "区河上镇紫东村"): left over pseudonyms
 * glued to it, right up to a delimiter (at most 80 characters). `original`
 * is the run with its pseudonyms put back (`originals`: pseudonym -> original).
 */
const SPAN_DELIM = /[\s，,。.；;、：:（）()[\]【】<>《》"“”'‘’|/\\!！?？]/
export function spanEdits(value, text, originals) {
  const out = []
  if (!text || !value.includes(text)) return out
  const spans = pseudonymSpans(value, (token) => originals.has(token))
  const inside = (index) => spans.find((span) => index > span.start && index < span.end)
  let at = value.indexOf(text)
  while (at >= 0) {
    if (!inside(at) && !out.some((edit) => at >= edit.start && at < edit.end)) {
      let start = at
      for (let left = spans.find((span) => span.end === start); left; left = spans.find((span) => span.end === start)) start = left.start
      // Past a pseudonym, the rest of the run to the left is part of it too.
      if (start < at) {
        while (start > 0 && !SPAN_DELIM.test(value[start - 1]) && at + text.length - start < 80) {
          const glued = spans.find((span) => span.end === start)
          start = glued ? glued.start : start - 1
        }
      }
      let end = at + text.length
      while (end < value.length && !SPAN_DELIM.test(value[end]) && end - start < 80) end += 1
      const cut = inside(end)
      if (cut) end = end - start < 80 ? cut.end : cut.start
      const run = value.slice(start, end)
      const glued = spans.filter((entry) => entry.start >= start && entry.end <= end)
      // Only a value cut into pieces: plain text is for「替换为假名」.
      if (glued.length === 0) { at = value.indexOf(text, at + 1); continue }
      let original = run
      for (const span of [...glued].sort((x, y) => y.start - x.start)) {
        original = original.slice(0, span.start - start) + originals.get(span.token) + original.slice(span.end - start)
      }
      out.push({ start, end, run, original })
    }
    at = value.indexOf(text, at + 1)
  }
  return out
}

/** Replace every exact occurrence of `from` in every segment of a document. */
function replaceInDocument(doc, from, to) {
  const replacements = []
  for (const segment of doc.segments()) {
    let at = segment.text.indexOf(from)
    while (at >= 0) {
      replacements.push({ id: segment.id, start: at, end: at + from.length, original: from, replacement: to })
      at = segment.text.indexOf(from, at + from.length)
    }
  }
  if (replacements.length === 0) return 0
  replacements.sort((a, b) => b.start - a.start)
  return doc.apply(replacements)
}

/**
 * Pseudonyms glued to letters or digits ("20证件-6F9CCC017"): part of a longer
 * value was replaced. Returns the spans with the original to put back; only
 * `token` when given, and only pseudonyms the vault knows.
 */
function gluedPseudonyms(text, originals, token = null) {
  const out = []
  for (const span of pseudonymSpans(text, (candidate) => originals.has(candidate))) {
    if (token && span.token !== token) continue
    if (!originals.has(span.token)) continue
    const before = span.start > 0 ? text[span.start - 1] : ''
    const after = span.end < text.length ? text[span.end] : ''
    if (!/[0-9A-Za-z]/.test(before) && !/[0-9A-Za-z]/.test(after)) continue
    out.push({ start: span.start, end: span.end, token: span.token, original: originals.get(span.token) })
  }
  return out
}

/** Pseudonyms inside a value that is not one whole pseudonym, with their originals. */
function partlyReplaced(text, originals) {
  const value = String(text)
  const spans = pseudonymSpans(value, (candidate) => originals.has(candidate)).filter((span) => originals.has(span.token))
  if (spans.length === 0) return []
  if (spans.length === 1 && spans[0].start === 0 && spans[0].end === value.length) return []
  // Only short structured values (codes, numbers, dates), not running text.
  if (value.length > 120 || /[\u4e00-\u9fff]/.test(value.replace(/(?:化名|患者|医生|证件|电话|邮箱|地址|病历|住院|就诊|社保|银行卡|医院)-[0-9A-F]{6}/g, ''))) return []
  return spans.map((span) => ({ start: span.start, end: span.end, token: span.token, original: originals.get(span.token) }))
}

/**
 * Where `text` sits right against a pseudonym ("地址-E133AE吴兴": the rest of
 * a value split by markup or a field boundary), the pieces of one value: the
 * replacement removes those occurrences only, so the pseudonym stands for
 * the whole value. Elsewhere `text` is left alone.
 */
function absorbEdits(text, from) {
  const spans = pseudonymSpans(text)
  const edits = []
  let at = text.indexOf(from)
  while (at >= 0) {
    const end = at + from.length
    const inside = spans.some((span) => at < span.end && span.start < end)
    const beside = spans.find((span) => span.end === at || span.start === end)
    if (!inside && beside) edits.push({ start: at, end, token: beside.token })
    at = text.indexOf(from, end)
  }
  return edits
}
function absorbInDocument(doc, from) {
  const replacements = []
  for (const segment of doc.segments()) {
    for (const edit of absorbEdits(segment.text, from)) replacements.push({ id: segment.id, start: edit.start, end: edit.end, original: from, replacement: '' })
  }
  if (replacements.length === 0) return 0
  replacements.sort((a, b) => b.start - a.start)
  return doc.apply(replacements)
}

/**
 * Like replaceInDocument, for a reviewer-selected value: occurrences inside a
 * pseudonym already issued ("3E15" in "医院-3E1527") are left alone.
 */
function replaceOutsidePseudonyms(doc, from, to) {
  const replacements = []
  for (const segment of doc.segments()) {
    const taken = pseudonymSpans(segment.text)
    let at = segment.text.indexOf(from)
    while (at >= 0) {
      const end = at + from.length
      if (!taken.some((span) => at < span.end && span.start < end)) replacements.push({ id: segment.id, start: at, end, original: from, replacement: to })
      at = segment.text.indexOf(from, end)
    }
  }
  if (replacements.length === 0) return 0
  replacements.sort((a, b) => b.start - a.start)
  return doc.apply(replacements)
}

/** Free / total bytes of the disk holding `dir` (or its parent), or null. */
async function diskOf(dir) {
  for (const path of [dir, dirname(resolve(String(dir ?? '.')))]) {
    try {
      const fs = await statfs(path)
      return { free: Number(fs.bavail) * Number(fs.bsize), total: Number(fs.blocks) * Number(fs.bsize) }
    } catch { /* try the parent */ }
  }
  return null
}

const OPAQUE_CODES = new Set(['opaque', 'opaque-token', 'unreadable'])
// Batch-level items about input that was not processed at all: acknowledged only.
const ACK_CODES = new Set(['zip-failed', 'over-limit', 'unsupported-files', 'hidden-files', 'linked-files', 'dicom-pixels'])

/** The field names a review item is about: its field(s), else those named in its detail. */
export function reviewFieldsOf(item) {
  const named = [...(Array.isArray(item?.fields) ? item.fields : []), ...(item?.field ? [item.field] : [])]
  const listed = (/字段：([^）]+)）/.exec(String(item?.detail ?? ''))?.[1] ?? '').replace(/\s*等 \d+ 个字段$/, '').split('、').map((part) => part.replace(/×\d+$/, '').trim()).filter(Boolean)
  return [...new Set([...named.map(String), ...listed])]
}

/**
 * Review items one decision may cover for a whole field: the kind of the
 * item acted on, and the actions allowed for that kind.
 *  - mangled values (a pseudonym cut into a longer code): unglue / whole / accept;
 *  - long strings that cannot be read: accept;
 *  - a text a check flagged (same check): replace / allow / accept.
 * Images and other embedded content are judged one by one.
 */
export function fieldGroup(code) {
  if (code === 'embedded' || code === 'partial') {
    return { actions: ['unglue', 'whole', 'accept'], has: (item) => (item.code === 'embedded' || item.code === 'partial') && !item.text }
  }
  if (code === 'unreadable' || code === 'opaque-token') {
    return { actions: ['accept'], has: (item) => item.code === 'unreadable' || item.code === 'opaque-token' }
  }
  if (!code || OPAQUE_CODES.has(code)) return null
  return { actions: ['replace', 'span', 'allow', 'accept'], has: (item) => item.code === code && Boolean(item.text) }
}

/** A flagged text that is several values of a list ("a；b；c"): its values. */
export function listParts(text) {
  const parts = String(text ?? '').split(/\s*[；;]\s*/).map((part) => part.trim()).filter(Boolean)
  return parts.length > 1 ? parts : [String(text ?? '').trim()].filter(Boolean)
}
import { normalizePolicyPatch, policyConfig, policySchema } from './policy.js'
import { DEFAULT_BASIS, assessBatch } from './assess.js'
import { FORMAL_REPORT_NAME, writeFormalReport } from './formal.js'

/**
 * Output roots in use in this process: a running batch or a vault re-key.
 * Module level, not per service: a plugin reapply creates a new service
 * while a batch of the old one may still be finishing, and both must see
 * that the root's vault is held in memory by someone else.
 */
const busyRoots = new Map()

/** Endpoint identity for key scoping: scheme, host and path, no trailing slash. */
function endpointKey(url) {
  const value = String(url ?? '').trim()
  if (!value) return ''
  try {
    const parsed = new URL(value)
    return `${parsed.protocol}//${parsed.host}${parsed.pathname.replace(/\/+$/, '')}`
  } catch {
    return value.replace(/\/+$/, '')
  }
}

function sameEndpoint(a, b) {
  const key = endpointKey(a)
  return key !== '' && key === endpointKey(b)
}

const RUN_ID = /^[\w-]{1,80}$/

function busyMessage(busy, what) {
  if (busy.runId) return `该输出位置正有批次 ${busy.runId} 在运行，它会覆盖映射库；请等它结束或取消后再${what}`
  if (busy.op) return `该输出位置的映射库正在${busy.op}，请等它完成后再${what}`
  return `该输出位置的映射库正在重新加密，请稍后再${what}`
}

/**
 * Hold an output root's vault for a load-to-save span (undo, review
 * replace): batch starts and other vault writers on the root are refused
 * until the returned release runs. Checked and taken with no await between.
 */
function holdRoot(root, op, what) {
  const key = resolve(root)
  const busy = busyRoots.get(key)
  if (busy) throw new Error(busyMessage(busy, what))
  const hold = { runId: null, op }
  busyRoots.set(key, hold)
  return () => { if (busyRoots.get(key) === hold) busyRoots.delete(key) }
}

export function createService({ config = {}, defaultDirectory, stateDir = null }) {
  // Extracted archives left by a process killed mid-run hold patient files.
  cleanStaleStaging().catch(() => {})
  const runs = new Map()
  const runRoots = new Map()
  let lastRunId = null
  // Output roots used before, remembered across restarts so the batch list
  // still finds batches written beside their input (the default). Paths only;
  // the file is mode 0600 in the plugin's state directory.
  const rootsFile = stateDir ? join(stateDir, 'roots.json') : null
  const knownRoots = new Set()
  async function loadRoots() {
    if (!rootsFile) return
    try {
      const parsed = JSON.parse(await readFile(rootsFile, 'utf8'))
      if (Array.isArray(parsed)) for (const root of parsed) if (typeof root === 'string' && isAbsolute(root)) knownRoots.add(root)
    } catch { /* first run */ }
  }
  const rootsLoaded = loadRoots()
  async function rememberRoot(root) {
    if (!rootsFile || !root) return
    await rootsLoaded
    knownRoots.delete(root)
    knownRoots.add(root)
    const list = [...knownRoots].slice(-50)
    try {
      await mkdir(stateDir, { recursive: true, mode: 0o700 })
      await writeFile(rootsFile, JSON.stringify(list, null, 2), { mode: 0o600 })
    } catch { /* best effort */ }
  }
  /**
   * The records store of an output root (records.js); null when create is
   * false and it has none. Batch records read through it carry paths under
   * the root as it is now: a root copied from another computer (or moved)
   * still finds its staging, review copies and deliverables.
   */
  const recordsOf = async (root, { create = true } = {}) => {
    const at = resolve(root)
    return relocating(await openRecords(layout(at).records, { create }), at)
  }
  const relocators = new WeakMap()
  function relocating(store, root) {
    if (!store || typeof store !== 'object') return store
    let byRoot = relocators.get(store)
    if (!byRoot) relocators.set(store, (byRoot = new Map()))
    if (!byRoot.has(root)) {
      byRoot.set(root, new Proxy(store, {
        get(target, key) {
          if (key === 'getRunDetail') return async (...args) => relocateRun(await target.getRunDetail(...args), root)
          if (key === 'listRuns') return async (...args) => relocateSummaries(await target.listRuns(...args), root)
          const value = Reflect.get(target, key, target)
          return typeof value === 'function' ? value.bind(target) : value
        },
      }))
    }
    return byRoot.get(root)
  }

  /**
   * Opened from the page: an output root copied from another computer (or
   * one this machine has not used yet) joins the batch list. The folder
   * chosen may be the root itself, its _records, or its output folder.
   */
  async function openRoot(path) {
    const value = String(path ?? '').trim()
    if (!value) throw new Error('请选择输出位置文件夹')
    const chosen = resolve(isAbsolute(value) ? value : resolve(defaultDirectory, value))
    const info = await stat(chosen).catch(() => null)
    if (!info?.isDirectory()) throw new Error(`不是文件夹：${chosen}`)
    let root = null
    for (const candidate of [chosen, dirname(chosen)]) {
      if (await hasRecords(candidate)) { root = candidate; break }
    }
    if (!root) throw new Error(`这个文件夹不是匿名化输出位置（里面没有 ${RECORDS_DIR}/records.sqlite）：${chosen}`)
    await rememberRoot(root)
    await list()
    let found = []
    try { found = (await (await recordsOf(root, { create: false }))?.listRuns(50)) ?? [] } catch { /* counted as none */ }
    return {
      root,
      runs: found.length,
      review: found.filter((item) => item.status === 'review').length,
      resumable: found.filter((item) => item.resumable || isStale(item)).length,
      latest: found[0]?.id ?? null,
    }
  }

  /**
   * Store a batch's record (the source) and rewrite its report.json /
   * report.md exports.
   */
  async function saveRunDetail(root, run) {
    const store = await recordsOf(root)
    await store.putRunDetail(run)
    const dir = layout(resolve(root)).runDir(run.id)
    await mkdir(dir, { recursive: true })
    await writeFile(join(dir, 'report.json'), JSON.stringify(run, null, 2), { mode: 0o600 })
    await writeFile(join(dir, 'report.md'), renderMarkdown(run), { mode: 0o600 })
  }

  /**
   * A batch listed as running that is not running in this process and has
   * not said it is alive for a while was cut off (app quit, crash, plugin
   * reload mid-batch). It becomes "interrupted": listed with what it got
   * done, its partial result and model replies kept, and resumable.
   */
  const STALE_MS = 60_000
  const isStale = (item) => item?.status === 'running' && !runs.has(item.id) &&
    Date.now() - Date.parse(item.heartbeatAt ?? item.startedAt ?? 0) > STALE_MS
  async function settleInterrupted(root, item) {
    const store = await recordsOf(root)
    const live = await store.getDoc(item.id, 'live')
    const resumeDoc = await store.getDoc(item.id, 'resume')
    const at = item.heartbeatAt ?? item.startedAt ?? new Date().toISOString()
    const base = live ?? { ...item, totals: { files: item.files ?? 0, entities: item.entities ?? 0, unresolved: item.unresolved ?? 0 }, config: { model: item.model ?? '' } }
    const run = {
      ...base,
      id: item.id,
      status: 'interrupted',
      finishedAt: at,
      current: null,
      inflight: {},
      files: [],
      resumable: Boolean(resumeDoc?.inputDir),
      warnings: [...(base.warnings ?? []), `批次在运行中被中断（应用退出、插件重新加载或进程异常结束），最后一次确认运行于 ${at}；未交付，已处理的部分保留在 ${RECORDS_DIR}/runs/${item.id}/${STAGING_DIR}。${resumeDoc?.inputDir ? '可以「继续处理」接着做。' : ''}`],
    }
    await saveRunDetail(root, run)
    await store.deleteDoc(item.id, 'live')
    await store.putRun(runSummary(run))
    return run
  }

  let active = null
  let activeController = null
  // Set while the page saves defaults (the save re-applies the plugin) and
  // once this instance is disposed: no batch may start then.
  let configSaving = false
  let disposed = false

  const settings = {
    baseURL: String(config.baseURL ?? 'http://127.0.0.1:11434/v1'),
    model: String(config.model ?? ''),
    apiKey: String(config.apiKey ?? ''),
    // Optional second model for verification (an independent reviewer).
    // Empty model: the detection model also verifies.
    verifyBaseURL: String(config.verifyBaseURL ?? ''),
    verifyModel: String(config.verifyModel ?? ''),
    verifyApiKey: String(config.verifyApiKey ?? ''),
    outputRoot: String(config.outputRoot ?? ''),
    maxRounds: Number(config.maxRounds ?? 3),
    maxFiles: Number(config.maxFiles ?? 200),
    maxDicomFiles: Number(config.maxDicomFiles ?? 50000),
    // Files processed at the same time (each makes its own model calls).
    concurrency: Number(config.concurrency ?? 4),
    // Request slots of the verification model (its own server); defaults to
    // the detection model's.
    verifyConcurrency: Number(config.verifyConcurrency ?? config.concurrency ?? 4),
    // Let each model's concurrency follow its measured throughput, starting
    // from the values above (see createConcurrencyTuner).
    autoConcurrency: config.autoConcurrency !== false,
    // Send embedded images under review to the detection model to sort them
    // (signature, seal, chart …). On unless turned off; images go only to the
    // configured endpoint.
    imageCheck: config.imageCheck !== false,
    timeoutMs: Number(config.timeoutMs ?? 120000),
    temperature: Number(config.temperature ?? 0),
    vaultPassphrase: String(config.vaultPassphrase ?? ''),
    disableThinking: config.disableThinking === true,
    showSidebarEntry: config.showSidebarEntry !== false,
    // Anonymization rules. Defaults: every identifier → stable pseudonym,
    // quasi-identifiers untouched.
    ...policyConfig(config),
  }

  /**
   * Resolve the output root for a run.
   *
   * Without an explicit or configured root, output goes to a hidden
   * `_medical-anonymizer` directory beside the input. It stays with the data
   * (not in the DSH profile), is shared by sibling batches so pseudonyms stay
   * consistent, and is skipped when a parent directory is scanned later.
   *
   * @param {string} [requested] per-run value
   * @param {string} [absoluteInput] input directory or file, used for the default
   * @returns {string | null} absolute root, or null when it cannot be known yet
   */
  function resolveOutputRoot(requested, absoluteInput) {
    const value = String(requested || settings.outputRoot || '').trim()
    if (!value) return absoluteInput ? join(dirname(absoluteInput), DEFAULT_ROOT) : null
    const expanded = value.startsWith('~/') ? join(process.env.HOME ?? defaultDirectory, value.slice(2)) : value
    return isAbsolute(expanded) ? expanded : resolve(defaultDirectory, expanded)
  }

  function configuredRoot() {
    return resolveOutputRoot('', undefined)
  }

  /**
   * A saved API key belongs to the endpoint it was saved with and is sent
   * nowhere else (a typed test URL, /anonymize --endpoint). `verify` also
   * allows the verification key for the verification endpoint.
   */
  function savedKeyFor(url, { verify = false } = {}) {
    if (verify && settings.verifyApiKey && sameEndpoint(url, settings.verifyBaseURL || settings.baseURL)) return settings.verifyApiKey
    if (settings.apiKey && sameEndpoint(url, settings.baseURL)) return settings.apiKey
    return ''
  }

  function resolveModel(request = {}) {
    const baseURL = String(request.baseURL || settings.baseURL || '').trim()
    const model = String(request.model || settings.model || '').trim()
    // `useSavedKey: false`: the page asked not to use the saved key (e.g.
    // "clear saved key" is checked).
    const apiKey = String(request.apiKey || (request.useSavedKey === false ? '' : savedKeyFor(baseURL)))
    return { baseURL, model, apiKey }
  }

  function resolveDisableThinking(request = {}) {
    if (request.disableThinking === true) return true
    if (request.disableThinking === false) return false
    return settings.disableThinking
  }

  function withLlm(request, overrides = {}) {
    const { baseURL, model, apiKey } = resolveModel(request)
    if (!model) return { llm: null, baseURL, model, disableThinking: resolveDisableThinking(request) }
    const llm = createLlm({
      baseURL,
      model,
      apiKey,
      temperature: overrides.temperature ?? settings.temperature,
      timeoutMs: overrides.timeoutMs ?? settings.timeoutMs,
      disableThinking: resolveDisableThinking(request),
    })
    return { llm, baseURL, model, disableThinking: resolveDisableThinking(request) }
  }

  /** The verification model, or null to verify with the detection model. */
  function verifyLlmFor(request, mainBaseURL, overrides = {}) {
    const model = String(settings.verifyModel || '').trim()
    if (!model) return null
    const baseURL = String(settings.verifyBaseURL || mainBaseURL || '').trim()
    return createLlm({
      baseURL,
      model,
      apiKey: savedKeyFor(baseURL, { verify: true }),
      temperature: overrides.temperature ?? settings.temperature,
      timeoutMs: overrides.timeoutMs ?? settings.timeoutMs,
      disableThinking: resolveDisableThinking(request),
    })
  }

  async function start(request = {}) {
    if (disposed) throw new Error('插件正在重新加载，请稍后再试')
    if (configSaving) throw new Error('正在保存默认配置，请稍后再启动批次')
    if (active) throw new Error(active.runId ? `批次 ${active.runId} 正在运行，请等待完成或先取消` : '另一个批次正在启动，请稍后再试')
    // Claim the single-batch slot before the first await, so two concurrent
    // calls can never both pass the check above; released again on any
    // failure before the batch actually starts.
    const claim = { runId: null, starting: true }
    active = claim
    try {
      return await startClaimed(request, claim)
    } catch (error) {
      if (active === claim) active = null
      throw error
    }
  }

  async function startClaimed(request, claim) {
    // Resume: the batch goes on under its own id, in its own records and
    // staging folder, over the same input; finished files are taken over,
    // model replies replayed, and its clock and model counters continue.
    let resume = null
    if (request.resumeFrom) {
      const previousId = String(request.resumeFrom).trim()
      if (!RUN_ID.test(previousId)) throw new Error('批次 id 不正确')
      await list()
      if (runs.get(previousId)?.status === 'running') throw new Error(`批次 ${previousId} 正在运行`)
      const previousRoot = runRoot(previousId)
      const previousDir = previousRoot ? layout(previousRoot).runDir(previousId) : null
      let saved = null
      let detail = null
      try {
        const store = previousRoot ? await recordsOf(previousRoot, { create: false }) : null
        saved = await store?.getDoc(previousId, 'resume')
        detail = await store?.getRunDetail(previousId)
      } catch { /* below */ }
      if (!saved?.inputDir) throw new Error(`批次 ${previousId} 不能继续处理（只有已取消或失败、且由 0.8.1 及以上版本运行的批次可以继续）`)
      if (detail && !['cancelled', 'failed', 'interrupted'].includes(detail.status)) throw new Error(`批次 ${previousId} 已结束（${detail.status}），不能继续处理`)
      resume = { id: previousId, dir: previousDir, model: String(saved.model ?? ''), previous: detail ?? runs.get(previousId) ?? null }
      // The rules and rounds the batch ran with, not this computer's
      // current settings: the rest is processed the same way and the
      // finished files can be taken over.
      const policy = detail?.config?.policy
      if (policy && typeof policy === 'object' && !Array.isArray(policy)) resume.policy = policy
      const rounds = Number(detail?.config?.maxRounds)
      if (Number.isInteger(rounds) && rounds >= 1 && rounds <= 6) resume.maxRounds = rounds
      // The input where it was; when it is not there (output root copied
      // from another computer, or the data moved), where the caller says it
      // is now. The output root is where the batch's records are now.
      const given = String(request.inputDir ?? '').trim()
      const relocatedInput = given ? resolve(isAbsolute(given) ? given : resolve(defaultDirectory, given)) : null
      let input = saved.inputDir
      if (relocatedInput) input = relocatedInput
      else if (!(await stat(saved.inputDir).then(() => true, () => false))) {
        const kind = saved.inputKind ?? (extname(saved.inputDir) && !saved.selection ? 'file' : 'dir')
        throw Object.assign(new Error(`原输入位置在这台电脑上不存在：${saved.inputDir}。请选择这台电脑上的输入${kind === 'file' ? '文件' : '目录'}（与原来的内容相同）再继续处理。`), {
          code: 'resume-input-missing',
          details: { runId: previousId, inputKind: kind, name: basename(saved.inputDir), selection: saved.selection ?? null },
        })
      }
      if (relocatedInput && saved.selection) {
        const missing = []
        for (const name of saved.selection) if (!(await stat(join(input, name)).then(() => true, () => false))) missing.push(name)
        if (missing.length > 0) throw new Error(`所选目录里缺少原批次的输入：${missing.slice(0, 5).join('、')}${missing.length > 5 ? ` 等 ${missing.length} 项` : ''}`)
      }
      if (relocatedInput) resume.movedInput = { from: saved.inputDir, to: input }
      request = { ...request, inputDir: input, inputs: saved.selection ? saved.selection.map((name) => join(input, name)) : undefined, outputRoot: previousRoot ?? saved.outputRoot }
    }
    // Several files/folders of one parent folder: one batch over that folder,
    // limited to the chosen entries. A single entry is an ordinary input.
    const chosen = Array.isArray(request.inputs)
      ? [...new Set(request.inputs.map((item) => String(item ?? '').trim()).filter(Boolean)
        .map((item) => resolve(isAbsolute(item) ? item : resolve(defaultDirectory, item))))]
      : []
    if (chosen.length > 1000) throw new Error('一次最多选择 1000 项')
    let selection = null
    if (chosen.length > 1) {
      const parents = new Set(chosen.map((item) => dirname(item)))
      if (parents.size > 1) throw new Error('多选的文件或文件夹必须在同一个目录下')
      for (const item of chosen) {
        const entry = await stat(item).catch(() => null)
        if (!entry?.isDirectory() && !entry?.isFile()) throw new Error(`输入路径不存在或不是文件/目录: ${item}`)
      }
      selection = chosen.map((item) => basename(item)).sort()
    }
    const inputDir = selection ? dirname(chosen[0]) : String(chosen[0] ?? request.inputDir ?? '').trim()
    if (!inputDir) throw new Error('缺少输入路径 inputDir')
    const absoluteInput = isAbsolute(inputDir) ? inputDir : resolve(defaultDirectory, inputDir)
    const info = await stat(absoluteInput).catch(() => null)
    if (!info?.isDirectory() && !info?.isFile()) throw new Error(`输入路径不存在或不是文件/目录: ${absoluteInput}`)
    if (selection) {
      const listing = await listInputFiles(absoluteInput, { select: selection })
      if (listing.files.length === 0 && listing.dicom.length === 0 && listing.zips.length === 0) {
        throw new Error('所选项目里没有可处理的文件（支持 txt/md/csv/json/xlsx、zip 与 DICOM）')
      }
    } else if (info.isFile()) {
      // Fail fast instead of starting a batch that processes nothing.
      const listing = await listInputFiles(absoluteInput)
      if (listing.files.length === 0 && listing.dicom.length === 0 && listing.zips.length === 0) {
        throw new Error(`不支持的文件类型: ${absoluteInput}（支持 txt/md/csv/json/xlsx、zip 与 DICOM）`)
      }
    }

    // Default is <dirname(input)>/_medical-anonymizer — for a single file that
    // is a _medical-anonymizer folder next to the file.
    const outputRoot = resolveOutputRoot(request.outputRoot, selection ? chosen[0] : absoluteInput)
    const root = resolve(outputRoot)
    for (const input of selection ? chosen : [resolve(absoluteInput)]) {
      if (root === input || input.startsWith(root.endsWith('/') ? root : `${root}/`)) {
        throw new Error('输出根目录不能与输入目录相同或包含输入目录，请选择输入目录之外的位置')
      }
    }
    // Before 0.8 the default root was the hidden .medical-anonymizer; take it
    // over (same vault, so pseudonyms stay consistent) instead of starting anew.
    if (!String(request.outputRoot || settings.outputRoot || '').trim()) {
      const legacy = join(dirname(absoluteInput), LEGACY_DEFAULT_ROOT)
      const hasLegacy = await stat(legacy).then((item) => item.isDirectory(), () => false)
      const hasNew = await stat(outputRoot).then(() => true, () => false)
      if (hasLegacy && !hasNew) await rename(legacy, outputRoot)
    }
    // Another batch (possibly of a previous instance of this plugin, still
    // finishing after a reapply) or a vault re-key holds this root's vault.
    if (busyRoots.has(root)) throw new Error(busyMessage(busyRoots.get(root), '启动批次'))
    await mkdir(outputRoot, { recursive: true })
    await rememberRoot(resolve(outputRoot))

    // Per-batch overrides from the page (the saved defaults stay as they are).
    const pick = (value, min, max, fallback, integer = true) => {
      const number = Number(value)
      if (value === undefined || value === null || value === '' || !Number.isFinite(number)) return fallback
      const clamped = Math.min(max, Math.max(min, number))
      return integer ? Math.round(clamped) : Math.round(clamped * 10) / 10
    }
    const batch = {
      maxFiles: pick(request.maxFiles, 1, 2000, settings.maxFiles),
      concurrency: pick(request.concurrency, 1, 64, settings.concurrency),
      verifyConcurrency: pick(request.verifyConcurrency, 1, 64, settings.verifyConcurrency),
      timeoutMs: pick(request.timeoutMs, 10000, 1800000, settings.timeoutMs),
      temperature: pick(request.temperature, 0, 2, settings.temperature, false),
      quasiIdentifiers: typeof request.quasiIdentifiers === 'boolean' ? request.quasiIdentifiers : settings.quasiIdentifiers,
      autoConcurrency: typeof request.autoConcurrency === 'boolean' ? request.autoConcurrency : settings.autoConcurrency,
      // Effect assessment: scenario and environment coefficient may be set
      // per batch (the data's recipient differs between releases).
      assessScene: request.assessScene !== undefined ? normalizePolicyPatch({ assessScene: request.assessScene }).assessScene : settings.assessScene,
      assessEnvironment: request.assessEnvironment !== undefined && request.assessEnvironment !== null && request.assessEnvironment !== ''
        ? normalizePolicyPatch({ assessEnvironment: request.assessEnvironment }).assessEnvironment
        : settings.assessEnvironment,
    }
    const maxRounds = pick(request.maxRounds, 1, 6, resume?.maxRounds ?? Number(settings.maxRounds))
    // Where the batch came from: the page, /anonymize, or an agent tool call
    // (with its session, so the page can link back to the conversation).
    const kind = ['panel', 'command', 'agent'].includes(request.source?.kind) ? request.source.kind : 'api'
    const sessionId = typeof request.source?.sessionId === 'string' && request.source.sessionId.length <= 200 ? request.source.sessionId : undefined
    const source = { kind, ...(sessionId ? { sessionId } : {}) }
    const { llm, baseURL, model, disableThinking } = withLlm(request, batch)
    const verifyLlm = llm ? verifyLlmFor(request, baseURL, batch) : null
    // Which batch values differ from the saved defaults (shown in the report).
    const overridden = [
      ['maxRounds', maxRounds !== Number(settings.maxRounds)],
      ['concurrency', batch.concurrency !== settings.concurrency],
      ['verifyConcurrency', Boolean(settings.verifyModel) && batch.verifyConcurrency !== settings.verifyConcurrency],
      ['autoConcurrency', batch.autoConcurrency !== settings.autoConcurrency],
      ['maxFiles', batch.maxFiles !== settings.maxFiles],
      ['timeoutMs', batch.timeoutMs !== settings.timeoutMs],
      ['temperature', batch.temperature !== settings.temperature],
      ['disableThinking', disableThinking !== settings.disableThinking],
      ['quasiIdentifiers', batch.quasiIdentifiers !== settings.quasiIdentifiers],
      ['assessScene', batch.assessScene !== settings.assessScene],
      ['assessEnvironment', batch.assessEnvironment !== settings.assessEnvironment],
    ].filter(([, differs]) => differs).map(([key]) => key)
    const runId = resume ? resume.id : newRunId()
    // Checked again and taken with no await in between.
    if (busyRoots.has(root)) throw new Error(busyMessage(busyRoots.get(root), '启动批次'))
    const hold = { runId }
    busyRoots.set(root, hold)
    const controller = new AbortController()
    activeController = controller
    claim.runId = runId
    delete claim.starting
    lastRunId = runId

    const startedAt = new Date().toISOString()
    const previousRun = resume?.previous ?? null
    const placeholder = {
      id: runId,
      startedAt: previousRun?.startedAt ?? startedAt,
      ...(resume ? { resumedAt: startedAt, priorMs: activeMsOf(previousRun ?? {}), resumes: (Number(previousRun?.resumes) || 0) + 1 } : {}),
      finishedAt: null,
      status: 'running',
      // Shown (status, run list, report) before the batch's own path mapping
      // exists: identifiers in the input's name as type labels.
      inputDir: displayInputPath(absoluteInput),
      ...(selection ? { selection: selection.map(provisionalName) } : {}),
      outputRoot,
      runDir: layout(outputRoot).runDir(runId),
      source,
      config: { model, baseURL, modelConfigured: Boolean(llm), maxRounds, disableThinking, ...(verifyLlm ? { verifyModel: verifyLlm.model } : {}) },
      totals: { files: 0, filesFailed: 0, filesReview: 0, entities: 0, byType: {}, modelCalls: 0, tokens: 0, unresolved: 0 },
      files: [],
    }
    runs.set(runId, placeholder)
    runRoots.set(runId, outputRoot)

    const task = runBatch({
      inputDir: absoluteInput,
      outputRoot,
      options: {
        runId,
        source,
        selection,
        resumeFrom: resume?.id,
        resumeModel: resume?.model,
        previous: previousRun,
        replaySources: resume ? [join(resume.dir, CACHE_FILE)] : [],
        ...(resume?.policy ? { keepPolicy: resume.policy } : {}),
        maxRounds,
        maxFiles: batch.maxFiles,
        maxDicomFiles: settings.maxDicomFiles,
        concurrency: batch.concurrency,
        verifyConcurrency: batch.verifyConcurrency,
        autoConcurrency: batch.autoConcurrency,
        timeoutMs: batch.timeoutMs,
        temperature: batch.temperature,
        overridden,
        model,
        baseURL,
        disableThinking,
        llm,
        verifyLlm,
        vaultPassphrase: settings.vaultPassphrase,
        policy: {
          identifierPolicy: settings.identifierPolicy,
          quasiIdentifiers: batch.quasiIdentifiers,
          quasiPolicy: settings.quasiPolicy,
          allowValues: settings.allowValues,
          skipFields: settings.skipFields,
          forceValues: settings.forceValues,
          landline: settings.landline,
          opaquePolicy: settings.opaquePolicy,
          removeImages: settings.removeImages,
          unwrapEncoded: settings.unwrapEncoded,
          trustAgreedHospital: settings.trustAgreedHospital,
          assessEnabled: settings.assessEnabled,
          assessScene: batch.assessScene,
          assessEnvironment: batch.assessEnvironment,
          assessIgnoreFields: settings.assessIgnoreFields,
          assessExtraFields: settings.assessExtraFields,
          assessBasis: settings.assessBasis,
        },
      },
      signal: controller.signal,
      onEvent: ({ run: current }) => {
        runs.set(runId, current)
      },
    }).then(async (run) => {
      runs.set(runId, run)
      // Continued and finished: a model-reply file of a batch from before
      // 0.11 is no longer needed (the batch's own records purge themselves).
      if (resume && (run.status === 'completed' || run.status === 'review')) {
        await rm(join(resume.dir, CACHE_FILE), { force: true }).catch(() => {})
      }
      return run
    }).catch(async (error) => {
      const failed = {
        ...placeholder,
        finishedAt: new Date().toISOString(),
        status: 'failed',
        error: describeError(error),
      }
      runs.set(runId, failed)
      try {
        await saveRunDetail(outputRoot, failed)
        await (await recordsOf(outputRoot)).putRun(runSummary(failed))
      } catch { /* listed from memory only */ }
      return failed
    }).finally(() => {
      if (busyRoots.get(root) === hold) busyRoots.delete(root)
      if (active?.runId === runId) {
        active = null
        activeController = null
      }
      // Unloaded while this batch was finishing: close the records it used.
      if (disposed) { closeRecords().catch(() => {}); return }
      // With image checks on, sort the batch's images under review as soon
      // as the models are free (suggestions only; nothing is decided).
      if (settings.imageCheck && runs.get(runId)?.status === 'review') imageCheck(runId).catch(() => {})
    })
    task.catch(() => {})

    return {
      runId,
      model,
      modelConfigured: Boolean(llm),
      disableThinking,
      inputDir: absoluteInput,
      ...(selection ? { inputs: chosen } : {}),
      outputRoot,
    }
  }

  async function status(runId) {
    const id = String(runId ?? '').trim() || await latestRunId()
    if (!id || !RUN_ID.test(id)) return { run: null, active: active?.runId ?? null }
    if (runs.has(id)) return { run: runs.get(id), active: active?.runId ?? null }
    const loaded = await loadRunFromDisk(id)
    // A finished batch: the disk as it is now (the page warns before the next one).
    if (loaded) loaded.disk = await diskOf(runRoot(id)) ?? loaded.disk
    return { run: loaded, active: active?.runId ?? null }
  }

  function runRoot(id) {
    return runRoots.get(id) ?? configuredRoot()
  }

  /**
   * The output root of a batch, also after a restart: batches written beside
   * their input are found through the remembered roots (list()).
   */
  async function locateRoot(id) {
    if (!runRoots.has(id)) await list()
    return runRoot(id)
  }

  /** The batch "latest" means when no id is given: this session's, else the newest listed. */
  async function latestRunId() {
    if (lastRunId) return lastRunId
    return (await list()).runs[0]?.id ?? null
  }

  async function loadRunFromDisk(id) {
    const root = await locateRoot(id)
    if (!root) return null
    try {
      const store = await recordsOf(root, { create: false })
      const listed = await store?.getRun(id)
      if (isStale(listed)) return await settleInterrupted(root, listed)
      const run = await store?.getRunDetail(id)
      if (run) return run
      // Still running in another instance (no record yet): its list row.
      if (listed?.status === 'running') return { ...listed, totals: { files: listed.files ?? 0 }, files: [] }
    } catch { /* below */ }
    // A pre-0.8 root not yet migrated.
    try { return JSON.parse(await readFile(join(layout(root).legacyRunDir(id), 'report.json'), 'utf8')) } catch { return null }
  }

  async function list() {
    const root = configuredRoot()
    await rootsLoaded
    await loadRoots()
    const roots = new Set([root, ...runRoots.values(), ...[...knownRoots].reverse()].filter(Boolean))
    const merged = new Map()
    for (const candidate of roots) for (const source of ['records', 'legacy']) {
      try {
        // _records (database, or index.json without node:sqlite); a pre-0.8
        // root keeps index.json at its top level until its next batch.
        const parsed = source === 'records'
          ? await (await recordsOf(candidate, { create: false }))?.listRuns(50)
          : JSON.parse(await readFile(layout(candidate).legacyIndex, 'utf8'))
        if (!Array.isArray(parsed)) continue
        for (const listed of parsed) {
          let item = listed
          if (source === 'records' && isStale(item)) {
            try { item = runSummary(await settleInterrupted(candidate, item)) } catch { /* shown as listed */ }
          }
          if (item?.id && !merged.has(item.id)) {
            merged.set(item.id, item)
            if (!runRoots.has(item.id)) runRoots.set(item.id, candidate)
          }
        }
      } catch { /* none yet */ }
    }
    for (const [id, run] of runs) {
      merged.set(id, {
        id,
        startedAt: run.startedAt,
        finishedAt: run.finishedAt,
        status: run.status,
        inputDir: run.inputDir,
        source: run.source ?? null,
        resumable: run.resumable === true,
        resumedFrom: run.resumedFrom ?? null,
        resumedBy: run.resumedBy ?? null,
        ...(run.resumes ? { resumes: run.resumes } : {}),
        selection: run.selection ?? null,
        files: run.totals?.files ?? 0,
        entities: run.totals?.entities ?? 0,
        unresolved: run.totals?.unresolved ?? 0,
        output: run.output ?? null,
        model: run.config?.model ?? '',
        durationMs: run.durationMs ?? 0,
      })
    }
    return {
      runs: [...merged.values()].sort((a, b) => String(b.startedAt).localeCompare(String(a.startedAt))).slice(0, 30),
      outputRoot: root ?? '',
      active: active?.runId ?? null,
    }
  }

  async function report(runId) {
    const id = String(runId ?? '').trim() || await latestRunId()
    if (!id) throw new Error('还没有批次')
    if (!RUN_ID.test(id)) throw new Error('批次 id 不正确')
    const root = await locateRoot(id)
    if (!root) throw new Error(`找不到批次 ${id} 的输出位置；请先在本次会话中运行，或在批次列表里「打开输出位置」`)
    const paths = layout(root)
    let lastError
    for (const dir of [paths.runDir(id), paths.legacyRunDir(id)]) {
      try {
        const markdown = await readFile(join(dir, 'report.md'), 'utf8')
        return { runId: id, markdown, path: join(dir, 'report.md') }
      } catch (error) { lastError = error }
    }
    throw lastError
  }

  /**
   * The batch's formal assessment report (Word). The path is always the
   * batch's own records folder, never taken from the caller. `regenerate`
   * writes it again from the stored record (e.g. after it was deleted).
   */
  async function formalReport(runId, { regenerate = false } = {}) {
    const id = String(runId ?? '').trim() || await latestRunId()
    if (!id || !RUN_ID.test(id)) throw new Error('批次 id 不正确')
    if (active?.runId === id) throw new Error('该批次正在运行，完成后才有正式报告')
    const { root, dir, run } = await loadRunRecord(id)
    if (!run.assessment) throw new Error('该批次没有匿名化效果评估（0.11.3 之前的批次，或批次未完成）')
    const path = join(dir, FORMAL_REPORT_NAME)
    const exists = await stat(path).then((info) => info.isFile(), () => false)
    if (regenerate || !exists) {
      // The basis line follows the current setting (it may have changed).
      run.assessment = { ...run.assessment, basis: settings.assessBasis || DEFAULT_BASIS }
      await writeFormalReport(run, dir, { version: PLUGIN_VERSION })
      run.formalReport = { path, generatedAt: new Date().toISOString(), final: !run.withheld }
      await saveRunDetail(root, run)
    }
    return { runId: id, path, final: !run.withheld }
  }

  /** Full advice of one batch (local page only; holds allow-list candidates). */
  async function advice(runId) {
    const id = String(runId ?? '').trim() || lastRunId
    if (!id || !RUN_ID.test(id)) return null
    const root = await locateRoot(id)
    if (!root) return null
    try {
      return (await (await recordsOf(root, { create: false }))?.getDoc(id, 'advice')) ?? null
    } catch {
      return null
    }
  }

  /**
   * Model-call log of one batch, entries after `since` (metadata only).
   * Live from memory while the batch is in this process, else the records.
   */
  async function calls(runId, since = 0) {
    const id = String(runId ?? '').trim() || lastRunId
    if (!id) return { entries: [], last: 0 }
    const live = runs.get(id)
    let log = live?.callLog
    if (!log) {
      const root = RUN_ID.test(id) ? await locateRoot(id) : null
      try { log = root ? (await (await recordsOf(root, { create: false }))?.getCalls(id)) ?? [] : [] } catch { log = [] }
    }
    const after = Number(since) || 0
    const entries = log.filter((entry) => entry.seq > after).slice(0, 2000)
    return { entries, last: entries.length ? entries[entries.length - 1].seq : after }
  }

  /**
   * Cross-check detail: every blind-review finding with context, both
   * models' reasons and its outcome; disputed / not re-judged ones carry the
   * manual decision when there is one. Page only (holds original text).
   */
  async function crossCheck(runId) {
    const id = String(runId ?? '').trim() || lastRunId
    if (!id || !/^[\w-]{1,80}$/.test(id)) return { runId: id ?? null, entries: null }
    const live = runs.get(id)
    let entries = live?.crossCheck ?? null
    const root = runRoot(id)
    const dir = root ? layout(root).runDir(id) : null
    const store = root ? await recordsOf(root, { create: false }).catch(() => null) : null
    if (!entries && store) {
      try { entries = await store.getCrossCheck(id) } catch { entries = null }
    }
    if (!entries) return { runId: id, entries: null }
    entries = entries.map((entry) => ({ ...entry }))
    // Link manual decisions: same file, same text, reported by the verifier.
    if (dir) {
      try {
        const files = (await store?.getReviewFiles(id)) ?? []
        let decisions = {}
        try { decisions = (await store?.getDecisions(id)) ?? {} } catch { /* none */ }
        const byKey = new Map()
        for (const file of files) {
          for (const item of file.items ?? []) {
            const kind = item.code === 'model-unlocated' ? 'u' : item.code === 'disputed' || item.code === 'model-residual' ? 'm' : null
            if (!kind) continue
            byKey.set(`${kind}|${file.relPath}|${item.text}`, { id: item.id, decision: decisions[item.id]?.action ?? null })
          }
        }
        for (const entry of entries) {
          const kind = entry.outcome === 'unlocated' ? 'u' : entry.outcome === 'disputed' || entry.outcome === 'unjudged' ? 'm' : null
          if (!kind) continue
          const hit = byKey.get(`${kind}|${entry.file}|${entry.text}`)
          if (!hit) continue
          entry.reviewId = hit.id
          entry.verdict = hit.decision === 'replace' ? 'verifier' : hit.decision ? 'detector' : 'pending'
        }
      } catch { /* no review items */ }
    }
    return { runId: id, entries }
  }

  /**
   * Delete one batch's records: its rows in records.sqlite and _records/runs/<id>
   * (report, review copies, advice, call log, path map). With
   * `deliverable: true` the delivered folder/file in <output root>/output goes too.
   * Vault mappings are kept: delivered files elsewhere may still need them
   * (withdraw them separately with undoMappings). Page-only, never an agent tool.
   */
  async function deleteRun(runId, { deliverable = false } = {}) {
    const id = String(runId ?? '').trim()
    if (!/^[\w-]{1,80}$/.test(id)) throw new Error('批次 id 不正确')
    if (active?.runId === id) throw new Error('该批次正在运行，请先取消')
    await list() // make sure the batch's output root is known
    const root = runRoot(id)
    if (!root) throw new Error(`找不到批次 ${id} 的输出位置`)
    const paths = layout(resolve(root))
    let run = runs.get(id) ?? null
    if (!run) {
      try { run = await (await recordsOf(paths.root, { create: false }))?.getRunDetail(id) ?? null } catch { /* none */ }
    }
    if (!run) {
      try { run = JSON.parse(await readFile(join(paths.legacyRunDir(id), 'report.json'), 'utf8')) } catch { /* none */ }
    }
    let deliverableRemoved = false
    if (deliverable && run?.output) {
      const targets = (run.outputs?.length ? run.outputs : [run.output]).map((item) => resolve(item))
      for (const target of targets) {
        const inside = target.startsWith(paths.root + sep) && !target.startsWith(paths.records + sep) && dirname(target) === paths.delivered
        if (!inside) throw new Error('交付数据不在输出根目录的 output 下，未删除')
      }
      for (const target of targets) await rm(target, { recursive: true, force: true })
      deliverableRemoved = true
    }
    for (const dir of [paths.runDir(id), paths.legacyRunDir(id)]) await rm(dir, { recursive: true, force: true })
    await (await recordsOf(paths.root, { create: false }))?.deleteRun(id)
    for (const indexFile of [paths.index, paths.legacyIndex]) {
      try {
        const listed = JSON.parse(await readFile(indexFile, 'utf8'))
        if (Array.isArray(listed) && listed.some((item) => item?.id === id)) {
          await writeFile(indexFile, JSON.stringify(listed.filter((item) => item?.id !== id), null, 2), { mode: 0o600 })
        }
      } catch { /* none */ }
    }
    runs.delete(id)
    runRoots.delete(id)
    if (lastRunId === id) lastRunId = null
    return { runId: id, deliverableRemoved, records: `${RECORDS_DIR}/runs/${id}` }
  }

  /** Delete every batch record except a running one (see deleteRun). */
  async function clearRuns({ deliverable = false } = {}) {
    const removed = []
    const failed = []
    const tried = new Set()
    // list() returns at most 30 batches; keep going until nothing is left.
    for (let pass = 0; pass < 100; pass += 1) {
      const pending = (await list()).runs.filter((item) => item.id !== active?.runId && !tried.has(item.id))
      if (pending.length === 0) break
      for (const item of pending) {
        tried.add(item.id)
        try {
          await deleteRun(item.id, { deliverable })
          removed.push(item.id)
        } catch (error) {
          failed.push({ id: item.id, error: String(error?.message ?? error) })
        }
      }
    }
    return { removed: removed.length, failed }
  }

  async function loadRunRecord(id) {
    await list()
    const root = runRoot(id)
    if (!root) throw new Error(`找不到批次 ${id} 的输出位置`)
    const dir = layout(root).runDir(id)
    const records = await recordsOf(root)
    const run = await records.getRunDetail(id)
    if (!run) throw new Error(`找不到批次 ${id} 的记录`)
    return { root, dir, run, records }
  }

  /** Files of a batch available for side-by-side comparison. */
  async function compareList(runId) {
    const id = String(runId ?? '').trim()
    if (!/^[\w-]{1,80}$/.test(id)) throw new Error('批次 id 不正确')
    const { records } = await loadRunRecord(id)
    try {
      return { runId: id, files: await records.getCompareList(id) }
    } catch {
      return { runId: id, files: null }
    }
  }

  /** One file's changed segments (original vs. result). */
  async function compareFile(runId, n) {
    const id = String(runId ?? '').trim()
    if (!/^[\w-]{1,80}$/.test(id)) throw new Error('批次 id 不正确')
    const index = Number(n)
    if (!Number.isInteger(index) || index < 0) throw new Error('文件序号不正确')
    const { dir, run, records } = await loadRunRecord(id)
    const data = await records.getCompareFile(id, index)
    if (!data) throw new Error('找不到该文件的比对记录')
    // Records written before row numbers existed: rows kept past the 50 000
    // cap cannot be numbered by their order. Number them once from the
    // deliverable (same segments, same order) and keep the result.
    const CAP = 50000
    const missing = (data.changes ?? []).some((change, at) => change.i === undefined && at >= CAP && !/^L\d+$/.test(String(change.id)))
    if (missing) {
      try {
        const positions = await segmentPositions(locateDeliverable(run, data.relPath, dir), data.relPath)
        if (positions) {
          const rows = []
          data.changes.forEach((change, at) => {
            if (change.i !== undefined) return
            change.i = positions.get(change.id) ?? (at < CAP ? at + 1 : undefined)
            rows.push({ k: at, change })
          })
          await records.updateCompare(id, index, rows)
        }
      } catch { /* deliverable gone or unreadable: rows stay unnumbered */ }
    }
    // Written before decoded values were matched by text: in a file saved
    // decoded, the result column of those values may show another piece.
    if (!data.aligned && Number((run.files ?? []).find((file) => file.relPath === data.relPath)?.unwrapped) > 0) data.misalignedDecoded = true
    return data
  }

  /**
   * One decoded value whole, for the page: the original pieces (kept in the
   * comparison) and what the delivered file decodes to now, in order. Each
   * piece: { field, text } (field: the element / attribute it sits in).
   */
  async function decodedField(runId, n, baseId) {
    const id = String(runId ?? '').trim()
    if (!/^[\w-]{1,80}$/.test(id)) throw new Error('批次 id 不正确')
    const base = String(baseId ?? '')
    if (!base) throw new Error('没有指定字段')
    const { dir, run, records } = await loadRunRecord(id)
    const data = await records.getCompareFile(id, Number(n))
    if (!data) throw new Error('找不到该文件的比对记录')
    const own = (key) => String(key).startsWith(`${base}#`)
    const label = (field) => String(field ?? '').split(' · ')[0]
    const before = (data.changes ?? []).filter((change) => own(change.id)).map((change) => ({ field: label(change.field), text: String(change.before ?? '') }))
    const after = await readDeliverable(locateDeliverable(run, data.relPath, dir), data.relPath, (doc) => doc.leaves().filter((leaf) => own(leaf.key)).map((leaf) => ({ field: label(leaf.field), text: leaf.text })))
    return {
      // "12/DCMT_CTT" → "DCMT_CTT（第 13 条）"
      field: base.replace(/^(\d+)\/(.+)$/, (_, record, name) => `${name}（第 ${Number(record) + 1} 条）`),
      before,
      after: after ?? [],
      ...(after === null ? { note: '交付文件读不到（可能在压缩包内或已移走），右侧为空。' } : {}),
    }
  }

  // Opaque payloads of the last files previewed: { key, at, map } (a file is
  // parsed once, then each card reads its images from memory).
  const previewCache = []
  /**
   * Images of one "cannot be checked" review item, read from the deliverable
   * (so a removed image is gone). Shown on this machine only; never sent
   * to a model.
   */
  async function opaquePreview(runId, itemId) {
    const id = String(runId ?? '').trim()
    if (!/^[\w-]{1,80}$/.test(id)) throw new Error('批次 id 不正确')
    const { dir, run, records } = await loadRunRecord(id)
    const { file, item } = (await records.getReviewItem(id, itemId)) ?? {}
    if (!item) throw new Error('找不到该复核项')
    if (!item.baseId) return { itemId, images: [], note: 'none' }
    const where = locateDeliverable(run, file.relPath, dir)
    if (!where || where.nested) return { itemId, images: [], note: 'unavailable' }
    const source = where.file ?? where.zip
    let stamp = 0
    try { stamp = (await stat(source)).mtimeMs } catch { return { itemId, images: [], note: 'unavailable' } }
    const key = `${id}:${file.relPath}:${stamp}`
    let hit = previewCache.find((entry) => entry.key === key)
    if (!hit) {
      const map = await readDeliverable(where, file.relPath, (doc) => doc.opaquePayloads())
      hit = { key, map: map ?? new Map() }
      previewCache.unshift(hit)
      previewCache.length = Math.min(previewCache.length, 2)
    }
    const payloads = hit.map.get(item.baseId) ?? []
    const images = []
    let skipped = 0
    for (const payload of payloads) {
      if (payload.placeholder) { images.push({ index: payload.index, removed: true }); continue }
      const preview = previewUri(payload)
      if (preview?.src) images.push({ index: payload.index, src: preview.src })
      else skipped += 1
    }
    return { itemId, images, skipped, note: payloads.length === 0 || images.every((image) => image.removed) ? 'removed' : null }
  }

  // Image checks per batch: { state: 'running' | 'done' | 'failed', done, total, sent, error }.
  const imageJobs = new Map()
  // runId -> progress of a field-wide review decision (reviewField).
  const fieldJobs = new Map()
  /** An image check of an earlier session; one left running was cut off. */
  async function storedImageJob(records, id) {
    const job = await records.getDoc(id, 'image-job').catch(() => null)
    if (!job) return null
    return job.state === 'running' ? { ...job, state: 'interrupted' } : job
  }
  /**
   * Sort the embedded images under review with the detection model (which
   * must accept images): category, visible text, whether it identifies a
   * person, and a suggestion. Identical images are sent once. Results go to
   * the batch's records (mode 600, they may hold read text); nothing is
   * decided automatically. Runs in the background; `imageJobs` has progress.
   */
  async function imageCheck(runId, { only = null } = {}) {
    const id = String(runId ?? '').trim()
    if (!/^[\w-]{1,80}$/.test(id)) throw new Error('批次 id 不正确')
    if (!settings.imageCheck) throw new Error('未开启「用模型识别图片」，请在 设置 → 匿名化规则 中开启')
    if (active) throw new Error('有批次正在运行，模型被占用，请等它结束后再识别图片')
    if (imageJobs.get(id)?.state === 'running') return imageJobs.get(id)
    const { llm } = withLlm({})
    if (!llm) throw new Error('未配置模型，无法识别图片')
    const { root, dir, run, records } = await loadRunRecord(id)
    const files = await records.getReviewFiles(id)
    if (!files) throw new Error('该批次没有复核项')
    const decisions = await records.getDecisions(id)
    const results = await records.getImageChecks(id)
    const wanted = only ? new Set(only) : null
    // Items read before per-image verdicts existed are read again when they hold several images.
    const pendingResult = (item) => !results[item.id] || (Number(item.count ?? 1) > 1 && !results[item.id].perImage)
    const todo = files.map((file) => ({ file, items: file.items.filter((item) => item.code === 'opaque' && item.image && item.baseId && !decisions[item.id] && pendingResult(item) && (!wanted || wanted.has(item.id))) }))
      .filter((entry) => entry.items.length)
    const job = { state: 'running', done: 0, total: todo.reduce((sum, entry) => sum + entry.items.length, 0), sent: 0, error: null, at: new Date().toISOString() }
    imageJobs.set(id, job)
    if (job.total === 0) { job.state = 'done'; return job }
    await records.putDoc(id, 'image-job', job)
    const callEntries = []
    ;(async () => {
      const verdicts = new Map() // image hash -> verdict (or a pending promise)
      // Verdicts so far and the job's progress: a check cut off by a restart
      // shows how far it got, and its verdicts are kept (the rest can be run again).
      const save = async () => {
        const store = await recordsOf(root)
        await store.putImageChecks(id, results)
        await store.putDoc(id, 'image-job', job)
      }
      let lastSave = Date.now()
      try {
        for (const { file, items } of todo) {
          const where = locateDeliverable(run, file.relPath, dir)
          const payloads = await readDeliverable(where, file.relPath, (doc) => doc.opaquePayloads()) ?? new Map()
          const queue = [...items]
          const worker = async () => {
            while (queue.length) {
              const item = queue.shift()
              const images = (payloads.get(item.baseId) ?? []).filter((payload) => !payload.placeholder).map((payload) => ({ index: payload.index, preview: previewUri(payload) })).filter((entry) => entry.preview?.src)
              const found = []
              for (const { preview: { src } } of images) {
                const key = createHash('sha256').update(src).digest('hex')
                if (!verdicts.has(key)) {
                  job.sent += 1
                  verdicts.set(key, classifyImage(llm, src, (entry) => callEntries.push({ ...entry, file: file.relPath })).catch((error) => ({ error: describeError(error) })))
                }
                found.push(await verdicts.get(key))
              }
              results[item.id] = mergeVerdicts(found, llm.model, images.map((entry) => entry.index))
              job.done += 1
              if (Date.now() - lastSave > 3000) { lastSave = Date.now(); await save() }
            }
          }
          await Promise.all(Array.from({ length: Math.max(1, Math.min(8, settings.concurrency)) }, worker))
        }
        job.state = 'done'
        await save()
      } catch (error) {
        job.state = 'failed'
        job.error = describeError(error)
        try { await save() } catch { /* keep what we had */ }
      }
      try { await recordImageCheck(id, root, dir, run, files, results, callEntries, llm.model) } catch { /* records stay as they were */ }
    })()
    return job
  }

  /**
   * Book an image check into the batch: its model calls join the call log
   * (stage 图片识别) and a summary goes to the report (counts only).
   */
  async function recordImageCheck(id, root, dir, run, files, results, callEntries, model) {
    if (callEntries.length) await (await recordsOf(root)).appendCalls(id, callEntries)
    const imageIds = new Set(files.flatMap((file) => file.items).filter((item) => item.code === 'opaque' && item.image).map((item) => item.id))
    const checked = Object.entries(results).filter(([itemId]) => imageIds.has(itemId)).map(([, value]) => value)
    const tally = (key) => checked.reduce((map, value) => (value.error ? map : { ...map, [value[key]]: (map[value[key]] ?? 0) + 1 }), {})
    const previous = run.imageCheck ?? { calls: 0, tokens: 0, ms: 0 }
    run.imageCheck = {
      at: new Date().toISOString(),
      model,
      images: imageIds.size,
      checked: checked.filter((value) => !value.error).length,
      failed: checked.filter((value) => value.error).length,
      categories: tally('category'),
      suggestions: tally('suggestion'),
      calls: previous.calls + callEntries.length,
      tokens: previous.tokens + callEntries.reduce((sum, entry) => sum + (entry.tokens || 0), 0),
      ms: previous.ms + callEntries.reduce((sum, entry) => sum + (entry.ms || 0), 0),
    }
    await persistRun(id, root, dir, run)
    if (runs.has(id)) runs.set(id, { ...runs.get(id), imageCheck: run.imageCheck })
  }

  /**
   * Same field, same meaning: apply one decision to every open item of the
   * batch of the same kind that names this field (see fieldGroup). Items
   * are decided one by one; one that fails is counted and the rest go on.
   * `code` picks the kind (the code of the item the reviewer acted on);
   * without it, mangled values (older pages).
   */
  /**
   * Restore every glued pseudonym of `items` (mangled values of one file)
   * in one edit of the deliverable, the review copy and the comparison.
   * Other open mangled items of the file with nothing glued left in their
   * scope are settled along. Returns [itemId, decision] pairs.
   */
  async function unglueFile({ id, loaded, file, items, originals }) {
    const { root, dir, run, records } = loaded
    const where = locateDeliverable(run, file.relPath, dir)
    const ext = (file.relPath.match(/\.[^./]+$/)?.[0] ?? '').toLowerCase()
    if (!where || where.nested || !EDITABLE.has(ext)) throw new Error('该文件不支持在页面中修改')
    const scopeOf = (item) => {
      const label = /字段：([^）]+)）/.exec(String(item.detail ?? ''))?.[1] ?? ''
      const fields = new Set(label.replace(/\s*等 \d+ 个字段$/, '').split('、').map((name) => name.replace(/×\d+$/, '').trim()).filter(Boolean))
      const segments = Array.isArray(item.segments) ? new Set(item.segments) : null
      const token = item.token ?? /假名 (\S+) 嵌在/.exec(String(item.detail ?? ''))?.[1] ?? null
      return {
        item,
        has: (segmentId, field) => (segments ? segments.has(segmentId) : fields.size === 0 || fields.has(String(field ?? '正文').split(' · ')[0])),
        pieces: (text) => (item.code === 'partial' ? partlyReplaced(text, originals) : gluedPseudonyms(text, originals, token)),
      }
    }
    const scopes = items.map(scopeOf)
    // Edits of one text for the items covering it; the same glued pseudonym
    // reported by two items is restored once.
    const editsOf = (text, segmentId, field) => {
      const out = []
      for (const scope of scopes) {
        if (!scope.has(segmentId, field)) continue
        for (const edit of scope.pieces(text)) if (!out.some((other) => edit.start < other.end && other.start < edit.end)) out.push(edit)
      }
      return out
    }
    const touched = new Map() // item id -> segment ids
    const apply = (doc, record) => {
      const replacements = []
      for (const segment of doc.segments()) {
        for (const edit of editsOf(segment.text, segment.id, segment.field)) {
          replacements.push({ id: segment.id, start: edit.start, end: edit.end, original: edit.token, replacement: edit.original })
          if (record) for (const scope of scopes) if (scope.has(segment.id, segment.field)) (touched.get(scope.item.id) ?? touched.set(scope.item.id, new Set()).get(scope.item.id)).add(segment.id)
        }
      }
      if (replacements.length === 0) return 0
      replacements.sort((a, b) => b.start - a.start)
      return doc.apply(replacements)
    }
    const count = await editDocument(where, file.relPath, (doc) => apply(doc, true))
    if (file.reviewCopy && count > 0) {
      try { await editDocument({ file: join(root, file.reviewCopy) }, file.relPath, (doc) => apply(doc, false)) } catch { /* copy missing */ }
    }
    const restore = (text, list) => { let next = text; for (const edit of [...list].sort((x, y) => y.start - x.start)) next = next.slice(0, edit.start) + edit.original + next.slice(edit.end); return next }
    if (count > 0) await updateCompareWith(records, id, file.relPath, (current, change) => restore(current, editsOf(current, change.id, change.field)))
    const at = new Date().toISOString()
    const out = items.map((item) => [item.id, { action: 'unglue', at, count: touched.get(item.id)?.size ?? 0, rows: [...(touched.get(item.id) ?? [])].slice(0, 200) }])
    // Other open mangled items of this file: settled when nothing glued is left in their scope.
    if (count > 0) {
      const decisions = await records.getDecisions(id)
      const doc = await readDeliverable(where, file.relPath, (value) => value)
      const segments = doc ? doc.segments() : null
      for (const other of file.items) {
        if (items.includes(other) || decisions[other.id] || (other.code !== 'embedded' && other.code !== 'partial') || other.text || !segments) continue
        const scope = scopeOf(other)
        if (segments.some((segment) => scope.has(segment.id, segment.field) && scope.pieces(segment.text).length > 0)) continue
        out.push([other.id, { action: 'unglue', at, count: 0, with: items[0].id, rows: [] }])
      }
    }
    return out
  }

  /**
   * Replacements worth a second look, for the review page: values replaced
   * as a person's name that do not look like one (no surname, a clinical
   * word such as 脉搏), with how often and in how many files. Pseudonyms
   * already reverted by a reviewer are left out. Original values: records
   * and vault grade, shown on the page only.
   */
  async function suspiciousReplacements(runId) {
    const id = String(runId ?? '').trim()
    if (!/^[\w-]{1,80}$/.test(id)) throw new Error('批次 id 不正确')
    const { root, run, records } = await loadRunRecord(id)
    const byToken = new Map()
    for (const file of run.files ?? []) {
      for (const entity of file.entities ?? []) {
        if (entity.type !== '姓名' && entity.type !== '医生') continue
        const entry = byToken.get(entity.pseudonym) ?? { type: entity.type, pseudonym: entity.pseudonym, count: 0, files: 0, sources: new Set() }
        entry.count += Number(entity.count) || 0
        entry.files += 1
        for (const source of entity.sources ?? []) entry.sources.add(source)
        byToken.set(entity.pseudonym, entry)
      }
    }
    if (byToken.size === 0) return { runId: id, items: [] }
    const reverted = new Set(((await records.getManualEdits(id)) ?? []).filter((edit) => edit.action === 'revert').map((edit) => edit.pseudonym))
    const vault = new Vault(layout(root).vault, settings.vaultPassphrase)
    await vault.load()
    const items = []
    for (const entry of vault.entries.values()) {
      const hit = byToken.get(entry.pseudonym)
      if (!hit || reverted.has(entry.pseudonym) || nameLike(entry.original)) continue
      items.push({ ...hit, sources: [...hit.sources], original: entry.original })
    }
    items.sort((x, y) => y.count - x.count)
    return { runId: id, items: items.slice(0, 300), total: items.length }
  }

  /**
   * Restore many pseudonyms to their originals across the batch at once
   * (the suspicious-replacement list): every file is read and written once
   * for all of them. Progress in fieldJobs (kind 'revert'). Logged as one
   * manual edit per pseudonym. Returns the originals, for the allow list.
   */
  async function revertMany(runId, pseudonyms) {
    const id = String(runId ?? '').trim()
    if (!/^[\w-]{1,80}$/.test(id)) throw new Error('批次 id 不正确')
    if (active?.runId === id) throw new Error('该批次正在运行')
    if (fieldJobs.get(id)?.state === 'running') throw new Error('这个批次已有批量处理在进行，请等它完成')
    const wanted = [...new Set((Array.isArray(pseudonyms) ? pseudonyms : []).map(String).filter((token) => isPseudonym(token)))]
    if (wanted.length === 0) throw new Error('没有选中要还原的假名')
    const { root, dir, run, records } = await loadRunRecord(id)
    refuseWhileBusy(root, '还原')
    const vault = new Vault(layout(root).vault, settings.vaultPassphrase)
    await vault.load()
    const back = new Map()
    for (const entry of vault.entries.values()) if (wanted.includes(entry.pseudonym)) back.set(entry.pseudonym, { original: entry.original, type: entry.type })
    if (back.size === 0) throw new Error('映射库中找不到这些假名')
    const listed = ((await records.getCompareList(id)) ?? []).filter((entry) => !entry.skipped)
    const reviewFiles = (await records.getReviewFiles(id)) ?? []
    const job = { state: 'running', kind: 'revert', field: null, action: 'revert', total: listed.length, done: 0, decided: 0, skipped: 0, failed: 0, startedAt: Date.now() }
    fieldJobs.set(id, job)
    const tokens = new RegExp([...back.keys()].map((token) => token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g')
    const counts = new Map() // pseudonym -> { count, files }
    const restoreText = (text) => text.replace(tokens, (token) => back.get(token)?.original ?? token)
    const edit = (doc, tally) => {
      const replacements = []
      for (const segment of doc.segments()) {
        for (const m of segment.text.matchAll(tokens)) {
          replacements.push({ id: segment.id, start: m.index, end: m.index + m[0].length, original: m[0], replacement: back.get(m[0]).original })
          if (tally) tally.set(m[0], (tally.get(m[0]) ?? 0) + 1)
        }
      }
      if (replacements.length === 0) return 0
      replacements.sort((a, b) => b.start - a.start)
      return doc.apply(replacements)
    }
    const release = holdRoot(root, '还原', '还原')
    try {
      for (const entry of listed) {
        try {
          const where = locateDeliverable(run, entry.relPath, dir)
          const ext = (entry.relPath.match(/\.[^./]+$/)?.[0] ?? '').toLowerCase()
          if (!where || where.nested || !EDITABLE.has(ext)) continue
          const tally = new Map()
          const n = await editDocument(where, entry.relPath, (doc) => edit(doc, tally))
          if (n > 0) {
            const copy = reviewFiles.find((file) => file.relPath === entry.relPath)?.reviewCopy
            if (copy) { try { await editDocument({ file: join(root, copy) }, entry.relPath, (doc) => edit(doc, null)) } catch { /* copy missing */ } }
            await updateCompareWith(records, id, entry.relPath, (current) => restoreText(current))
            for (const [token, count] of tally) {
              const sum = counts.get(token) ?? { count: 0, files: 0 }
              sum.count += count
              sum.files += 1
              counts.set(token, sum)
            }
          }
        } catch {
          job.failed += 1
        } finally {
          job.done += 1
        }
      }
    } finally {
      release()
      job.state = 'finished'
      job.finishedAt = Date.now()
    }
    const store = await recordsOf(root)
    const at = new Date().toISOString()
    for (const [token, sum] of counts) {
      await store.addManualEdit(id, { at, action: 'revert', type: back.get(token).type, pseudonym: token, scope: 'batch', files: sum.files, count: sum.count })
    }
    if (counts.size > 0) {
      const log = await store.getManualEdits(id)
      const total = (kind) => {
        const own = log.filter((item) => item.action === kind)
        return { values: new Set(own.map((item) => item.pseudonym)).size, count: own.reduce((sum, item) => sum + item.count, 0) }
      }
      run.manualEdits = { reverted: total('revert'), added: total('replace'), at }
      await persistRun(id, root, dir, run)
    }
    return {
      reverted: counts.size,
      count: [...counts.values()].reduce((sum, item) => sum + item.count, 0),
      files: job.done,
      failed: job.failed,
      originals: [...back.entries()].filter(([token]) => counts.has(token)).map(([, value]) => value.original),
    }
  }

  /** Progress of the running (or last) field-wide decision of a batch. */
  function reviewFieldProgress(runId) {
    const job = fieldJobs.get(String(runId ?? '').trim())
    return job ? { ...job } : null
  }

  async function reviewField(runId, field, action, { type = null, code = null } = {}) {
    const id = String(runId ?? '').trim()
    const name = String(field ?? '').trim()
    if (!name) throw new Error('没有指定字段')
    const group = fieldGroup(code ?? 'embedded')
    if (!group || !group.actions.includes(action)) throw new Error('未知的复核操作')
    if (fieldJobs.get(id)?.state === 'running') throw new Error('这个批次已有一个字段在批量处理，请等它完成')
    const loaded = await loadRunRecord(id)
    const { records, root } = loaded
    const files = (await records.getReviewFiles(id)) ?? []
    let decisions = await records.getDecisions(id)
    const items = files.flatMap((file) => file.items.filter((item) => group.has(item) && reviewFieldsOf(item).includes(name)))
    const targets = items.map((item) => item.id)
    // Loaded once for the whole field instead of once per item.
    let originals = null
    if (action === 'unglue') {
      const vault = new Vault(layout(root).vault, settings.vaultPassphrase)
      await vault.load()
      originals = new Map([...vault.entries.values()].map((entry) => [entry.pseudonym, entry.original]))
    }
    const shared = { loaded, files, originals, deferFinish: true }
    const job = { state: 'running', field: name, action, total: targets.length, done: 0, decided: 0, skipped: 0, failed: 0, startedAt: Date.now() }
    fieldJobs.set(id, job)
    let decided = 0
    let skipped = 0
    let result = null
    const failed = []
    const texts = []
    try {
      // Restoring: one read and one write per file for all of its items
      // (a large file rewritten once per item made 3000 items take hours).
      if (action === 'unglue') {
        decisions = await records.getDecisions(id)
        for (const file of files) {
          const mine = items.filter((item) => file.items.includes(item))
          if (mine.length === 0) continue
          const open = mine.filter((item) => !decisions[item.id])
          skipped += mine.length - open.length
          job.skipped = skipped
          if (open.length === 0) { job.done += mine.length; continue }
          try {
            const settled = await unglueFile({ id, loaded, file, items: open, originals })
            for (const [itemId, decision] of settled) decisions[itemId] = decision
            await records.saveDecisions(id, decisions)
            decided += open.length
            job.decided = decided
          } catch (error) {
            for (const item of open) failed.push({ itemId: item.id, error: String(error?.message ?? error) })
            job.failed = failed.length
          }
          job.done += mine.length
        }
        result = {}
      }
      for (const item of action === 'unglue' ? [] : items) {
        const itemId = item.id
        decisions = await records.getDecisions(id)
        if (decisions[itemId]) { skipped += 1; job.skipped = skipped; job.done += 1; continue }
        try {
          result = await reviewDecide(id, itemId, action, { type, shared })
          decided += 1
          job.decided = decided
          if (item.text) texts.push(item.text)
        } catch (error) {
          failed.push({ itemId, error: String(error?.message ?? error) })
          job.failed = failed.length
        }
        job.done += 1
      }
    } finally {
      job.state = 'finished'
      job.finishedAt = Date.now()
    }
    // The batch is settled once, after the last item.
    if (decided > 0) {
      const done = await finishReview({ id, root, dir: loaded.dir, run: loaded.run, files, decisions: await records.getDecisions(id) })
      result = { ...(result ?? {}), completed: done, status: loaded.run.status }
    }
    if (decided === 0 && failed.length) throw new Error(failed[0].error)
    return { field: name, decided, skipped, failed, texts, total: targets.length, completed: result?.completed ?? false, status: result?.status ?? null }
  }

  /** Items needing manual review, with context and the decisions so far. */
  async function reviewItems(runId) {
    const id = String(runId ?? '').trim()
    if (!/^[\w-]{1,80}$/.test(id)) throw new Error('批次 id 不正确')
    const { root, dir, run, records } = await loadRunRecord(id)
    const files = (await records.getReviewFiles(id)) ?? []
    const decisions = await records.getDecisions(id)
    const vision = await records.getImageChecks(id)
    // Both models' opinions per round, for items the cross-check sent to a
    // person (from the cross-check records; same file, field and text).
    const cross = (await records.getCrossCheck(id)) ?? []
    const historyOf = (relPath, item) => {
      if (Array.isArray(item.history) && item.history.length) return item.history
      // Both models reported it, the format check refused (older batches
      // kept only the sentence: rebuild the one step from it).
      if (item.code === 'implausible-agreed') {
        const format = /，但(.+?)，未替换/.exec(String(item.detail ?? ''))?.[1] ?? ''
        const said = `判为${item.type ?? ''}`
        return [{ round: null, detector: said, verifier: said, outcome: 'format', format }]
      }
      if (!item.text || !['disputed', 'model-residual', 'model-unlocated'].includes(item.code)) return null
      const rows = cross.filter((row) => row.file === relPath && row.text === item.text && (!item.field || !row.field || row.field === item.field))
        .sort((x, y) => (x.round ?? 0) - (y.round ?? 0))
        .map((row) => ({ round: row.round ?? null, verifier: row.reason ?? '', detector: row.judge ?? '', outcome: row.outcome ?? '' }))
      if (rows.length) return rows
      // Rounds not kept (the cross-check list was full): what the item's own
      // sentence says — the detector's reason; the verifier said it is one.
      if (item.code === 'disputed') {
        const reason = /识别模型认为不是标识符：(.+)）$/.exec(String(item.detail ?? ''))?.[1] ?? ''
        return [{ round: null, verifier: `判为${item.type ?? ''}`, detector: reason || '判定不是标识符', outcome: 'disputed' }]
      }
      if (item.code === 'model-unlocated') return [{ round: null, verifier: `判为${item.type ?? ''}`, detector: '', outcome: 'unlocated' }]
      return null
    }
    const models = { detect: run.config?.model ?? '', verify: run.config?.verifyModel || run.config?.model || '' }
    const withVision = (raw, relPath) => {
      // Older records of a mangled value carry only a sentence: recover the
      // field names and the pseudonym so the page can place the item.
      let item = raw
      if (!raw.text && !raw.segments && (raw.code === 'embedded' || raw.code === 'partial')) {
        const token = raw.code === 'embedded' ? /假名 (\S+) 嵌在/.exec(String(raw.detail ?? ''))?.[1] ?? null : null
        const label = /字段：([^）]+)）/.exec(String(raw.detail ?? ''))?.[1] ?? ''
        const fields = label.replace(/\s*等 \d+ 个字段$/, '').split('、').map((name) => name.replace(/×\d+$/, '').trim()).filter(Boolean)
        item = { ...raw, ...(token ? { token } : {}), fields }
      }
      // A file-level structure failure of an older batch says only that it
      // failed: which check, from the file's own structure record.
      if (raw.code === 'structure' && relPath && !/（/.test(String(raw.detail ?? ''))) {
        const checks = (run.files ?? []).find((entry) => entry.relPath === relPath)?.structure?.checks ?? []
        const failed = checks.filter((check) => !check.ok).map((check) => `${check.name}：${check.detail}`).join('；')
        if (failed) item = { ...item, detail: `${raw.detail}（${failed}）` }
      }
      const history = relPath ? historyOf(relPath, item) : null
      const next = history ? { ...item, history, models } : { ...item, models }
      return vision[item.id] ? { ...next, vision: visionForPage(vision[item.id]) } : next
    }
    // Restored mangled values: the original text that was put back, so the
    // page can show those rows (the pseudonym is gone from them). Only for
    // older decisions that did not record their rows.
    const needOriginals = files.some((file) => file.items.some((item) => decisions[item.id]?.action === 'unglue' && !decisions[item.id].rows && item.code === 'embedded'))
    let originals = null
    if (needOriginals) {
      try {
        const vault = new Vault(layout(root).vault, settings.vaultPassphrase)
        await vault.load()
        originals = new Map([...vault.entries.values()].map((entry) => [entry.pseudonym, entry.original]))
      } catch { /* vault unreadable: rows are not shown */ }
    }
    const restoredOf = (item) => {
      if (!originals || decisions[item.id]?.action !== 'unglue' || decisions[item.id].rows) return null
      const token = item.token ?? /假名 (\S+) 嵌在/.exec(String(item.detail ?? ''))?.[1] ?? null
      return token && originals.has(token) ? originals.get(token) : null
    }
    const withRestored = (item) => { const text = restoredOf(item); return text ? { ...item, restored: text } : item }
    return {
      runId: id,
      imageCheck: imageJobs.get(id) ?? await storedImageJob(records, id),
      status: run.status,
      humanReview: run.humanReview ?? null,
      withheld: run.withheld === true,
      files: files.map((file) => {
        if (file.batch) return { ...file, editable: false, reason: null, items: file.items.map((item) => withVision({ ...item, decision: decisions[item.id] ?? null }, file.relPath)) }
        const where = locateDeliverable(run, file.relPath, dir)
        const ext = (file.relPath.match(/\.[^./]+$/)?.[0] ?? '').toLowerCase()
        const editable = Boolean(where && !where.nested && EDITABLE.has(ext))
        return {
          ...file,
          editable,
          reason: editable ? null : !where ? '找不到交付数据' : where.nested ? '位于多层嵌套的压缩包内' : '该格式不支持在页面中修改',
          items: file.items.map((item) => withRestored(withVision({ ...item, decision: decisions[item.id] ?? null }, file.relPath))),
        }
      }),
    }
  }

  /**
   * Record a reviewer decision. `replace` swaps every occurrence of the exact
   * text in the deliverable (also inside a single-level zip) and in the review
   * copy for a stable pseudonym from the vault; `accept` keeps the text. When
   * every item is decided, the batch is marked as reviewed and completed.
   */
  // `shared` (from reviewField): what one call would load again for every
  // item — the run record, the review items, the vault's pseudonym →
  // original map — and `deferFinish` to settle the batch once at the end.
  async function reviewDecide(runId, itemId, action, { removeIndexes = null, type: wholeType = null, shared = null } = {}) {
    const id = String(runId ?? '').trim()
    if (active?.runId === id) throw new Error('该批次正在运行')
    if (!['replace', 'accept', 'allow', 'remove', 'absorb', 'split', 'unglue', 'whole', 'span'].includes(action)) throw new Error('未知的复核操作')
    const { root, dir, run, records } = shared?.loaded ?? await loadRunRecord(id)
    const files = shared?.files ?? (await records.getReviewFiles(id)) ?? []
    const file = files.find((entry) => entry.items.some((item) => item.id === itemId))
    const item = file?.items.find((entry) => entry.id === itemId)
    if (!item) throw new Error('找不到该复核项')
    if (item.info) throw new Error('该项只是列出，不需要处理')
    // Skipped files are not in the delivered data: there is nothing to keep
    // or remove, only to acknowledge.
    if (ACK_CODES.has(item.code) && action !== 'accept') throw new Error('该项只能确认「已知晓」')
    const decisions = await records.getDecisions(id)
    const decision = { action, at: new Date().toISOString() }
    if (action === 'replace') {
      refuseWhileBusy(root, '替换')
      if (!item.text) throw new Error('该项没有可定位的文字，请确认或调整规则后重跑')
      const where = locateDeliverable(run, file.relPath, dir)
      const ext = (file.relPath.match(/\.[^./]+$/)?.[0] ?? '').toLowerCase()
      if (!where || where.nested || !EDITABLE.has(ext)) throw new Error('该文件不支持在页面中替换')
      // A check that read a per-field list may name several of its values
      // at once ("a；b；c"): each value gets its own pseudonym.
      const parts = item.replacement ? [item.text] : listParts(item.text)
      const pairs = parts.map((text) => ({ text, replacement: item.replacement ?? null }))
      if (pairs.some((pair) => !pair.replacement)) {
        if (!isKnownType(item.type)) throw new Error('未知的标识符类型')
        const release = holdRoot(root, '替换', '替换')
        try {
          const paths = layout(root)
          const vault = new Vault(paths.vault, settings.vaultPassphrase)
          await vault.load()
          vault.runId = id
          for (const pair of pairs) pair.replacement = vault.token(item.type, pair.text)
          await vault.save()
        } finally {
          release()
        }
      }
      const replaceAll = (doc) => pairs.reduce((sum, pair) => sum + replaceInDocument(doc, pair.text, pair.replacement), 0)
      const count = await editDocument(where, file.relPath, replaceAll)
      // The same text listed again (another field or check): an earlier
      // replace in this file already swapped every occurrence.
      const earlier = count === 0 && file.items.find((entry) => entry.id !== itemId && entry.text === item.text && decisions[entry.id]?.action === 'replace')
      // Already replaced by the run itself (e.g. the same value was found
      // elsewhere and swapped everywhere): the text is gone and its stable
      // pseudonym is there. Nothing left to change; record it as done.
      let already = false
      let existing = null
      if (count === 0 && !earlier) {
        await editDocument(where, file.relPath, (doc) => {
          const segments = doc.segments()
          already = pairs.every((pair) => segments.some((segment) => segment.text.includes(pair.replacement)))
          // Or replaced under another type (an ID-like code taken as a
          // record number): a pseudonym sits exactly where the text was,
          // between the same surroundings.
          if (!already && pairs.length === 1) {
            const before = String(item.before ?? '').replace(/^…/, '').slice(-12)
            const after = String(item.after ?? '').replace(/…$/, '').slice(0, 12)
            const field = item.field && item.field !== '正文' ? item.field : null
            for (const segment of segments) {
              if (field && segment.field && segment.field !== field) continue
              const text = segment.text
              const span = pseudonymSpans(text).find((entry) => text.slice(Math.max(0, entry.start - before.length), entry.start) === before
                && text.slice(entry.end, entry.end + after.length) === after
                && (before || entry.start === 0) && (after || entry.end === text.length))
              if (span) { existing = span.token; already = true; break }
            }
          }
          return 0
        })
      }
      if (count === 0 && !earlier && !already) throw new Error('在交付数据中没有找到这段文字（可能已被处理），请在比对中确认')
      if (already) decision.already = true
      if (existing) pairs[0].replacement = existing
      if (file.reviewCopy) {
        try { await editDocument({ file: join(root, file.reviewCopy) }, file.relPath, replaceAll) } catch { /* copy missing */ }
      }
      const replacement = pairs.length === 1 ? pairs[0].replacement : `${pairs[0].replacement} 等 ${pairs.length} 个`
      Object.assign(decision, { replacement, count })
      // Keep the side-by-side comparison in step with the deliverable.
      for (const pair of pairs) await updateCompare(records, id, file.relPath, pair.text, pair.replacement)
    }
    if (action === 'remove') {
      if (item.code !== 'opaque' || !item.baseId) throw new Error('只有无法检查的嵌入内容可以移除')
      const where = locateDeliverable(run, file.relPath, dir)
      const ext = (file.relPath.match(/\.[^./]+$/)?.[0] ?? '').toLowerCase()
      if (!where || where.nested || !EDITABLE.has(ext)) throw new Error('该文件不支持在页面中修改')
      const count = await editDocument(where, file.relPath, (doc) => doc.removeOpaque((baseId) => baseId === item.baseId))
      if (count === 0) throw new Error('交付数据中已没有这处内容')
      if (file.reviewCopy) {
        try { await editDocument({ file: join(root, file.reviewCopy) }, file.relPath, (doc) => doc.removeOpaque((baseId) => baseId === item.baseId)) } catch { /* copy missing */ }
      }
      Object.assign(decision, { count })
    }
    if (action === 'split') {
      // Several images in one record: remove the chosen ones, keep the rest.
      if (item.code !== 'opaque' || !item.baseId) throw new Error('只有无法检查的嵌入内容可以逐张处理')
      const chosen = new Set((Array.isArray(removeIndexes) ? removeIndexes : []).map(Number).filter(Number.isInteger))
      const total = Number(item.count ?? 1)
      if (chosen.size > 0) {
        const where = locateDeliverable(run, file.relPath, dir)
        const ext = (file.relPath.match(/\.[^./]+$/)?.[0] ?? '').toLowerCase()
        if (!where || where.nested || !EDITABLE.has(ext)) throw new Error('该文件不支持在页面中修改')
        const pick = (baseId, index) => baseId === item.baseId && chosen.has(index)
        const count = await editDocument(where, file.relPath, (doc) => doc.removeOpaque((baseId) => baseId === item.baseId, pick))
        if (count === 0) throw new Error('交付数据中已没有这些图片')
        if (file.reviewCopy) {
          try { await editDocument({ file: join(root, file.reviewCopy) }, file.relPath, (doc) => doc.removeOpaque((baseId) => baseId === item.baseId, pick)) } catch { /* copy missing */ }
        }
      }
      Object.assign(decision, { action: chosen.size === 0 ? 'accept' : chosen.size >= total ? 'remove' : 'split', removed: [...chosen].sort((x, y) => x - y), kept: Math.max(0, total - chosen.size) })
    }
    if (action === 'unglue' || action === 'whole') {
      // A pseudonym glued into a longer value (an ID cut in the middle).
      // unglue: put the original back at those places only. whole: the value
      // is an identifier as a whole (like the other rows of the field):
      // replace the whole original value by one pseudonym.
      if (item.code !== 'embedded' && item.code !== 'partial') throw new Error('只有被部分替换的值可以还原')
      if (action === 'whole' && !isKnownType(String(wholeType ?? ''))) throw new Error('请选择标识符类型')
      const where = locateDeliverable(run, file.relPath, dir)
      const ext = (file.relPath.match(/\.[^./]+$/)?.[0] ?? '').toLowerCase()
      if (!where || where.nested || !EDITABLE.has(ext)) throw new Error('该文件不支持在页面中修改')
      // unglue only reads the vault: a shared map serves a whole field.
      const vault = action === 'unglue' && shared?.originals ? null : new Vault(layout(root).vault, settings.vaultPassphrase)
      if (vault) await vault.load()
      const originals = vault ? new Map([...vault.entries.values()].map((entry) => [entry.pseudonym, entry.original])) : shared.originals
      const token = item.token ?? /假名 (\S+) 嵌在/.exec(String(item.detail ?? ''))?.[1] ?? null
      const label = /字段：([^）]+)）/.exec(String(item.detail ?? ''))?.[1] ?? ''
      const fields = new Set(label.replace(/\s*等 \d+ 个字段$/, '').split('、').map((name) => name.replace(/×\d+$/, '').trim()).filter(Boolean))
      const segments = Array.isArray(item.segments) ? new Set(item.segments) : null
      const inScope = (segment) => (segments ? segments.has(segment.id) : fields.size === 0 || fields.has(String(segment.field ?? '正文').split(' · ')[0]))
      // embedded: a pseudonym glued to letters/digits; partial: any value that
      // holds a pseudonym but is not one whole pseudonym ("…0000-病历-1A2B3C").
      const pieces = (text) => (item.code === 'partial' ? partlyReplaced(text, originals) : gluedPseudonyms(text, originals, token))
      // whole: one edit over the full value; the vault gives the pseudonym of
      // the restored original (same original, same pseudonym, everywhere).
      const restore = (text, list) => { let next = text; for (const edit of [...list].sort((x, y) => y.start - x.start)) next = next.slice(0, edit.start) + edit.original + next.slice(edit.end); return next }
      if (action === 'whole') vault.runId = id
      const wholeOf = new Map() // current text -> replacement
      const edits = (text) => {
        const list = pieces(text)
        if (action !== 'whole' || list.length === 0) return list
        const lead = text.match(/^\s*/)[0].length
        const tail = text.length - text.trimEnd().length
        const original = restore(text, list).trim()
        const next = wholeOf.get(text) ?? vault.token(String(wholeType), original)
        wholeOf.set(text, next)
        return [{ start: lead, end: text.length - tail, token: text.slice(lead, text.length - tail), original: next }]
      }
      const touched = new Set()
      const count = await editDocument(where, file.relPath, (doc) => {
        const replacements = []
        for (const segment of doc.segments()) {
          if (!inScope(segment)) continue
          for (const edit of edits(segment.text)) { replacements.push({ id: segment.id, start: edit.start, end: edit.end, original: edit.token, replacement: edit.original }); touched.add(segment.id) }
        }
        if (replacements.length === 0) return 0
        replacements.sort((a, b) => b.start - a.start)
        return doc.apply(replacements)
      })
      if (action === 'whole' && count > 0) await vault.save()
      // Nothing glued left: another item about the same value (a pseudonym
      // inside an ID is often reported twice, as embedded and as partial)
      // already restored it. That settles this one too.
      if (file.reviewCopy && count > 0) {
        try {
          await editDocument({ file: join(root, file.reviewCopy) }, file.relPath, (doc) => {
            const replacements = []
            for (const segment of doc.segments()) {
              if (!inScope(segment)) continue
              for (const edit of edits(segment.text)) replacements.push({ id: segment.id, start: edit.start, end: edit.end, original: edit.token, replacement: edit.original })
            }
            replacements.sort((a, b) => b.start - a.start)
            return replacements.length ? doc.apply(replacements) : 0
          })
        } catch { /* copy missing */ }
      }
      // The rows it changed, so the page can show them after the fact.
      Object.assign(decision, { count: action === 'whole' ? touched.size : count, rows: [...touched].slice(0, 200), ...(action === 'whole' ? { type: wholeType } : {}) })
      if (count > 0) {
        await updateCompareWith(records, id, file.relPath, (current) => restore(current, edits(current)), (change) => (segments ? segments.has(change.id) : fields.size === 0 || fields.has(String(change.field ?? '正文').split(' · ')[0])))
        // Other open items of this file about the same fields are settled when
        // nothing glued is left in their scope.
        const doc = await readDeliverable(where, file.relPath, (loaded) => loaded)
        for (const other of file.items) {
          if (other.id === itemId || decisions[other.id] || (other.code !== 'embedded' && other.code !== 'partial') || other.text) continue
          const otherLabel = /字段：([^）]+)）/.exec(String(other.detail ?? ''))?.[1] ?? ''
          const otherFields = new Set(otherLabel.replace(/\s*等 \d+ 个字段$/, '').split('、').map((name) => name.replace(/×\d+$/, '').trim()).filter(Boolean))
          const otherSegments = Array.isArray(other.segments) ? new Set(other.segments) : null
          const overlaps = otherSegments ? [...otherSegments].some((segmentId) => !segments || segments.has(segmentId)) : [...otherFields].some((name) => fields.size === 0 || fields.has(name))
          if (!overlaps) continue
          const otherToken = /假名 (\S+) 嵌在/.exec(String(other.detail ?? ''))?.[1] ?? null
          const left = doc ? doc.segments().some((segment) => (otherSegments ? otherSegments.has(segment.id) : otherFields.size === 0 || otherFields.has(String(segment.field ?? '正文').split(' · ')[0])) && (gluedPseudonyms(segment.text, originals, otherToken).length > 0 || (other.code === 'partial' && partlyReplaced(segment.text, originals).length > 0))) : true
          if (!left) decisions[other.id] = { action, at: decision.at, count: 0, with: itemId, rows: decision.rows, ...(action === 'whole' ? { type: wholeType } : {}) }
        }
      }
    }
    if (action === 'span') {
      // An identifier cut into pieces (part original, part pseudonym): the
      // whole run becomes one pseudonym of its full original.
      refuseWhileBusy(root, '替换')
      if (!item.text) throw new Error('该项没有可定位的文字')
      const spanType = String(wholeType ?? item.type ?? '')
      if (!isKnownType(spanType)) throw new Error('请选择标识符类型')
      const where = locateDeliverable(run, file.relPath, dir)
      const ext = (file.relPath.match(/\.[^./]+$/)?.[0] ?? '').toLowerCase()
      if (!where || where.nested || !EDITABLE.has(ext)) throw new Error('该文件不支持在页面中替换')
      const field = item.field && item.field !== '正文' ? item.field : null
      const release = holdRoot(root, '替换', '替换')
      let count = 0
      const runs = []
      try {
        const vault = new Vault(layout(root).vault, settings.vaultPassphrase)
        await vault.load()
        vault.runId = id
        const originals = new Map([...vault.entries.values()].map((entry) => [entry.pseudonym, entry.original]))
        const tokenOf = new Map() // full original -> pseudonym
        const editsOf = (value) => spanEdits(value, item.text, originals).map((edit) => {
          const to = tokenOf.get(edit.original) ?? vault.token(spanType, edit.original)
          tokenOf.set(edit.original, to)
          return { ...edit, to }
        })
        const apply = (doc) => {
          const replacements = []
          for (const segment of doc.segments()) {
            if (field && segment.field && String(segment.field).split(' · ')[0] !== field) continue
            for (const edit of editsOf(segment.text)) {
              replacements.push({ id: segment.id, start: edit.start, end: edit.end, original: edit.run, replacement: edit.to })
              if (!runs.some((entry) => entry.run === edit.run)) runs.push({ run: edit.run, to: edit.to })
            }
          }
          if (replacements.length === 0) return 0
          replacements.sort((a, b) => b.start - a.start)
          return doc.apply(replacements)
        }
        count = await editDocument(where, file.relPath, apply)
        if (count === 0) throw new Error('交付数据中这段文字没有和假名连在一起，请用「替换为假名」')
        await vault.save()
        if (file.reviewCopy) {
          try { await editDocument({ file: join(root, file.reviewCopy) }, file.relPath, apply) } catch { /* copy missing */ }
        }
      } finally {
        release()
      }
      Object.assign(decision, { count, type: spanType, replacement: runs[0]?.to ?? null, run: runs[0]?.run ?? null })
      for (const entry of runs) await updateCompare(records, id, file.relPath, entry.run, entry.to)
      // Other open items of this file inside a run just replaced are settled with it.
      for (const other of file.items) {
        if (other.id === itemId || decisions[other.id] || !other.text) continue
        const holder = runs.find((entry) => entry.run.includes(other.text))
        if (holder) decisions[other.id] = { action: 'span', at: decision.at, count: 0, with: itemId, type: spanType, replacement: holder.to, run: holder.run }
      }
    }
    if (action === 'absorb') {
      // The rest of a value already pseudonymized next to it: delete it there.
      if (!item.text) throw new Error('该项没有可定位的文字')
      const where = locateDeliverable(run, file.relPath, dir)
      const ext = (file.relPath.match(/\.[^./]+$/)?.[0] ?? '').toLowerCase()
      if (!where || where.nested || !EDITABLE.has(ext)) throw new Error('该文件不支持在页面中修改')
      const count = await editDocument(where, file.relPath, (doc) => absorbInDocument(doc, item.text))
      if (count === 0) throw new Error('交付数据中没有紧挨着假名的这段文字，请用「替换为假名」')
      if (file.reviewCopy) {
        try { await editDocument({ file: join(root, file.reviewCopy) }, file.relPath, (doc) => absorbInDocument(doc, item.text)) } catch { /* copy missing */ }
      }
      Object.assign(decision, { count })
      await updateCompareWith(records, id, file.relPath, (current) => {
        const edits = absorbEdits(current, item.text)
        if (edits.length === 0) return current
        let next = current
        for (const edit of [...edits].sort((x, y) => y.start - x.start)) next = next.slice(0, edit.start) + next.slice(edit.end)
        return next
      })
    }
    if (action === 'allow' && OPAQUE_CODES.has(item.code)) throw new Error('该项请选择「移除」或「确认保留」')
    decisions[itemId] = decision
    await (await recordsOf(root)).saveDecisions(id, decisions)

    const done = shared?.deferFinish ? false : await finishReview({ id, root, dir, run, files, decisions })
    return { itemId, decision, completed: done, status: run.status }
  }

  /**
   * Keep one file's comparison in step with an edit given as a text
   * transform (`only` limits the rows). Only the rows that change are written.
   */
  async function updateCompareWith(records, runId, relPath, transform, only = null, needle = null) {
    try {
      const entry = ((await records.getCompareList(runId)) ?? []).find((item) => item.relPath === relPath)
      if (!entry || entry.skipped) return
      const rows = []
      let delta = 0
      for (const { k, change } of await records.getCompareRows(runId, entry.n, needle)) {
        if (only && !only(change)) continue
        const current = change.same ? change.before : change.after
        const next = transform(current, change)
        if (next === current) continue
        const was = change.same ? 0 : 1
        const updated = { ...change }
        if (next === change.before) { updated.same = true; delete updated.after } else { updated.after = next; delete updated.same }
        delta += (updated.same ? 0 : 1) - was
        rows.push({ k, change: updated })
      }
      if (rows.length) await records.updateCompare(runId, entry.n, rows, { changed: Math.max(0, (entry.changed ?? 0) + delta) })
    } catch { /* no comparison for this batch */ }
  }

  /** Replace `from` by `to` in one file's comparison (rows found by the database). */
  async function updateCompare(records, runId, relPath, from, to) {
    await updateCompareWith(records, runId, relPath, (current) => current.split(from).join(to), null, from)
  }

  /** Rewrite a finished batch's report (json + md) and its index entry. */
  async function persistRun(id, root, dir, run) {
    await saveRunDetail(root, run)
    if (runs.has(id)) runs.set(id, { ...runs.get(id), manualEdits: run.manualEdits })
  }

  /**
   * A reviewer's edit of a finished batch, outside the review list:
   *  - `revert`: a pseudonym the reviewer judges a false positive goes back
   *    to its original (looked up in the vault);
   *  - `replace`: a value the pipeline missed becomes a pseudonym of `type`.
   * `scope` is the one file or every file of the batch. Edits the deliverable
   * (or the withheld result), the review copy and the comparison; logs to
   * the records' manual_edits (pseudonyms, types and counts only) and the report.
   */
  async function manualEdit(runId, request = {}) {
    const id = String(runId ?? '').trim()
    if (!/^[\w-]{1,80}$/.test(id)) throw new Error('批次 id 不正确')
    if (active?.runId === id) throw new Error('该批次正在运行')
    const action = request.action
    if (!['revert', 'replace'].includes(action)) throw new Error('未知的修改操作')
    const scope = request.scope === 'batch' ? 'batch' : 'file'
    const text = String(request.text ?? '').trim()
    if (text.length < 2 || text.length > 200) throw new Error('选中的文字应为 2–200 个字符')
    const { root, dir, run, records } = await loadRunRecord(id)
    refuseWhileBusy(root, action === 'revert' ? '还原' : '替换')

    const listed = (await records.getCompareList(id)) ?? []
    const reviewFiles = (await records.getReviewFiles(id)) ?? []
    const relPath = String(request.relPath ?? '')
    const targets = scope === 'file'
      ? [relPath]
      : [...new Set([relPath, ...listed.filter((entry) => !entry.skipped).map((entry) => entry.relPath)])].filter(Boolean)
    if (targets.length === 0 || !targets[0]) throw new Error('没有指定文件')

    let from
    let to
    let type
    let pseudonym
    const release = holdRoot(root, action === 'revert' ? '还原' : '替换', action === 'revert' ? '还原' : '替换')
    try {
      const vault = new Vault(layout(root).vault, settings.vaultPassphrase)
      await vault.load()
      if (action === 'revert') {
        if (!isPseudonym(text)) throw new Error('只能还原本插件发放的假名')
        const entry = [...vault.entries.values()].find((item) => item.pseudonym === text)
        if (!entry) throw new Error('映射库中找不到这个假名')
        ;({ type } = entry)
        from = text
        to = entry.original
        pseudonym = text
      } else {
        type = String(request.type ?? '')
        if (!isKnownType(type)) throw new Error('请选择标识符类型')
        if (pseudonymSpans(text).length > 0) throw new Error('选中的文字含已替换的假名，请只选原文部分')
        vault.runId = id
        pseudonym = vault.token(type, text)
        await vault.save()
        from = text
        to = pseudonym
      }
    } finally {
      release()
    }

    let count = 0
    const files = []
    const skipped = []
    for (const target of targets) {
      const where = locateDeliverable(run, target, dir)
      const ext = (target.match(/\.[^./]+$/)?.[0] ?? '').toLowerCase()
      if (!where || where.nested || !EDITABLE.has(ext)) { if (target === relPath) skipped.push(target); continue }
      const edit = (doc) => (action === 'revert' ? replaceInDocument(doc, from, to) : replaceOutsidePseudonyms(doc, from, to))
      let n = 0
      try { n = await editDocument(where, target, edit) } catch (error) { if (target === relPath) throw error; continue }
      if (n === 0) continue
      count += n
      files.push(target)
      const copy = reviewFiles.find((entry) => entry.relPath === target)?.reviewCopy
      if (copy) { try { await editDocument({ file: join(root, copy) }, target, edit) } catch { /* copy missing */ } }
      await updateCompare(records, id, target, from, to)
    }
    if (count === 0) {
      throw new Error(skipped.length ? '该文件不支持在页面中修改' : action === 'revert' ? '在交付数据中没有找到这个假名' : '在交付数据中没有找到这段文字（已替换的部分不会再替换）')
    }

    const store = await recordsOf(root)
    await store.addManualEdit(id, { at: new Date().toISOString(), action, type, pseudonym, scope, files: files.length, count })
    const log = await store.getManualEdits(id)
    const sum = (kind) => {
      const own = log.filter((entry) => entry.action === kind)
      return { values: new Set(own.map((entry) => entry.pseudonym)).size, count: own.reduce((total, entry) => total + entry.count, 0) }
    }
    run.manualEdits = { reverted: sum('revert'), added: sum('replace'), at: log.at(-1).at }
    await persistRun(id, root, dir, run)
    return { action, type, pseudonym, original: action === 'revert' ? to : undefined, count, files: files.length, scope }
  }

  /** Reviewer edits of a batch so far (newest last). */
  async function manualEdits(runId) {
    const id = String(runId ?? '').trim()
    if (!/^[\w-]{1,80}$/.test(id)) throw new Error('批次 id 不正确')
    const { records } = await loadRunRecord(id)
    try { return { runId: id, entries: await records.getManualEdits(id) } } catch { return { runId: id, entries: [] } }
  }

  /**
   * When every review item has a decision: record the review, mark the batch
   * completed and release a withheld result into <output root>/output.
   */
  async function finishReview({ id, root, dir, run, files, decisions }) {
    // Items only listed (info: system files, settings that skip fields or
    // keep types) need no decision and never hold the result.
    const all = files.flatMap((entry) => entry.items).filter((entry) => !entry.info)
    const done = all.every((entry) => decisions[entry.id])
    if (!done || run.humanReview) return done
    const values = all.map((entry) => decisions[entry.id])
    run.humanReview = {
      at: new Date().toISOString(),
      items: all.length,
      replaced: values.filter((value) => ['replace', 'absorb', 'unglue', 'whole'].includes(value.action)).length,
      removed: values.filter((value) => value.action === 'remove' || value.action === 'split').length,
      accepted: values.filter((value) => value.action === 'accept' || value.action === 'allow').length,
    }
    // Cross-check: on items the verifier reported (disputed / not re-judged),
    // replacing means the verifier was right, keeping means the detector was.
    const judged = all.filter((entry) => entry.code === 'disputed' || entry.code === 'model-residual')
    if (judged.length > 0) {
      run.humanReview.verifierRight = judged.filter((entry) => decisions[entry.id]?.action === 'replace').length
      run.humanReview.detectorRight = judged.filter((entry) => ['accept', 'allow'].includes(decisions[entry.id]?.action)).length
    }
    if (run.status === 'review') run.status = 'completed'
    if (run.withheld) {
      // Effect assessment on the final data, before it is released: review
      // decisions may have changed it, and no direct identifier remains now.
      // Only for batches that ran it (the switch is off by default).
      if (run.config?.policy?.assessment && (run.assessment || run.config.policy.assessment.enabled === true)) {
        try {
          const assessment = await assessBatch({ outputDir: stagingDir(dir), files: run.files ?? [], assessment: run.config.policy.assessment })
          if (assessment) run.assessment = assessment
        } catch (error) {
          run.warnings = [...(run.warnings ?? []), `复核后重新评估匿名化效果失败，沿用复核前的结果：${String(error?.message ?? error)}`]
        }
      }
    }
    if (run.withheld) {
      // Every item decided: the held result goes to <output root>/output now.
      const delivered = await deliverStaged({ outputRoot: root, outputDir: stagingDir(dir), kind: run.outputKind ?? 'dir', deliverName: run.deliverName ?? basename(run.inputDir ?? 'output') })
      run.output = delivered[0] ?? null
      if (delivered.length > 1) run.outputs = delivered
      run.withheld = false
      run.releasedAt = new Date().toISOString()
      run.warnings = (run.warnings ?? []).filter((warning) => !warning.startsWith('存在待复核项，交付数据暂扣'))
    }
    // The formal report, final now (level 1 no longer applies once every
    // review item is decided).
    if (run.assessment) {
      try {
        const path = await writeFormalReport(run, dir, { version: PLUGIN_VERSION })
        if (path) run.formalReport = { path, generatedAt: new Date().toISOString(), final: true }
      } catch (error) {
        run.warnings = [...(run.warnings ?? []), `匿名化效果评估报告（Word）更新失败：${String(error?.message ?? error)}`]
      }
    }
    await saveRunDetail(root, run)
    try { await (await recordsOf(root)).patchRun(id, { status: run.status, output: run.output ?? null }) } catch { /* listed from memory only */ }
    if (runs.has(id)) runs.set(id, { ...runs.get(id), status: run.status, humanReview: run.humanReview, withheld: run.withheld, output: run.output, outputs: run.outputs, assessment: run.assessment, formalReport: run.formalReport })
    return done
  }

  /**
   * One decision for many items: "remove" (unreadable embedded content,
   * one rewrite per file) or "accept". Replacements stay one by one.
   */
  async function reviewBulk(runId, itemIds, action, { bySuggestion = false } = {}) {
    const id = String(runId ?? '').trim()
    if (active?.runId === id) throw new Error('该批次正在运行')
    if (!['accept', 'remove'].includes(action)) throw new Error('批量操作只支持「移除」或「确认保留」')
    const wanted = new Set(Array.isArray(itemIds) ? itemIds.map(String) : [])
    if (wanted.size === 0) throw new Error('没有选中复核项')
    const { root, dir, run, records } = await loadRunRecord(id)
    const files = (await records.getReviewFiles(id)) ?? []
    const decisions = await records.getDecisions(id)
    let decided = 0
    for (const file of files) {
      const items = file.items.filter((item) => wanted.has(item.id) && !decisions[item.id] && !item.info && !ACK_CODES.has(item.code))
      if (items.length === 0) continue
      if (action === 'remove') {
        if (items.some((item) => item.code !== 'opaque' || !item.baseId)) throw new Error('只有无法检查的嵌入内容可以移除')
        const where = locateDeliverable(run, file.relPath, dir)
        const ext = (file.relPath.match(/\.[^./]+$/)?.[0] ?? '').toLowerCase()
        if (!where || where.nested || !EDITABLE.has(ext)) throw new Error(`${file.relPath} 不支持在页面中修改`)
        const ids = new Set(items.map((item) => item.baseId))
        // By suggestion: in records whose images were read one by one, only
        // the images suggested for removal go; the others are kept.
        let vision = {}
        if (bySuggestion) { try { vision = await records.getImageChecks(id) } catch { /* none */ } }
        const only = new Map() // baseId -> Set of indexes to remove
        for (const item of items) {
          const per = bySuggestion ? vision[item.id]?.perImage : null
          if (per?.length) only.set(item.baseId, new Set(per.filter((image) => image.suggestion === 'remove').map((image) => image.index)))
        }
        const pick = (baseId, index) => !only.has(baseId) || only.get(baseId).has(index)
        await editDocument(where, file.relPath, (doc) => doc.removeOpaque((baseId) => ids.has(baseId), pick))
        if (file.reviewCopy) {
          try { await editDocument({ file: join(root, file.reviewCopy) }, file.relPath, (doc) => doc.removeOpaque((baseId) => ids.has(baseId), pick)) } catch { /* copy missing */ }
        }
        const at = new Date().toISOString()
        for (const item of items) {
          const set = only.get(item.baseId)
          const total = Number(item.count ?? 1)
          decisions[item.id] = set && set.size < total
            ? { action: set.size === 0 ? 'accept' : 'split', at, bulk: true, removed: [...set].sort((x, y) => x - y), kept: total - set.size }
            : { action, at, bulk: true }
          decided += 1
        }
        await (await recordsOf(root)).saveDecisions(id, decisions)
        continue
      }
      const at = new Date().toISOString()
      for (const item of items) { decisions[item.id] = { action, at, bulk: true }; decided += 1 }
      await (await recordsOf(root)).saveDecisions(id, decisions)
    }
    const done = await finishReview({ id, root, dir, run, files, decisions })
    return { decided, completed: done, status: run.status }
  }

  async function cancel(runId) {
    if (!active) return { cancelled: false, reason: '当前没有运行中的批次' }
    if (!active.runId) return { cancelled: false, reason: '批次正在启动，请稍后再试' }
    if (runId && active.runId !== runId) return { cancelled: false, reason: '批次不匹配' }
    activeController?.abort()
    return { cancelled: true, runId: active.runId }
  }

  /**
   * Withdraw the vault mappings first created by one batch (e.g. after a rule
   * mistake). Its output files are left as they are.
   */
  async function undoMappings(runId) {
    const id = String(runId ?? '').trim()
    if (!id) throw new Error('缺少批次 id')
    if (!RUN_ID.test(id)) throw new Error('批次 id 不正确')
    if (active?.runId === id) throw new Error('该批次仍在运行，请等它结束或先取消')
    const root = await locateRoot(id)
    if (!root) throw new Error(`找不到批次 ${id} 的输出位置`)
    // Held until the save: a batch started (or another undo / replace) in
    // between would load the old vault and its save would bring the
    // forgotten mappings back.
    const release = holdRoot(root, '撤销映射', '撤销映射')
    try {
      const paths = layout(root)
      // A pre-0.8 root that was never migrated keeps vault.json at its top level.
      const legacy = !(await hasVault(paths.records)) && (await stat(paths.legacyVault).then(() => true, () => false))
      const vault = legacy ? new Vault(paths.legacyVault, settings.vaultPassphrase, { format: 'json' }) : new Vault(paths.vault, settings.vaultPassphrase)
      await vault.load()
      const removed = vault.forgetRun(id)
      await vault.save()
      return { runId: id, removed, vaultPath: vault.path }
    } finally {
      release()
    }
  }

  async function ping(request = {}) {
    let { baseURL, model, apiKey } = resolveModel(request)
    if (request.keySource === 'verify') {
      // Verification endpoint: a saved key only for the endpoint it was saved
      // with (never sent to another server).
      apiKey = String(request.apiKey || (request.useSavedKey === false ? '' : savedKeyFor(baseURL, { verify: true })))
    }
    if (!baseURL) return { ok: false, error: '未配置模型端点' }
    const llm = createLlm({ baseURL, model: model || 'probe', apiKey, timeoutMs: 10000 })
    try {
      const models = await llm.listModels()
      return { ok: true, models }
    } catch (error) {
      return { ok: false, error: String(error?.message ?? error) }
    }
  }

  function isRunning() {
    return Boolean(active)
  }

  /**
   * A vault-changing operation must not run while a batch on the same output
   * root holds that vault in memory: the batch's next save would revert it.
   */
  function refuseWhileBusy(root, what) {
    const busy = busyRoots.get(resolve(root))
    if (busy) throw new Error(busyMessage(busy, what))
  }

  /**
   * Hold off batch starts while the page saves defaults (the save re-applies
   * the plugin). Throws when a batch runs; returns the release function.
   */
  function holdForConfigSave() {
    if (active || busyRoots.size > 0) throw new Error('有批次正在运行或映射库正在使用；请等它完成或取消后再保存默认配置')
    if (configSaving) throw new Error('正在保存默认配置，请稍候')
    configSaving = true
    return () => { configSaving = false }
  }

  /**
   * Plugin reapply or unload: a running batch is cancelled (its partial
   * result and report are kept, and it can be resumed) instead of running on
   * unseen by the new instance.
   */
  function dispose() {
    disposed = true
    activeController?.abort()
    // With a batch still finishing, its own end closes the records.
    if (!active) closeRecords().catch(() => {})
  }

  /**
   * Re-encrypt every known vault (output roots used on this machine) from
   * passphrase `from` to `to` ('' = plaintext). Vaults that cannot be read
   * with `from` are left as they are and counted in `failed`. `targets`
   * limits it to earlier results (used to roll back).
   */
  async function rekeyVaults(to, { from = settings.vaultPassphrase, targets = null } = {}) {
    const next = String(to ?? '')
    if (next === from) return { rekeyed: [], failed: 0 }
    let items = targets
    if (!items) {
      await list()
      const roots = new Set([configuredRoot(), ...runRoots.values(), ...knownRoots].filter(Boolean).map((root) => resolve(root)))
      items = []
      const isFile = (file) => stat(file).then((info) => info.isFile(), () => false)
      for (const root of roots) {
        const paths = layout(root)
        // vault.sqlite (imports a vault.json it does not have yet), the old
        // vault.json kept beside it, and a pre-0.8 root's vault.json.
        if (await isFile(paths.vaultDb) || await isFile(paths.vault)) items.push({ root, file: paths.vault })
        if (await isFile(paths.vault)) items.push({ root, file: paths.vault, format: 'json' })
        if (await isFile(paths.legacyVault)) items.push({ root, file: paths.legacyVault, format: 'json' })
      }
    }
    const roots = [...new Set(items.map((item) => item.root))]
    if (roots.some((root) => busyRoots.has(root))) throw new Error('有批次正在运行或映射库正在使用；请等它完成或取消后再修改映射库口令')
    const hold = { runId: null }
    for (const root of roots) busyRoots.set(root, hold)
    const rekeyed = []
    let failed = 0
    try {
      for (const item of items) {
        try {
          const vault = new Vault(item.file, from, { format: item.format ?? null })
          await vault.load()
          vault.rekey(next)
          await vault.save()
          rekeyed.push(item)
        } catch {
          failed += 1
        }
      }
    } finally {
      for (const root of roots) if (busyRoots.get(root) === hold) busyRoots.delete(root)
    }
    return { rekeyed, failed }
  }

  /**
   * Validate the user-editable defaults. Only keys present in the request are
   * returned, so a partial save never clears other settings. The API key is
   * saved only when the page sends it explicitly (typed or cleared); it then
   * lives in the profile patch file, which the config editor writes with
   * mode 0600. It is never echoed back: configInfo reports only hasApiKey.
   */
  function normalizeDefaults(request = {}) {
    const next = {}
    if (request.baseURL !== undefined) {
      const value = String(request.baseURL).trim().replace(/\/+$/, '')
      if (value && !/^https?:\/\/\S+$/i.test(value)) throw new Error('端点必须以 http:// 或 https:// 开头')
      next.baseURL = value
    }
    if (request.model !== undefined) {
      const value = String(request.model).trim()
      if (value.length > 200) throw new Error('模型名称过长')
      next.model = value
    }
    if (request.outputRoot !== undefined) {
      const value = String(request.outputRoot).trim()
      if (value && !isAbsolute(value) && !value.startsWith('~/')) throw new Error('输出根目录必须是绝对路径（或以 ~/ 开头），留空表示输入目录旁')
      next.outputRoot = value
    }
    if (request.maxRounds !== undefined) {
      const value = Number(request.maxRounds)
      if (!Number.isInteger(value) || value < 1 || value > 6) throw new Error('核验轮次上限必须是 1–6 的整数')
      next.maxRounds = value
    }
    if (request.apiKey !== undefined) {
      const value = String(request.apiKey)
      if (value.length > 4096 || /[\r\n]/.test(value)) throw new Error('API Key 格式不正确')
      next.apiKey = value
    }
    if (request.verifyBaseURL !== undefined) {
      const value = String(request.verifyBaseURL).trim().replace(/\/+$/, '')
      if (value && !/^https?:\/\/\S+$/i.test(value)) throw new Error('核验模型端点必须以 http:// 或 https:// 开头')
      next.verifyBaseURL = value
    }
    if (request.verifyModel !== undefined) {
      const value = String(request.verifyModel).trim()
      if (value.length > 200) throw new Error('核验模型名称过长')
      next.verifyModel = value
    }
    if (request.verifyApiKey !== undefined) {
      const value = String(request.verifyApiKey)
      if (value.length > 4096 || /[\r\n]/.test(value)) throw new Error('核验模型 API Key 格式不正确')
      next.verifyApiKey = value
    }
    const integer = (key, min, max, label) => {
      if (request[key] === undefined) return
      const value = Number(request[key])
      if (!Number.isInteger(value) || value < min || value > max) throw new Error(`${label}必须是 ${min}–${max} 的整数`)
      next[key] = value
    }
    integer('maxFiles', 1, 2000, '每组文件数')
    integer('concurrency', 1, 64, '模型并发（识别）')
    integer('verifyConcurrency', 1, 64, '核验并发')
    integer('maxDicomFiles', 1, 500000, 'DICOM 文件上限')
    integer('timeoutMs', 10000, 1800000, '模型调用超时（毫秒）')
    if (request.temperature !== undefined) {
      const value = Number(request.temperature)
      if (!Number.isFinite(value) || value < 0 || value > 2) throw new Error('温度必须在 0–2 之间')
      next.temperature = value
    }
    if (request.vaultPassphrase !== undefined) {
      const value = String(request.vaultPassphrase)
      if (value.length > 1024 || /[\r\n]/.test(value)) throw new Error('映射库口令格式不正确')
      if (value && value.length < 8) throw new Error('映射库口令至少 8 个字符')
      next.vaultPassphrase = value
    }
    if (request.disableThinking !== undefined) next.disableThinking = request.disableThinking === true
    if (request.autoConcurrency !== undefined) next.autoConcurrency = request.autoConcurrency !== false
    if (request.imageCheck !== undefined) next.imageCheck = request.imageCheck === true
    if (request.showSidebarEntry !== undefined) next.showSidebarEntry = request.showSidebarEntry !== false
    Object.assign(next, normalizePolicyPatch(request))
    if (Object.keys(next).length === 0) throw new Error('没有可保存的配置项')
    return next
  }

  function configInfo() {
    return {
      version: PLUGIN_VERSION,
      baseURL: settings.baseURL,
      model: settings.model,
      hasApiKey: Boolean(settings.apiKey),
      verifyBaseURL: settings.verifyBaseURL,
      verifyModel: settings.verifyModel,
      hasVerifyApiKey: Boolean(settings.verifyApiKey),
      // Empty means "beside the input": the page shows a hint instead of a path.
      outputRoot: configuredRoot() ?? '',
      maxRounds: settings.maxRounds,
      maxFiles: settings.maxFiles,
      maxDicomFiles: settings.maxDicomFiles,
      concurrency: settings.concurrency,
      verifyConcurrency: settings.verifyConcurrency,
      autoConcurrency: settings.autoConcurrency,
      imageCheck: settings.imageCheck,
      timeoutMs: settings.timeoutMs,
      temperature: settings.temperature,
      disableThinking: settings.disableThinking,
      showSidebarEntry: settings.showSidebarEntry,
      identifierPolicy: settings.identifierPolicy,
      quasiIdentifiers: settings.quasiIdentifiers,
      quasiPolicy: settings.quasiPolicy,
      allowValues: settings.allowValues,
      skipFields: settings.skipFields,
      forceValues: settings.forceValues,
      landline: settings.landline,
      opaquePolicy: settings.opaquePolicy,
      removeImages: settings.removeImages,
      unwrapEncoded: settings.unwrapEncoded,
      trustAgreedHospital: settings.trustAgreedHospital,
      assessEnabled: settings.assessEnabled,
      assessScene: settings.assessScene,
      assessEnvironment: settings.assessEnvironment,
      assessIgnoreFields: settings.assessIgnoreFields,
      assessExtraFields: settings.assessExtraFields,
      assessBasis: settings.assessBasis,
      policySchema: policySchema(),
      vaultEncrypted: Boolean(settings.vaultPassphrase),
    }
  }

  return { start, status, list, openRoot, report, formalReport, advice, calls, deleteRun, clearRuns, reviewItems, reviewDecide, reviewBulk, manualEdit, manualEdits, crossCheck, compareList, compareFile, opaquePreview, imageCheck, reviewField, reviewFieldProgress, suspiciousReplacements, revertMany, decodedField, cancel, undoMappings, ping, configInfo, isRunning, holdForConfigSave, dispose, rekeyVaults, normalizeDefaults, settings }
}
