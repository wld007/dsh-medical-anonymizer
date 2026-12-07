window.__ModuleLoader__.load({
  id: 'dsh-medical-anonymizer',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const CHANNEL = '/medical-anonymizer'
    const PANEL_ID = 'medical-anonymizer'
    const services = { ctx: null, t: (key) => key }

    const ZH = {
      nav: '医疗数据匿名化',
      panel: '医疗数据匿名化',
      'settings.title': '医疗数据匿名化',
      'settings.intro': '这里只放配置。运行批次、查看记录和报告，请到左侧栏的「医疗数据匿名化」，或在聊天框使用 /anonymize。',
      'guide.title': '使用说明与处理流程',
      'tab.model': '模型连接',
      'tab.rules': '匿名化规则',
      'tab.batch': '批次与界面',
      'tab.guide': '使用说明',
      'tab.unsaved': '有未保存的修改',
      'settings.short': '配置模型、匿名化规则和批次默认值。运行批次请到左侧栏「医疗数据匿名化」或使用 /anonymize。',
      'rules.title': '匿名化规则',
      'rules.reset': '恢复默认规则',
      'rules.idTitle': '标识符（能直接识别个人身份的信息）',
      'rules.idHint': '默认全部替换为稳定假名：同一个值在所有文件中得到同一个假名，可以用映射库还原。',
      'rules.setAll': '全部设为…',
      'rules.type': '类型',
      'rules.strategy': '处理方式',
      'rules.example': '示例',
      'rules.quasiTitle': '准标识符（单独不能识别个人，组合起来可能识别）',
      'rules.quasiToggle': '同时处理准标识符（日期、年龄、性别）',
      'rules.always': '始终处理',
      'rules.quasiAlways': '邮编属于标识符（HIPAA 18 项之一），不论是否开启准标识符都会处理：保留前 3 位或替换为类型标签。',
      'rules.quasiHint': '默认关闭，即只处理标识符（邮编属于标识符，始终处理）。开启后按下表处理；只处理文本值，Excel 数值/日期单元格和 JSON 数字不改动。',
      'rules.allowTitle': '排除误判',
      'rules.allowHint': '报告里出现误判时在这里排除，然后重新运行。每行一项；之前误存进映射库的对应关系会在下次运行时移除。',
      'rules.allowValues': '不匹配的值（这些值永远不当作标识符，如 01、居民身份证、科室名称）',
      'rules.forceValues': '总是替换的值（每行「类型:值」，如 姓名:张三、医院:浙二；这些值不论出现在哪里都替换为假名，不做格式检查。医院简称可以加在这里）',
      'rules.formatTitle': '内置格式校验',
      'rules.formatHint': '规则和模型报出的值，先过一道格式校验：不像该类型的不替换。只有一个模型报出的列入报告提示；识别和核验两个模型都报出的转人工复核（「两模型一致，格式校验未过」）。校验规则是固定的，例外可以用上面的「总是替换的值」「不匹配的值」处理。',
      'rules.trustHospital': '两个模型都报出的医院名，即使不含机构字样也直接替换',
      'rules.trustHospitalHint': '如“浙二”“邵逸夫”这类简称。只放宽“不含机构字样”这一条；像科室、病区或机构类别的仍然拦下。关闭后这类值转人工复核。',
      'rules.formatShow': '查看各类型的校验规则',
      'rules.formatType': '类型',
      'rules.formatRule': '必须满足',
      'rules.formatAfter': '按字段名（列名、JSON 键名）认出的值，校验更宽：如医院只排除机构类别和科室，病历号允许 3 位。',
      'rules.skipFields': '不处理的字段（列名或 JSON 键名，不区分大小写，如 ADMN_BED_NO；这些字段原样输出）',
      'rules.assessTitle': '匿名化效果评估（K 匿名）',
      'rules.assessOn': '批次结束后做匿名化效果评估（默认关闭）',
      'rules.assessOnHint': '开启后，每个批次结束时计算 K 匿名值和 A = K × S × E，写进报告并生成 Word 版评估报告；流水线图上显示「效果评估」一站。',
      'rules.assessOffHint': '关闭时不做这一步：报告里没有评估章节，不生成 Word 评估报告，流水线图上也不显示「效果评估」。已经做过评估的旧批次不受影响。',
      'rules.assessHint': '批次完成后，报告按 K 匿名值结合使用场景和流通环境计算匿名化程度 A = K × S × E，A ≥ 1 为达标。K 是交付数据中准标识符组合相同的最少人数（只对 csv、xlsx、JSON 记录和 DICOM 计算），S 由使用场景决定，E 是环境系数。',
      'rules.assessScene': '使用场景（场景系数 S）',
      'rules.assessEnv': '环境系数 E（0.1–10，中间值 1；流通环境的技术与管理保障能力越强越大）',
      'rules.assessNeed': '按当前设置，K ≥ {k} 才达标',
      'rules.assessBasis': '报告中写的参考依据（一行；留空则写国家标准 GB/T 37964—2019、GB/T 42460—2023；可填本省的规范或本单位的制度名称）',
      'rules.assessIgnore': '不计入准标识符的列（每行一个列名，如分析必需且已确认不构成识别风险的列）',
      'rules.assessExtra': '额外计入准标识符的列（每行一个列名，自动识别不到的，如 病区、民族代码）',
      'strategy.pseudonym': '稳定假名',
      'strategy.mask': '部分遮盖',
      'strategy.redact': '替换为类型标签',
      'strategy.keep': '保留不处理',
      'strategy.shift': '整体平移（保持间隔）',
      'strategy.month': '只保留年月',
      'strategy.year': '只保留年份',
      'strategy.band10': '10 岁分段',
      'strategy.band5': '5 岁分段',
      'strategy.prefix3': '只保留前 3 位',
      'field.rules': '匿名化规则',
      'page.rulesQuasiOn': '准标识符：已处理',
      'page.rulesQuasiOff': '准标识符：未处理',
      'ui.title': '界面',
      'ui.sidebar': '在左侧栏显示「医疗数据匿名化」入口',
      'ui.sidebarHint': '隐藏后仍可通过 /anonymize 命令和 Agent 工具使用。',
      'field.showSidebarEntry': '左侧栏入口',
      'model.title': '本地模型',
      'model.endpoint': '端点（OpenAI 兼容）',
      'model.name': '模型名称',
      'model.namePlaceholder': '留空则只跑规则层',
      'model.key': 'API Key（可选）',
      'model.keySaved': '已保存，留空表示不修改',
      'model.keyClear': '清除已保存的 API Key',
      'model.test': '测试连接',
      'model.testing': '测试中…',
      'model.ok': '连接成功，可用模型：{models}',
      'model.okEmpty': '连接成功，但端点没有返回模型列表。',
      'model.fail': '连接失败：{error}',
      'model.missing': '端点上没有名为 {model} 的模型。',
      'model.thinking': '关闭思考模式（推理模型更快：enable_thinking=false）',
      'run.title': '批次默认值',
      'run.output': '输出根目录',
      'run.outputDefault': '留空：输入目录旁的 _medical-anonymizer',
      'run.rounds': '核验轮次上限',
      'run.roundsHint': '每轮都以核验结束：第 1 轮识别后核验；有可疑项时进入下一轮，先复判修正再核验。用完轮次仍有问题的转人工复核。',
      'run.maxFiles': '每组文件数',
      'run.concurrency': '模型并发',
      'run.concurrencyTip': '每个模型同时处理的请求数；同时处理的文件数自动为它的 3 倍（最多 64 个）。',
      'run.concurrencyHint': '每组文件数：输入超出时自动分组，依次处理，不丢文件。模型并发是每个模型同时处理的请求数。同时处理的文件数为模型并发的 3 倍（最多 64 个），后面文件的请求提前排队，模型不会空等；内存用到 70% 时暂停补充新文件。',
      'run.maxDicom': '单批 DICOM 文件上限',
      'model.timeout': '单次模型调用超时（秒）',
      'model.temperature': '温度（0 最稳定）',
      'vault.title': '映射库加密',
      'vault.hint': '设置口令后，映射库（原值 ↔ 假名）用 AES-256-GCM 加密保存；口令写入本机 profile 配置文件（权限 600），之后不再显示。',
      'vault.on': '当前：已加密（留空表示不修改口令）',
      'vault.off': '当前：未加密（映射库为权限 600 的明文 JSON）',
      'vault.pass': '新口令（至少 8 个字符）',
      'vault.confirm': '再次输入新口令',
      'vault.mismatch': '两次输入的口令不一致',
      'vault.clear': '取消加密（清除已保存的口令）',
      'vault.warn': '注意：口令只用于读写映射库，不会转换已有文件。未加密的映射库在下次运行时会被加密；已用旧口令加密的映射库，改口令或取消加密后将无法读取，批次会报错。请先确认没有要继续使用的旧映射库，并牢记口令——丢失后无法找回。',
      'save.clean': '所有配置已保存。',
      'model.detectTitle': '识别模型',
      'model.detectHint': '负责识别·替换，以及复判盲审报出的可疑项。',
      'prompt.show': '查看提示词',
      'prompt.verifyNote': '核验模型只看已脱敏的文本，不知道识别模型找到了什么、换成了哪些假名。',
      'model.sharedTitle': '调用参数（识别、核验共用）',
      'model.sharedHint': '以下设置同时作用于识别模型和核验模型的每次调用。',
      'verify.sameName': '⚠ 核验模型与识别模型同为 {model}，盲区相同，起不到独立判别的作用（部署在另一台机器上只能分担请求）。建议换用不同系列的模型。',
      'model.fetch': '获取模型列表',
      'model.fetching': '正在获取模型列表…',
      'model.noMatch': '没有匹配的模型，可直接输入名称',
      'model.clearChoice': '清空',
      'verify.title': '核验模型（可选）',
      'verify.hint': '核验以外部审查员的身份检查脱敏后的文本。用另一个模型核验，两者的盲区不同，更容易发现遗漏；留空则由上面的识别模型核验。病历原文同样会发给这个端点，请只用本机或可信内网的服务。',
      'verify.endpoint': '端点（留空沿用识别模型的端点）',
      'verify.endpointPlaceholder': '留空：与识别模型相同',
      'verify.modelPlaceholder': '留空：由识别模型核验',
      'verify.keyPlaceholder': '留空：端点相同时沿用识别模型的 Key',
      'verify.same': '当前由识别模型核验。',
      'field.verifyModel': '核验模型',
      'save.dirty': '未保存：{fields}',
      'save.save': '保存',
      'save.saving': '正在保存…',
      'save.revert': '还原',
      'save.saved': '已保存。医疗数据匿名化页面、/anonymize 和 Agent 工具都会使用这些配置。',
      'save.keyNote': 'API Key 会写入本机 profile 配置文件（权限 600）。',
      'field.baseURL': '端点',
      'field.model': '模型',
      'field.apiKey': 'API Key',
      'field.disableThinking': '思考模式',
      'field.outputRoot': '输出根目录',
      'field.maxRounds': '核验轮次上限',
      'field.maxFiles': '每组文件数',
      'field.concurrency': '模型并发',
      'field.verifyConcurrency': '核验并发',
      'field.autoConcurrency': '自动调并发',
      'field.maxDicomFiles': 'DICOM 上限',
      'field.timeoutMs': '模型超时',
      'field.temperature': '温度',
      'field.vaultPassphrase': '映射库口令',
      'page.title': '医疗数据匿名化',
      'page.model': '模型：{model} · {endpoint}',
      'page.noModel': '未配置模型，只跑规则层',
      'page.settingsHint': '在 设置 → 医疗数据匿名化 中修改',
      'form.title': '新建批次',
      'form.input': '输入目录或文件',
      'form.inputPlaceholder': '/path/to/records 或 /path/to/note.txt',
      'form.browse': '浏览…',
      'form.output': '输出根目录',
      'form.start': '开始匿名化',
      'form.starting': '正在启动…',
      'form.inputRequired': '请先选择输入目录或文件。',
      'runs.title': '批次记录',
      'runs.refresh': '刷新',
      'runs.open': '打开输出位置',
      'runs.openHint': '打开另一台电脑拷来的（或本机未用过的）输出根目录：其中的批次加入列表，可以复核或继续处理',
      'runs.opened': '已打开 {root}：{runs} 个批次，其中待复核 {review} 个、可继续处理 {resumable} 个',
      'runs.empty': '还没有批次。',
      'runs.files': '文件',
      'runs.entities': '实体',
      'runs.unresolved': '待复核',
      'runs.time': '时间',
      'runs.status': '状态',
      'runs.input': '输入',
      'runs.file': '文件',
      'runs.rounds': '轮次',
      'detail.title': '批次详情',
      'detail.close': '收起',
      'detail.report': '报告',
      'detail.copy': '复制交付数据路径',
      'detail.copied': '已复制',
      'detail.loading': '加载中…',
      'detail.noReport': '批次尚未结束，报告将在完成后生成。',
      'detail.progress': '进行中：{file} · {step}{round}，已调用模型 {calls} 次',
      'detail.round': ' · 第 {round} 轮',
      'detail.files': '文件明细',
      'detail.noFiles': '暂无文件记录。',
      'detail.calls': '模型调用',
      'run.cancel': '取消批次',
      'run.cancelling': '正在取消…',
      'status.running': '运行中',
      'status.completed': '完成',
      'status.review': '待复核',
      'status.failed': '失败',
      'status.cancelled': '已取消',
      'status.interrupted': '已中断',
      'status.clean': '通过',
      'file.clean': '通过',
      'file.review': '待复核',
      'file.failed': '失败',
      'file.running': '处理中',
      'file.cancelled': '已取消',
      'error.title': '操作失败',
      'notice.cancelled': '已请求取消。',
      'ws.queue.group': '第 {from}–{to} 个文件',
      'ws.queue.waiting': '等待',
      'ws.title': '医疗数据匿名化处理流水线',
      'ws.subtitle': 'Medical Data De-identification Pipeline',
      'ws.idle': '空闲',
      'ws.stop': '■ 停止批次',
      'ws.feed': '数据输入',
      'ws.lineBusy': '正在处理…',
      'ws.line': '处理流程',
      'ws.conveyor': '文件队列',
      'ws.kActive': '处理中',
      'ws.kDone': '已完成',
      'ws.kIdle': '未开始',
      'ws.load': '{count} 个文件处理中',
      'ws.passed': '已完成',
      'ws.st.prescan': '预扫描',
      'ws.st.read': '解析·拆层',
      'ws.st.discover': '识别·替换',
      'ws.st.rules': '规则核验',
      'ws.st.blind': '独立盲审',
      'ws.st.repair': '复判修正',
      'ws.st.rescan': '批次复扫',
      'ws.st.dicom': 'DICOM',
      'ws.st.pack': '比对·打包',
      'ws.st.review': '人工复核',
      'ws.st.deliver': '交付',
      'ws.st.assess': '效果评估',
      'ws.sub.assess': 'K 匿名·Word 报告',
      'ws.as.line': 'A={a} {mark}',
      'ws.as.none': '无结构化数据',
      'ws.as.draft': '复核后重算',
      'ws.as.title': '匿名化效果评估',
      'ws.as.basis': 'K 匿名值结合使用场景与流通环境：A = K × S × E，A ≥ 1 达标。',
      'ws.as.pass': '达到匿名化要求',
      'ws.as.fail': '未达到匿名化要求',
      'ws.as.notComputed': '未计算：没有含准标识符列的结构化数据',
      'ws.as.k': 'K 匿名值',
      'ws.as.a': '匿名化程度 A',
      'ws.as.need': '需 K ≥ {k}',
      'ws.as.scene': '场景 S',
      'ws.as.env': '环境 E',
      'ws.as.level': '标识度',
      'ws.as.levelN': '{n} 级',
      'ws.as.levelNone': '未定级',
      'ws.as.datasets': '数据集',
      'ws.as.drop': '影响最大：「{column}」，去掉或泛化后 K = {k}',
      'ws.as.unstructured': '{n} 个自由文本文件未计算 K 值',
      'ws.as.tooLarge': '{n} 个文件过大，未计算 K 值',
      'ws.as.draftNote': '有待复核项：当前是复核前的初稿，复核全部完成后按最终数据重新评估并更新报告。',
      'ws.as.open': '打开 Word 报告',
      'ws.as.reveal': '在访达中显示',
      'ws.as.regen': '重新生成',
      'ws.as.signNote': 'Word 报告的第四至七章（不能复原、对抗性测试、综合结论、签署）需由独立的评价/批准责任人填写签署。',
      'ws.as.alert': '匿名化程度 A = {a}，未达到要求（K = {k}，需 ≥ {need}）',
      'ws.as.alertSub': '标识度 {level}；点击查看效果评估',
      'ws.sub.prescan': '解压·路径匿名',
      'ws.sub.read': '解码·切分·画像',
      'ws.sub.discover': '规则 + 识别模型',
      'ws.sub.rules': '复扫·原值·结构',
      'ws.sub.blind': '核验模型',
      'ws.sub.repair': '识别模型复判',
      'ws.sub.rescan': '跨文件一致',
      'ws.sub.dicom': '元数据·UID·日期',
      'ws.sub.pack': '比对记录·打包',
      'ws.sub.review': '分歧·无法检查',
      'ws.sub.deliver': '输出根目录',
      'ws.byType': '标识符替换（按类型）',
      'ws.quality': '核验结果',
      'ws.station': '环节',
      'ws.batch': '批次',
      'ws.tab.parts': '文件',
      'wd.tab.line': '流水线',
      'wd.tab.review': '复核',
      'wd.tab.runs': '记录',
      'wd.live': '实时',
      'wd.bFiles': '完成',
      'wd.bRate': '速率',
      'wd.bEta': '预计剩余',
      'wd.bPerFile': '平均每份',
      'wd.bPerFileHint': '总用时 ÷ 已完成文件数',
      'wd.bDone': '文件',
      'wd.bData': '数据量',
      'wd.bIds': '标识符',
      'wd.bReplaced': '替换次数',
      'wd.bFailed': '失败文件',
      'wd.median': '中位',
      'wd.recent': '最近完成 · 共 {n}',
      'wd.recentCols': '替换 · 用时',
      'wd.decided': '已决定 {n} / {total}',
      'wd.loading': '加载中…',
      'wd.dCalls': '本环节的模型调用',
      'wd.dOk': '成功',
      'wd.dCached': '复用',
      'wd.dFailed': '失败',
      'wd.dTimes': '次',
      'wd.dLatency': '每次调用耗时',
      'wd.dInput': '每次输入 token',
      'wd.dTypes': '文件类型',
      'wd.dSkipped': '跳过的文件',
      'wd.dOverLimit': '超出大小',
      'wd.dZipFailed': '压缩包失败',
      'wd.dNone': '无',
      'wd.dRenamed': '有 {n} 个文件名或目录名含标识符，已在输出中替换。',
      'wd.dCoverage': '内容覆盖（按字节）',
      'wd.dPlain': '直接可读',
      'wd.dDecoded': '解码内层',
      'wd.dOpaque': '无法解码',
      'wd.dStructure': '结构与标记',
      'wd.dSizes': '文件大小分布',
      'wd.dFindings': '核验发现（按原因）',
      'wd.dReviewWhy': '待复核原因',
      'wd.dJudge': '需你判断',
      'wd.dBulk': '可批量处理',
      'wd.dRounds': '当前在各轮的文件',
      'wd.dRound': '第 {n} 轮',
      'wd.dFileRounds': '文件用了几轮',
      'wd.dOutcome': '文件结果',
      'wd.dFileTime': '每个文件耗时',
      'wd.dChunks': '共 {n} 组，{files} 个文件；跨组复扫用整批字典再查一遍。',
      'wd.dSlow': '最慢的文件',
      'wd.switchHint': '切换批次：查看、删除历史批次',
      'wd.newRun': '新批次',
      'wd.newRunCap': '新批次',
      'wd.clickStation': '点环节看详情',
      'wd.kReview': '待复核',
      'wd.loop': '确认的问题回到规则核验 · 最多 {rounds} 轮',
      'wd.inflight': '正在处理',
      'wd.inflightMore': '另 {n} 个',
      'wd.empty': '还没有批次。点右上角「＋ 新批次」选择数据开始。',
      'wd.strip': '文件带 · 每格 1 个文件',
      'wd.stripGroup': '文件带 · 每格约 {n} 个文件',
      'wd.overview': '批次概览',
      'wd.aImages': '图片 {n} 张待处理',
      'wd.aImagesRead': '可用模型识别类别，按建议批量处理',
      'wd.aImagesBulk': '可在复核页批量移除或保留',
      'wd.dImages': '嵌入图片 · {n}',
      'wd.dImagesRead': '模型已识别',
      'wd.dImagesDone': '已处理',
      'wd.dImagesNone': '还没识别：在复核页点「用模型识别」，或下次批次结束后自动识别。',
      'wd.dImagesOpen': '查看待处理的 {n} 张图片',
      'wd.imgLine': '图片',
      'wd.imgSeen': '已识别',
      'wd.imgDone': '已处理',
      'wd.imgLineHint': '待复核的嵌入图片：总数、模型已识别、建议移除、已处理',
      'wd.version': '版本',
      'wd.runsShort': '记录',
      'wd.peakAt': '峰值 {pct}%',
      'wd.rss': '进程常驻',
      'wd.rssPeak': '峰值 {gb}G',
      'wd.peakWord': '峰值',
      'wd.rssHint': '插件进程实际占用的物理内存（RSS），含堆外的缓冲区；堆内存只是其中一部分。',
      'wd.secLoad': '送审用量',
      'wd.secModels': '模型表现',
      'wd.secConc': '并发调度',
      'wd.secCross': '交叉核验',
      'wd.models': '模型',
      'wd.backOverview': '概览',
      'wd.progress': '运行进度',
      'wd.results': '处理结果',
      'wd.resources': '资源占用',
      'wd.alerts': '待办告警',
      'wd.aMore': '还有 {n} 条',
      'ws.md.lines': '{n} 行',
      'ws.md.toc': '目录',
      'wd.aLess': '收起',
      'wd.perMin': '件/分',
      'wd.min': 'min',
      'wd.bytes': '字节',
      'wd.resScope': '本机',
      'wd.heap': '堆内存',
      'wd.disk': '磁盘',
      'wd.diskFree': '剩 {gb}G',
      'wd.diskHint': '输出根目录所在磁盘的剩余空间（每 10 秒刷新）。磁盘写满会让批次失败。',
      'wd.kvDetect': '识别 KV',
      'wd.kvVerify': '核验 KV',
      'wd.srvWait': '排 {n}',
      'wd.chunks': '共 {n} 组',
      'wd.reviewLine': '{files} 文件 · {items} 项',
      'wd.atStation': '在此 {n}',
      'wd.reqQueue': '请求排队 {n}',
      'wd.state.active': '运行中',
      'wd.state.done': '已完成',
      'wd.state.idle': '未开始',
      'wd.state.warn': '待处理',
      'wd.kPassed': '已通过',
      'wd.kHere': '在此环节',
      'wd.kQueue': '请求排队',
      'wd.kNote': '计数',
      'wd.aFailed': '批次失败',
      'wd.aDisk': '磁盘只剩 {gb} GB',
      'wd.aDiskSub': '空间写满会让批次失败，请清理旧批次记录或更换输出目录',
      'wd.aMem': '堆内存已用 {pct}%',
      'wd.aMemSub': '超过 70% 时暂停接新文件；可调小每组文件数',
      'wd.aJudge': '需你判断 {n} 项',
      'wd.aSuspicious': '可疑替换 {n} 项',
      'wd.aSuspiciousSub': '被当成人名替换、但不像人名的值，点此查看并整批还原',
      'wd.aOpaque': '待复核 {n} 项',
      'wd.aReviewSub': '点此打开比对与复核',
      'wd.aModelFail': '{role}失败率 {pct}%',
      'wd.aModelFailSub': '已自动拆小重试 {n} 次；持续偏高可换模型或调小并发',
      'wd.aNotes': '{n} 条提示',
      'wd.aResume': '上次批次未完成，可续跑',
      'wd.aNone': '一切正常',
      'wd.aIdle': '空闲',
      'ws.tab.log': '日志',
      'ws.tab.warn': '提示',
      'ws.tab.report': '报告',
      'ws.noRun': '还没有批次。在左侧选择输入数据后开始。',
      'ws.logEmpty': '批次运行时，这里实时记录每个文件经过的处理环节。',
      'ws.noWarn': '没有提示。',
      'ws.monitor': '运行监控',
      'ws.m.progress': '完成',
      'ws.m.elapsed': '用时',
      'ws.m.rate': '处理速率 文件/分',
      'ws.m.entities': '替换次数',
      'ws.m.entitiesHint': '本批实际替换了多少处；同一个原值出现多次按多次计',
      'ws.m.distinct': '发现标识符',
      'ws.m.distinctHint': '本批发现的不同原值个数（去重）；同一个人出现多次只算 1 个，之前批次处理过的也计入',
      'ws.m.calls': '模型调用',
      'ws.m.tokens': 'Token 消耗',
      'ws.m.tokensHint': '模型端点返回的 token 用量合计（输入 + 输出）',
      'ws.m.noUsage': '端点未返回',
      'ws.m.review': '待复核',
      'ws.m.failed': '失败文件',
      'ws.m.mappings': '新增映射',
      'ws.m.mappingsHint': '本批次新写入映射库的「原值 → 假名」条数；之前批次已有的不计',
      'ws.m.chunks': '分组',
      'ws.m.chunksHint': '文件较多时本批次自动拆成的组数',
      'ws.m.groupResult': '处理结果',
      'ws.m.groupTech': '模型负载',
      'ws.m.memoryPeak': '堆内存峰值',
      'ws.model': '识别',
      'ws.modelShared': '识别·核验',
      'ws.rulesOnly': '仅规则',
      'ws.online': '在线',
      'ws.dotRetry': '点击重新检测',
      'ws.params': '处理参数',
      'ws.locked': '锁定',
      'ws.p.concurrency': '模型并发',
      'ws.p.maxFiles': '每组文件数',
      'ws.p.timeout': '模型超时（秒）',
      'ws.p.temperature': '温度',
      'ws.p.noThinking': '关闭思考模式',
      'ws.p.quasi': '处理准标识符（日期/年龄/性别）',
      'ws.paramsSave': '保存参数',
      'ws.paramsSaved': '参数已保存，下一批次生效。',
      'ws.paramsLocked': '批次运行中，参数已锁定。',
      'ws.paramsHint': '保存为默认值，下一批次生效',
      'ws.unitFiles': '文件',
      'run.autoConcurrency': '自动调整并发（按吞吐量自动加减）',
      'run.startPrefix': '起始',
      'run.autoConcurrencyHint': '开启后，上面的并发只是起始值：每 30 秒按各模型的吞吐量调整一次。名额全满且有排队时加一半；加了吞吐涨不到 5% 就退回，并把那一档记为上限（10 分钟后再试）；服务器内部排队、KV 缓存将满或出现超时、连接错误时降低。最多 64。',
      'ws.ps.auto': ' · 自动',
      'ws.m.cThr': '吞吐',
      'ws.m.cThrOut': '输出',
      'ws.m.cPeakShort': '峰值',
      'ws.m.cHint': '实线与面积：实际在途请求；虚线阶梯：并发上限（自动调并发会改它）；紫线：吞吐（每秒完成的输入 + 输出 token，30 秒窗口，右侧刻度）；轴下：插件内排队。',
      'ws.m.lgAct': '在途',
      'ws.m.lgLim': '上限',
      'ws.m.lgThr': '吞吐',
      'ws.m.lgQ': '排队',
      'ws.m.cUp': '↑ 满载，加并发',
      'ws.m.cFlat': '↩ 吞吐不升，退回',
      'ws.m.cServer': '↓ 服务器满，试降',
      'ws.m.cBack': '↑ 降后吞吐下降，回升',
      'ws.m.cErrors': '↓ 超时或连接错误',
      'ws.m.cHold': '保持',
      'ws.m.cLimit': '并发',
      'ws.m.cCeil': '上限',
      'ws.m.cFixed': '固定并发 {n}',
      'ws.m.cNow': '在途 {a} · 排队 {q}',
      'ws.m.cPeak': '峰值 在途 {a} · 排队 {q}',
      'ws.m.aTag': '自动',
      'ws.m.aPath': '{path}，{reason}',
      'ws.m.aHold': '保持 {n}（名额未满或数据不足，暂不调整）',
      'ws.m.aCeil': '；上限 {n}',
      'ws.m.aUp': '满载，加并发',
      'ws.m.aFlat': '吞吐不再上升，退回',
      'ws.m.aServer': '服务器排队或 KV 将满，试降一档',
      'ws.m.aBack': '降低后吞吐下降，回升',
      'ws.m.aErrors': '出现超时或连接错误，降低',
      'ws.m.aThr': '吞吐 {n} tok/s',
      'ws.m.aHint': '自动调并发：每 30 秒看一次吞吐（每秒完成的输入 + 输出 token），只在名额跑满的窗口下结论；加并发吞吐涨 5% 才保留，服务器满时试降一档、吞吐不变才保留，出错降低。悬停看调整记录。',
      'run.concurrencyDetect': '识别并发',
      'run.concurrencyVerify': '核验并发',
      'ws.ps.concurrency2': '并发 {d}/{v}',
      'ws.m.thru': '吞吐 次/分',
      'ws.m.thruHint': '每分钟完成的调用数（运行中为最近约 30 秒，结束后为全程平均）。提高并发后这个数还在涨，说明服务器还有余力；不涨了就是到顶。',
      'ws.m.thruNow': '最近 30 秒：{calls} 次/分，输出 {out} tok/s',
      'ws.m.thruAll': '全程：{calls} 次/分，输出 {out} tok/s；30 秒峰值 {peak} 次/分',
      'ws.m.srvLoad': '服务器 运行/排队',
      'ws.m.srvKv': '服务器 KV',
      'ws.m.srvNa': '不可读',
      'ws.m.srvTag': '服务器',
      'ws.m.srvLine': '在跑 {running} · 排队 {waiting} · KV {kv}% · 生成 {gen} tok/s（整台）',
      'ws.m.srvPeakLine': '峰值 在跑 {running} · 排队 {waiting} · KV {kv}%（整台）',
      'ws.m.lgSrvQ': '服务器排队',
      'ws.m.cRecent': '近 30 分钟',
      'ws.m.cAll': '全程 {span}',
      'ws.m.cNowTick': '现在',
      'ws.m.cEndTick': '结束',
      'ws.m.cLimOffHint': '纵轴按在途请求的高峰定；并发上限 {n} 远高于它，画在顶边，不按比例',
      'ws.m.lgSrvQHint': '推理服务器自己的排队（vLLM /metrics，整台服务器），画在轴下方与插件排队对照；为 0 时贴着轴线。读不到服务器指标或旧批次没有记录时不画。',
      'ws.m.srvHint': '推理服务器自己的指标（vLLM /metrics，含其他客户端的请求）：运行 = 服务器正在计算的请求数，排队 = 服务器内部等待的请求数，KV = KV 缓存占用。结束后显示峰值。',
      'ws.m.srvNaHint': '读取不到服务器的 /metrics（不是 vLLM、未开放或需要认证），只能参考插件这边的数字。',
      'ws.m.srvNow': '当前：运行 {running} · 排队 {waiting} · KV {kv}% · 服务器生成 {gen} tok/s',
      'ws.m.srvPeak': '本批峰值：运行 {running} · 排队 {waiting} · KV {kv}%',
      'ws.m.verdictHint': '按最近约 1 分钟的数据判断：插件这边的名额是否用满，以及服务器是否已经排队或 KV 缓存接近满载。',
      'ws.m.vIdle': '名额只在 {pct}% 的时间用满，瓶颈不在并发（在读取拆层、另一模型或文件供给），加并发无用',
      'ws.m.vFull': '服务器已饱和（平均排队 {waiting} · KV 峰值 {kv}%），再加并发只会排队，可维持或略降',
      'ws.m.vUp': '名额用满，服务器仍有余量（运行 {running} · 无排队 · KV {kv}%），可试 {next} 并观察吞吐是否上升',
      'ws.m.vTry': '名额用满且有排队，读不到服务器指标；可试 {next}，吞吐上升就保留，不升或耗时翻倍就退回',
      'ws.m.vTryLite': '名额基本用满，读不到服务器指标；可试 {next}，看吞吐是否上升',
      'ws.tab.cross': '交叉核验',
      'ws.xt.none': '该批次没有交叉核验明细（新版本之前运行的批次，或没有独立盲审）。',
      'ws.xt.empty': '没有符合条件的记录。',
      'ws.xt.all': '全部',
      'ws.xt.byType': '按类型',
      'ws.xt.where': '文件 · 字段',
      'ws.xt.type': '类型',
      'ws.xt.text': '可疑文字（上下文）',
      'ws.xt.reason': '核验理由',
      'ws.xt.judge': '复判理由',
      'ws.xt.outcome': '去向',
      'ws.xt.verdict': '人工裁定',
      'ws.xt.vVerifier': '核验对',
      'ws.xt.vDetector': '识别对',
      'ws.xt.vPending': '待裁定',
      'ws.xt.more': '共 {n} 条，只显示前 2000 条',
      'ws.xt.detail': '明细',
      'ws.x.pending': '进行中',
      'ws.feedParams': '数据输入',
      'ws.paramsShort': '处理参数',
      'ws.ps.rounds': '轮次 {n}',
      'ws.ps.concurrency': '并发 {n}',
      'ws.ps.chunk': '每组 {n}',
      'ws.ps.temp': '温度 {n}',
      'ws.ps.noThink': '思考关',
      'ws.ps.think': '思考开',
      'ws.ps.quasi': '准标识符',
      'ws.ps.noQuasi': '准标识符关',
      'ws.paramsReset': '恢复默认',
      'ws.paramsResetHint': '恢复为已保存的默认值',
      'ws.paramsDefault': '设为默认',
      'ws.paramsDefaultHint': '保存为默认值，以后的批次（含 Agent 与 /anonymize）都用这些值',
      'ws.paramsBatchOnly': '橙色项与默认值不同，只用于下一批；点「设为默认」才会保存。',
      'ws.paramsHint2': '这里的值用于下一批。',
      'ws.x.title': '交叉核验',
      'ws.x.reported': '进入复判',
      'ws.x.calls': '{flagged}/{calls} 次调用有报出',
      'ws.x.reportedHint': '通过规则过滤、能在原文中定位、交给识别模型复判的条目数。按次数计，不去重。',
      'ws.x.items': '报出条目',
      'ws.x.itemsHint': '核验模型盲审报出的全部条目（按次数计，不去重）= 规则过滤 + 无法定位 + 进入复判。',
      'ws.x.callsLine': '盲审调用 {calls} · 有报出 {flagged} 次',
      'ws.x.filtered': '规则过滤',
      'ws.x.filteredHint': '插件规则直接丢弃、不交给识别模型复判的条目：格式不符（如位数不对）、假名片段（报的是已替换假名的一部分）、无效条目（空或类型不认识）、白名单/保留。',
      'ws.x.f.format': '格式不符',
      'ws.x.f.pseudonym': '假名片段',
      'ws.x.f.invalid': '无效',
      'ws.x.f.allowed': '白名单/保留',
      'ws.x.unlocated': '无法定位',
      'ws.x.unlocatedHint': '报出的文字在原文中找不到确切位置，无法自动处理，直接转人工复核。',
      'ws.x.toHuman': '→ 人工',
      'ws.x.head': '盲审 {calls} 次 · {flagged} 次有报出 · {items} 条',
      'ws.x.short.filtered': '过滤',
      'ws.x.short.unlocated': '无法定位',
      'ws.x.short.reported': '复判',
      'ws.x.rates': '一致 {agree}% · 分歧 {dispute}%',
      'ws.x.fewRates': '复判 {n} 条，样本少不计比例',
      'ws.x.noRates': '一致率 —',
      'ws.x.inflight': '复判中',
      'ws.x.fewSamples': '样本少',
      'ws.x.fewHint': '已复判不足 5 条，比例没有参考意义。',
      'ws.x.confirmed': '确认',
      'ws.x.dismissed': '误报',
      'ws.x.disputed': '分歧',
      'ws.x.unjudged': '未复判',
      'ws.x.splitHint': '盲审报出的每一项最后的去向：确认 = 识别模型复判为标识符并补替换；误报 = 复判为不是，保留原文；分歧 = 误报后核验又报出，转人工；未复判 = 最后一轮报出或过短，直接转人工。四项之和 = 进入复判。',
      'ws.x.agree': '一致率',
      'ws.x.agreeShort': '一致 {pct}%',
      'ws.x.agreeHint': '确认 ÷（确认 + 误报 + 分歧）：识别模型同意核验模型判断的比例。',
      'ws.x.disputeRate': '分歧率 {pct}%',
      'ws.x.human': '人工裁定',
      'ws.x.humanVal': '核验对 {v} · 识别对 {d}',
      'ws.x.humanHint': '分歧项和未复判项的人工处理：替换为假名 = 核验对；不是标识符 / 确认保留 = 识别对。',
      'ws.x.pending': '待裁定 {n} →',
      'ws.x.none': '本批次没有盲审数据。',
      'ws.x.waiting': '采集中…',
      'ws.x.shared': '未配置独立核验模型，盲审由识别模型兼任，一致性参考意义有限。',
      'ws.calls.r.bad-shape': '格式不符',
      'ws.calls.retries': '重试',
      'ws.calls.dropped': '丢弃条目',
      'ws.calls.retryHint': '这次调用内部重试了 {n} 次（输出不是 JSON / 格式不符 / 网络或 5xx 错误）',
      'ws.calls.dropHint': '回复中有 {n} 条被丢弃：格式不对、类型不在允许范围、或原文在段落中找不到',
      'ws.calls.retrySumHint': '调用内部的重试次数合计',
      'ws.calls.dropSumHint': '回复中被丢弃的条目合计',
      'ws.m.failRate': '失败率',
      'ws.m.failHint': '失败的调用 ÷ 调用次数（已取消的不计）。↻ 为调用内部的重试次数。失败的段落会拆分重发，仍失败的转人工复核。',
      'ws.m.failNone': '没有失败',
      'ws.m.retryLine': '内部重试 {n} 次',
      'ws.rv.code.model-unchecked': '未经模型检查',
      'ws.m.outPer': '输出 / 次',
      'ws.m.perCall': '每次 输出/耗时',
      'ws.m.outPerHint': '每次调用平均输出多少 token。模型生成文字比读入慢得多，输出越多，单次耗时越长。',
      'ws.m.msPer': '耗时 / 次',
      'ws.m.msPerHint': '每次调用平均耗时（从拿到名额开始，不含排队）。',
      'ws.spark.title': '速率 件/分',
      'ws.spark.nowShort': '当前',
      'ws.spark.avgShort': '平均 {rate}',
      'ws.spark.peakShort': '峰值 {rate}',
      'ws.spark.tip': '处理速率（文件/分）。全程平均 {avg}（每个文件约 {secs} 秒）；峰值 {peak}（30 秒内的最高值）。虚线为全程平均。',
      'ws.m.peakHint': '本批次的峰值：进行中 / 上限，+N 为排队峰值',
      'ws.m.busyIdle': '批次运行时显示',
      'ws.m.busyCollect': '正在采样…',
      'ws.m.inflightTag': '进行',
      'ws.m.queueTag': '排队',
      'ws.m.busyAxis': '横轴以上：进行中的请求，各模型按自己的并发上限缩放（虚线 = 名额全满）；横轴以下：插件内排队（峰值 {max}）。覆盖最近约 {minutes} 分钟。',
      'ws.m.queueChart': '插件内排队',
      'ws.m.queuePeak': '排队峰值 {max}',
      'ws.m.queueMax': '峰值 {max} · 当前 {now}',
      'ws.m.splitHint': '段落去向（按段落计）：发给模型 {sent} · 复用缓存 {replayed} · 免送 {skipped}。免送是本批其他文件或上一轮已经问过的相同内容。',
      'ws.m.segSent': '发送','ws.m.segReplayed': '复用','ws.m.segSkipped': '免送',
      'ws.m.segCount': '{label} {n} · {pct}',
      'ws.m.cellCalls': '调用','ws.m.cellReplayed': '复用','ws.m.cellTokens': 'Token',
      'ws.m.ctxDist': '上下文分布',
      'ws.m.ctxDistHint': '单次调用上下文长度的分布：<0.5k、0.5–1k、1–2k、2–4k、4–8k、8–16k、≥16k（红色为 8k 以上）。悬停可看各档次数。',
      'ws.m.busy': '请求占用',
      'ws.m.busyHint': '插件这边的统计：每个模型同时发出、尚未返回的请求数（进行中），以及在插件内等待名额的请求数（排队）。上限是「模型并发」设置。它反映插件给模型派了多少活，不代表端点上模型的真实负载，端点可能同时服务其他客户端。',
      'ws.m.busyLimit': '虚线下：进行中（上限 {limit}）· 虚线上：插件内排队',
      'ws.m.busySpan': '最近约 {minutes} 分钟',
      'ws.overview': '运行概况',
      'ws.expand': '展开',
      'ws.collapse': '收起',
      'ws.m.speed': '处理速度 tok/s',
      'ws.m.speedHint': '该模型每次调用的输入 + 输出 token 之和 ÷ 调用耗时之和（不含排队）。',
      'ws.m.speedSplit': '拆分估算：提示处理（预填充）约 {prompt} tok/s · 生成（解码）约 {gen} tok/s。提示处理慢可提高模型并发或开启前缀缓存；生成慢才需要换更快的模型。',
      'ws.m.speedFew': '拆分估算（提示处理 / 生成）需要至少 30 次调用。',
      'ws.tab.advice': '改进',
      'ws.adv.paramsTitle': '参数调整（下一批生效）',
      'ws.m.mReq': '占用 / 排队',
      'ws.m.mCalls': '调用',
      'ws.m.mTokens': 'Token',
      'ws.m.ctxAvg': '平均上下文',
      'ws.m.ctx': '上下文 均/最大',
      'ws.m.fitHint2': '按该模型的全部调用拟合「耗时 = 固定开销 + 输入 token ÷ 提示处理速度 + 输出 token ÷ 生成速度」得到的估算值，至少 30 次调用后显示。生成即解码速度，提示处理即预填充速度。',
      'ws.m.ctxMax': '最大上下文',
      'ws.m.ctxHint': '单次调用的上下文长度 = 输入 token + 输出 token（按端点返回的用量）。前一个是平均值，反映负载和速度；后一个是最大值，接近模型的上下文窗口时有被截断的风险。',
      'ws.m.callsHint': '真正发给模型的请求数（识别、盲审、复判修正、字段画像），复用缓存的不计',
      'ws.m.req': '模型请求',
      'ws.m.reqDetect': '识别请求',
      'ws.m.reqVerify': '核验请求',
      'ws.m.queued': '排队',
      'ws.m.reqHint': '插件侧统计：进行中 / 上限（模型并发），+N 为在插件内排队等名额的请求。进行中低于上限且没有排队，说明插件这边有空闲名额；不代表端点上模型的真实负载。',
      'ws.queued': '排队 {count}',
      'ws.resumedFrom': '↻ 续跑自 …{id}',
      'ws.resumes': '↻ 已继续处理 {n} 次',
      'ws.resumesHint': '用时、模型调用和 token 为各次累计；本次开始于 {at}',
      'ws.resumedBy': '已由 …{id} 续跑',
      'ws.m.replayed': '复用调用',
      'ws.m.memo': '免送段落',
      'ws.m.memoHint': '本批次其他文件（或上一轮）已经问过模型的相同文本：识别结果直接沿用，盲审已通过的不再送审。按段落 / 数值计数，只在内存中保留。',
      'ws.m.replayedHint': '与中断前完全相同的模型请求直接复用缓存的结果，不再调用模型；已处理过的文件会快速过一遍，从中断处起才真正调用模型。同一批次内重复的请求也会复用。',
      'ws.blindSame': '⚠ 与识别模型相同',
      'ws.blindSameHint': '核验模型与识别模型同为 {model}，盲区相同，独立性有限。点击打开设置。',
      'ws.cmp.only': '只看改动',
      'ws.cmp.noHint': '段号：这一段在文件中的位置（文本文件即行号）',
      'ws.cmp.jumpTo': '跳到',
      'ws.cmp.jumpHint': '输入 # 列的号码，回车跳到该行（切换到「全部」视图）',
      'ws.cmp.jumpMissing': '没有第 {n} 行。',
      'ws.cmp.jumpCapped': '第 {n} 行不在比对记录里：文件过大，只记录了前 {shown} 段。',
      'ws.cmp.earlier': '↑ 显示前面的行（前面还有 {n} 行）',
      'ws.pv.removed': '已移除，交付数据中没有这张图片了。',
      'ws.pv.none': '交付数据中读不到这部分内容的图片。',
      'ws.pv.zoom': '点击放大，再点关闭',
      'ws.pv.alt': '待复核图片 {n}',
      'ws.pv.skipped': '另有 {n} 项不是可显示的图片（或超过 4 MB）',
      'ws.cmp.mode.opaque': '图片等',
      'ws.rv.opaqueUnlocated': '无法检查的内容（图片等）· 表格中定位不到的 {n} 项',
      'rules.imageCheck': '用模型识别「无法检查的内容」里的图片（签名、印章、图表等）',
      'rules.imageCheckHint': '开启后，复核页可以把待复核的图片发给识别模型，判断类别、读出图中文字，并给出移除或保留的建议；不会自动处理。图片会发送到你配置的模型端点，需要模型支持图片输入。',
      'ws.vis.run': '用模型识别 {n} 项图片',
      'ws.vis.runRest': '识别其余 {n} 项图片',
      'ws.vis.runHint': '把图片发给识别模型，判断类别并给出建议（相同图片只发一次）',
      'ws.vis.offHint': '未开启：设置 → 匿名化规则 → 用模型识别图片',
      'ws.vis.busyHint': '有批次正在运行，模型被占用',
      'ws.vis.running': '模型识别中 {done} / {total}',
      'ws.vis.removeSuggested': '移除建议移除的（{n}）',
      'ws.vis.keepSuggested': '保留建议保留的（{n}）',
      'ws.vis.removeHint': '模型判断为签名、印章、人脸、证件，或图中文字含身份信息的图片',
      'ws.vis.keepHint': '模型判断为图表、徽标、空白或检查图像，且图中文字不含身份信息；保留前建议看一眼缩略图',
      'ws.vis.failed': '识别失败',
      'ws.vis.rules': '图中文字含：{types}',
      'ws.vis.s.remove': '建议移除',
      'ws.vis.s.keep': '建议保留',
      'ws.vis.s.unknown': '需人工判断',
      'ws.vis.cat.signature': '手写签名',
      'ws.vis.cat.seal': '印章',
      'ws.vis.cat.face': '人脸 / 证件照',
      'ws.vis.cat.id_document': '证件',
      'ws.vis.cat.scanned_text': '扫描文字',
      'ws.vis.cat.medical_image': '检查图像',
      'ws.vis.cat.chart': '图表',
      'ws.vis.cat.logo': '徽标',
      'ws.vis.cat.blank': '空白',
      'ws.vis.cat.other': '其他',
      'ws.lg.del': '原文',
      'ws.lg.ins': '假名',
      'ws.lg.flag': '待复核',
      'ws.lg.sus': '长数字·请抽查',
      'ws.cmp.nextJudge': '下一处待判断',
      'ws.cmp.scope.file': '本文件',
      'ws.cmp.scope.batch': '全批次',
      'ws.cmp.scopeHint': '右侧按钮作用于本文件还是整个批次',
      'ws.cmp.noImagesHere': '这份文件没有图片等内容；右侧可选「全批次」处理其他文件的。',
      'ws.op.verifier': '核验',
      'ws.op.detector': '识别复判',
      'ws.op.outcome': '本轮结论',
      'ws.op.detectorFirst': '识别',
      'ws.op.why': '转人工原因',
      'ws.op.mangledToken': '把编码中间一段判为{label}号，换成 {token}',
      'ws.op.mangledValue': '把数字 / 日期的一部分换成了假名',
      'ws.op.mangledOut': '只换了一半，转人工',
      'ws.op.staleOut': '已随另一项还原，无需再改',
      'ws.op.staleWhy': '你处理另一项相同的值时，这里已经一起还原，原文和结果一致；点“标记为已处理”即可。',
      'ws.op.stepReplace': '替换',
      'ws.op.roundUnknown': '这个批次没有记下是第几轮',
      'ws.op.roundSpan': '第 {from}–{to} 轮',
      'ws.op.roundSpanHint': '第 {from} 轮的程序检查发现，到第 {to} 轮（最后一轮）仍在',
      'ws.op.roundOnceHint': '第 {n} 轮的程序检查发现',
      'ws.op.roundLastHint': '第 {n} 轮（最后一轮）检查时仍在；之前的轮次是否已发现，这个批次没有记下',
      'ws.op.verifierSawPseudo': '未报出：它看到的已是假名，按规则不再报',
      'ws.op.byWrap': '（{by}）',
      'ws.op.by.rule': '规则命中',
      'ws.op.by.llm': '识别模型认出',
      'ws.op.by.verify': '核验报出后补换',
      'ws.op.by.batch': '批次复扫：其他文件里认出的同一值',
      'ws.op.by.header': '按字段名整列替换',
      'ws.op.stepCheck': '程序检查',
      'ws.op.toPerson': '转人工',
      'ws.op.readDid': '无法解读这串内容，判断不了里面有没有标识符',
      'ws.op.checkDid': '程序的「{check}」检查未通过（原因见上一行）',
      'ws.op.structureHow': '这是整份文件写出时的检查：内嵌的编码内容（如 base64 里的 XML）解码后以文字保存，写回后再读出来和处理后的内容对不上，交付文件里这个字段可能和比对表里显示的处理结果不一致。下游用不到这个字段，可点「仅本次保留」放行；要稳妥，在设置里关闭「解码后保存」（保留原编码）后重跑这几个文件。',
      'ws.op.mangledHow': '请判断这整串是否指向具体的人：不指向（如检查单号、设备编号、流水号）→ 还原原值；指向（如病历号、证件号）→ 整值替换为对应类型；拿不准 → 仅本次保留。',
      'ws.op.unlocated': '原文中定位不到，转人工',
      'ws.op.format': '程序格式校验未过（{why}），转人工',
      'ws.op.round': '第 {n} 轮',
      'ws.op.dismissed': '采纳识别，保留',
      'ws.op.disputed': '仍不一致，转人工',
      'ws.op.confirmed': '确认，已替换',
      'ws.op.unjudged': '未复判',
      'ws.pv.remove': '移除',
      'ws.pv.keepAll': '全部保留',
      'ws.pv.gone': '已移除 {n} 张',
      'ws.pv.keep': '保留',
      'ws.pv.apply': '按所选处理（移除 {remove} 张，保留 {keep} 张）',
      'ws.rv.split': '已移除 {removed} 张，保留 {kept} 张',
      'ws.cmp.rec': '第{n}条',
      'ws.cmp.recHint': '这份文件是多条记录的列表，这是第几条记录',
      'ws.cmp.mode.all': '全部',
      'ws.cmp.mode.changed': '只看改动',
      'ws.cmp.mode.judge': '待判断',
      'ws.cmp.expand': '展开全文',
      'ws.cmp.collapse': '收起',
      'ws.cmp.onlyHint': '只显示被替换过的段落和待复核的段落；取消勾选显示全部内容',
      'ws.stage1': '① 批次准备',
      'ws.stage2': '② 逐个文件 · 并行',
      'ws.stage3': '③ 批次收尾',
      'ws.stage4': '④ 交付',
      'ws.loopWait': '待回流',
      'ws.notNeeded': '未触发',
      'ws.noModel': '未配置模型',
      'ws.notDelivered': '未交付',
      'ws.reviewHeld': '暂扣 · {count} 项',
      'ws.awaitReview': '待复核完成',
      'ws.reviewed': '已复核',
      'ws.reviewNone': '无需复核',
      'ws.delivered': '已交付',
      'ws.blindShared': '⚠ 由识别模型兼任',
      'ws.blindHint': '核验模型：{model}。只看替换后的内容，不知道识别结果。',
      'ws.blindSharedHint': '未配置独立核验模型，盲审由识别模型兼任，不是独立判别。点击打开设置。',
      'ws.blindStats': '确认 {confirmed} · 误报 {dismissed} · 分歧 {disputed}',
      'ws.modelOf': '识别模型：{model}',
      'ws.dicomActive': '旁路 · DICOM 元数据处理中（不经模型）',
      'ws.dicomDone': '旁路 · DICOM {count} 个（只处理元数据，不经模型）',
      'ws.dicomIdle': '旁路 · DICOM（只处理元数据，不经模型）',
      'ws.cmp.rows.all': '全部内容',
      'ws.cmp.rows.changed': '只看改动',
      'ws.cmp.legend': '红：被替换的原文 · 绿：假名 · 橙：待复核 · 虚线下划线：保留的长数字，请抽查',
      'ws.cmp.legacy': '该批次只记录了改动处（0.8.1-dev.18 之前运行）。',
      'ws.cmp.empty': '该文件没有可比对的文字。',
      'ws.cmp.suspectHint': '未替换的长数字，抽查是否为证件号、电话或病历号',
      'rules.opaqueTitle': '无法检查的内容',
      'rules.opaqueHint': '图片、PDF、Word、二进制、无法解码的编码串、加密内容等无法转成文字检查，不会被当作「通过」。默认转人工复核：在复核完成前，批次的交付数据不会放到输出根目录的 output 文件夹。',
      'rules.opaqueLabel': '处理方式',
      'rules.opaqueLabelOther': '图片以外的内容（PDF、Word、二进制等）',
      'rules.removeImages': '直接去除图片（默认开启）',
      'rules.removeImagesHint': '病历里嵌入的图片（PNG、JPEG、GIF、BMP、TIFF）不进复核，直接用占位图替代。关掉后图片和其他无法检查的内容一样，按下面的处理方式办。',
      'rules.unwrapTitle': '编码内容的保存方式',
      'rules.unwrapHint': '字段里存成 base64、十六进制（包括里面的压缩内容、电子病历文档容器）的内容，匿名化后写成解开后的文字，交付数据可以直接读、直接检索。关掉则按原编码写回，与原系统格式一致。',
      'rules.unwrap': '解码后保存（默认开启）',
      'rules.opaqueReview': '转人工复核（默认，推荐）',
      'rules.opaqueRemove': '自动移除，用空白占位替代',
      'ws.rv.remove': '移除',
      'ws.rv.removeHint': '从交付数据中移除这部分内容（图片替换为空白占位）',
      'ws.rv.keepOpaque': '确认保留',
      'ws.rv.keepHint': '已人工确认其中不含个人信息，原样交付',
      'ws.rv.removed': '已移除',
      'ws.rv.bulkTitle': '{count} 项无法检查的内容（图片等）',
      'ws.rv.bulkHint': '程序读不了的内容（内嵌图片、二进制、无法解码的编码），通常是签名、印章、扫描件。移除 = 换成空占位；确认保留 = 原样交付，相当于担保其中没有身份信息。',
      'ws.mx.pseudoHint': '点击：认为是误报，还原为原文',
      'ws.mx.tip': '点结果列的假名可还原误报；在原文或结果列选中一段文字可补替换漏报。',
      'ws.mx.revertTitle': '误报还原：把这个假名还原为原文',
      'ws.mx.addTitle': '漏报补替换：把选中的文字替换为假名',
      'ws.mx.type': '类型',
      'ws.mx.scope.file': '本文件',
      'ws.mx.scope.batch': '全批次',
      'ws.mx.rememberAllow': '以后也不替换（加入「不匹配的值」）',
      'ws.mx.rememberAllowHint': '保存到设置，以后的批次不再把这个值当作标识符。',
      'ws.mx.rememberForce': '以后也替换（加入「总是替换的值」）',
      'ws.mx.rememberForceHint': '保存到设置，以后的批次不论出现在哪里都替换这个值。',
      'ws.mx.revertWarn': '还原后交付数据里会出现原文，请确认它确实不是身份信息。',
      'ws.mx.revertDo': '还原',
      'ws.mx.addDo': '替换为假名',
      'ws.mx.cancel': '取消',
      'ws.mx.reverted': '已把 {token} 还原为原文：{count} 处，{files} 个文件。',
      'ws.mx.added': '已替换为 {token}：{count} 处，{files} 个文件。',
      'ws.rv.judgeTitle': '需要你判断 {count} 项',
      'ws.rv.opaqueHead': '无法检查的内容（图片等） · 待处理 {n} / {total}',
      'ws.rv.fileRemove': '移除本文件全部',
      'ws.rv.fileKeep': '本文件全部保留',
      'ws.rv.judgeBadge': '需要你判断的项',
      'ws.rv.opaqueBadge': '无法检查的内容（图片等）',
      'ws.rv.bulkRemove': '全部移除（{count}）',
      'ws.rv.bulkKeep': '全部确认保留',
      'ws.rv.bulkDone': '已处理 {count} 项。',
      'ws.withheldTag': '暂扣',
      'ws.withheld': '有待复核项，交付数据暂不放到输出根目录的 output；处理完全部复核项后自动交付。',
      'ws.rv.code.opaque': '无法检查的内容',
      'ws.rv.code.opaque-token': '无法解读的编码串',
      'ws.rv.code.unreadable': '无法解读的长字符串',
      'ws.rv.code.zip-failed': '压缩包无法解压',
      'ws.rv.code.over-limit': '超出上限未处理',
      'ws.rv.code.opaque-check': '核查失败',
      'ws.cmp.title': '结果比对',
      'ws.cmp.open': '结果比对',
      'ws.cmp.openReview': '比对与复核 {count} 项',
      'ws.cmp.none': '该批次没有比对记录（0.8.1 之前运行的批次，或没有文本类文件）。',
      'ws.cmp.pick': '在左侧选择一个文件。',
      'ws.cmp.nochange': '该文件没有改动。',
      'ws.sus.head': '可疑替换 {n} 项：被当成人名替换、但不像人名的值',
      'ws.sus.hint': '这些值以“姓名 / 医生”替换，但没有常见姓氏开头或是临床用词（如“脉搏”“口服”），很可能是误判。默认全部勾选；如果里面有真名（少见姓氏），取消勾选后再点“还原勾选的项”。还原会把原文放回整个批次，并加入「不匹配的值」，以后不再替换。',
      'ws.sus.none': '这个批次没有可疑替换。',
      'ws.sus.all': '全选',
      'ws.sus.none2': '全不选',
      'ws.sus.revertChosen': '还原勾选的 {n} 项（全批次）',
      'ws.sus.progress': '正在还原：{done} / {total} 个文件',
      'ws.sus.done': '已还原 {n} 个假名，共 {count} 处{tail}',
      'ws.sus.failedTail': '；{n} 个文件处理失败',
      'ws.sus.more': '只列出了前 {shown} 项（共 {total} 项）；还原后会显示下一批。',
      'ws.cmp.f.suspicious': '可疑替换',
      'ws.cmp.f.suspiciousHint': '被当成人名替换、但不像人名的值（如“脉搏”“口服”），可勾选后整批还原',
      'ws.sus.original': '原文',
      'ws.sus.pseudonym': '替换成',
      'ws.sus.count': '替换处数',
      'ws.sus.files': '文件数',
      'ws.sus.revert': '全批次还原',
      'ws.sus.revertHint': '把这个假名在整个批次还原为原文，并加入「不匹配的值」',
      'ws.cmp.attrs': '解码字段逐段显示（含 XML 属性，{n} 行）',
      'ws.cmp.attrsHint': '默认每个解码字段（如 DCMT_CTT 里的病历）显示为一行解码后的全文；勾上后拆成一段段，包括元素的编号、路径等属性（如 @logicalidpath）',
      'ws.cmp.wholeTag': '解码后全文',
      'ws.cmp.wholeTagHint': '这个字段解码出来的病历正文（左：处理前；右：交付文件现在的内容），共 {n} 段；勾选上方「逐段显示」可看每一段和 XML 属性',
      'ws.cmp.whole': '整段对比',
      'ws.cmp.wholeOld': '看整段对比 →',
      'ws.cmp.wholeOldHint': '这一批的比对记录无法逐行对上这个解码字段，结果请在整段对比里看（直接读交付文件）',
      'ws.cmp.wholeHint': '把这个字段解码后的全部内容左右并排对比（左：处理前，右：交付文件现在的内容）',
      'ws.cmp.wholeTitle': '整段对比：{field}',
      'ws.cmp.wholeBefore': '处理前（解码后，{n} 段）',
      'ws.cmp.wholeAfter': '交付文件（解码后，{n} 段）',
      'ws.cmp.wholeAttrs': '包括 XML 属性',
      'ws.cmp.wholeClose': '关闭',
      'ws.cmp.misaligned': '注意：这份文件里「解码后保存」的字段（字段名后带 base64›…› 的行），比对表的「结果」列可能错位，显示的是同一段内容里别的片段，不是这一行的处理结果。交付数据本身没问题；这是旧版本生成比对表时的问题，这个批次的比对表无法重建，新批次已修复。判断这些行时请只看「原文」。',
      'ws.cmp.alsoHidden': '整字段的项每项只列出前 {shown} 行，另有 {n} 行同字段的值没有列出；切到「全部」可看完整。',
      'ws.cmp.judgeAbove': '待判断的项在表格里找不到对应的行，已列在上方；切到「全部」可以看整份文件。',
      'ws.cmp.judgeNone': '这份文件没有待判断的行；切到「全部」或「只看改动」查看。',
      'ws.cmp.field': '字段',
      'ws.cmp.before': '原文',
      'ws.cmp.after': '结果',
      'ws.cmp.more': '已显示 {shown} / {total} 处，显示更多',
      'ws.cmp.truncated': '文件过大，只记录了前 {shown} 段（共 {total} 段）。',
      'ws.cmp.stats': '改动 {changed} 处 · 共 {total} 段',
      'ws.cmp.prev': '上一份',
      'ws.cmp.next': '下一份',
      'ws.cmp.keys': '↑ ↓ 切换文件',
      'ws.cmp.f.all': '全部',
      'ws.cmp.f.changed': '有改动',
      'ws.cmp.f.review': '待复核',
      'ws.cmp.f.images': '图片',
      'ws.out.swap': '替',
      'ws.out.restore': '还',
      'ws.out.keep': '留',
      'ws.out.drop': '删',
      'ws.out.swapHint': '替换为假名 {n} 项（含并入相邻假名）',
      'ws.out.restoreHint': '还原原值 {n} 项（被误替换的编码恢复原样）',
      'ws.out.keepHint': '保留原文 {n} 项（不是标识符 / 仅本次保留 / 确认保留）',
      'ws.out.dropHint': '移除图片等 {n} 项',
      'ws.cmp.f.done': '已复核',
      'ws.cmp.f.doneHint': '所有复核项都已处理的文件；表格切到「已判断」，可以逐项检查处理结果。文件右侧：替＝替换为假名，还＝还原原值，留＝保留原文，删＝移除图片',
      'ws.cmp.f.reviewHint': '还有复核项没处理的文件',
      'ws.cmp.mode.judged': '已判断',
      'ws.rv.doneBadge': '已处理 {n} 项',
      'ws.cmp.f.imagesHint': '列出含图片等内容的文件（含已处理的）；还没处理完的也在「待复核」里',
      'ws.cmp.skipped.too-large': '文件超过 50 MB，未生成比对记录。',
      'ws.cmp.skipped.error': '生成比对记录时出错。',
      'ws.cmp.rowHint': '点击查看原文与结果比对',
      'ws.verifyModel': '核验',
      'ws.m.speedGen': '生成 tok/s',
      'ws.m.speedPrompt': '提示处理 tok/s',
      'ws.m.fitHint': '按 {n} 次调用拟合「耗时 = 固定开销 + 输入 token ÷ 提示处理速度 + 输出 token ÷ 生成速度」得到的估算值。生成速度即模型解码速度；并发时含排队影响，会偏低。',
      'ws.m.fitFew': '样本不足（{n} 次调用），至少 30 次且输入输出长度有差异时才能估算。',
      'ws.m.totalHint': '本批次全部输出 token ÷ 已用时间，含并发，表示整体吞吐。',
      'ws.calls.fit': '生成 {gen} tok/s · 提示处理 {prompt} tok/s',
      'ws.calls.io': '输入 / 输出',
      'ws.m.speedTotal': '合计输出 tok/s',
      'ws.m.memory': '堆内存',
      'ws.tab.review': '复核',
      'ws.rv.none': '本批次没有需要人工复核的项。',
      'ws.rv.running': '批次结束后列出需要人工复核的项。',
      'ws.rv.open': '待复核 {count} 项',
      'ws.rv.reviewed': '已于 {at} 完成复核',
      'ws.rv.total': '{files} 个文件 · {items} 项',
      'ws.rv.hint': '替换写回交付数据（含 zip 内文件）和复核副本；全部处理后批次转为「完成」',
      'ws.rv.allDone': '全部复核项已处理，批次已转为完成。',
      'ws.rv.copyPath': '复制副本路径',
      'ws.rv.replace': '替换为假名',
      'ws.rv.replaceWith': '替换为 {to}',
      'ws.rv.allow': '不是标识符（以后不再报）',
      'ws.rv.allowHint': '保留原文，并加入「不匹配的值」，以后不再识别',
      'ws.rv.accept': '仅本次保留',
      'ws.rv.acceptHint': '这一处保留原文；以后的批次遇到同样的值仍会照常识别和报出',
      'ws.rv.noText': '该项没有可定位的文字',
      'ws.rv.runningHint': '有批次正在运行，替换会写入映射库，请等它结束后再替换',
      'ws.rv.replaced': '已替换为 {to}（{count} 处）',
      'ws.rv.replacedAlready': '交付数据里已是 {to}，无需再改',
      'ws.rv.span': '整段替换为{type}',
      'ws.rv.spanHint': '要替换的整段：「{run}」\n替换后这整段只剩一个新的{type}假名（形如“{label}-XXXXXX”），映射库里记的是这段的完整原文。',
      'ws.rv.spanDone': '整段已替换为 {to}（{count} 处）',
      'ws.rv.spanWith': '已随同一整段替换为 {to}',
      'ws.rv.allowed': '已确认不是标识符，并加入不匹配的值',
      'ws.rv.accepted': '已确认保留',
      'ws.rv.ack': '已知晓',
      'ws.rv.ackHint': '这些文件没有处理，也不在交付数据中；确认你知道这件事（需要的话请另行处理）',
      'ws.rv.acked': '已知晓',
      'ws.rv.infoOnly': '仅列出，不需要处理',
      'ws.rv.batchHead': '未检查的内容 · 待确认 {n} / 共 {total} 项',
      'ws.rv.batchName': '整批：没有处理的内容',
      'ws.rv.batchSub': '不支持的文件、隐藏文件、DICOM 像素等',
      'ws.rv.batchBadge': '待确认「已知晓」的项数',
      'ws.rv.paths': '查看清单（{n} 个）',
      'ws.rv.pathsFiles': '查看所在文件（{n} 个）',
      'ws.rv.pathsMore': '还有 {n} 个未显示',
      'ws.rv.unreadWarn': '插件读不出这段内容，没有检查过。里面可能是病历正文、姓名等；确认保留就会原样交付。',
      'ws.rv.keepConfirmTitle': '确认原样交付没检查过的内容？',
      'ws.rv.keepConfirmOne': '这段{kind}插件读不出来，没有检查过，里面可能有病历正文、姓名等。确认保留后会原样交付。',
      'ws.rv.keepConfirmKind': '内容',
      'ws.rv.keepConfirmMany': '要保留的 {total} 项里有 {n} 项是插件读不出、没有检查过的内容（PDF、Word、二进制等），里面可能有病历正文、姓名等。确认保留后会原样交付。',
      'ws.rv.keepConfirmDo': '确认保留',
      'ws.rv.code.unsupported-files': '不支持的文件',
      'ws.rv.code.hidden-files': '隐藏文件',
      'ws.rv.code.linked-files': '快捷方式',
      'ws.rv.code.dicom-pixels': 'DICOM 像素未检查',
      'ws.rv.code.system-files': '系统文件',
      'ws.rv.code.skipped-field': '不处理的字段',
      'ws.rv.code.kept-identifiers': '保留的标识符',
      'ws.cmp.f.unchecked': '未检查',
      'ws.cmp.f.uncheckedHint': '没有检查过的内容：读不出的内容（PDF、Word、二进制、编码串等，图片除外）、没有处理的文件（不支持的格式、隐藏文件、快捷方式、系统文件）、DICOM 像素，以及按设置原样输出的字段和标识符类型',
      'ws.rv.rowsHere': '本文件这个字段共 {n} 行，一次处理',
      'ws.rv.whole': '整值替换为',
      'ws.rv.wholeHint': '这个值整体就是标识符：把整个原值换成一个假名（同一原值在哪里都是同一个假名），和这个字段其他行的处理一致',
      'ws.rv.wholeDone': '已整值替换为{type}假名（{count} 处）',
      'ws.rv.wholeWith': '已随同一个值的另一项整值替换为{type}假名',
      'ws.rv.habit': '这个字段的其他 {n} 行都整值替换成了{type}假名，建议同样处理',
      'ws.rv.habitHint': '结构化数据里同一个字段含义相同；只替换了一段的这几行，大多是规则把长编号里的一截误当成了电话、银行卡',
      'ws.rv.allField': '本批次这个字段的 {n} 项都这样处理',
      'ws.rv.allFieldHint': '对本批次所有文件里这个字段的「假名嵌入编码 / 数值被部分替换」项做同样的处理',
      'ws.rv.fieldDone': '字段 {field}：已处理 {n} 项',
      'ws.rv.fieldStarting': '字段 {field}：开始批量处理…',
      'ws.rv.fieldProgress': '字段 {field}：正在处理 {done} / {total}，约剩 {left}（处理完之前请不要刷新页面）',
      'ws.rv.leftMin': '{n} 分钟',
      'ws.rv.leftSec': '{n} 秒',
      'ws.rv.allFieldHintRead': '对本批次所有文件里这个字段的「无法解读的长字符串 / 编码串」项做同样的处理',
      'ws.rv.allFieldHintText': '对本批次所有文件里这个字段、同一类检查报出的待判断项做同样的处理（替换时每项按各自的类型）',
      'ws.rv.fieldPartly': '字段 {field}：已处理 {n} 项，{failed} 项没处理成（{first}），仍在待复核里',
      'ws.rv.allowFull': '「不匹配的值」最多 {max} 项，还有 {n} 个值没加进去，只在本批次保留；可在 设置 → 匿名化规则 里整理后再加',
      'ws.rv.unglue': '还原原值',
      'ws.rv.unglueHint': '这个值本身不是标识符（如记录号、编码），只是其中一段恰好和某个标识符相同而被替换了。把嵌在里面的假名换回原文，恢复完整的值；只改这些位置。',
      'ws.rv.unglued': '已还原 {count} 处',
      'ws.rv.ungluedWith': '同一个值已随另一项还原',
      'ws.rv.looseHead': '表格中找不到对应行的 {n} 项',
      'ws.rv.fileHead': '关于整份文件的 {n} 项（不对应表格里的某一行）',
      'ws.rv.staleValue': '这个字段的各行原文和结果已经一致，说明已随同一个值的另一项还原',
      'ws.rv.settle': '标记为已处理',
      'ws.rv.gluedToken': '{token} 嵌在更长的值里',
      'ws.rv.gluedValue': '数字 / 日期值被替换了一部分',
      'ws.rv.alsoHere': '同一问题（{code}），在上方第一处统一处理',
      'ws.rv.keepReadHint': '看过这些行的原文，是编码、记录号这类不含身份信息的值就保留；能看出姓名、证件号等，在那一行选中文字补替换',
      'ws.rv.unreadableHow': '怎么处理：看下面这几行的原文（只列出前几行，切到「全部」可看这个字段的所有长字符串）。是编码、记录号这类不含身份信息的值，点「确认保留」；能看出姓名、证件号等，在那一行选中文字补替换。',
      'ws.rv.alsoDone': '同一项（{code}）也改了这一行，结果见上方第一处',
      'ws.rv.absorb': '并入 {token}（删掉残留）',
      'ws.rv.absorbHint': '「{text}」紧挨着假名 {token}，是同一个值没替换完的部分（原文被标签或字段隔开）。删掉紧挨着假名的「{text}」，让假名代表整个值；文件里其他地方的「{text}」不动。',
      'ws.rv.absorbed': '已删除紧挨着假名的残留 {count} 处',
      'ws.rv.go': '复核 {count} 项',
      'ws.rv.code.residual': '规则复扫残留',
      'ws.rv.code.disputed': '核验与识别意见不一致',
      'ws.rv.code.model-residual': '模型复核残留',
      'ws.rv.code.implausible-agreed': '两模型一致，格式校验未过',
      'ws.rv.code.model-unlocated': '盲审报出但无法定位',
      'ws.rv.code.batch-recheck': '批次复扫未完成',
      'ws.rv.code.not-removed': '原值未清除',
      'ws.rv.code.structure': '结构校验未通过',
      'ws.rv.code.embedded': '假名嵌入编码',
      'ws.rv.code.partial': '数值被部分替换',
      'ws.rv.code.pipeline': '处理异常',
      'ws.rv.code.load': '无法读取',
      'ws.rv.code.quasi': '准标识符处理失败',
      'ws.picked': '已选 {count} 项',
      'ws.pickedClear': '清除',
      'ws.pickedRemove': '移除',
      'ws.pickedName': '{first} 等 {count} 项',
      'ws.resume': '继续处理',
      'ws.resumeHint': '接着处理这个批次（批次号不变）：已完成的文件和模型调用直接沿用，只处理剩下的部分；用时、模型调用和 token 接着累计。可以先在设置里换模型再继续；原输入在这台电脑上找不到时会请你选择它现在的位置',
      'ws.calls.r.cached': '复用',
      'ws.queueCount': '{done} / {total} 个文件',
      'ws.gaugeHint': '按数据量计算的进度：已处理字节（含处理中文件的估计进度）÷ 总字节',
      'ws.gaugeHintFiles': '该批次没有数据量记录，按文件数计算',
      'ws.byFiles': '按文件数',
      'ws.del.clear': '清空',
      'ws.del.clearTitle': '清空批次记录',
      'ws.del.clearGo': '全部删除',
      'ws.del.allCount': '共 {count} 条批次记录',
      'ws.del.keepRunning': '（正在运行的批次保留）',
      'ws.del.allRecords': '将删除这些批次的报告、待复核副本、改进建议、模型调用记录和路径对照，并清空批次记录。此操作不可撤销。',
      'ws.del.allDeliverable': '同时删除这些批次在输出根目录 output 里的交付数据',
      'ws.del.partial': '已删除 {removed} 条，{failed} 条失败：{first}',
      'ws.del.title': '删除批次记录',
      'ws.del.records': '将删除该批次的报告、待复核副本、改进建议、模型调用记录和路径对照，并从批次记录中移除。此操作不可撤销。',
      'ws.del.deliverable': '同时删除交付数据：{path}',
      'ws.del.noDeliverable': '该批次没有交付数据',
      'ws.del.vault': '映射库保留不变：已交付的数据仍可还原。如需撤销本批次新增的映射，请使用 anonymize_undo_mappings。',
      'ws.del.cancel': '取消',
      'ws.del.go': '删除',
      'ws.del.busy': '正在删除…',
      'ws.m.mem': '内存 {now} GB（峰值 {peak} / 上限 {limit} GB，{pct}%）',
      'ws.m.memHint': '插件处理数据所在进程（DSH 宿主的 Node 进程）的堆内存：已用 / 上限，不是整台电脑的内存。超过 70% 时暂停补充新文件，接近上限时可减小「每组文件数」。',
      'ws.report.full': '全屏',
      'ws.drawer.exit': '退出全屏',
      'ws.drawer.fullHint': '底部面板（文件、日志、模型调用、交叉核验、提示、改进、报告）铺满窗口',
      'ws.drawer.exitHint': '恢复原来的布局（Esc）',
      'ws.perMin': '件/分',
      'ws.spark.avg': '全程平均 {rate}（{secs} s/文件）',
      'ws.spark.now': '当前',
      'ws.spark.nowHint': '最近 2 分钟的处理速率',
      'ws.spark.peak': '峰值 {rate}（30 秒内）',
      'ws.m.remaining': '剩余',
      'ws.m.eta': '预计剩余',
      'ws.m.perFile': '平均 {secs} s/文件',
      'ws.calls.strip': '调用耗时分布',
      'ws.allSettings': '全部设置',
      'ws.helpTitle': '处理说明',
      'ws.helpHint': '查看处理说明',
      'ws.tab.calls': '模型调用',
      'ws.calls.empty': '批次开始调用模型后，这里逐条记录每次调用。',
      'ws.calls.noModel': '这一批没有配置模型，只用了规则层，没有模型调用。',
      'ws.calls.count': '{count} 次调用',
      'ws.calls.avg': '平均',
      'ws.calls.timeout': '超时',
      'ws.calls.failed': '失败',
      'ws.calls.latest': '仅显示最近 {count} 条',
      'ws.calls.window': '显示所选调用前后 {count} 条',
      'ws.calls.segments': '片段',
      'ws.calls.ms': '耗时',
      'ws.calls.r.ok': '成功',
      'ws.calls.r.timeout': '超时',
      'ws.calls.r.bad-json': '输出无法解析',
      'ws.calls.r.cancelled': '已取消',
      'ws.calls.r.network': '连接失败',
      'ws.calls.r.empty-response': '空回复',
      'ws.calls.r.http': 'HTTP {status} 错误',
      'ws.calls.r.http-error': 'HTTP 错误',
      'ws.calls.r.error': '出错',
      'ws.calls.r.llm-error': '模型出错',
      'ws.calls.r.llm-failed': '模型调用失败',
      'ws.calls.r.no-model': '未配置模型',
      'ws.calls.r.no-base-url': '未配置端点',
      'ws.src.panel': '来源：面板',
      'ws.src.command': '来源：/anonymize',
      'ws.src.agent': '来源：Agent 会话',
      'ws.src.api': '来源：其他',
      'ws.adv.title': '改进建议',
      'ws.adv.none': '批次结束后，这里会根据运行统计给出参数调整建议。',
      'ws.adv.running': '批次运行中，结束后生成建议。',
      'ws.adv.clean': '本批次没有需要调整的地方。',
      'ws.adv.allDone': '本批次的建议都已采纳。',
      'ws.adv.confirm': '需确认',
      'ws.adv.adopt': '采纳',
      'ws.adv.dismiss': '忽略',
      'ws.adv.pickFirst': '请先勾选要采纳的项。',
      'ws.adv.adopted': '已采纳：{title}。下一批次生效。',
      'ws.adv.spread': '扩散 {count} 处',
      'ws.adv.hits': '{count} 次提示',
      'ws.adv.plugin': '插件',
      'ws.adv.draftTitle': '插件可改进 {count} 项',
      'ws.adv.draftHint': '这些问题靠调参数解决不了。已生成改进草稿，只含问题类型、计数、扩展名和内容类别，不含原值、路径和字段名。复制后发到对话里让 Agent 修改插件，或检查后提交到仓库 issue。',
      'ws.adv.copyDraft': '复制草稿',
      'ws.adv.preview': '预览',
      'ws.adv.hide': '收起',
      'ws.adv.copied': '草稿已复制。',
      'ws.adv.doneCount': '已采纳 {count} 项。',
      'ws.col.replaced': '替换数',
      'ws.reviewCopies': '待复核',
      'ws.copy': '复制',
      'ws.latest': '回到最新',
      'ws.pickDir': '选文件夹…',
      'ws.pickFile': '选文件 / zip…',
      'ws.result': '交付数据',
      'ws.records': '记录',
      'ws.stageA': '阶段 A · 识别与替换',
      'ws.stageB': '阶段 B · 修正与输出',
      'ws.loop': '复判修正 → 规则核验 · 最多 {rounds} 轮',
      'ws.trend': '处理速率（文件/分）',
      'ws.unitEntities': '处替换',
    }

    const EN = {
      nav: 'Medical Data Anonymization',
      panel: 'Medical Anonymization',
      'settings.title': 'Medical Data Anonymization',
      'settings.intro': 'Configuration only. Run batches and read reports from Medical Anonymization in the left sidebar, or use /anonymize in the composer.',
      'guide.title': 'How it works',
      'tab.model': 'Model',
      'tab.rules': 'Rules',
      'tab.batch': 'Batches & UI',
      'tab.guide': 'How it works',
      'tab.unsaved': 'Unsaved changes',
      'settings.short': 'Configure the model, anonymization rules, and batch defaults. Run batches from Medical Anonymization in the sidebar or with /anonymize.',
      'rules.title': 'Anonymization rules',
      'rules.reset': 'Restore default rules',
      'rules.idTitle': 'Identifiers (directly identify a person)',
      'rules.idHint': 'By default every identifier becomes a stable pseudonym: the same value gets the same token in every file, and the vault can restore it.',
      'rules.setAll': 'Set all to…',
      'rules.type': 'Type',
      'rules.strategy': 'Treatment',
      'rules.example': 'Example',
      'rules.quasiTitle': 'Quasi-identifiers (identify a person only in combination)',
      'rules.quasiToggle': 'Also process quasi-identifiers (date, age, sex)',
      'rules.always': 'always',
      'rules.quasiAlways': 'Postal codes are identifiers (one of the HIPAA 18) and are always processed, whether or not quasi-identifiers are on: keep the first 3 digits or replace with a type label.',
      'rules.quasiHint': 'Off by default, so only identifiers are processed (postal codes count as identifiers and are always processed). When on, text values are handled as below; Excel numeric/date cells and JSON numbers are not changed.',
      'rules.allowTitle': 'Exclude false positives',
      'rules.allowHint': 'When the report shows a false positive, exclude it here and run again. One item per line; mappings an earlier run stored for these values are removed on the next run.',
      'rules.allowValues': 'Values that are never identifiers (e.g. 01, 居民身份证, department names)',
      'rules.forceValues': 'Values always replaced (one "type:value" per line, e.g. 姓名:张三, 医院:浙二; replaced wherever they occur, no format check; hospital abbreviations go here)',
      'rules.formatTitle': 'Built-in format check',
      'rules.formatHint': 'Values found by rules and models first pass a format check: values that do not look like their type are not replaced. Reported by one model: listed in the report; by both detector and verifier: sent to review. The check is fixed; use "values always replaced" / "allowed values" for exceptions.',
      'rules.trustHospital': 'Replace a hospital name both models report even without an institution word',
      'rules.trustHospitalHint': 'Abbreviations such as 浙二 or 邵逸夫. Only the "no institution word" rule is relaxed; names that look like departments, wards or institution categories are still refused. Off: these go to review.',
      'rules.formatShow': 'Show the rules per type',
      'rules.formatType': 'Type',
      'rules.formatRule': 'Must',
      'rules.formatAfter': 'Values found by field name (column / JSON key) pass a looser check: hospitals only exclude categories and departments, record numbers may have 3 characters.',
      'rules.skipFields': 'Fields left untouched (column or JSON key names, case-insensitive, e.g. ADMN_BED_NO; values are copied as-is)',
      'rules.assessTitle': 'Effect assessment (k-anonymity)',
      'rules.assessOn': 'Assess the anonymization after each batch (off by default)',
      'rules.assessOnHint': 'On: each batch ends with k-anonymity and A = K × S × E in the report, a Word assessment report, and the "Assessment" station on the line.',
      'rules.assessOffHint': 'Off: no assessment step, no report section, no Word report, and no "Assessment" station on the line. Earlier batches that were assessed keep their results.',
      'rules.assessHint': 'After each batch the report computes the degree of anonymization A = K × S × E ; A ≥ 1 passes. K is the smallest number of people sharing one combination of quasi-identifiers in the delivered data (csv, xlsx, JSON records and DICOM only), S comes from the usage scenario, E is the environment coefficient.',
      'rules.assessScene': 'Usage scenario (scenario coefficient S)',
      'rules.assessEnv': 'Environment coefficient E (0.1–10, typical 1; higher for stronger technical and management safeguards)',
      'rules.assessNeed': 'With these settings K ≥ {k} is needed',
      'rules.assessBasis': 'Basis named in the reports (one line; empty = national standards GB/T 37964—2019 and GB/T 42460—2023; enter your provincial specification or internal policy)',
      'rules.assessIgnore': 'Columns not counted as quasi-identifiers (one column name per line)',
      'rules.assessExtra': 'Extra quasi-identifier columns (one column name per line, for columns not recognized automatically)',
      'strategy.pseudonym': 'Stable pseudonym',
      'strategy.mask': 'Partial mask',
      'strategy.redact': 'Type label',
      'strategy.keep': 'Keep as-is',
      'strategy.shift': 'Shift (keeps intervals)',
      'strategy.month': 'Year and month only',
      'strategy.year': 'Year only',
      'strategy.band10': '10-year bands',
      'strategy.band5': '5-year bands',
      'strategy.prefix3': 'First 3 digits only',
      'field.rules': 'anonymization rules',
      'page.rulesQuasiOn': 'Quasi-identifiers: processed',
      'page.rulesQuasiOff': 'Quasi-identifiers: not processed',
      'ui.title': 'Interface',
      'ui.sidebar': 'Show the Medical Anonymization entry in the left sidebar',
      'ui.sidebarHint': 'When hidden, /anonymize and the agent tools still work.',
      'field.showSidebarEntry': 'sidebar entry',
      'model.title': 'Local model',
      'model.endpoint': 'Endpoint (OpenAI-compatible)',
      'model.name': 'Model',
      'model.namePlaceholder': 'Empty runs the rule layer only',
      'model.key': 'API key (optional)',
      'model.keySaved': 'Saved; leave empty to keep it',
      'model.keyClear': 'Clear the saved API key',
      'model.test': 'Test connection',
      'model.testing': 'Testing…',
      'model.ok': 'Connected. Models: {models}',
      'model.okEmpty': 'Connected, but the endpoint listed no models.',
      'model.fail': 'Connection failed: {error}',
      'model.missing': 'The endpoint has no model named {model}.',
      'model.thinking': 'Disable thinking (faster on reasoning models: enable_thinking=false)',
      'run.title': 'Batch defaults',
      'run.output': 'Output root',
      'run.outputDefault': 'Empty: _medical-anonymizer beside the input',
      'run.rounds': 'Verification rounds (max)',
      'run.roundsHint': 'Every round ends with verification: round 1 verifies after detection; with suspects, the next round re-judges and fixes, then verifies again. Files still failing after the last round go to manual review.',
      'run.maxFiles': 'Files per chunk',
      'run.concurrency': 'Model concurrency',
      'run.concurrencyTip': 'Requests each model handles at once; three times as many files (at most 64) are processed at once.',
      'run.concurrencyHint': 'Files per chunk: larger inputs are split and processed in turn; nothing is dropped. Concurrency is the number of requests each model handles at once. Three times as many files (at most 64) are processed at once, so later files queue requests and the model never waits; no new files start while memory use is at 70% or more.',
      'run.maxDicom': 'DICOM files per batch (cap)',
      'model.timeout': 'Model call timeout (seconds)',
      'model.temperature': 'Temperature (0 is most stable)',
      'vault.title': 'Vault encryption',
      'vault.hint': 'With a passphrase, the vault (original ↔ pseudonym) is stored AES-256-GCM encrypted. The passphrase is written to this profile\'s config file (mode 600) and never shown again.',
      'vault.on': 'Currently encrypted (leave empty to keep the passphrase)',
      'vault.off': 'Currently not encrypted (plain JSON, mode 600)',
      'vault.pass': 'New passphrase (at least 8 characters)',
      'vault.confirm': 'Repeat the new passphrase',
      'vault.mismatch': 'The two passphrases do not match',
      'vault.clear': 'Turn encryption off (clear the saved passphrase)',
      'vault.warn': 'The passphrase is only used to read and write vaults; existing files are not converted. A plain vault is encrypted on its next run; a vault encrypted with the old passphrase can no longer be read after you change or clear it, and batches using it will fail. Make sure no old vault is still needed, and keep the passphrase safe: it cannot be recovered.',
      'save.clean': 'All settings are saved.',
      'model.detectTitle': 'Detection model',
      'model.detectHint': 'Detects and replaces, and re-judges suspects reported by the blind review.',
      'prompt.show': 'Show prompts',
      'prompt.verifyNote': 'The verifier sees only the anonymized text, not what the detector found or which pseudonyms it used.',
      'model.sharedTitle': 'Call settings (detection and verification)',
      'model.sharedHint': 'These apply to every call of both the detection and the verification model.',
      'verify.sameName': '⚠ The verification model is the same as the detection model ({model}): two servers share the load, but the blind spots are the same, so the review is not independent. Use a model from another family.',
      'model.fetch': 'Fetch the model list',
      'model.fetching': 'Fetching models…',
      'model.noMatch': 'No match; you can type the name',
      'model.clearChoice': 'Clear',
      'verify.title': 'Verification model (optional)',
      'verify.hint': 'Verification reviews the anonymized text as an outside reviewer. A different model has different blind spots and catches more misses; leave empty to verify with the detection model above. Patient text is sent to this endpoint too, so use only local or trusted internal services.',
      'verify.endpoint': 'Endpoint (empty: same as detection)',
      'verify.endpointPlaceholder': 'Empty: same as the detection model',
      'verify.modelPlaceholder': 'Empty: the detection model verifies',
      'verify.keyPlaceholder': 'Empty: the detection key when the endpoint is the same',
      'verify.same': 'The detection model verifies.',
      'field.verifyModel': 'verification model',
      'save.dirty': 'Unsaved: {fields}',
      'save.save': 'Save',
      'save.saving': 'Saving…',
      'save.revert': 'Revert',
      'save.saved': 'Saved. The Medical Anonymization page, /anonymize, and the agent tools now use these settings.',
      'save.keyNote': 'The API key is written to this profile\'s config file (mode 600).',
      'field.baseURL': 'endpoint',
      'field.model': 'model',
      'field.apiKey': 'API key',
      'field.disableThinking': 'thinking mode',
      'field.outputRoot': 'output root',
      'field.maxRounds': 'max rounds',
      'field.maxFiles': 'files per chunk',
      'field.concurrency': 'concurrency',
      'field.verifyConcurrency': 'verifier concurrency',
      'field.autoConcurrency': 'automatic concurrency',
      'field.maxDicomFiles': 'DICOM cap',
      'field.timeoutMs': 'model timeout',
      'field.temperature': 'temperature',
      'field.vaultPassphrase': 'vault passphrase',
      'page.title': 'Medical Data Anonymization',
      'page.model': 'Model: {model} · {endpoint}',
      'page.noModel': 'No model configured; rule layer only',
      'page.settingsHint': 'Change it in Settings → Medical Data Anonymization',
      'form.title': 'New batch',
      'form.input': 'Input directory or file',
      'form.inputPlaceholder': '/path/to/records or /path/to/note.txt',
      'form.browse': 'Browse…',
      'form.output': 'Output root',
      'form.start': 'Start anonymization',
      'form.starting': 'Starting…',
      'form.inputRequired': 'Choose an input directory or file first.',
      'runs.title': 'Batches',
      'runs.refresh': 'Refresh',
      'runs.open': 'Open output folder',
      'runs.openHint': 'Open an output root copied from another computer (or not used here yet): its batches join the list for review or resuming',
      'runs.opened': 'Opened {root}: {runs} batches, {review} awaiting review, {resumable} can be resumed',
      'runs.empty': 'No batches yet.',
      'runs.files': 'Files',
      'runs.entities': 'Entities',
      'runs.unresolved': 'To review',
      'runs.time': 'Time',
      'runs.status': 'Status',
      'runs.input': 'Input',
      'runs.file': 'File',
      'runs.rounds': 'Rounds',
      'detail.title': 'Batch detail',
      'detail.close': 'Close',
      'detail.report': 'Report',
      'detail.copy': 'Copy result path',
      'detail.copied': 'Copied',
      'detail.loading': 'Loading…',
      'detail.noReport': 'The batch is still running; the report appears when it finishes.',
      'detail.progress': 'In progress: {file} · {step}{round}; {calls} model calls so far',
      'detail.round': ' · round {round}',
      'detail.files': 'Files',
      'detail.noFiles': 'No file records.',
      'detail.calls': 'Model calls',
      'run.cancel': 'Cancel batch',
      'run.cancelling': 'Cancelling…',
      'status.running': 'Running',
      'status.completed': 'Completed',
      'status.review': 'Needs review',
      'status.failed': 'Failed',
      'status.cancelled': 'Cancelled',
      'status.interrupted': 'Interrupted',
      'status.clean': 'Clean',
      'file.clean': 'Clean',
      'file.review': 'Review',
      'file.failed': 'Failed',
      'file.running': 'Running',
      'file.cancelled': 'Cancelled',
      'error.title': 'Operation failed',
      'notice.cancelled': 'Cancellation requested.',
      'ws.queue.group': 'Files {from}–{to}',
      'ws.queue.waiting': 'waiting',
      'ws.title': 'Medical Data De-identification Pipeline',
      'ws.subtitle': 'Pseudonymization · verification · audit',
      'ws.idle': 'Idle',
      'ws.stop': '■ Stop batch',
      'ws.feed': 'Input',
      'ws.lineBusy': 'Processing…',
      'ws.line': 'Pipeline',
      'ws.conveyor': 'File queue',
      'ws.kActive': 'Processing',
      'ws.kDone': 'Done',
      'ws.kIdle': 'Not started',
      'ws.load': '{count} files in progress',
      'ws.passed': 'Done',
      'ws.st.prescan': 'Prescan',
      'ws.st.read': 'Parse & unwrap',
      'ws.st.discover': 'Detect & replace',
      'ws.st.rules': 'Rule checks',
      'ws.st.blind': 'Blind review',
      'ws.st.repair': 'Re-judge & fix',
      'ws.st.rescan': 'Batch rescan',
      'ws.st.dicom': 'DICOM',
      'ws.st.pack': 'Compare & pack',
      'ws.st.review': 'Manual review',
      'ws.st.deliver': 'Deliver',
      'ws.st.assess': 'Assessment',
      'ws.sub.assess': 'k-anonymity · Word',
      'ws.as.line': 'A={a} {mark}',
      'ws.as.none': 'No structured data',
      'ws.as.draft': 'Recomputed after review',
      'ws.as.title': 'Anonymization effect assessment',
      'ws.as.basis': 'K-anonymity combined with the usage scenario and environment: A = K × S × E; A ≥ 1 passes.',
      'ws.as.pass': 'Meets the anonymization requirement',
      'ws.as.fail': 'Does not meet the anonymization requirement',
      'ws.as.notComputed': 'Not computed: no structured data with quasi-identifier columns',
      'ws.as.k': 'K',
      'ws.as.a': 'Degree A',
      'ws.as.need': 'needs K ≥ {k}',
      'ws.as.scene': 'Scenario S',
      'ws.as.env': 'Environment E',
      'ws.as.level': 'Identifiability',
      'ws.as.levelN': 'level {n}',
      'ws.as.levelNone': 'not graded',
      'ws.as.datasets': 'Datasets',
      'ws.as.drop': 'Largest effect: "{column}"; without it (or generalized) K = {k}',
      'ws.as.unstructured': '{n} free-text files not included in K',
      'ws.as.tooLarge': '{n} files too large, not included in K',
      'ws.as.draftNote': 'Items await review: this is a draft; the assessment and report are redone on the final data once review is complete.',
      'ws.as.open': 'Open Word report',
      'ws.as.reveal': 'Show in Finder',
      'ws.as.regen': 'Regenerate',
      'ws.as.signNote': 'Chapters 4–7 of the Word report (restoration, adversarial test, conclusion, sign-off) are completed and signed by an independent evaluator.',
      'ws.as.alert': 'Degree of anonymization A = {a}, below requirement (K = {k}, needs ≥ {need})',
      'ws.as.alertSub': 'Identifiability {level}; click for the assessment',
      'ws.sub.prescan': 'Archives · paths',
      'ws.sub.read': 'Decode · split · profile',
      'ws.sub.discover': 'Rules + detector',
      'ws.sub.rules': 'Rescan · structure',
      'ws.sub.blind': 'Verification model',
      'ws.sub.repair': 'Detector re-judges',
      'ws.sub.rescan': 'Cross-file',
      'ws.sub.dicom': 'Metadata · UID · dates',
      'ws.sub.pack': 'Comparison · pack',
      'ws.sub.review': 'Disputes · unreadable',
      'ws.sub.deliver': 'Output root',
      'ws.byType': 'Identifiers replaced, by type',
      'ws.quality': 'Verification',
      'ws.station': 'Stage',
      'ws.batch': 'Batch',
      'ws.tab.parts': 'Files',
      'wd.tab.line': 'Line',
      'wd.tab.review': 'Review',
      'wd.tab.runs': 'Runs',
      'wd.live': 'live',
      'wd.bFiles': 'Done',
      'wd.bRate': 'Rate',
      'wd.bEta': 'Remaining',
      'wd.bPerFile': 'Per file',
      'wd.bPerFileHint': 'Total time ÷ finished files',
      'wd.bDone': 'Files',
      'wd.bData': 'Data',
      'wd.bIds': 'Identifiers',
      'wd.bReplaced': 'Replacements',
      'wd.bFailed': 'Failed files',
      'wd.median': 'median',
      'wd.recent': 'Recently finished · {n} total',
      'wd.recentCols': 'replaced · time',
      'wd.decided': '{n} / {total} decided',
      'wd.loading': 'Loading…',
      'wd.dCalls': 'Model calls of this step',
      'wd.dOk': 'ok',
      'wd.dCached': 'reused',
      'wd.dFailed': 'failed',
      'wd.dTimes': 'calls',
      'wd.dLatency': 'Time per call',
      'wd.dInput': 'Input tokens per call',
      'wd.dTypes': 'File types',
      'wd.dSkipped': 'Skipped files',
      'wd.dOverLimit': 'too large',
      'wd.dZipFailed': 'zip failed',
      'wd.dNone': 'None',
      'wd.dRenamed': '{n} file or folder names held identifiers and were replaced in the output.',
      'wd.dCoverage': 'Content coverage (bytes)',
      'wd.dPlain': 'plain',
      'wd.dDecoded': 'decoded layers',
      'wd.dOpaque': 'opaque',
      'wd.dStructure': 'structure/markup',
      'wd.dSizes': 'File sizes',
      'wd.dFindings': 'Findings by reason',
      'wd.dReviewWhy': 'Why files need review',
      'wd.dJudge': 'Need your judgement',
      'wd.dBulk': 'Bulk-handled',
      'wd.dRounds': 'Files in each round now',
      'wd.dRound': 'round {n}',
      'wd.dFileRounds': 'Rounds per file',
      'wd.dOutcome': 'File outcomes',
      'wd.dFileTime': 'Time per file',
      'wd.dChunks': '{n} chunks, {files} files; the cross-chunk rescan checks again with the batch dictionary.',
      'wd.dSlow': 'Slowest files',
      'wd.switchHint': 'Switch batch: view or delete past batches',
      'wd.newRun': 'New run',
      'wd.newRunCap': 'New run',
      'wd.clickStation': 'Click a step for details',
      'wd.kReview': 'Review',
      'wd.loop': 'Confirmed findings go back to the rule check · up to {rounds} rounds',
      'wd.inflight': 'In progress',
      'wd.inflightMore': '{n} more',
      'wd.empty': 'No batch yet. Click “＋ New run” at the top right to start.',
      'wd.strip': 'Files · one cell per file',
      'wd.stripGroup': 'Files · about {n} per cell',
      'wd.overview': 'Batch overview',
      'wd.aImages': '{n} images to handle',
      'wd.aImagesRead': 'The model can sort them; act on its suggestions in bulk',
      'wd.aImagesBulk': 'Remove or keep them in bulk on the review page',
      'wd.dImages': 'Embedded images · {n}',
      'wd.dImagesRead': 'Read by the model',
      'wd.dImagesDone': 'Handled',
      'wd.dImagesNone': 'Not read yet: start it on the review page, or it runs when the next batch ends.',
      'wd.dImagesOpen': 'Show the {n} images to handle',
      'wd.imgLine': 'images',
      'wd.imgSeen': 'read',
      'wd.imgDone': 'handled',
      'wd.imgLineHint': 'Embedded images under review: total, read by the model, suggested for removal, handled',
      'wd.version': 'Version',
      'wd.runsShort': 'Batches',
      'wd.peakAt': 'peak {pct}%',
      'wd.rss': 'process RSS',
      'wd.rssPeak': 'peak {gb}G',
      'wd.peakWord': 'peak',
      'wd.rssHint': 'Physical memory used by the plugin process (RSS), including buffers outside the heap; the heap is only part of it.',
      'wd.secLoad': 'Workload',
      'wd.secModels': 'Models',
      'wd.secConc': 'Concurrency',
      'wd.secCross': 'Cross-check',
      'wd.models': 'Models',
      'wd.backOverview': 'Overview',
      'wd.progress': 'Progress',
      'wd.results': 'Results',
      'wd.resources': 'Resources',
      'wd.alerts': 'To do · alerts',
      'wd.aMore': '{n} more',
      'ws.md.lines': '{n} lines',
      'ws.md.toc': 'Contents',
      'wd.aLess': 'Show less',
      'wd.perMin': '/min',
      'wd.min': 'min',
      'wd.bytes': 'Bytes',
      'wd.resScope': 'this machine',
      'wd.heap': 'Heap',
      'wd.disk': 'Disk',
      'wd.diskFree': '{gb}G free',
      'wd.diskHint': 'Free space on the disk of the output root (every 10 s). A full disk makes the batch fail.',
      'wd.kvDetect': 'Detect KV',
      'wd.kvVerify': 'Verify KV',
      'wd.srvWait': 'wait {n}',
      'wd.chunks': '{n} chunks',
      'wd.reviewLine': '{files} files · {items} items',
      'wd.atStation': '{n} here',
      'wd.reqQueue': '{n} requests queued',
      'wd.state.active': 'running',
      'wd.state.done': 'done',
      'wd.state.idle': 'idle',
      'wd.state.warn': 'to do',
      'wd.kPassed': 'Passed',
      'wd.kHere': 'At this step',
      'wd.kQueue': 'Requests queued',
      'wd.kNote': 'Count',
      'wd.aFailed': 'Batch failed',
      'wd.aDisk': 'Only {gb} GB left on disk',
      'wd.aDiskSub': 'A full disk fails the batch: delete old run records or choose another output root',
      'wd.aMem': 'Heap at {pct}%',
      'wd.aMemSub': 'New files pause above 70 %; a smaller chunk size helps',
      'wd.aJudge': '{n} items need your judgement',
      'wd.aSuspicious': '{n} suspicious replacements',
      'wd.aSuspiciousSub': 'Values replaced as names that do not look like names; open to restore them',
      'wd.aOpaque': '{n} items to review',
      'wd.aReviewSub': 'Open comparison and review',
      'wd.aModelFail': '{role} failure rate {pct}%',
      'wd.aModelFailSub': 'Split and retried {n} times; if it stays high, change the model or lower concurrency',
      'wd.aNotes': '{n} notes',
      'wd.aResume': 'The last batch did not finish and can be resumed',
      'wd.aNone': 'All good',
      'wd.aIdle': 'Idle',
      'ws.tab.log': 'Log',
      'ws.tab.warn': 'Notices',
      'ws.tab.report': 'Report',
      'ws.noRun': 'No batches yet. Choose input data on the left to start.',
      'ws.logEmpty': 'While a batch runs, each processing stage a file passes is logged here.',
      'ws.noWarn': 'No notices.',
      'ws.monitor': 'Run monitor',
      'ws.m.progress': 'Done',
      'ws.m.elapsed': 'Elapsed',
      'ws.m.rate': 'Files / min',
      'ws.m.entities': 'Replacements',
      'ws.m.entitiesHint': 'How many occurrences this batch replaced; a value seen many times counts each time',
      'ws.m.distinct': 'Identifiers found',
      'ws.m.distinctHint': 'Distinct original values found in this batch; one person counts once, including values known from earlier batches',
      'ws.m.calls': 'Model calls',
      'ws.m.tokens': 'Tokens',
      'ws.m.tokensHint': 'Total tokens reported by the model endpoint (prompt + completion)',
      'ws.m.noUsage': 'not reported',
      'ws.m.review': 'To review',
      'ws.m.failed': 'Failed files',
      'ws.m.mappings': 'New mappings',
      'ws.m.mappingsHint': 'Original → pseudonym pairs this batch added to the vault; earlier ones are not counted',
      'ws.m.chunks': 'Chunks',
      'ws.m.chunksHint': 'Number of groups this batch was split into when there are many files',
      'ws.m.groupResult': 'Results',
      'ws.m.groupTech': 'Model load',
      'ws.m.memoryPeak': 'Heap peak',
      'ws.model': 'Detector',
      'ws.modelShared': 'Detect & verify',
      'ws.rulesOnly': 'Rules only',
      'ws.online': 'Online',
      'ws.dotRetry': 'click to check again',
      'ws.params': 'Processing settings',
      'ws.locked': 'LOCKED',
      'ws.p.concurrency': 'Model concurrency',
      'ws.p.maxFiles': 'Files per chunk',
      'ws.p.timeout': 'Model timeout (s)',
      'ws.p.temperature': 'Temperature',
      'ws.p.noThinking': 'Disable thinking',
      'ws.p.quasi': 'Process quasi-identifiers (date/age/sex)',
      'ws.paramsSave': 'Save',
      'ws.paramsSaved': 'Saved; the next batch uses these values.',
      'ws.paramsLocked': 'Locked while a batch runs.',
      'ws.paramsHint': 'Saved as defaults for the next batch',
      'ws.unitFiles': 'files',
      'run.autoConcurrency': 'Automatic concurrency (follow throughput)',
      'run.startPrefix': 'Initial ',
      'run.autoConcurrencyHint': 'When on, the values above are starting points: every 30 s each model’s concurrency follows its throughput. It grows by half while all slots are busy with a queue; it goes back when a step up gains less than 5 % (that level becomes a ceiling for 10 min); it drops when the server queues, its KV cache is nearly full, or calls time out. At most 64.',
      'ws.ps.auto': ' · auto',
      'ws.m.cThr': 'throughput',
      'ws.m.cThrOut': 'output',
      'ws.m.cPeakShort': 'peak',
      'ws.m.cHint': 'Solid line and area: requests actually in flight; dashed steps: the concurrency limit (moved by automatic concurrency); violet: throughput (input + output tokens per second of completed calls, 30 s window, scale on the right); below the axis: queued in the plugin.',
      'ws.m.lgAct': 'in flight',
      'ws.m.lgLim': 'limit',
      'ws.m.lgThr': 'throughput',
      'ws.m.lgQ': 'queued',
      'ws.m.cUp': '↑ saturated, step up',
      'ws.m.cFlat': '↩ no gain, back',
      'ws.m.cServer': '↓ server full, trying lower',
      'ws.m.cBack': '↑ lower lost throughput, back',
      'ws.m.cErrors': '↓ timeouts or errors',
      'ws.m.cHold': 'holding',
      'ws.m.cLimit': 'concurrency',
      'ws.m.cCeil': 'ceiling',
      'ws.m.cFixed': 'fixed concurrency {n}',
      'ws.m.cNow': 'in flight {a} · queued {q}',
      'ws.m.cPeak': 'peak in flight {a} · queued {q}',
      'ws.m.aTag': 'Auto',
      'ws.m.aPath': '{path}, {reason}',
      'ws.m.aHold': 'holding {n} (slots not full or too little data)',
      'ws.m.aCeil': '; ceiling {n}',
      'ws.m.aUp': 'saturated, step up',
      'ws.m.aFlat': 'no gain, back',
      'ws.m.aServer': 'server queueing or KV nearly full, try one step down',
      'ws.m.aBack': 'throughput fell after stepping down, back up',
      'ws.m.aErrors': 'timeouts or connection errors, lower',
      'ws.m.aThr': '{n} tok/s',
      'ws.m.aHint': 'Automatic concurrency: every 30 s, by throughput (input + output tokens per second of completed calls), judged only on windows with the slots full; a step up is kept on a 5 % gain, a full server triggers a step down kept only if throughput holds, errors lower it. Hover for the history.',
      'run.concurrencyDetect': 'Detector concurrency',
      'run.concurrencyVerify': 'Verifier concurrency',
      'ws.ps.concurrency2': 'conc {d}/{v}',
      'ws.m.thru': 'Calls/min',
      'ws.m.thruHint': 'Completed calls per minute (last ~30 s while running, whole batch afterwards). If it still rises after raising concurrency, the server has room; if not, it is at its limit.',
      'ws.m.thruNow': 'Last 30 s: {calls}/min, output {out} tok/s',
      'ws.m.thruAll': 'Whole batch: {calls}/min, output {out} tok/s; 30-s peak {peak}/min',
      'ws.m.srvLoad': 'Server run/wait',
      'ws.m.srvKv': 'Server KV',
      'ws.m.srvNa': 'n/a',
      'ws.m.srvTag': 'server',
      'ws.m.srvLine': 'running {running} · waiting {waiting} · KV {kv}% · generating {gen} tok/s (whole server)',
      'ws.m.srvPeakLine': 'peak running {running} · waiting {waiting} · KV {kv}% (whole server)',
      'ws.m.lgSrvQ': 'server queue',
      'ws.m.cRecent': 'Last 30 min',
      'ws.m.cAll': 'Whole run {span}',
      'ws.m.cNowTick': 'now',
      'ws.m.cEndTick': 'end',
      'ws.m.cLimOffHint': 'The scale follows the peak of requests in flight; the limit {n} is far above it and is drawn on the top edge, not to scale',
      'ws.m.lgSrvQHint': 'The inference server’s own queue (vLLM /metrics, whole server), drawn below the axis next to the plugin queue; at 0 it lies on the axis. Not drawn when the server metrics cannot be read or for batches recorded before this.',
      'ws.m.srvHint': 'The inference server’s own metrics (vLLM /metrics, other clients included): running = requests being computed, waiting = queued on the server, KV = KV-cache use. Peaks after the batch.',
      'ws.m.srvNaHint': 'The server’s /metrics cannot be read (not vLLM, not exposed, or needs auth); only the plugin’s numbers are available.',
      'ws.m.srvNow': 'Now: running {running} · waiting {waiting} · KV {kv}% · server generation {gen} tok/s',
      'ws.m.srvPeak': 'Batch peak: running {running} · waiting {waiting} · KV {kv}%',
      'ws.m.verdictHint': 'From about the last minute: are the plugin’s slots full, and is the server queueing or near a full KV cache.',
      'ws.m.vIdle': 'Slots full only {pct}% of the time: the bottleneck is elsewhere (reading, the other model, file supply); more concurrency will not help',
      'ws.m.vFull': 'Server saturated (avg waiting {waiting} · KV peak {kv}%): more concurrency only queues; keep or lower it',
      'ws.m.vUp': 'Slots full, server has room (running {running} · no queue · KV {kv}%): try {next} and watch calls/min',
      'ws.m.vTry': 'Slots full with a queue, no server metrics: try {next}; keep it if calls/min rises, go back if not or if time per call doubles',
      'ws.m.vTryLite': 'Slots mostly full, no server metrics: try {next} and watch calls/min',
      'ws.tab.cross': 'Cross-check',
      'ws.xt.none': 'No cross-check detail for this batch (run before this version, or no blind review).',
      'ws.xt.empty': 'Nothing matches.',
      'ws.xt.all': 'All',
      'ws.xt.byType': 'By type',
      'ws.xt.where': 'File · field',
      'ws.xt.type': 'Type',
      'ws.xt.text': 'Suspect (context)',
      'ws.xt.reason': 'Verifier reason',
      'ws.xt.judge': 'Re-judge reason',
      'ws.xt.outcome': 'Outcome',
      'ws.xt.verdict': 'Human verdict',
      'ws.xt.vVerifier': 'verifier',
      'ws.xt.vDetector': 'detector',
      'ws.xt.vPending': 'pending',
      'ws.xt.more': '{n} rows, first 2000 shown',
      'ws.xt.detail': 'Detail',
      'ws.x.pending': 'in progress',
      'ws.feedParams': 'Input',
      'ws.paramsShort': 'Settings',
      'ws.ps.rounds': 'rounds {n}',
      'ws.ps.concurrency': 'conc {n}',
      'ws.ps.chunk': 'chunk {n}',
      'ws.ps.temp': 'temp {n}',
      'ws.ps.noThink': 'no think',
      'ws.ps.think': 'think',
      'ws.ps.quasi': 'quasi',
      'ws.ps.noQuasi': 'no quasi',
      'ws.paramsReset': 'Defaults',
      'ws.paramsResetHint': 'Back to the saved defaults',
      'ws.paramsDefault': 'Set as default',
      'ws.paramsDefaultHint': 'Save as defaults for later batches (agent and /anonymize too)',
      'ws.paramsBatchOnly': 'Orange values differ from the defaults and apply to the next batch only; "Set as default" saves them.',
      'ws.paramsHint2': 'These values apply to the next batch.',
      'ws.x.title': 'Cross-check',
      'ws.x.reported': 'Re-judged',
      'ws.x.calls': '{flagged}/{calls} calls with findings',
      'ws.x.reportedHint': 'Items that passed the rule filter, were located in the text and went to the detector for re-judging. Counted per report.',
      'ws.x.items': 'Items reported',
      'ws.x.itemsHint': 'Every item the blind review reported (per report) = rule-filtered + unlocated + re-judged.',
      'ws.x.callsLine': '{calls} blind calls · {flagged} with findings',
      'ws.x.filtered': 'Rule-filtered',
      'ws.x.filteredHint': 'Dropped by plugin rules without re-judging: wrong format (e.g. digit count), pseudonym fragment, invalid item (empty or unknown type), allow list / kept type.',
      'ws.x.f.format': 'format',
      'ws.x.f.pseudonym': 'pseudonym',
      'ws.x.f.invalid': 'invalid',
      'ws.x.f.allowed': 'allowed/kept',
      'ws.x.unlocated': 'Unlocated',
      'ws.x.unlocatedHint': 'The reported text has no exact place in the document; sent straight to manual review.',
      'ws.x.toHuman': '→ manual',
      'ws.x.head': '{calls} blind calls · {flagged} with findings · {items} items',
      'ws.x.short.filtered': 'Filtered',
      'ws.x.short.unlocated': 'Unlocated',
      'ws.x.short.reported': 'Re-judged',
      'ws.x.rates': 'agree {agree}% · dispute {dispute}%',
      'ws.x.fewRates': '{n} re-judged, too few for ratios',
      'ws.x.noRates': 'agreement —',
      'ws.x.inflight': 'in re-judge',
      'ws.x.fewSamples': 'too few',
      'ws.x.fewHint': 'Fewer than 5 items re-judged; the ratio means little.',
      'ws.x.confirmed': 'confirmed',
      'ws.x.dismissed': 'false alarm',
      'ws.x.disputed': 'dispute',
      'ws.x.unjudged': 'not re-judged',
      'ws.x.splitHint': 'Where each blind-review finding ended: confirmed = detector agreed, replaced; false alarm = detector disagreed, kept; dispute = reported again after that, to manual review; not re-judged = last round or too short, to manual review. The four add up to the reported count.',
      'ws.x.agree': 'Agreement',
      'ws.x.agreeShort': 'agree {pct}%',
      'ws.x.agreeHint': 'confirmed ÷ (confirmed + false alarm + dispute).',
      'ws.x.disputeRate': 'dispute rate {pct}%',
      'ws.x.human': 'Human verdict',
      'ws.x.humanVal': 'verifier {v} · detector {d}',
      'ws.x.humanHint': 'Manual decisions on disputed / not re-judged items: replaced = verifier right; kept = detector right.',
      'ws.x.pending': '{n} pending →',
      'ws.x.none': 'No blind-review data for this batch.',
      'ws.x.waiting': 'collecting…',
      'ws.x.shared': 'No separate verification model: the detector also reviews, so agreement means little.',
      'ws.calls.r.bad-shape': 'Wrong shape',
      'ws.calls.retries': 'retries',
      'ws.calls.dropped': 'dropped items',
      'ws.calls.retryHint': 'Retried {n} times inside this call (not JSON / wrong shape / network or 5xx)',
      'ws.calls.dropHint': '{n} items of the reply were dropped: malformed, unknown type, or text not found in the segment',
      'ws.calls.retrySumHint': 'Total retries inside calls',
      'ws.calls.dropSumHint': 'Total dropped reply items',
      'ws.m.failRate': 'Failure rate',
      'ws.m.failHint': 'Failed calls ÷ calls (cancelled ones excluded). ↻ = retries inside calls. Failed segments are split and resent; still failing ones go to manual review.',
      'ws.m.failNone': 'No failures',
      'ws.m.retryLine': '{n} retries inside calls',
      'ws.rv.code.model-unchecked': 'Not checked by the model',
      'ws.m.outPer': 'Output / call',
      'ws.m.perCall': 'Per call out/time',
      'ws.m.outPerHint': 'Average output tokens per call. Generating is much slower than reading the prompt; more output means longer calls.',
      'ws.m.msPer': 'Time / call',
      'ws.m.msPerHint': 'Average time per call (from getting a slot, queueing excluded).',
      'ws.spark.title': 'Files/min',
      'ws.spark.nowShort': 'now',
      'ws.spark.avgShort': 'avg {rate}',
      'ws.spark.peakShort': 'peak {rate}',
      'ws.spark.tip': 'Files per minute. Overall average {avg} (about {secs} s per file); peak {peak} (highest 30-second value). The dashed line is the average.',
      'ws.m.peakHint': 'Peaks over this batch: in flight / limit, +N queued',
      'ws.m.busyIdle': 'Shown while a batch runs',
      'ws.m.busyCollect': 'Sampling…',
      'ws.m.inflightTag': 'run',
      'ws.m.queueTag': 'queue',
      'ws.m.busyAxis': 'Above the axis: requests in flight, each model scaled to its own concurrency (dashed = all slots in use); below: queued in the plugin (peak {max}). Covers about the last {minutes} min.',
      'ws.m.queueChart': 'Queued in plugin',
      'ws.m.queuePeak': 'queue peak {max}',
      'ws.m.queueMax': 'peak {max} · now {now}',
      'ws.m.splitHint': 'Where segments went: sent to a model {sent} · replayed from cache {replayed} · skipped {skipped} (identical content already asked about in this batch).',
      'ws.m.segSent': 'sent','ws.m.segReplayed': 'replayed','ws.m.segSkipped': 'skipped',
      'ws.m.segCount': '{label} {n} · {pct}',
      'ws.m.cellCalls': 'Calls','ws.m.cellReplayed': 'Reused','ws.m.cellTokens': 'Tokens',
      'ws.m.ctxDist': 'Context spread',
      'ws.m.ctxDistHint': 'Context length per call: <0.5k, 0.5–1k, 1–2k, 2–4k, 4–8k, 8–16k, ≥16k (red above 8k). Hover for counts.',
      'ws.m.busy': 'Request slots',
      'ws.m.busyHint': 'Counted by the plugin: requests sent to each model and not yet answered (in flight), and requests waiting for a slot inside the plugin (queued). The limit is the model-concurrency setting. It shows how much work the plugin hands out, not the real load on the endpoint, which may serve other clients too.',
      'ws.m.busyLimit': 'below dashed: in flight (limit {limit}) · above: queued',
      'ws.m.busySpan': 'last ~{minutes} min',
      'ws.overview': 'Run overview',
      'ws.expand': 'Expand',
      'ws.collapse': 'Collapse',
      'ws.m.speed': 'Speed tok/s',
      'ws.m.speedHint': 'Input + output tokens of all calls of this model ÷ their total time (queueing excluded).',
      'ws.m.speedSplit': 'Split estimate: prompt (prefill) about {prompt} tok/s · generation (decode) about {gen} tok/s. Slow prefill: raise model concurrency or enable prefix caching; slow decode: consider a faster model.',
      'ws.m.speedFew': 'The prompt / generation split needs at least 30 calls.',
      'ws.tab.advice': 'Improve',
      'ws.adv.paramsTitle': 'Parameter changes (next batch)',
      'ws.m.mReq': 'Slots / queue',
      'ws.m.mCalls': 'Calls',
      'ws.m.mTokens': 'Tokens',
      'ws.m.ctxAvg': 'Avg context',
      'ws.m.ctx': 'Context avg/max',
      'ws.m.fitHint2': 'Estimated from all calls of this model by fitting duration = overhead + input / prompt speed + output / generation speed; shown after 30 calls. Generation = decode, prompt = prefill.',
      'ws.m.ctxMax': 'Max context',
      'ws.m.ctxHint': 'Context per call = input + output tokens (as reported by the endpoint). A max close to the model window risks truncation.',
      'ws.m.callsHint': 'Requests actually sent to a model (detection, blind review, re-judge, profiling); cache reuse not counted',
      'ws.m.req': 'Model requests',
      'ws.m.reqDetect': 'Detector req.',
      'ws.m.reqVerify': 'Verifier req.',
      'ws.m.queued': 'queued',
      'ws.m.reqHint': 'In flight / limit; "+N" is the number waiting (hidden when none). Below the limit with nothing waiting means the model has idle capacity.',
      'ws.queued': '{count} queued',
      'ws.resumedFrom': '↻ resumed from …{id}',
      'ws.resumes': '↻ continued {n}×',
      'ws.resumesHint': 'Time, model calls and tokens add up over every run; this run began at {at}',
      'ws.resumedBy': 'resumed by …{id}',
      'ws.m.replayed': 'Replayed calls',
      'ws.m.memo': 'Segments reused',
      'ws.m.memoHint': 'Identical text already asked about in another file of this batch (or the previous round): its detection result is reused and text that passed the blind review is not reviewed again. Counted per segment / value; kept in memory only.',
      'ws.m.replayedHint': 'Requests identical to ones answered before the interruption reuse the cached reply without calling the model; finished files pass quickly and real calls start where the batch stopped. Repeated requests within a batch are reused too.',
      'ws.blindSame': '⚠ Same as detector',
      'ws.blindSameHint': 'Verification and detection both use {model}: same blind spots, limited independence. Click to open settings.',
      'ws.cmp.only': 'Changes only',
      'ws.cmp.noHint': 'Segment number: its place in the file (the line number for text files)',
      'ws.cmp.jumpTo': 'Go to',
      'ws.cmp.jumpHint': 'Type a number from the # column and press Enter (switches to All)',
      'ws.cmp.jumpMissing': 'There is no row {n}.',
      'ws.cmp.jumpCapped': 'Row {n} is not in the comparison: the file is large and only its first {shown} segments were recorded.',
      'ws.cmp.earlier': '↑ Show earlier rows ({n} above)',
      'ws.pv.removed': 'Removed: the image is no longer in the deliverable.',
      'ws.pv.none': 'No image for this content could be read from the deliverable.',
      'ws.pv.zoom': 'Click to enlarge, click again to close',
      'ws.pv.alt': 'Image under review {n}',
      'ws.pv.skipped': '{n} more not drawable as an image (or larger than 4 MB)',
      'ws.cmp.mode.opaque': 'Images',
      'ws.rv.opaqueUnlocated': 'Content that cannot be checked (images …) · {n} not found in the table',
      'rules.imageCheck': 'Let the model read images in content that cannot be checked (signatures, seals, charts …)',
      'rules.imageCheckHint': 'When on, the review page can send images under review to the detection model, which sorts them, reads their text and suggests remove or keep; nothing is decided automatically. Images are sent to your configured model endpoint; the model must accept images.',
      'ws.vis.run': 'Read {n} images with the model',
      'ws.vis.runRest': 'Read the other {n} images',
      'ws.vis.runHint': 'Send the images to the detection model for a category and a suggestion (identical images are sent once)',
      'ws.vis.offHint': 'Off: Settings → Anonymization rules → read images with the model',
      'ws.vis.busyHint': 'A batch is running; the model is busy',
      'ws.vis.running': 'Model reading {done} / {total}',
      'ws.vis.removeSuggested': 'Remove suggested ({n})',
      'ws.vis.keepSuggested': 'Keep suggested ({n})',
      'ws.vis.removeHint': 'Signatures, seals, faces, ID documents, or images whose text holds identifiers',
      'ws.vis.keepHint': 'Charts, logos, blank or medical images whose text holds no identifiers; glance at the thumbnails first',
      'ws.vis.failed': 'Not read',
      'ws.vis.rules': 'Text in the image holds: {types}',
      'ws.vis.s.remove': 'remove',
      'ws.vis.s.keep': 'keep',
      'ws.vis.s.unknown': 'needs a person',
      'ws.vis.cat.signature': 'Signature',
      'ws.vis.cat.seal': 'Seal',
      'ws.vis.cat.face': 'Face / photo',
      'ws.vis.cat.id_document': 'ID document',
      'ws.vis.cat.scanned_text': 'Scanned text',
      'ws.vis.cat.medical_image': 'Medical image',
      'ws.vis.cat.chart': 'Chart',
      'ws.vis.cat.logo': 'Logo',
      'ws.vis.cat.blank': 'Blank',
      'ws.vis.cat.other': 'Other',
      'ws.lg.del': 'original',
      'ws.lg.ins': 'pseudonym',
      'ws.lg.flag': 'to review',
      'ws.lg.sus': 'long number · spot-check',
      'ws.cmp.nextJudge': 'Next to judge',
      'ws.cmp.scope.file': 'This file',
      'ws.cmp.scope.batch': 'Whole batch',
      'ws.cmp.scopeHint': 'Whether the buttons act on this file or the whole batch',
      'ws.cmp.noImagesHere': 'No images or similar content in this file; pick "Whole batch" on the right to handle the other files.',
      'ws.op.verifier': 'Verifier',
      'ws.op.detector': 'Detector re-judge',
      'ws.op.outcome': 'Outcome',
      'ws.op.detectorFirst': 'Detector',
      'ws.op.why': 'Why it came to you',
      'ws.op.mangledToken': 'took part of the code as a {label} number, replaced with {token}',
      'ws.op.mangledValue': 'replaced part of the number / date',
      'ws.op.mangledOut': 'half replaced, to a person',
      'ws.op.staleOut': 'restored with another item, nothing to change',
      'ws.op.staleWhy': 'Restored together with another item of the same value; original and result match. Mark it as handled.',
      'ws.op.stepReplace': 'Replace',
      'ws.op.roundUnknown': 'This batch did not record the round',
      'ws.op.roundSpan': 'Rounds {from}–{to}',
      'ws.op.roundSpanHint': 'Found by the program check in round {from}, still there in round {to} (the last)',
      'ws.op.roundOnceHint': 'Found by the program check in round {n}',
      'ws.op.roundLastHint': 'Still there at the check of round {n} (the last); earlier rounds were not recorded by this batch',
      'ws.op.verifierSawPseudo': 'not reported: it saw a pseudonym there, which it is told to skip',
      'ws.op.byWrap': ' ({by})',
      'ws.op.by.rule': 'rule match',
      'ws.op.by.llm': 'found by the detector',
      'ws.op.by.verify': 'replaced after the verifier reported it',
      'ws.op.by.batch': 'batch rescan: same value found in another file',
      'ws.op.by.header': 'whole column by field name',
      'ws.op.stepCheck': 'Program check',
      'ws.op.toPerson': 'to a person',
      'ws.op.readDid': 'cannot read this content, so cannot tell whether it holds identifiers',
      'ws.op.checkDid': 'the program check "{check}" failed (see the line above)',
      'ws.op.structureHow': 'A check of the whole file as written: embedded encoded content (XML inside base64 …) saved decoded does not read back as the processed text, so that field in the delivered file may differ from the processed result shown here. Keep it once if downstream does not need that field; to be safe, turn off "save decoded" in settings (keep the original encoding) and rerun these files.',
      'ws.op.mangledHow': 'Does the whole value point to a person? No (exam / device / serial number) → restore it; yes (record number, ID) → replace the whole value as that type; unsure → keep this once.',
      'ws.op.unlocated': 'not found in the text, to a person',
      'ws.op.format': 'program format check failed ({why}), to a person',
      'ws.op.round': 'Round {n}',
      'ws.op.dismissed': 'detector upheld, kept',
      'ws.op.disputed': 'still disputed, to a person',
      'ws.op.confirmed': 'confirmed, replaced',
      'ws.op.unjudged': 'not re-judged',
      'ws.pv.remove': 'Remove',
      'ws.pv.keepAll': 'Keep all',
      'ws.pv.gone': '{n} removed',
      'ws.pv.keep': 'Keep',
      'ws.pv.apply': 'Apply (remove {remove}, keep {keep})',
      'ws.rv.split': 'Removed {removed}, kept {kept}',
      'ws.cmp.rec': '#{n}',
      'ws.cmp.recHint': 'This file is a list of records; this is the record number',
      'ws.cmp.mode.all': 'All',
      'ws.cmp.mode.changed': 'Changes',
      'ws.cmp.mode.judge': 'To judge',
      'ws.cmp.expand': 'Show all',
      'ws.cmp.collapse': 'Collapse',
      'ws.cmp.onlyHint': 'Show only replaced and flagged segments; untick to show all content',
      'ws.stage1': '① PREPARE',
      'ws.stage2': '② PER FILE · PARALLEL',
      'ws.stage3': '③ FINISH',
      'ws.stage4': '④ DELIVER',
      'ws.loopWait': 'Loop pending',
      'ws.notNeeded': 'Not needed',
      'ws.noModel': 'No model',
      'ws.notDelivered': 'Not delivered',
      'ws.reviewHeld': 'Held · {count}',
      'ws.awaitReview': 'Awaiting review',
      'ws.reviewed': 'Reviewed',
      'ws.reviewNone': 'Not needed',
      'ws.delivered': 'Delivered',
      'ws.blindShared': '⚠ Detector doubles',
      'ws.blindHint': 'Verification model: {model}. Sees only the replaced content, not the detection results.',
      'ws.blindSharedHint': 'No separate verification model: the detector also reviews, so this is not independent. Click to open settings.',
      'ws.blindStats': 'OK {confirmed} · FP {dismissed} · split {disputed}',
      'ws.modelOf': 'Detection model: {model}',
      'ws.dicomActive': 'Bypass · DICOM metadata in progress (no model)',
      'ws.dicomDone': 'Bypass · {count} DICOM files (metadata only, no model)',
      'ws.dicomIdle': 'Bypass · DICOM (metadata only, no model)',
      'ws.cmp.rows.all': 'All content',
      'ws.cmp.rows.changed': 'Changes only',
      'ws.cmp.legend': 'Red: replaced original · green: pseudonym · orange: to review · dotted: long numbers kept, spot-check them',
      'ws.cmp.legacy': 'This batch recorded changed segments only (run before 0.8.1-dev.18).',
      'ws.cmp.empty': 'No text to compare in this file.',
      'ws.cmp.suspectHint': 'Long number left as is; check it is not an ID, phone or record number',
      'rules.opaqueTitle': 'Content that cannot be checked',
      'rules.opaqueHint': 'Images, PDFs, Word files, binary data, undecodable encodings and encrypted content cannot be read as text and never count as clean. By default they go to manual review, and the batch result stays out of the output root until review is complete.',
      'rules.opaqueLabel': 'Handling',
      'rules.opaqueLabelOther': 'Content other than images (PDF, Word, binary …)',
      'rules.removeImages': 'Remove images directly (on by default)',
      'rules.removeImagesHint': 'Images embedded in records (PNG, JPEG, GIF, BMP, TIFF) skip review and are replaced with a placeholder. Turned off, they are handled like other content that cannot be checked, as set below.',
      'rules.unwrapTitle': 'How encoded content is saved',
      'rules.unwrapHint': 'Content stored as base64 or hex in a field (including compressed content and EMR document containers inside it) is written as the decoded text once anonymized, so the delivered data can be read and searched directly. Turned off, it is written back in its original encoding, as the source system stores it.',
      'rules.unwrap': 'Save decoded (on by default)',
      'rules.opaqueReview': 'Manual review (default, recommended)',
      'rules.opaqueRemove': 'Remove automatically, leave an empty placeholder',
      'ws.rv.remove': 'Remove',
      'ws.rv.removeHint': 'Remove this content from the deliverable (images become an empty placeholder)',
      'ws.rv.keepOpaque': 'Keep',
      'ws.rv.keepHint': 'Checked by a person: contains no personal data, deliver as is',
      'ws.rv.removed': 'Removed',
      'ws.rv.bulkTitle': '{count} items cannot be checked (images …)',
      'ws.rv.bulkHint': 'Content the plugin cannot read (embedded images, binary, undecodable text), often signatures, stamps or scans. Remove = empty placeholder; keep = delivered as is, i.e. you vouch it holds no identity.',
      'ws.mx.pseudoHint': 'Click: a false positive, restore the original',
      'ws.mx.tip': 'Click a pseudonym in the result to revert a false positive; select text in either column to replace a miss.',
      'ws.mx.revertTitle': 'Revert: restore this pseudonym to its original',
      'ws.mx.addTitle': 'Missed identifier: replace the selected text',
      'ws.mx.type': 'Type',
      'ws.mx.scope.file': 'This file',
      'ws.mx.scope.batch': 'Whole batch',
      'ws.mx.rememberAllow': 'Never replace it again (add to allowed values)',
      'ws.mx.rememberAllowHint': 'Saved to settings: later batches no longer treat this value as an identifier.',
      'ws.mx.rememberForce': 'Always replace it (add to forced values)',
      'ws.mx.rememberForceHint': 'Saved to settings: later batches replace this value wherever it occurs.',
      'ws.mx.revertWarn': 'The original text will be in the deliverable; make sure it does not identify anyone.',
      'ws.mx.revertDo': 'Revert',
      'ws.mx.addDo': 'Replace',
      'ws.mx.cancel': 'Cancel',
      'ws.mx.reverted': '{token} restored: {count} places in {files} files.',
      'ws.mx.added': 'Replaced with {token}: {count} places in {files} files.',
      'ws.rv.judgeTitle': '{count} need your judgement',
      'ws.rv.opaqueHead': 'Cannot be checked (images …) · {n} / {total} open',
      'ws.rv.fileRemove': 'Remove all in file',
      'ws.rv.fileKeep': 'Keep all in file',
      'ws.rv.judgeBadge': 'Items that need your judgement',
      'ws.rv.opaqueBadge': 'Cannot be checked (images …)',
      'ws.rv.bulkRemove': 'Remove all ({count})',
      'ws.rv.bulkKeep': 'Keep all',
      'ws.rv.bulkDone': '{count} items decided.',
      'ws.withheldTag': 'Held',
      'ws.withheld': 'Items await review; the result stays out of the output folder and is delivered once all are decided.',
      'ws.rv.code.opaque': 'Cannot be checked',
      'ws.rv.code.opaque-token': 'Undecodable encoded string',
      'ws.rv.code.unreadable': 'Unreadable long string',
      'ws.rv.code.zip-failed': 'Archive could not be opened',
      'ws.rv.code.over-limit': 'Over the limit, not processed',
      'ws.rv.code.opaque-check': 'Check failed',
      'ws.cmp.title': 'Compare results',
      'ws.cmp.open': 'Compare results',
      'ws.cmp.openReview': 'Compare & review {count}',
      'ws.cmp.none': 'No comparison for this batch (run before 0.8.1, or no text files).',
      'ws.cmp.pick': 'Pick a file on the left.',
      'ws.cmp.nochange': 'No changes in this file.',
      'ws.sus.head': '{n} suspicious replacements: values replaced as names that do not look like names',
      'ws.sus.hint': 'Replaced as a name or doctor, but without a common surname or a clinical word (e.g. 脉搏): likely false positives. All are ticked; untick real names, then restore. Restoring puts the original back across the batch and adds it to allowed values.',
      'ws.sus.none': 'No suspicious replacements in this batch.',
      'ws.sus.all': 'All',
      'ws.sus.none2': 'None',
      'ws.sus.revertChosen': 'Restore {n} ticked (whole batch)',
      'ws.sus.progress': 'Restoring: {done} / {total} files',
      'ws.sus.done': 'Restored {n} pseudonyms, {count} places{tail}',
      'ws.sus.failedTail': '; {n} files failed',
      'ws.sus.more': 'Showing the first {shown} of {total}; the next ones appear after restoring.',
      'ws.cmp.f.suspicious': 'Suspicious',
      'ws.cmp.f.suspiciousHint': 'Values replaced as names that do not look like names; tick and restore across the batch',
      'ws.sus.original': 'Original',
      'ws.sus.pseudonym': 'Replaced with',
      'ws.sus.count': 'Places',
      'ws.sus.files': 'Files',
      'ws.sus.revert': 'Restore in batch',
      'ws.sus.revertHint': 'Restore this pseudonym to the original across the batch and add it to allowed values',
      'ws.cmp.attrs': 'Decoded fields piece by piece (with XML attributes, {n} rows)',
      'ws.cmp.attrsHint': 'By default each decoded field (the record in DCMT_CTT …) is one row with its decoded text; tick to split it into pieces, attributes such as @logicalidpath included',
      'ws.cmp.wholeTag': 'decoded text',
      'ws.cmp.wholeTagHint': 'The record text decoded from this field (left: before; right: the delivered file now), {n} pieces; tick "piece by piece" above for every piece and attribute',
      'ws.cmp.whole': 'Whole value',
      'ws.cmp.wholeOld': 'See whole value →',
      'ws.cmp.wholeOldHint': 'This batch\'s comparison cannot pair this decoded field row by row; see the whole value (read from the delivered file)',
      'ws.cmp.wholeHint': 'Compare everything decoded from this field side by side (left: before, right: the delivered file now)',
      'ws.cmp.wholeTitle': 'Whole value: {field}',
      'ws.cmp.wholeBefore': 'Before (decoded, {n} pieces)',
      'ws.cmp.wholeAfter': 'Delivered file (decoded, {n} pieces)',
      'ws.cmp.wholeAttrs': 'Include XML attributes',
      'ws.cmp.wholeClose': 'Close',
      'ws.cmp.misaligned': 'Note: in fields of this file saved decoded (rows whose field shows base64›…›), the Result column may show another piece of the same content, not this row\'s result. The delivered data is fine; the comparison of this batch was built by an older version and cannot be rebuilt. Judge these rows by the Original column.',
      'ws.cmp.alsoHidden': 'Field-wide items list only their first {shown} rows here; {n} more rows of those fields are not listed. Switch to "All" to see them.',
      'ws.cmp.judgeAbove': 'The items to judge have no matching row in the table; they are listed above. Switch to "All" to see the whole file.',
      'ws.cmp.judgeNone': 'No rows to judge in this file; switch to "All" or "Changed".',
      'ws.cmp.field': 'Field',
      'ws.cmp.before': 'Original',
      'ws.cmp.after': 'Result',
      'ws.cmp.more': '{shown} of {total} shown, show more',
      'ws.cmp.truncated': 'Large file: the first {shown} of {total} segments were recorded.',
      'ws.cmp.stats': '{changed} changed · {total} segments',
      'ws.cmp.prev': 'Previous',
      'ws.cmp.next': 'Next',
      'ws.cmp.keys': '↑ ↓ to switch files',
      'ws.cmp.f.all': 'All',
      'ws.cmp.f.changed': 'Changed',
      'ws.cmp.f.review': 'To review',
      'ws.cmp.f.images': 'Images',
      'ws.out.swap': 'Rep',
      'ws.out.restore': 'Res',
      'ws.out.keep': 'Kept',
      'ws.out.drop': 'Del',
      'ws.out.swapHint': '{n} replaced by a pseudonym (merges included)',
      'ws.out.restoreHint': '{n} restored (a mangled code put back)',
      'ws.out.keepHint': '{n} kept as written (not an identifier / keep this once / keep)',
      'ws.out.dropHint': '{n} images or similar removed',
      'ws.cmp.f.done': 'Reviewed',
      'ws.cmp.f.doneHint': 'Files whose review items are all decided; the table shows the decisions to check',
      'ws.cmp.f.reviewHint': 'Files with review items still open',
      'ws.cmp.mode.judged': 'Judged',
      'ws.rv.doneBadge': '{n} decided',
      'ws.cmp.f.imagesHint': 'Files with images (or other unreadable content), handled ones included; those still open are also under To review',
      'ws.cmp.skipped.too-large': 'File over 50 MB; no comparison recorded.',
      'ws.cmp.skipped.error': 'The comparison could not be built.',
      'ws.cmp.rowHint': 'Click to compare original and result',
      'ws.verifyModel': 'Verifier',
      'ws.m.speedGen': 'Generation tok/s',
      'ws.m.speedPrompt': 'Prompt tok/s',
      'ws.m.fitHint': 'Estimated from {n} calls by fitting duration = overhead + input tokens / prompt speed + output tokens / generation speed. Generation speed is the decode speed; with concurrency, queueing makes it lower.',
      'ws.m.fitFew': 'Too few samples ({n} calls); at least 30 with varying lengths are needed.',
      'ws.m.totalHint': 'All output tokens of the batch / elapsed time, concurrency included: overall throughput.',
      'ws.calls.fit': 'generation {gen} tok/s · prompt {prompt} tok/s',
      'ws.calls.io': 'In / out',
      'ws.m.speedTotal': 'tok/s total',
      'ws.m.memory': 'Heap',
      'ws.tab.review': 'Review',
      'ws.rv.none': 'Nothing in this batch needs manual review.',
      'ws.rv.running': 'Items needing manual review are listed when the batch finishes.',
      'ws.rv.open': '{count} to review',
      'ws.rv.reviewed': 'Reviewed {at}',
      'ws.rv.total': '{files} files · {items} items',
      'ws.rv.hint': 'Replacements are written to the deliverable (zip entries too) and the review copy; once all are decided the batch becomes completed',
      'ws.rv.allDone': 'All review items decided; the batch is now completed.',
      'ws.rv.copyPath': 'Copy copy path',
      'ws.rv.replace': 'Replace with pseudonym',
      'ws.rv.replaceWith': 'Replace with {to}',
      'ws.rv.allow': 'Not an identifier (never flag again)',
      'ws.rv.allowHint': 'Keep the text and add it to allowed values so it is no longer detected',
      'ws.rv.accept': 'Keep this once',
      'ws.rv.acceptHint': 'Keeps the original here; later batches still detect and report the same value',
      'ws.rv.noText': 'No locatable text for this item',
      'ws.rv.runningHint': 'A batch is running; replacing writes to the mapping vault, so wait until it finishes',
      'ws.rv.replaced': 'Replaced with {to} ({count}×)',
      'ws.rv.replacedAlready': 'Already {to} in the delivered data',
      'ws.rv.span': 'Replace whole run as {type}',
      'ws.rv.spanHint': 'Run to replace: "{run}"\nAfterwards only one new {type} pseudonym ("{label}-XXXXXX") is left; the vault keeps the full original.',
      'ws.rv.spanDone': 'Whole run replaced with {to} ({count}×)',
      'ws.rv.spanWith': 'Replaced with {to} along with the whole run',
      'ws.rv.allowed': 'Confirmed not an identifier; added to allowed values',
      'ws.rv.accepted': 'Kept',
      'ws.rv.ack': 'Noted',
      'ws.rv.ackHint': 'These files were not processed and are not in the delivered data; confirm that you know (handle them separately if needed)',
      'ws.rv.acked': 'Noted',
      'ws.rv.infoOnly': 'Listed only, nothing to decide',
      'ws.rv.batchHead': 'Not checked · {n} of {total} to confirm',
      'ws.rv.batchName': 'Whole batch: not processed',
      'ws.rv.batchSub': 'Unsupported or hidden files, DICOM pixels …',
      'ws.rv.batchBadge': 'Items to confirm as noted',
      'ws.rv.paths': 'Show the list ({n})',
      'ws.rv.pathsFiles': 'Show the files ({n})',
      'ws.rv.pathsMore': '{n} more not shown',
      'ws.rv.unreadWarn': 'The plugin cannot read this content and did not check it. It may hold record text or names; keeping it delivers it as it is.',
      'ws.rv.keepConfirmTitle': 'Deliver content nobody checked as it is?',
      'ws.rv.keepConfirmOne': 'The plugin cannot read this {kind} and did not check it; it may hold record text or names. Kept, it is delivered as it is.',
      'ws.rv.keepConfirmKind': 'content',
      'ws.rv.keepConfirmMany': '{n} of the {total} items to keep are content the plugin cannot read and did not check (PDF, Word, binary …); it may hold record text or names. Kept, it is delivered as it is.',
      'ws.rv.keepConfirmDo': 'Keep',
      'ws.rv.code.unsupported-files': 'Unsupported files',
      'ws.rv.code.hidden-files': 'Hidden files',
      'ws.rv.code.linked-files': 'Links',
      'ws.rv.code.dicom-pixels': 'DICOM pixels not checked',
      'ws.rv.code.system-files': 'System files',
      'ws.rv.code.skipped-field': 'Skipped field',
      'ws.rv.code.kept-identifiers': 'Kept identifiers',
      'ws.cmp.f.unchecked': 'Not checked',
      'ws.cmp.f.uncheckedHint': 'What was not checked: content that cannot be read (PDF, Word, binary, encoded strings; images aside), files not processed (unsupported, hidden, links, system files), DICOM pixels, and fields or identifier types the settings leave as they are',
      'ws.rv.rowsHere': '{n} rows of this field in this file, handled at once',
      'ws.rv.whole': 'Replace whole value as',
      'ws.rv.wholeHint': 'The value as a whole is an identifier: replace the whole original by one pseudonym (the same original gets the same pseudonym everywhere), like the other rows of this field',
      'ws.rv.wholeDone': 'Whole value replaced by a {type} pseudonym ({count})',
      'ws.rv.wholeWith': 'Replaced as a whole ({type}) with another item on the same value',
      'ws.rv.habit': 'The other {n} rows of this field were replaced as a whole ({type}); handle these the same way',
      'ws.rv.habitHint': 'In structured data a field means the same thing in every row; rows where only a piece was replaced are mostly a rule mistaking part of a long number for a phone or card number',
      'ws.rv.allField': 'Do the same for all {n} items of this field in the batch',
      'ws.rv.allFieldHint': 'Apply to every "pseudonym inside a code / partly replaced value" item naming this field, in every file of the batch',
      'ws.rv.fieldDone': 'Field {field}: {n} items handled',
      'ws.rv.fieldStarting': 'Field {field}: starting…',
      'ws.rv.fieldProgress': 'Field {field}: {done} / {total} handled, about {left} left (do not reload the page until it ends)',
      'ws.rv.leftMin': '{n} min',
      'ws.rv.leftSec': '{n} s',
      'ws.rv.allFieldHintRead': 'Apply to every "unreadable long string / encoded string" item naming this field, in every file of the batch',
      'ws.rv.allFieldHintText': 'Apply to every item of this field flagged by the same check, in every file of the batch (a replacement uses each item\'s own type)',
      'ws.rv.fieldPartly': 'Field {field}: {n} items handled, {failed} not ({first}); they stay under review',
      'ws.rv.allowFull': '"Values to leave alone" holds at most {max}; {n} more values were not added and are kept for this batch only. Tidy the list under Settings → Anonymization rules to add more',
      'ws.rv.unglue': 'Restore the value',
      'ws.rv.unglueHint': 'The value itself is not an identifier (a record number, a code); only part of it matched one and was replaced. Puts the original back for the pseudonym embedded there, restoring the whole value; only these places change.',
      'ws.rv.unglued': 'Restored {count}',
      'ws.rv.ungluedWith': 'Already restored with another item on the same value',
      'ws.rv.looseHead': '{n} not found in the table',
      'ws.rv.fileHead': '{n} about the whole file (no single row)',
      'ws.rv.staleValue': 'Original and result already match in every row of this field: restored with another item on the same value',
      'ws.rv.settle': 'Mark as handled',
      'ws.rv.gluedToken': '{token} sits inside a longer value',
      'ws.rv.gluedValue': 'Part of a number / date was replaced',
      'ws.rv.alsoHere': 'Same issue ({code}); handle it at its first place above',
      'ws.rv.keepReadHint': 'Keep when the values in these rows are codes or record numbers with nothing identifying; if you see a name or ID number, select it in the row to replace it',
      'ws.rv.unreadableHow': 'How: look at the original values in the rows above. Codes or record numbers with nothing identifying: Keep. If you can see a name, ID number or similar, select it in the row to replace it.',
      'ws.rv.alsoDone': 'The same item ({code}) changed this row too; outcome at its first place above',
      'ws.rv.absorb': 'Merge into {token} (delete the rest)',
      'ws.rv.absorbHint': '"{text}" sits right against the pseudonym {token}: the part of the same value left over (split by markup or a field). Deletes "{text}" where it touches a pseudonym, so the pseudonym stands for the whole value; "{text}" elsewhere in the file is untouched.',
      'ws.rv.absorbed': 'Deleted the leftover next to the pseudonym ({count})',
      'ws.rv.go': 'Review {count}',
      'ws.rv.code.residual': 'Rule rescan residual',
      'ws.rv.code.disputed': 'Verifier and detector disagree',
      'ws.rv.code.model-residual': 'Model review residual',
      'ws.rv.code.implausible-agreed': 'Both models reported, format check failed',
      'ws.rv.code.model-unlocated': 'Reported by the review, not located',
      'ws.rv.code.batch-recheck': 'Batch re-check incomplete',
      'ws.rv.code.not-removed': 'Original not removed',
      'ws.rv.code.structure': 'Structure check failed',
      'ws.rv.code.embedded': 'Pseudonym inside a code',
      'ws.rv.code.partial': 'Value partly replaced',
      'ws.rv.code.pipeline': 'Processing error',
      'ws.rv.code.load': 'Unreadable',
      'ws.rv.code.quasi': 'Quasi-identifier step failed',
      'ws.picked': '{count} selected',
      'ws.pickedClear': 'Clear',
      'ws.pickedRemove': 'Remove',
      'ws.pickedName': '{first} +{count}',
      'ws.resume': 'Resume',
      'ws.resumeHint': 'Continue this batch (same batch id): finished files and model calls are reused so only the rest is processed; time, model calls and tokens keep adding up. You may switch the model in Settings first; if the input is not found on this computer you are asked where it is now',
      'ws.calls.r.cached': 'Replayed',
      'ws.queueCount': '{done} / {total} files',
      'ws.gaugeHint': 'Progress by data volume: processed bytes (including an estimate for files in progress) ÷ total bytes',
      'ws.gaugeHintFiles': 'No data-volume record for this batch; by file count',
      'ws.byFiles': 'by files',
      'ws.del.clear': 'Clear',
      'ws.del.clearTitle': 'Clear batch history',
      'ws.del.clearGo': 'Delete all',
      'ws.del.allCount': '{count} batch records',
      'ws.del.keepRunning': '(a running batch is kept)',
      'ws.del.allRecords': 'Deletes the reports, review copies, advice, model-call logs and path maps, and empties the history. This cannot be undone.',
      'ws.del.allDeliverable': 'Also delete their deliverables in the output folders',
      'ws.del.partial': '{removed} deleted, {failed} failed: {first}',
      'ws.del.title': 'Delete batch record',
      'ws.del.records': 'Deletes this batch\'s report, review copies, advice, model-call log and path map, and removes it from the history. This cannot be undone.',
      'ws.del.deliverable': 'Also delete the deliverable: {path}',
      'ws.del.noDeliverable': 'This batch has no deliverable',
      'ws.del.vault': 'The vault is kept, so delivered data can still be restored. Use anonymize_undo_mappings to withdraw this batch\'s new mappings.',
      'ws.del.cancel': 'Cancel',
      'ws.del.go': 'Delete',
      'ws.del.busy': 'Deleting…',
      'ws.m.mem': 'Memory {now} GB (peak {peak} / limit {limit} GB, {pct}%)',
      'ws.m.memHint': 'Heap of the local plugin process (shared with the Harness). Near the limit the process can run out of memory; lower Files per chunk.',
      'ws.report.full': 'Full screen',
      'ws.drawer.exit': 'Exit full screen',
      'ws.drawer.fullHint': 'The bottom panel (files, log, calls, cross-check, notes, advice, report) fills the window',
      'ws.drawer.exitHint': 'Back to the normal layout (Esc)',
      'ws.perMin': '/min',
      'ws.spark.avg': 'overall {rate} ({secs} s/file)',
      'ws.spark.now': 'now',
      'ws.spark.nowHint': 'Throughput over the last 2 minutes',
      'ws.spark.peak': 'peak {rate} (30 s)',
      'ws.m.remaining': 'Left',
      'ws.m.eta': 'ETA',
      'ws.m.perFile': '{secs} s/file',
      'ws.calls.strip': 'Call durations',
      'ws.allSettings': 'All settings',
      'ws.helpTitle': 'Processing reference',
      'ws.helpHint': 'Processing reference',
      'ws.tab.calls': 'Model calls',
      'ws.calls.empty': 'Each model call is listed here once the batch starts calling the model.',
      'ws.calls.noModel': 'This batch ran without a model (rules only); there are no model calls.',
      'ws.calls.count': '{count} calls',
      'ws.calls.avg': 'avg',
      'ws.calls.timeout': 'timeouts',
      'ws.calls.failed': 'failed',
      'ws.calls.latest': 'latest {count} shown',
      'ws.calls.window': '{count} around the selected call shown',
      'ws.calls.segments': 'Segments',
      'ws.calls.ms': 'Time',
      'ws.calls.r.ok': 'OK',
      'ws.calls.r.timeout': 'Timeout',
      'ws.calls.r.bad-json': 'Unparsable',
      'ws.calls.r.cancelled': 'Cancelled',
      'ws.calls.r.network': 'Unreachable',
      'ws.calls.r.empty-response': 'Empty reply',
      'ws.calls.r.http': 'HTTP {status}',
      'ws.calls.r.http-error': 'HTTP error',
      'ws.calls.r.error': 'Error',
      'ws.calls.r.llm-error': 'Model error',
      'ws.calls.r.llm-failed': 'Model call failed',
      'ws.calls.r.no-model': 'No model configured',
      'ws.calls.r.no-base-url': 'No endpoint configured',
      'ws.src.panel': 'From: page',
      'ws.src.command': 'From: /anonymize',
      'ws.src.agent': 'From: agent session',
      'ws.src.api': 'From: other',
      'ws.adv.title': 'Improvements',
      'ws.adv.none': 'After a batch finishes, setting suggestions based on its statistics appear here.',
      'ws.adv.running': 'Suggestions appear when the batch finishes.',
      'ws.adv.clean': 'Nothing to adjust for this batch.',
      'ws.adv.allDone': 'All suggestions for this batch are adopted.',
      'ws.adv.confirm': 'Confirm',
      'ws.adv.adopt': 'Adopt',
      'ws.adv.dismiss': 'Dismiss',
      'ws.adv.pickFirst': 'Tick the items to adopt first.',
      'ws.adv.adopted': 'Adopted: {title}. Applies from the next batch.',
      'ws.adv.spread': 'spread {count}',
      'ws.adv.hits': '{count} notices',
      'ws.adv.plugin': 'Plugin',
      'ws.adv.draftTitle': '{count} issues need a plugin change',
      'ws.adv.draftHint': 'Settings cannot fix these. A draft was generated with issue types, counts and extensions only, without original values, paths or field names. Paste it into a conversation for the agent to change the plugin, or review it and file an issue.',
      'ws.adv.copyDraft': 'Copy draft',
      'ws.adv.preview': 'Preview',
      'ws.adv.hide': 'Hide',
      'ws.adv.copied': 'Draft copied.',
      'ws.adv.doneCount': '{count} adopted.',
      'ws.col.replaced': 'Replaced',
      'ws.reviewCopies': 'Review',
      'ws.copy': 'Copy',
      'ws.latest': 'Latest',
      'ws.pickDir': 'Folder…',
      'ws.pickFile': 'File / zip…',
      'ws.result': 'Deliverable',
      'ws.records': 'Records',
      'ws.stageA': 'STAGE A · DETECT & REPLACE',
      'ws.stageB': 'STAGE B · REMEDIATE & OUTPUT',
      'ws.loop': 'Re-judge → rule checks · up to {rounds} rounds',
      'ws.trend': 'Throughput (files/min)',
      'ws.unitEntities': 'replacements',
    }

    // Usage guide shown in Settings. Keep it in step with lib/pipeline.js.
    const GUIDE = {
      zh: [
        { title: '它做什么', items: [
          '批量处理目录中的 txt、md、csv、json、xlsx 文件，找出能直接识别个人身份的信息，替换成稳定假名，并生成审计报告。',
          '处理的标识符：姓名、医生/医护姓名、身份证号、电话、邮箱、地址、病历号、住院号、就诊号、社保号、银行卡号、医院名称。',
          '假名形如「化名-9F3A2C」「证件-1F0B67」：同一个原值在所有文件、所有批次（同一输出根目录）中得到同一个假名，便于关联分析。',
          '文件结构保持不变：文本行数、CSV/Excel 的行列与表头、JSON 的键和类型都不变，只替换命中的那一段文字。',
          '处理方式可在下方「匿名化规则」中逐类配置：标识符可选稳定假名、部分遮盖、类型标签或保留；准标识符（日期、年龄、性别）默认不处理，开启后可选平移、泛化或标签；邮编属于标识符，始终处理（保留前 3 位或类型标签）。',
        ] },
        { title: '怎么用', ordered: true, items: [
          '在本页填写模型端点和模型名称，点「测试连接」，确认后点「保存」。模型留空则只用规则识别。',
          '打开左侧栏「医疗数据匿名化」，选择输入目录或文件（支持 .zip），点「开始」。匿名化文件写到单独的输出目录，源文件只读、绝不修改。',
          '在批次详情里查看报告。发现规则误判时，修改规则后可用 anonymize_undo_mappings 撤销该批新增的映射再重跑。',
          '也可以在聊天框输入 /anonymize <目录>，或让 Agent 调用 anonymize_start 等工具。'
        ] },
        { title: '每个文件的处理流程', ordered: true, items: [
          '字段策略：表头或键名是姓名、身份证号、电话、地址等的列整格替换，包括 PTT_NM、ID_CRD_NO、CTCT_TEL_NO、MDC_ORG_NM 等常见医院导出字段。',
          '规则扫描：身份证号（校验位验证）、手机/座机、邮箱、银行卡号（Luhn 校验）、病历号，以及「姓名：」「住址：」这类带标签的字段。',
          '模型发现（第 1 次调用模型）：模型只回答「哪一段、什么类型、原文是什么」，插件再到原文里逐字定位；不使用模型给出的位置，避免改错。',
          '假名替换：按 类型+原值 计算稳定假名，只替换命中的区间，其余内容一个字节都不动。',
          '复核（第 2 次调用模型）：模型检查替换后的文本是否还有残留，同时做规则复扫、原值是否已清除、结构是否一致的检查。',
          '定向修复：复核发现的残留会在下一轮直接替换，最多重复「核验轮次上限」次；仍解决不了的标为「待复核」，写进报告的人工复核清单。',
          '准标识符（开启时）：在标识符处理完后，按规则确定性地处理日期、年龄、性别，不经过模型（邮编不论是否开启都按同样方式处理）。日期平移对同一输出根目录使用同一个偏移量，日期之间的间隔保持不变。',
        ] },
        { title: '输出在哪里', items: [
          '输出根目录/<输入名>：交付数据。输入是目录就是同名文件夹（名称中的标识符已替换），输入是单个文件就是那个文件；里面只有匿名化后的数据，可以整个拿走。同名已存在时加「 (2)」，不会覆盖旧结果。',
          '输出根目录/_records/runs/<批次号>/report.md：报告，包括每个文件的实体统计、结构校验、残留问题和人工复核清单；报告里不出现原值。取消或失败的批次，部分结果留在同目录的 staging/，不放到输出根目录的 output。待复核文件的匿名化副本单独放在同目录的 review/（zip 里的也已取出），不用解压交付数据就能检查。',
          '输出根目录/_records/vault.sqlite：映射库（原值 ↔ 假名），权限 600；设了口令时每条原值单独加密。它是还原钥匙，泄露等同原文泄露，请与交付数据分开保管。旧版本的 vault.json 在第一次使用时并入，原文件保留不动；旧版本放在输出根目录下的 vault.json、index.json、runs/ 会在下次运行时自动移入 _records。',
          '不设置输出根目录时，写到输入目录旁的 _medical-anonymizer 文件夹（旧版本的隐藏目录 .medical-anonymizer 会在下次运行时自动改名沿用）；以后对上级目录做匿名化时会自动跳过它。模型调用次数不设上限；报告会记录源文件在运行前后是否一致。',
        ] },
        { title: '注意事项', items: [
          '模型会看到原文。请使用本机或可信内网的模型端点，不要用公网云服务处理患者数据。',
          '默认只处理直接标识符。邮编始终处理；开启准标识符后另外覆盖日期、年龄、性别的文本值；科室、机构代码等不处理。文件名和目录名里的姓名、证件号、手机号、病人编号、住院号/门诊号会替换，原路径对照写在 _records/records.sqlite（与映射库同样敏感）。',
          '部分遮盖会保留一部分原值，且不可还原；需要能还原时请用稳定假名。日期平移后不要对输出再跑一遍，否则会被平移两次。',
          '不支持 Word、PDF、图片；DICOM 只处理元数据。zip 会解压到临时目录处理，结果按同名文件夹交付、不再打包（嵌套最多 3 层，有防 zip 炸弹限制）。跳过的文件在报告的「注意」里列出；文件很多时自动分组处理，不丢文件。',
          '状态为「待复核」的批次请先人工确认报告中的问题，再对外发布数据。本工具不等于合规认证。',
        ] },
      ],
      en: [
        { title: 'What it does', items: [
          'Processes txt, md, csv, json, and xlsx files in a directory, finds direct identifiers, replaces them with stable pseudonyms, and writes an audit report.',
          'Identifiers: name, doctor/staff name, Chinese ID, phone, email, address, medical-record number, admission number, visit number, social-security number, bank card, hospital.',
          'Pseudonyms look like 化名-9F3A2C or 证件-1F0B67. The same value gets the same token in every file and batch that shares an output root.',
          'Structure is preserved: line counts, CSV/Excel rows, columns and headers, and JSON keys and types stay the same; only matched text changes.',
          'Treatment is configurable per type under Anonymization rules: identifiers can be pseudonymized, partially masked, labelled, or kept; quasi-identifiers (date, age, sex) are off by default and can be shifted, generalized, or labelled; postal codes are identifiers and are always processed (first 3 digits kept, or a type label).',
        ] },
        { title: 'How to use', ordered: true, items: [
          'Enter the model endpoint and name here, press Test connection, then Save. Leave the model empty to use rules only.',
          'Open Medical Anonymization in the left sidebar, choose an input directory or file (.zip supported), and press Start. Output goes to a separate folder; source files are read-only and never modified.',
          'Read the report in the batch detail. If a rule misfired, fix the rule, withdraw that batch\'s new mappings with anonymize_undo_mappings, and run again.',
          'You can also type /anonymize <dir> in the composer or ask the agent to use anonymize_start and the related tools.'
        ] },
        { title: 'Per-file pipeline', ordered: true, items: [
          'Field policy: columns or keys such as name, ID, phone, and address are replaced as a whole, including hospital export fields like PTT_NM, ID_CRD_NO, CTCT_TEL_NO, and MDC_ORG_NM.',
          'Rule scan: Chinese ID (checksum), mobile/landline, email, bank card (Luhn), record numbers, and labeled fields such as 姓名： or 住址：.',
          'Model discovery (model call 1): the model only says which segment, which type, and the exact text; the plugin locates that text itself and never trusts model offsets.',
          'Pseudonymization: a stable token per type and value; only the matched span is replaced.',
          'Verification (model call 2): the model checks the result for leftovers, alongside a rule re-scan, an original-value absence check, and a structure check.',
          'Repair: confirmed leftovers are replaced in the next round, up to the verification-round limit; anything still unresolved is marked Needs review and listed in the report.',
          'Quasi-identifiers (when on): after identifiers, dates, ages, and sex are handled deterministically, without the model (postal codes are handled the same way whether or not this is on). Date shifting uses one offset per output root, so intervals between dates are preserved.',
        ] },
        { title: 'Where output goes', items: [
          '<output root>/<input name>: the finished result — a folder named after the input directory (identifiers in the name replaced), or the single file. It holds anonymized data only and can be taken as is. An existing name gets " (2)"; earlier results are never overwritten.',
          '<output root>/_records/runs/<batch>/report.md: per-file counts, structure checks, leftovers, and the manual-review list; no original values. A cancelled or failed batch keeps its partial result in staging/ there, not in output/. Anonymized copies of files that need review are placed loose in review/ there (taken out of zips too), so they can be checked without unpacking the result.',
          '<output root>/_records/vault.sqlite: original ↔ pseudonym map, mode 600; with a passphrase each original is encrypted on its own. It is the re-identification key; store it apart from the results. The vault.json of older versions is imported on first use and left as it was; vault.json, index.json and runs/ left in the output root by older versions move into _records on the next run.',
          'With no output root set, output goes to a _medical-anonymizer folder beside the input (an older hidden .medical-anonymizer is renamed and reused on the next run); it is skipped when a parent directory is anonymized later. Model calls are not capped; the report records whether source files were unchanged.',
        ] },
        { title: 'Cautions', items: [
          'The model sees the original text. Use a local or trusted internal endpoint, never a public cloud service, for patient data.',
          'By default only direct identifiers are processed. Postal codes are always processed; quasi-identifier handling adds text values of date, age, and sex only; department and institution codes are not touched, while names, ID and phone numbers, patient numbers, and admission/visit numbers in file and folder names are replaced (the original-path map is saved in _records/records.sqlite, as sensitive as the vault).',
          'Partial masks keep part of the original and cannot be reversed; use pseudonyms when you need restoration. Do not re-run date shifting on its own output, or dates shift twice.',
          'Word, PDF, and images are not supported; DICOM gets metadata-only processing. Zip archives are extracted to a temporary folder and delivered unpacked, as a folder named after the zip (up to 3 nesting levels, with zip-bomb limits). Skipped files are listed in the report; large inputs are split into chunks automatically, nothing is dropped.',
          'Review every Needs review item before publishing. This tool is not a compliance certification.',
        ] },
      ],
    }

    const CSS = `
      .ma-section{max-width:820px;display:flex;flex-direction:column;gap:14px;color:var(--dsw-alias-label-primary)}
      .ma-section.ma-settings{max-width:none;box-sizing:border-box;height:calc(min(800px, calc(100vh - 2 * max(24px, var(--dsh-frame-overlay-top,24px)))) - 78px)}
      .ma-settings>*{flex:none}
      .ma-settings>[role=tabpanel]{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;margin-right:calc(-1 * var(--ma-shell-pad,24px));padding-right:var(--ma-shell-pad,24px)}
      .ma-page{height:100%;overflow:auto;box-sizing:border-box;padding:28px 32px 40px;color:var(--dsw-alias-label-primary)}
      .ma-page-inner{max-width:980px;margin:0 auto;display:flex;flex-direction:column;gap:14px}
      .ma-heading{margin:0;font-size:18px;font-weight:600}
      .ma-intro{margin:0;font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary)}
      .ma-card{border:1px solid var(--dsw-alias-border-l2);border-radius:10px;padding:14px 16px;display:flex;flex-direction:column;gap:10px;background:var(--dsw-alias-bg-layer-1)}
      .ma-card h3,.ma-card h4{margin:0;font-size:14px;font-weight:600}
      .ma-card-head{display:flex;align-items:center;gap:10px}
      .ma-card-head h3{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .ma-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
      .ma-field{display:flex;flex-direction:column;gap:5px;font-size:12px;color:var(--dsw-alias-label-secondary);min-width:0}
      .ma-field.ma-wide{grid-column:1 / -1}
      .ma-input{height:30px;border:1px solid var(--dsw-alias-border-l2);border-radius:7px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);padding:0 9px;font:inherit;font-size:13px;min-width:0}
      .ma-textarea{height:auto;min-height:84px;padding:6px 9px;resize:vertical;font-family:var(--dsw-font-mono,ui-monospace,monospace);font-size:12px;line-height:1.5}
      .ma-input:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-alias-brand-primary);outline-offset:1px}
      .ma-inline{display:flex;gap:8px}
      .ma-inline .ma-input{flex:1}
      .ma-check{display:flex;align-items:center;gap:7px;font-size:13px;color:var(--dsw-alias-label-primary)}
      .ma-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
      .ma-btn{height:30px;padding:0 12px;border-radius:7px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;cursor:pointer}
      .ma-btn:hover{background:var(--dsw-alias-bg-overlay)}
      .ma-btn:disabled{opacity:.5;cursor:default}
      .ma-btn.ma-primary{background:var(--dsw-alias-brand-primary);border-color:var(--dsw-alias-brand-primary);color:#fff}
      .ma-btn.ma-danger{background:var(--dsw-alias-state-danger-primary, #d4380d);border-color:var(--dsw-alias-state-danger-primary, #d4380d);color:#fff}
      .ma-btn.ma-small{height:26px;padding:0 9px;font-size:12px}
      .ma-link{background:none;border:0;padding:0;font:inherit;font-size:12px;color:var(--dsw-alias-brand-primary);cursor:pointer}
      .ma-hint{font-size:12px;color:var(--dsw-alias-label-secondary);min-height:16px;line-height:16px}
      .ma-hint.ma-error{color:var(--dsw-alias-state-error-primary)}
      .ma-hint.ma-ok{color:var(--dsw-alias-state-success-primary)}
      .ma-hint.ma-warn{color:var(--dsw-alias-state-warn-primary)}
      p.ma-hint{margin:0}
      .ma-prompts{margin-top:8px;font-size:12px}
      .ma-prompts>summary{cursor:pointer;color:var(--dsw-alias-label-secondary);user-select:none}
      .ma-prompt{margin-top:8px}
      .ws-cmp-sus{overflow:auto}
      .ws-sus{display:flex;flex-direction:column;gap:6px;padding:10px 12px;font-size:12px;min-height:0}
      .ws-sus-top{display:flex;align-items:center;gap:12px}
      .ws-sus-top>b{font-size:13px}
      .ws-sus-body{flex:1;min-height:0;overflow:auto}
      .ws-sus-body thead th{position:sticky;top:0;background:var(--dsw-alias-bg-base)}
      .ws-sus-off td{opacity:.45}
      .ma-format-table{width:100%;margin:8px 0;border-collapse:collapse;font-size:12px}
      .ma-format-table th,.ma-format-table td{text-align:left;vertical-align:top;padding:5px 8px;border-bottom:1px solid var(--dsw-alias-border-l2)}
      .ma-format-table td:first-child{white-space:nowrap;font-weight:600}
      .ma-prompt>b{display:block;font-size:12px;margin-bottom:4px}
      .ma-prompt pre{margin:0;max-height:320px;overflow:auto;white-space:pre-wrap;word-break:break-word;padding:8px 10px;border-radius:6px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);font-size:11.5px;line-height:1.6;font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
      .ma-savebar{position:relative;z-index:2;display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 calc(-1 * var(--ma-shell-pad,24px)) calc(-1 * var(--ma-shell-pad,24px));padding:12px var(--ma-shell-pad,24px) 16px;border-top:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2)}
      .ma-tabs{display:flex;gap:2px;box-shadow:inset 0 -1px 0 var(--dsw-alias-border-l2);overflow-x:auto;overflow-y:hidden;scrollbar-width:none}
      .ma-tabs::-webkit-scrollbar{display:none}
      .ma-tab{position:relative;flex:none;display:inline-flex;align-items:center;gap:6px;background:none;border:0;border-bottom:2px solid transparent;padding:8px 12px;font:inherit;font-size:13px;color:var(--dsw-alias-label-secondary);cursor:pointer;white-space:nowrap}
      .ma-tab:hover{color:var(--dsw-alias-label-primary)}
      .ma-tab[aria-selected="true"]{color:var(--dsw-alias-label-primary);font-weight:600;border-bottom-color:var(--dsw-alias-brand-primary)}
      .ma-tab:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-alias-brand-primary);outline-offset:-2px;border-radius:6px}
      .ma-dot{width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-state-warn-primary)}
      .ma-panel{display:flex;flex-direction:column;gap:12px;min-height:240px}
      .ma-block-head{display:flex;align-items:flex-start;gap:12px;flex-wrap:wrap}
      .ma-block-head>div:first-child{flex:1;min-width:220px;display:flex;flex-direction:column;gap:3px}
      .ma-block-head h3{margin:0;font-size:14px;font-weight:600}
      .ma-rules{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px}
      .ma-rule{display:grid;grid-template-columns:64px minmax(0,1fr);align-items:center;gap:4px 10px;padding:8px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-base)}
      .ma-rule-name{font-size:13px;font-weight:500}
      .ma-rule .ma-select{width:100%}
      .ma-rule .ma-mono{grid-column:2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .ma-rule.ma-off{opacity:.45}
      .ma-divider{border:0;border-top:1px solid var(--dsw-alias-border-l1);margin:4px 0}
      .ma-savebar .ma-hint{flex:1;min-width:160px}
      .ma-summary{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:12px;color:var(--dsw-alias-label-secondary)}
      .ma-table{width:100%;border-collapse:collapse;font-size:13px}
      .ma-table th{text-align:left;font-weight:500;font-size:12px;color:var(--dsw-alias-label-secondary);padding:5px 8px;border-bottom:1px solid var(--dsw-alias-border-l2)}
      .ma-table td{padding:6px 8px;border-bottom:1px solid var(--dsw-alias-border-l1);vertical-align:top}
      .ma-table tr.ma-click{cursor:pointer}
      .ma-table tr.ma-click:hover td{background:var(--dsw-alias-bg-layer-2)}
      .ma-table tr.ma-selected td{background:var(--dsw-alias-bg-layer-2)}
      .ma-chip{display:inline-flex;align-items:center;height:20px;padding:0 8px;border-radius:999px;font-size:11px;border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary);white-space:nowrap}
      .ma-chip.ma-running{color:var(--dsw-alias-state-warn-primary);border-color:var(--dsw-alias-state-warn-primary)}
      .ma-chip.ma-ok{color:var(--dsw-alias-state-success-primary);border-color:var(--dsw-alias-state-success-primary)}
      .ma-chip.ma-bad{color:var(--dsw-alias-state-error-primary);border-color:var(--dsw-alias-state-error-primary)}
      .ma-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
      .ma-stat{border:1px solid var(--dsw-alias-border-l1);border-radius:8px;padding:8px 10px;display:flex;flex-direction:column;gap:2px;background:var(--dsw-alias-bg-base)}
      .ma-stat b{font-size:16px;font-weight:600}
      .ma-stat span{font-size:11px;color:var(--dsw-alias-label-secondary)}
      .ma-pre{margin:0;padding:12px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-base);font-size:12px;line-height:18px;white-space:pre-wrap;word-break:break-word;max-height:480px;overflow:auto}
      .ma-mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;color:var(--dsw-alias-label-secondary);word-break:break-all}
      .ma-empty{font-size:13px;color:var(--dsw-alias-label-secondary);margin:0}
      .ma-banner{border:1px solid var(--dsw-alias-state-error-primary);border-radius:8px;padding:9px 12px;font-size:12px;color:var(--dsw-alias-state-error-primary)}
      .ws-cmp-attrs{font-size:12px;margin-left:8px}
      .ws-cmp-wholecell{max-height:420px;overflow:auto;white-space:pre-wrap;word-break:break-word}
      .ws-cmp-wholecell del{background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 18%,transparent);text-decoration:none}
      .ws-cmp-wholetag{display:block;margin-top:2px;font-size:10.5px;color:var(--wd-ink3)}
      .ws-cmp-whole{display:none;margin-left:6px;font-size:11px}
      .ws-cmp-table tr:hover .ws-cmp-whole{display:inline}
      .ws-mx.ws-whole{position:fixed;left:4vw;top:6vh;width:92vw;height:86vh;max-width:none;display:flex;flex-direction:column;gap:8px;z-index:60}
      .ws-whole-head{display:flex;align-items:center;gap:12px}
      .ws-whole-cols{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;gap:10px}
      .ws-whole-cols>div{display:flex;flex-direction:column;min-height:0;gap:4px}
      .ws-whole-pane{flex:1;min-height:0;overflow:auto;margin:0;padding:8px 10px;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;white-space:pre-wrap;word-break:break-all;font-size:12px;line-height:1.6}
      .ws-whole-pane del{background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 18%,transparent);text-decoration:none}
      .ws-whole-pane ins{background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 22%,transparent);text-decoration:none}
      .ws-cmp-misaligned{margin:6px 10px;border-color:var(--dsw-alias-state-warn-primary);color:var(--dsw-alias-state-warn-primary);background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 7%,transparent)}
      .ma-banner.ma-banner-info{border-color:var(--ws-accent, var(--dsw-alias-border-primary, #888));color:inherit}
      .ma-path{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
      .ma-select{height:28px;padding:0 6px}
      .ma-table tr.ma-off td{opacity:.45}
      .ma-subhead{margin:6px 0 0;font-size:13px;font-weight:600}
      .ma-guide{border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-bg-layer-1)}
      .ma-guide>summary{cursor:pointer;padding:12px 16px;font-size:14px;font-weight:600;list-style-position:inside}
      .ma-guide[open]>summary{border-bottom:1px solid var(--dsw-alias-border-l1)}
      .ma-guide-body{padding:4px 16px 14px;display:flex;flex-direction:column;gap:4px}
      .ma-guide-body h4{margin:10px 0 2px;font-size:13px;font-weight:600}
      .ma-guide-body ol,.ma-guide-body ul{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:4px}
      .ma-guide-body li{font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary)}
    `

    const HELP_CSS = `
      .ma-help-host{--ws-accent:#0e9f98}
      .ma-help-title{margin:22px 0 0}
      .ws-help h4{margin:18px 0 8px;font-size:13px;letter-spacing:.5px;color:var(--ws-accent);border-bottom:1px solid color-mix(in srgb,var(--ws-accent) 25%,transparent);padding-bottom:4px}
      .ws-help-table{width:100%;border-collapse:collapse;font-size:12.5px}
      .ws-help-table th{text-align:left;font-weight:600;font-size:11.5px;color:var(--dsw-alias-label-secondary);background:color-mix(in srgb,var(--ws-accent) 7%,transparent);padding:5px 8px}
      .ws-help-table td{padding:5px 8px;border-bottom:1px solid var(--dsw-alias-border-l1);vertical-align:top;color:var(--dsw-alias-label-primary)}
      .ws-help-stage{white-space:nowrap;font-weight:600}
      .ws-help-stage em,.ws-hf-node em{font-style:normal;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10px;color:var(--dsw-alias-label-secondary);margin-right:5px}
      .ws-help-sub{margin:10px 0 6px;font-size:11.5px;color:var(--dsw-alias-label-secondary)}
      .ws-help-chips{display:flex;flex-wrap:wrap;gap:5px}
      .ws-help-chip{display:inline-flex;align-items:center;gap:6px;padding:2px 8px;border-radius:5px;font-size:12px;border:1px solid color-mix(in srgb,var(--ws-accent) 35%,transparent);background:color-mix(in srgb,var(--ws-accent) 6%,transparent)}
      .ws-help-chip i{font-style:normal;font-size:10.5px;color:var(--dsw-alias-label-secondary)}
      .ws-help-flow,.ws-help-loop{display:flex;align-items:center;flex-wrap:wrap;gap:6px}
      .ws-help-loop{margin-top:8px;padding-left:14px}
      .ws-help-note{margin:8px 0;font-size:11.5px;color:var(--dsw-alias-label-secondary)}
      .ws-help-two{display:grid;grid-template-columns:1fr 1fr;gap:20px}
      .ws-help-dl{display:grid;grid-template-columns:auto 1fr;gap:5px 12px;margin:0;font-size:12.5px}
      .ws-help-dl dt{font-weight:600;white-space:nowrap}
      .ws-help-dl dd{margin:0;color:var(--dsw-alias-label-secondary)}
      .ws-help-tree{font-size:12px;display:flex;flex-direction:column;gap:3px;padding:8px 10px;border-radius:6px;background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l1)}
      .ws-help-tree div{display:flex;gap:10px;align-items:baseline}
      .ws-help-tree code{flex:none;white-space:pre;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.5px}
      .ws-help-tree span{color:var(--dsw-alias-label-secondary);font-size:11px}
      @media (max-width:760px){.ws-help-two{grid-template-columns:1fr}}
      .ws-help{font-size:13px;line-height:20px}
      .ws-help>h4:first-child{margin-top:0}
    `
    const WS_CSS = `
      .ws-page{height:100%;overflow:hidden;padding:10px 14px 12px;display:flex;flex-direction:column;gap:10px;font-size:13px}
      .ws-page .ma-mono{word-break:normal}
      .ws-head{flex:none;display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:6px 12px 6px calc(12px + var(--ws-inset,0px));border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-bg-layer-1)}
      .ws-brand{display:flex;align-items:center;gap:10px;flex:1;min-width:220px}
      .ws-brand h2{margin:0;font-size:15px;font-weight:700;letter-spacing:.5px}
      .ws-brand>div>span{font-size:11px;color:var(--dsw-alias-label-secondary);letter-spacing:1px;text-transform:uppercase}
      .ws-brand-mark{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:8px;background:var(--ws-accent);color:#fff}
      .ws-status{display:flex;align-items:center;gap:8px;padding:4px 12px 4px 10px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2);min-width:150px}
      .ws-status>div{display:flex;flex-direction:column;line-height:16px}
      .ws-status b{font-size:13px}
      .ws-clock{display:flex;flex-direction:column;align-items:flex-end;line-height:16px;padding:0 4px}
      .ws-clock span{font-size:10px;color:var(--dsw-alias-label-secondary);letter-spacing:1px}
      .ws-clock b{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:18px;font-weight:600;letter-spacing:1px;line-height:22px}
      .ws-clock.wd-clk{padding-right:14px;margin-right:6px;border-right:1px solid var(--dsw-alias-border-l1)}
      .ws-clock.wd-ver{margin-right:6px}
      .ws-clock.wd-ver b{font-size:12.5px;font-weight:500;letter-spacing:0;color:var(--dsw-alias-label-secondary)}
      .ws-clock.wd-pct{padding-right:14px;margin-right:6px;border-right:1px solid var(--dsw-alias-border-l1)}
      .ws-clock.wd-pct b{color:var(--ws-accent)}
      .ws-clock.wd-pct small{font-size:11px;font-weight:400;margin-left:1px;color:var(--dsw-alias-label-secondary)}
      .ws-stop{border-color:var(--dsw-alias-state-error-primary);color:var(--dsw-alias-state-error-primary)}
      .ws-lamp{display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--dsw-alias-border-l2);flex:none}
      .ws-s-running .ws-lamp{background:var(--dsw-alias-state-warn-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-state-warn-primary) 25%,transparent);animation:ws-blink 1.2s infinite}
      .ws-s-completed .ws-lamp{background:var(--dsw-alias-state-success-primary)}
      .ws-s-review .ws-lamp{background:var(--dsw-alias-state-warn-primary)}
      .ws-s-failed .ws-lamp,.ws-s-cancelled .ws-lamp,.ws-s-interrupted .ws-lamp{background:var(--dsw-alias-state-error-primary)}
      @keyframes ws-blink{50%{opacity:.35}}
      .ws-grid{flex:1;min-height:0;display:grid;grid-template-columns:minmax(260px,290px) minmax(0,1fr) minmax(270px,300px);gap:10px;align-items:stretch}
      .ws-col{display:flex;flex-direction:column;gap:10px;min-width:0;min-height:0}
      .ws-col-right{overflow:auto;min-height:0;scrollbar-width:none}
      .ws-page .ws-col-right::-webkit-scrollbar{display:none}
      .ws-panel{flex:none;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:8px;background:var(--dsw-alias-bg-layer-1);min-width:0}
      .ws-panel-head{display:flex;align-items:center;gap:8px}
      .ws-panel-head h3{margin:0;flex:1 0 auto;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;white-space:nowrap}
      .ws-tag{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10px;padding:1px 6px;border-radius:4px;border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary);letter-spacing:1px}
      .ws-tag.ws-live{color:var(--dsw-alias-state-error-primary);border-color:var(--dsw-alias-state-error-primary);animation:ws-blink 1.6s infinite}
      .ws-pick{display:grid;grid-template-columns:1fr 1fr;gap:6px}
      .ma-pick-row{display:flex;gap:6px;align-items:center}.ma-pick-row .ma-input{flex:1;min-width:0}.ma-pick-row .ma-btn{flex:none;white-space:nowrap}
      .ws-start{height:34px;font-weight:600}
      .ws-panel.ws-grow{flex:1 1 auto;min-height:0}
      .ws-history{flex:1;min-height:0;display:flex;flex-direction:column;gap:6px;overflow:auto;margin-right:-6px;padding-right:6px}
      .ws-run{display:flex;flex-direction:column;gap:4px;text-align:left;padding:8px 10px;border-radius:8px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-base);color:inherit;font:inherit;cursor:pointer}
      .ws-run:hover{border-color:var(--dsw-alias-border-l2)}
      .ws-run-on{border-color:var(--ws-accent);box-shadow:inset 3px 0 0 var(--ws-accent)}
      .ws-run-top{display:flex;align-items:center;gap:6px}
      .ws-run-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}
      .ws-run-meta{display:flex;flex-direction:column;font-size:11px;color:var(--dsw-alias-label-secondary)}
      .ws-floor{background-color:var(--dsw-alias-bg-layer-1);background-image:linear-gradient(var(--dsw-alias-border-l1) 1px,transparent 1px),linear-gradient(90deg,var(--dsw-alias-border-l1) 1px,transparent 1px);background-size:22px 22px;background-position:-1px -1px}
      .ws-legend{display:flex;align-items:center;gap:5px;font-size:11px;color:var(--dsw-alias-label-secondary);flex:none;white-space:nowrap}
      .ws-legend i{width:8px;height:8px;border-radius:2px;margin-left:6px}
      .ws-k-active{background:var(--ws-accent)}
      .ws-k-done{background:var(--dsw-alias-state-success-primary)}
      .ws-k-idle{background:var(--dsw-alias-border-l2)}
      .ws-line{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px 18px;padding:2px}
      .ws-station{position:relative;display:flex;flex-direction:column;gap:1px;padding:6px 9px;border-radius:8px;border:1.5px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-base);transition:border-color .2s,box-shadow .2s}
      .ws-station:not(:last-child)::after{content:'';position:absolute;top:50%;right:-17px;width:16px;border-top:2px dashed var(--dsw-alias-border-l2)}
      .ws-station:nth-child(4n)::after{display:none}
      .ws-moving .ws-station::after{border-top-color:var(--ws-accent);animation:ws-flow .8s linear infinite}
      @keyframes ws-flow{to{opacity:.3}}
      .ws-station-top{display:flex;align-items:center;justify-content:space-between}
      .ws-station-no{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;color:var(--dsw-alias-label-secondary)}
      .ws-station-name{font-size:13px;font-weight:700}
      .ws-station-sub{font-size:11px;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .ws-station-load{margin-top:2px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;color:var(--dsw-alias-label-secondary)}
      .ws-station.ws-active{border-color:var(--ws-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--ws-accent) 18%,transparent)}
      .ws-station.ws-active .ws-lamp{background:var(--ws-accent);animation:ws-blink 1s infinite}
      .ws-station.ws-active .ws-station-load{color:var(--ws-accent);font-weight:600}
      .ws-station.ws-done{border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 55%,var(--dsw-alias-border-l2))}
      .ws-station.ws-done .ws-lamp{background:var(--dsw-alias-state-success-primary)}
      .ws-station.ws-idle{opacity:.7}
      .ws-conveyor-head{display:flex;justify-content:space-between;font-size:11px;color:var(--dsw-alias-label-secondary);letter-spacing:1px;margin-top:2px}
      .ws-bar{height:8px;border-radius:4px;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);overflow:hidden}
      .ws-bar.ws-thin{height:6px;flex:1}
      .ws-bar-fill{height:100%;background:var(--ws-accent);transition:width .4s}
      .ws-pieces{display:flex;flex-wrap:wrap;gap:3px;min-height:14px;max-height:52px;overflow:auto;padding:6px;border-radius:6px;background:var(--dsw-alias-bg-base);border:1px dashed var(--dsw-alias-border-l2)}
      .ws-piece{width:10px;height:10px;border-radius:2px;background:var(--dsw-alias-border-l1);border:1px solid var(--dsw-alias-border-l2);box-sizing:border-box}
      .ws-p-clean{background:var(--dsw-alias-state-success-primary);border-color:transparent}
      .ws-p-review{background:var(--dsw-alias-state-warn-primary);border-color:transparent}
      .ws-p-failed,.ws-p-cancelled,.ws-p-interrupted{background:var(--dsw-alias-state-error-primary);border-color:transparent}
      .ws-p-running{background:var(--ws-accent);border-color:transparent;animation:ws-blink .9s infinite}
      .ws-twin{flex:none;display:grid;grid-template-columns:1fr 1fr;gap:10px}
      /* One grid for all rows: the label, bar and number columns line up. */
      .ws-bars{display:grid;grid-template-columns:max-content minmax(0,1fr) max-content max-content;align-content:start;align-items:center;gap:4px 8px;height:68px;overflow:auto;font-size:12px}
      .ws-bar-row{display:contents}
      .ws-bar-row span{white-space:nowrap}
      .ws-bar-row b{text-align:right;font-weight:600;color:var(--dsw-alias-label-primary)}
      .ws-bar-row i{font-style:normal;text-align:right;font-size:10.5px;color:var(--dsw-alias-label-secondary);min-width:3em}
      .ws-qbar{display:flex;height:14px;border-radius:4px;overflow:hidden;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1)}
      .ws-q-clean{background:var(--dsw-alias-state-success-primary)}
      .ws-q-review{background:var(--dsw-alias-state-warn-primary)}
      .ws-q-failed{background:var(--dsw-alias-state-error-primary)}
      .ws-qlegend{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;color:var(--dsw-alias-label-secondary)}
      .ws-qlegend span{display:inline-flex;align-items:center;gap:5px}
      .ws-qlegend i{width:8px;height:8px;border-radius:2px}
      .ws-qlegend b{color:var(--dsw-alias-label-primary)}
      .ws-path{display:flex;align-items:center;gap:8px}
      .ws-path:first-of-type{margin-top:auto}
      .ws-path-warn{background:var(--dsw-alias-state-warn-primary)!important}
      .ws-path-tag{flex:none;font-size:10px;padding:0 5px;border-radius:3px;background:var(--ws-accent);color:#fff;line-height:16px}
      .ws-path .ma-mono{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .ws-panel.ws-drawer{flex:1 1 auto;min-height:120px;padding-top:2px}
      .ws-drawer-wrap{position:relative;flex:1;min-height:0;display:flex;flex-direction:column}
      .ws-drawer-body{flex:1;min-height:0;overflow:auto}
.ws-page .ws-drawer-body,.ws-page .ws-history,.ws-page .ws-pieces,.ws-page .ws-bars{scrollbar-width:thin;scrollbar-color:transparent transparent;scrollbar-gutter:auto}
      .ws-page .ws-drawer-body:hover,.ws-page .ws-history:hover,.ws-page .ws-pieces:hover,.ws-page .ws-bars:hover{scrollbar-color:color-mix(in srgb,var(--dsw-alias-label-primary) 28%,transparent) transparent}
      .ws-page ::-webkit-scrollbar{width:6px;height:6px}
      .ws-page ::-webkit-scrollbar-track{background:transparent}
      .ws-page ::-webkit-scrollbar-thumb{background:transparent;border-radius:3px}
      .ws-page :hover::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--dsw-alias-label-primary) 28%,transparent)}
      .ws-table thead th{position:sticky;top:0;z-index:1;background:var(--ws-paper,var(--dsw-alias-bg-layer-1))}
            .ws-tag.ws-tag-hot{color:#fff;background:var(--ws-accent);border-color:var(--ws-accent)}
      .ws-panel.ws-advice{gap:6px;flex:1 1 0;min-height:0;overflow:hidden}
      .ws-adv-body{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:8px;scrollbar-width:thin;scrollbar-color:transparent transparent}
      .ws-adv-body:hover{scrollbar-color:color-mix(in srgb,var(--dsw-alias-label-primary) 28%,transparent) transparent}
      .ws-col-right>.ws-panel{gap:6px;padding:8px 12px}
      .ws-col-right{gap:8px}
      .ws-adv{display:flex;flex-direction:column;gap:5px;padding:8px 10px;border-radius:7px;border:1px solid color-mix(in srgb,var(--ws-ink) 12%,transparent);border-left:3px solid var(--dsw-alias-state-success-primary);background:var(--dsw-alias-bg-base)}
      .ws-adv-warn{border-left-color:var(--dsw-alias-state-warn-primary)}
      .ws-adv-confirm{border-left-color:var(--ws-accent)}
      .ws-adv-draft{border-left-color:var(--dsw-alias-label-secondary);border-left-style:dashed}
      .ws-adv-title{display:flex;align-items:center;gap:6px;font-size:12.5px}
      .ws-adv-flag{flex:none;font-size:10px;line-height:15px;padding:0 4px;border-radius:3px;color:#fff;background:var(--ws-accent)}
      .ws-adv-draft .ws-adv-flag{background:var(--dsw-alias-label-secondary)}
      .ws-adv-reason{margin:0;font-size:11.5px;line-height:17px;color:var(--dsw-alias-label-secondary)}
      .ws-adv-choices{display:flex;flex-direction:column;gap:3px;max-height:140px;overflow:auto}
      .ws-adv-choice{display:grid;grid-template-columns:auto auto minmax(0,1fr);align-items:center;gap:6px;font-size:12px;cursor:pointer}
      .ws-adv-choice i{font-style:normal;font-size:10.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .ws-adv-pre{max-height:180px;font-size:11px;line-height:16px}
      .ws-calls-sum{display:flex;flex-wrap:wrap;gap:4px 14px;padding:2px 0 6px;font-size:11.5px;color:var(--dsw-alias-label-secondary);font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
      .ws-c-bad{color:var(--dsw-alias-state-error-primary);font-weight:600}
      .ws-calls td{white-space:nowrap;font-size:12px;padding:4px 8px}
      .ws-calls-top{position:sticky;top:0;z-index:3;height:88px;box-sizing:border-box;overflow:hidden;background:var(--ws-paper,var(--dsw-alias-bg-layer-1))}
      .ws-calls-top .ws-calls-sum{flex-wrap:nowrap;overflow:hidden;white-space:nowrap}
      .ws-table.ws-calls thead th{top:88px;white-space:nowrap}
      .ws-calls td.ma-mono{font-size:11.5px}
      .ws-calls tr.ws-slow td{background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 10%,transparent)}
      .ws-src{font-size:11px;color:var(--dsw-alias-label-secondary);background:none;border:0;padding:0;font:inherit;font-size:11px;text-align:left}
      .ws-src-link{color:var(--ws-accent);cursor:pointer}
      .ws-src-link:hover{text-decoration:underline}
      .ws-brand-title{background:none;border:0;padding:0;margin:0;font:inherit;color:inherit;letter-spacing:inherit;text-align:left;cursor:pointer;border-radius:4px}
      .ws-brand-title:hover{color:var(--ws-accent)}
      .ws-brand-title:focus-visible{outline:2px solid var(--ws-accent);outline-offset:3px}
      .ws-head .ws-clock{margin-left:auto;align-items:flex-end}
      .ws-page .ws-start.ws-stop{background:var(--dsw-alias-bg-base);border-color:var(--dsw-alias-state-error-primary);color:var(--dsw-alias-state-error-primary)}
      .ws-page .ws-start.ws-stop:hover{background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 8%,transparent);filter:none}
      .ws-feed .ws-resume{height:28px;background:var(--dsw-alias-bg-base)}
      .ws-brand-info{display:inline-flex;align-items:center;justify-content:center;width:14px;height:14px;margin-left:6px;border-radius:50%;border:1px solid currentColor;font-size:9.5px;font-style:italic;font-weight:700;letter-spacing:0;vertical-align:2px;opacity:0;transition:opacity .15s;color:var(--ws-accent)}
      .ws-brand-title:hover .ws-brand-info,.ws-brand-title:focus-visible .ws-brand-info{opacity:1}
      .ws-help h4{margin:18px 0 8px;font-size:13px;letter-spacing:.5px;color:var(--ws-accent);border-bottom:1px solid color-mix(in srgb,var(--ws-accent) 25%,transparent);padding-bottom:4px}
      .ws-help-table{width:100%;border-collapse:collapse;font-size:12.5px}
      .ws-help-table th{text-align:left;font-weight:600;font-size:11.5px;color:var(--dsw-alias-label-secondary);background:color-mix(in srgb,var(--ws-accent) 7%,transparent);padding:5px 8px}
      .ws-help-table td{padding:5px 8px;border-bottom:1px solid var(--dsw-alias-border-l1);vertical-align:top;color:var(--dsw-alias-label-primary)}
      .ws-help-stage{white-space:nowrap;font-weight:600}
      .ws-help-stage em,.ws-hf-node em{font-style:normal;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10px;color:var(--dsw-alias-label-secondary);margin-right:5px}
      .ws-help-sub{margin:10px 0 6px;font-size:11.5px;color:var(--dsw-alias-label-secondary)}
      .ws-help-chips{display:flex;flex-wrap:wrap;gap:5px}
      .ws-help-chip{display:inline-flex;align-items:center;gap:6px;padding:2px 8px;border-radius:5px;font-size:12px;border:1px solid color-mix(in srgb,var(--ws-accent) 35%,transparent);background:color-mix(in srgb,var(--ws-accent) 6%,transparent)}
      .ws-help-chip i{font-style:normal;font-size:10.5px;color:var(--dsw-alias-label-secondary)}
      .ws-hc-keep{border-color:var(--dsw-alias-state-warn-primary);background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 8%,transparent)}
      .ws-help-flow,.ws-help-loop{display:flex;align-items:center;flex-wrap:wrap;gap:6px}
      .ws-help-loop{margin-top:8px;padding-left:14px}
      .ws-hf-node{display:inline-flex;align-items:center;padding:5px 10px;border-radius:6px;border:1.5px solid color-mix(in srgb,var(--dsw-alias-label-primary) 30%,transparent);background:var(--dsw-alias-bg-base);font-size:12.5px;font-weight:600}
      .ws-hf-core{border-color:var(--ws-accent);background:color-mix(in srgb,var(--ws-accent) 9%,transparent)}
      .ws-hf-small{padding:2px 8px;font-size:11.5px;font-weight:500;border-style:dashed;border-color:var(--ws-accent)}
      .ws-hf-arrow{color:var(--ws-accent);font-weight:700}
      .ws-hf-max{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;color:#fff;background:var(--ws-accent);border-radius:3px;padding:0 5px}
      .ws-hf-side{margin-left:auto;font-size:11.5px;color:var(--dsw-alias-label-secondary)}
      .ws-help-note{margin:8px 0;font-size:11.5px;color:var(--dsw-alias-label-secondary)}
      .ws-help-two{display:grid;grid-template-columns:1fr 1fr;gap:20px}
      .ws-help-dl{display:grid;grid-template-columns:auto 1fr;gap:5px 12px;margin:0;font-size:12.5px}
      .ws-help-dl dt{font-weight:600;white-space:nowrap}
      .ws-help-dl dd{margin:0;color:var(--dsw-alias-label-secondary)}
      .ws-help-tree{font-size:12px;display:flex;flex-direction:column;gap:3px;padding:8px 10px;border-radius:6px;background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l1)}
      .ws-help-tree div{display:flex;gap:10px;align-items:baseline}
      .ws-help-tree code{flex:none;white-space:pre;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.5px}
      .ws-help-tree span{color:var(--dsw-alias-label-secondary);font-size:11px}
      @media (max-width:760px){.ws-help-two{grid-template-columns:1fr}}
      .ws-more{font-size:11.5px;color:var(--ws-accent)}
      .ws-modal-back{position:fixed;inset:0;z-index:1000;background:rgba(15,25,30,.38);display:flex;align-items:center;justify-content:center;padding:24px}
      .ws-modal{width:min(880px,100%);max-height:calc(100vh - 48px);display:flex;flex-direction:column;border-radius:12px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);box-shadow:0 18px 50px rgba(0,0,0,.25);overflow:hidden}
      .ws-modal-help{width:min(760px,100%)}
      .ws-modal-head{display:flex;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid var(--dsw-alias-border-l2);border-top:3px solid var(--ws-accent)}
      .ws-modal-head h3{flex:1;margin:0;font-size:15px}
      .ws-modal-body{flex:1;min-height:0;overflow:auto;padding:16px 24px 0;--ma-shell-pad:24px}
      .ws-modal-help .ws-modal-body{padding-bottom:18px}
      /* Settings in the modal: one scroll area only (the tab panel). The
         modal has a fixed height, the body does not scroll, the section
         fills what is left, and the save bar stays visible at the bottom. */
      .ws-modal-settings{height:min(800px,calc(100vh - 48px))}
      .ws-modal-settings .ws-modal-body{display:flex;flex-direction:column;overflow:hidden;padding-bottom:24px}
      .ws-modal-settings .ws-modal-body>.ma-banner{flex:none;margin-bottom:10px}
      .ws-modal .ma-section.ma-settings{flex:1 1 auto;min-height:0;height:auto;max-height:none}
      .ws-modal .ma-settings>.ma-heading{display:none}
      .ws-help{font-size:13px;line-height:20px}
      .ws-help>h4:first-child{margin-top:0}
      .ws-readouts{grid-template-columns:1fr 1fr}
      .ws-subhead{display:flex;align-items:center;gap:8px;margin-top:2px;font-size:11px;color:var(--dsw-alias-label-secondary)}
      .ws-subhead::after{content:'';flex:1;order:1;border-top:1px solid var(--dsw-alias-border-l1)}
      .ws-subhead>span:first-child{font-weight:600;color:var(--dsw-alias-label-primary)}
      .ws-subhead>span+span{order:2}
      .ws-minor{display:grid;grid-template-columns:1fr 1fr;gap:1px 8px;font-size:11px;color:var(--dsw-alias-label-secondary)}
      .ws-kv{display:flex;justify-content:space-between;align-items:baseline;gap:6px;min-width:0;border-bottom:1px dotted color-mix(in srgb,var(--dsw-alias-label-primary) 14%,transparent);padding:1px 0}
      .ws-kv span{white-space:nowrap}
      .ws-kv b{font-weight:600;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--dsw-alias-label-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .ws-kv-bar{grid-column:1 / -1;flex-wrap:wrap;row-gap:3px}
      .ws-heaprow{font-size:12px;color:var(--dsw-alias-label-secondary)}
      .ws-heaprow b{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--dsw-alias-label-primary)}
      .ws-membar{position:relative;flex-basis:100%;height:5px;border-radius:3px;background:linear-gradient(90deg,transparent 0 70%,color-mix(in srgb,var(--dsw-alias-state-warn-primary) 18%,transparent) 70% 85%,color-mix(in srgb,var(--dsw-alias-state-error-primary) 18%,transparent) 85%),var(--dsw-alias-bg-layer-2);overflow:visible}
      .ws-membar-fill{position:absolute;left:0;top:0;bottom:0;border-radius:3px;background:var(--dsw-alias-state-success-primary);transition:width .6s ease}
      .ws-kv-warn .ws-membar-fill{background:var(--dsw-alias-state-warn-primary)}
      .ws-kv-bad .ws-membar-fill{background:var(--dsw-alias-state-error-primary)}
      .ws-membar-peak{position:absolute;top:-2px;bottom:-2px;width:2px;margin-left:-1px;border-radius:1px;background:var(--dsw-alias-label-secondary);opacity:.7}
      .ws-mtable{display:grid;grid-template-columns:auto minmax(0,1fr) minmax(0,1fr);gap:0;font-size:11px;color:var(--dsw-alias-label-secondary);margin-top:2px}
      .ws-mtable-one{grid-template-columns:auto minmax(0,1fr)}
      .ws-mtable>b{min-width:0;overflow:hidden;text-overflow:ellipsis}
      .ws-mt-head{font-size:10.5px;font-weight:600;text-align:right;color:var(--dsw-alias-label-primary);border-bottom:1px solid var(--dsw-alias-border-l2);padding-bottom:1px}
      .ws-mt-head:first-child{border-bottom-color:transparent}
      .ws-mtable>b{font-weight:600;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--dsw-alias-label-primary);text-align:right;white-space:nowrap;border-bottom:1px dotted color-mix(in srgb,var(--dsw-alias-label-primary) 14%,transparent)}
      .ws-mt-label{display:flex;align-items:center;white-space:nowrap;border-bottom:1px dotted color-mix(in srgb,var(--dsw-alias-label-primary) 14%,transparent)}
      .ws-mtable>b{display:flex;align-items:center;justify-content:flex-end}
      .ws-mtable>b,.ws-mt-label,.ws-mt-head{padding:2px 5px;border-bottom:0!important}
      .ws-mt-head{padding-bottom:3px;border-bottom:1px solid var(--dsw-alias-border-l2)!important}
      .ws-mt-head:first-child{border-bottom-color:transparent!important}
      .ws-mt-label{align-items:flex-end}
      .ws-mtable>b{align-items:flex-end}
      .ws-mt-z{background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent)}
      .ws-mt-label.ws-mt-z{border-radius:4px 0 0 4px}
      .ws-mtable>b.ws-mt-z:last-child,.ws-mtable>b.ws-mt-z:nth-child(3n){border-radius:0 4px 4px 0}
      .ws-minor>.ws-kv{padding:2px 5px;border-bottom:0;border-radius:4px}
      .ws-minor>.ws-kv:nth-child(4n+1),.ws-minor>.ws-kv:nth-child(4n+2){background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent)}
      .ws-mtable>b.ws-mt-warn{color:var(--dsw-alias-state-warn-primary)}
      .ws-adv-findings{margin:2px 0 4px;padding-left:16px;display:flex;flex-direction:column;gap:5px;font-size:12px}
      .ws-adv-findings li{line-height:18px}
      .ws-adv-findings b{margin-right:6px}
      .ws-adv-findings i{display:block;font-style:normal;color:var(--dsw-alias-label-secondary);font-size:11.5px}
      .ws-adv-sec{margin:6px 0 0;font-size:12px;color:var(--dsw-alias-label-secondary)}
      .ws-mon-spark{flex:1;min-width:0}
      .ws-split{display:flex;height:6px;border-radius:3px;overflow:hidden;gap:1px;margin:2px 0 4px;background:var(--dsw-alias-bg-layer-2)}
      .ws-split i{display:block;min-width:2px}
      .ws-splitbox{display:flex;flex-direction:column;gap:2px;margin:2px 0 4px}
      .ws-splitbox .ws-split{margin:0}
      .ws-split-legend{display:flex;gap:10px;font-size:10px;color:var(--dsw-alias-label-secondary)}
      .ws-split-legend span{display:inline-flex;align-items:center;gap:4px}
      .ws-split-legend i{display:inline-block;width:8px;height:8px;border-radius:2px}
      .ws-ctxcell{display:inline-flex;flex-direction:column;align-items:flex-end;gap:1px;max-width:100%}
      .ws-busy-plot{position:relative;flex:1 1 0;display:flex;gap:4px;min-height:24px}
      .ws-busy-gutter{flex:none;width:26px;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-end;font-size:9.5px;line-height:11px;color:var(--dsw-alias-label-secondary);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;white-space:nowrap}
      .ws-busy-zero{opacity:.7}
      .ws-busy-plot svg{flex:1;border-bottom:0!important}
      .ws-busy-axis{stroke:color-mix(in srgb,var(--ws-ink) 35%,transparent);stroke-width:1;vector-effect:non-scaling-stroke}
      .ws-busy-tag{position:absolute;left:2px;font-size:9.5px;color:var(--dsw-alias-label-secondary);pointer-events:none}
      .ws-busy-tag-up{top:0}
      .ws-busy-tag-down{bottom:0}
      .ws-busy-wait{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:10.5px;color:var(--dsw-alias-label-secondary);pointer-events:none}
      .ws-busy-qlabel{position:absolute;right:2px;top:0;font-size:9.5px;color:var(--dsw-alias-label-secondary);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;pointer-events:none}
      .ws-busy-ld.ws-busy-q,.ws-busy-lv.ws-busy-q{stroke-width:1;opacity:.5}
      .ws-version{font-style:normal;vertical-align:middle;position:relative;top:-1px;font-weight:500;margin-left:10px;padding:0 5px;border-radius:4px;border:1px solid var(--dsw-alias-border-l2);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10px;letter-spacing:0;color:var(--dsw-alias-label-secondary)}
      .ws-busy-fd{fill:color-mix(in srgb,var(--ws-accent) 11%,transparent);stroke:none}
      .ws-busy-fv{fill:color-mix(in srgb,#3b82c4 11%,transparent);stroke:none}
      .ws-call-mark{font-style:normal;margin-left:4px;font-size:10.5px;color:var(--dsw-alias-state-warn-primary);font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
      .ws-call-drop{color:var(--dsw-alias-label-secondary)}
      .ws-fail-bad{color:var(--dsw-alias-state-error-primary)}
      .ws-heap{min-width:96px}
      .ws-heap b small{font-size:10.5px;font-weight:500;color:var(--dsw-alias-label-secondary);letter-spacing:0}
      .ws-heap .ws-membar{display:block;width:100%;margin-top:2px}
      .ws-heap-warn b{color:var(--dsw-alias-state-warn-primary)}
      .ws-heap-warn .ws-membar-fill{background:var(--dsw-alias-state-warn-primary)}
      .ws-heap-bad b{color:var(--dsw-alias-state-error-primary)}
      .ws-heap-bad .ws-membar-fill{background:var(--dsw-alias-state-error-primary)}
      .ws-feed{position:relative}
      .ws-params{position:static;flex:none}
      .ws-params-head{display:inline-flex;align-items:center;gap:4px;height:22px;padding:0 8px;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-secondary);font:inherit;font-size:11.5px;cursor:pointer;white-space:nowrap}
      .ws-params-head:hover:not(:disabled){color:var(--dsw-alias-label-primary);border-color:var(--ws-accent)}
      .ws-params-head:disabled{cursor:default}
      .ws-params-title{font-size:11.5px;font-weight:600;display:inline-flex;align-items:center;gap:4px;white-space:nowrap}
      .ws-cross .ws-x-line{display:flex;align-items:baseline;gap:6px;font-size:11.5px;color:var(--dsw-alias-label-secondary)}
      .ws-cross .ws-x-line b{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--dsw-alias-label-primary);font-size:13px}
      .ws-x-sub{margin-left:auto;font-size:10.5px}
      .ws-x-confirmed{background:var(--dsw-alias-state-success-primary)}
      .ws-x-dismissed{background:color-mix(in srgb,var(--dsw-alias-label-primary) 30%,transparent)}
      .ws-x-disputed{background:var(--dsw-alias-state-warn-primary)}
      .ws-x-unjudged{background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 40%,transparent)}
      .ws-x-click{cursor:pointer}
      .ws-x-detail{margin-left:6px;font-size:10.5px}
      .ws-xt{display:flex;flex-direction:column;gap:8px}
      .ws-xt-bar{display:flex;align-items:center;flex-wrap:wrap;gap:6px}
      .ws-xt-bar .ws-cmp-filter{flex:none;padding:0 10px;gap:5px}
      .ws-xt-dot{display:inline-block;width:8px;height:8px;border-radius:2px}
      .ws-xt-types{margin-left:auto}
      .ws-xt-table td{vertical-align:top}
      .ws-xt-where{max-width:220px}
      .ws-xt-where>*{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .ws-xt-where small{font-size:10.5px;color:var(--dsw-alias-label-secondary);font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
      .ws-xt-ctx{min-width:220px;font-size:12px;line-height:18px;white-space:pre-wrap;word-break:break-all}
      .ws-xt-ctx mark{background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 30%,transparent);color:inherit;border-radius:3px;padding:0 1px;font-weight:600}
      .ws-xt-reason{max-width:200px;font-size:11.5px;color:var(--dsw-alias-label-secondary)}
      .ws-xt-chip{display:inline-block;padding:0 6px;border-radius:4px;font-size:11px;color:#fff;white-space:nowrap}
      .ws-xt-chip.ws-xt-confirmed{background:var(--dsw-alias-state-success-primary)}
      .ws-xt-chip.ws-xt-dismissed{background:color-mix(in srgb,var(--dsw-alias-label-primary) 45%,transparent)}
      .ws-xt-chip.ws-xt-disputed{background:var(--dsw-alias-state-warn-primary)}
      .ws-xt-chip.ws-xt-unjudged{background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 60%,transparent)}
      .ws-xt-chip.ws-xt-pending{background:var(--dsw-alias-label-secondary)}
      .ws-x-pending{background:var(--dsw-alias-label-secondary)}
      .ws-x-filtered{background:color-mix(in srgb,var(--dsw-alias-label-primary) 22%,transparent)}
      .ws-x-unlocated{background:var(--dsw-alias-state-danger-primary,#d4380d)}
      .ws-x-reported{background:color-mix(in srgb,var(--dsw-alias-label-primary) 72%,transparent)}
      .ws-x-f-format{background:color-mix(in srgb,var(--dsw-alias-label-primary) 45%,transparent)}
      .ws-x-f-pseudonym{background:color-mix(in srgb,var(--dsw-alias-label-primary) 34%,transparent)}
      .ws-x-f-invalid{background:color-mix(in srgb,var(--dsw-alias-label-primary) 25%,transparent)}
      .ws-x-f-allowed{background:repeating-linear-gradient(45deg,color-mix(in srgb,var(--dsw-alias-label-primary) 30%,transparent) 0 2px,transparent 2px 4px)}
      .ws-x-inflight{background:repeating-linear-gradient(45deg,color-mix(in srgb,var(--ws-accent,#c8452c) 45%,transparent) 0 3px,transparent 3px 6px)}
      .ws-x-nowrap{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
      .ws-x-tiers{display:flex;flex-direction:column;gap:2px;margin:4px 0 6px}
      .ws-cross .ws-x-foot{margin-top:2px;gap:10px}
      .ws-cross .ws-x-line .ws-x-detail.ws-x-sub{margin-left:auto}
      .ws-cross .ws-x-foot>span:first-child{color:var(--dsw-alias-label-primary)}
      .ws-x-tier{display:flex;gap:1px;border-radius:3px;overflow:hidden;background:var(--dsw-alias-bg-layer-2)}
      .ws-x-tier i{display:block;flex:none}
      .ws-x-tier-branch{height:5px}
      .ws-x-tier-leaf{height:9px}
      .ws-x-groups{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:baseline;gap:3px 10px;margin-bottom:4px;font-size:11px;color:var(--dsw-alias-label-secondary)}
      .ws-x-group{display:contents}
      .ws-x-glabel{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}
      .ws-x-glabel i{display:inline-block;width:8px;height:8px;border-radius:2px}
      .ws-x-glabel b{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--dsw-alias-label-primary);font-size:12px;margin-left:2px}
      .ws-x-gleaves{flex-wrap:wrap;gap:2px 8px}
      .ws-x-gleaves .ws-x-zero{opacity:.45}
      .ws-xt-chip.ws-xt-filtered{background:color-mix(in srgb,var(--dsw-alias-label-primary) 35%,transparent)}
      .ws-xt-chip.ws-xt-unlocated{background:color-mix(in srgb,var(--dsw-alias-state-danger-primary,#d4380d) 80%,transparent)}
      .ws-verdicts{display:flex;flex-direction:column;gap:3px;margin-top:4px}
      .ws-verdict{display:flex;gap:6px;align-items:baseline;font-size:11px;line-height:15px;padding:3px 6px;border-radius:5px;border-left:3px solid var(--dsw-alias-label-secondary);background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent);color:var(--dsw-alias-label-secondary)}
      .ws-verdict b{flex:none;color:var(--dsw-alias-label-primary);font-weight:600}
      .ws-verdict-up{border-left-color:var(--dsw-alias-state-success-primary)}
      .ws-verdict-full{border-left-color:var(--dsw-alias-state-warn-primary)}
      .ws-verdict-idle{border-left-color:var(--dsw-alias-label-secondary)}
      .ws-busy-now{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10.5px;color:var(--dsw-alias-label-primary);margin-left:2px}
      .ws-busy-now.ws-mt-warn{color:var(--dsw-alias-state-warn-primary)}
      .ws-busy-qhead{display:flex;justify-content:space-between;font-size:10px;color:var(--dsw-alias-label-secondary);margin-top:2px}
      .ws-busy .ws-busy-qsvg{flex:none;height:16px;min-height:16px}
      .ws-split-sent{background:var(--ws-accent)}
      .ws-m-sum{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;font-size:11.5px;color:var(--dsw-alias-label-secondary);margin:2px 0 6px}
      .ws-m-sum>span{display:flex;align-items:baseline;justify-content:space-between;gap:4px;padding:2px 8px;border-radius:5px;white-space:nowrap;min-width:0;background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent)}
      .ws-res .ws-split-legend{flex-wrap:nowrap;gap:8px;white-space:nowrap;overflow:hidden}
      .ws-m-sum b{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--dsw-alias-label-primary);font-size:12.5px}
      .ws-split-replayed{background:var(--dsw-alias-state-success-primary)}
      .ws-split-skipped{background:color-mix(in srgb,var(--dsw-alias-label-primary) 30%,transparent)}
      .ws-hist{display:inline-flex;align-items:flex-end;gap:1px;height:12px;width:48px;justify-content:flex-end}
      .ws-hist i{display:block;width:5px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 45%,transparent);border-radius:1px 1px 0 0}
      .ws-hist i.ws-hist-hot{background:var(--dsw-alias-state-error-primary)}
      .ws-histbox{display:inline-flex;flex-direction:column;align-items:flex-end;gap:1px}
      .ws-hist-ax{display:none}
      .wd-blk .ws-ctxcell{display:flex;align-items:stretch;width:100%;gap:3px;padding:2px 0}
      .wd-blk .ws-histbox{align-items:stretch;width:100%}
      .wd-blk .ws-hist{width:100%;height:30px;gap:2px;justify-content:stretch;border-bottom:1px solid color-mix(in srgb,var(--dsw-alias-label-primary) 18%,transparent)}
      .wd-blk .ws-hist i{flex:1;width:auto;background:color-mix(in srgb,var(--ws-accent) 70%,transparent)}
      .wd-blk .ws-hist i.ws-hist-hot{background:var(--dsw-alias-state-error-primary)}
      .wd-blk .ws-hist i.ws-hist-empty{height:2px!important;background:color-mix(in srgb,var(--dsw-alias-label-primary) 12%,transparent)}
      .wd-blk .ws-hist-ax{display:flex;gap:2px;font-style:normal}
      .wd-blk .ws-hist-ax i{flex:1;text-align:center;font-style:normal;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:8.5px;font-weight:400;color:var(--wd-ink3)}
      .wd-blk .ws-ctxcell{text-align:right}
      .ws-busy{display:flex;flex-direction:column;gap:2px;margin-top:6px;flex:1 1 0;min-height:40px}
      .ws-busy-head{display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--dsw-alias-label-secondary)}
      .ws-busy-legend{display:inline-flex;align-items:center;gap:4px;font-size:10px}
      .ws-busy-legend i{display:inline-block;width:10px;height:3px;border-radius:2px;margin-left:4px}
      .ws-busy svg{flex:1;width:100%;min-height:20px;display:block;border-bottom:1px solid color-mix(in srgb,var(--ws-ink) 25%,transparent)}
      .ws-busy-d,.ws-busy-ld{background:var(--ws-accent);stroke:var(--ws-accent)}
      .ws-busy-v,.ws-busy-lv{background:#3b82c4;stroke:#3b82c4}
      .ws-busy-q{background:color-mix(in srgb,var(--dsw-alias-label-primary) 22%,transparent)}
      .ws-busy-ld,.ws-busy-lv{fill:none;stroke-width:1.6;vector-effect:non-scaling-stroke}
      .ws-busy-qd{fill:color-mix(in srgb,var(--ws-accent) 18%,transparent)}
      .ws-busy-qv{fill:color-mix(in srgb,#3b82c4 18%,transparent)}
      .wd-concs{display:flex;flex-direction:column;gap:8px}
      .wd-conc-view{display:flex;gap:4px}.wd-conc-view .ws-cmp-filter{flex:none;padding:0 8px;font-size:10.5px;line-height:18px}
      .wd-conc-span{display:flex;justify-content:space-between;margin:-2px 26px 0 26px;font-size:9.5px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--dsw-alias-label-secondary);opacity:.75}
      .wd-conc{display:flex;flex-direction:column;gap:2px}
      .wd-conc-h{display:flex;align-items:center;gap:8px;font-size:11px;color:var(--dsw-alias-label-secondary)}
      .wd-conc-h>i{display:inline-block;width:10px;height:3px;border-radius:2px}
      .wd-conc-h b{color:var(--dsw-alias-label-primary);font-weight:600}
      .wd-conc-h em{font-style:normal;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-weight:600;color:var(--dsw-alias-label-primary);margin-left:3px}
      .wd-conc-chip{margin-left:auto;font-size:10.5px;padding:0 6px;border-radius:4px;line-height:17px;white-space:nowrap;background:color-mix(in srgb,var(--dsw-alias-label-primary) 7%,transparent)}
      .wd-conc-chip.wd-conc-up{color:var(--dsw-alias-state-success-primary)}
      .wd-conc-chip.wd-conc-full{color:var(--dsw-alias-state-warn-primary)}
      .wd-conc-plot{flex:none;height:62px}
      .wd-conc-plot svg{width:100%;height:100%;display:block}
      .wd-conc-plot .ws-busy-gutter{position:relative;display:block}
      .wd-conc-plot .ws-busy-gutter span{position:absolute;right:0}
      .wd-conc-plot .ws-busy-gutter span:nth-child(1){top:-1px}
      .wd-conc-plot .ws-busy-gutter span:nth-child(2){top:calc(75% - 6px)}
      .wd-conc-plot .ws-busy-gutter span:nth-child(3){bottom:-4px}
      .wd-conc-act{fill:none;stroke-width:2.2;vector-effect:non-scaling-stroke}
      .wd-conc-lim{fill:none;stroke-width:.8;stroke-dasharray:3 3;vector-effect:non-scaling-stroke;opacity:.5}
      .wd-conc-lim-d{stroke:var(--ws-accent)}
      .wd-conc-lim-v{stroke:#3b82c4}
      .wd-conc-thrline{fill:none;stroke:var(--wd-vio);stroke-width:1;vector-effect:non-scaling-stroke;opacity:.45}
      .wd-conc-thr{color:var(--wd-vio)}
      .wd-conc-thr em{color:var(--wd-vio)}
      .wd-conc-rg{flex:none;width:26px;position:relative;font-size:9.5px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--wd-vio)}
      .wd-conc-rg span{position:absolute;left:0;top:-1px}
      .wd-conc-lg{display:flex;flex-wrap:nowrap;gap:10px;white-space:nowrap;overflow:hidden;font-size:10.5px;color:var(--dsw-alias-label-secondary)}
      .wd-conc-lg span{display:inline-flex;align-items:center;gap:4px}
      .wd-conc-lg i{display:inline-block;width:12px;height:0;border-top:2px solid var(--dsw-alias-label-primary)}
      .wd-conc-lg i.wd-lg-lim{border-top:1px dashed var(--dsw-alias-label-secondary);opacity:.6}
      .wd-conc-lg i.wd-lg-thr{border-top:1px solid var(--wd-vio);opacity:.6}
      .wd-conc-srvq{fill:none;stroke:var(--dsw-alias-state-warn-primary);stroke-width:1;stroke-dasharray:2 2;vector-effect:non-scaling-stroke;opacity:.7}
      .wd-conc-lg i.wd-lg-srvq{border-top:1px dashed var(--dsw-alias-state-warn-primary);opacity:.8}
      .wd-conc-srv{display:flex;gap:6px;align-items:baseline;padding:0 30px;font-size:10.5px;color:var(--dsw-alias-label-secondary);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .wd-conc-srv-k{font-family:-apple-system,"PingFang SC",sans-serif;flex:none;padding:0 4px;border-radius:3px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 8%,transparent)}
      .wd-conc-lg i.wd-lg-q{border-top:1px solid var(--dsw-alias-label-secondary);opacity:.6}
      .wd-conc-f{display:flex;justify-content:space-between;gap:8px;font-size:10.5px;color:var(--dsw-alias-label-secondary);padding:0 30px}
      .wd-conc-f .ma-mono{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .ws-busy-limit{stroke:var(--dsw-alias-label-secondary);stroke-dasharray:3 3;stroke-width:1;vector-effect:non-scaling-stroke}
      .ws-res{display:flex;flex-direction:column}
      /* The column fills the height: C2 takes the spare space (C1 when C2 is folded). */
      .ws-col-right>.ws-res{flex:1 1 auto;min-height:0;overflow:hidden}
      .ws-col-right>.ws-res.ws-collapsed{flex:none}
      .ws-col-right:has(>.ws-res.ws-collapsed)>.ws-panel:first-child{flex:1 0 auto}
      .ws-col-right>.ws-panel:last-child{margin-bottom:0}
      .ws-fold{display:inline-flex;align-items:center;gap:6px;border:0;background:none;padding:0;color:inherit;font:inherit;cursor:pointer}
      .ws-fold-arrow{font-size:11px;color:var(--dsw-alias-label-secondary)}
      .ws-res-mini{font-size:11px;color:var(--dsw-alias-label-secondary)}
      .ws-panel.ws-collapsed{gap:0}
      .ws-mt-head{display:flex;flex-direction:column;align-items:flex-end;min-width:0;gap:1px}
      .ws-mt-head em{font-style:normal;font-size:10.5px}
      .ws-mt-name{display:flex;align-items:center;gap:4px;max-width:100%;min-width:0;font-weight:500;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10px;color:var(--dsw-alias-label-secondary)}
      .ws-mt-name i{font-style:normal;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .ws-kv-warn b{color:var(--dsw-alias-state-warn-primary)}
      .ws-kv-bad b{color:var(--dsw-alias-state-error-primary)}
      .ws-spark-avg{stroke:var(--dsw-alias-label-secondary);stroke-width:1;stroke-dasharray:3 3;vector-effect:non-scaling-stroke}
      .ws-spark-foot{display:flex;justify-content:space-between;gap:6px;font-size:10px;color:var(--dsw-alias-label-secondary);white-space:nowrap}
      .ws-spark-foot>*{overflow:hidden;text-overflow:ellipsis;min-width:0}
      .ws-strip{margin-bottom:4px}
      .ws-strip svg{display:block;width:100%;height:40px;border-bottom:1px solid var(--dsw-alias-border-l2)}
      .ws-strip rect{cursor:pointer}
      .ws-strip rect:hover{opacity:.7}
      .ws-bar-ok{fill:color-mix(in srgb,var(--ws-accent) 70%,transparent)}
      .ws-bar-timeout{fill:var(--dsw-alias-state-error-primary)}
      .ws-bar-bad{fill:var(--dsw-alias-state-warn-primary)}
      .ws-bar-cancel{fill:var(--dsw-alias-border-l2)}
      .ws-bar-focus{fill:var(--dsw-alias-label-primary)}
      .ws-strip-axis{display:flex;justify-content:space-between;font-size:10px;color:var(--dsw-alias-label-secondary);font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
      .ws-calls tr.ws-focus td{background:color-mix(in srgb,var(--ws-accent) 14%,transparent)}
      .ws-report{position:relative}
      .ws-modal-report{width:min(1100px,100%);height:calc(100vh - 48px)}
      .ws-modal-report .ws-modal-body{padding:8px 32px 28px}
      .ws-md{font-size:13px;line-height:21px;color:var(--dsw-alias-label-primary);max-width:960px}
      .ws-md h1{font-size:18px;margin:6px 0 12px;padding-bottom:6px;border-bottom:2px solid var(--ws-accent)}
      .ws-md h2{font-size:15px;margin:20px 0 8px;padding-left:8px;border-left:3px solid var(--ws-accent)}
      .ws-md h3{font-size:13.5px;margin:16px 0 6px}
      .ws-md-layout{display:grid;grid-template-columns:minmax(0,960px) 280px;gap:28px;align-items:start}
      .ws-md-toc{position:sticky;top:0;max-height:calc(100vh - 220px);overflow:auto;display:flex;flex-direction:column;gap:1px;padding:4px 0 4px 12px;border-left:1px solid var(--dsw-alias-border-l1);scrollbar-width:thin}
      .ws-md-toc-h{font-size:11px;font-weight:600;letter-spacing:1px;color:var(--wd-ink3,var(--dsw-alias-label-tertiary));padding:2px 6px 6px}
      .ws-md-toc-i{display:flex;align-items:baseline;gap:6px;width:100%;padding:3px 6px;border:0;border-radius:4px;background:none;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;text-align:left;cursor:pointer}
      .ws-md-toc-i span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .ws-md-toc-i i{font-style:normal;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10px;color:var(--wd-ink3,var(--dsw-alias-label-tertiary))}
      .ws-md-toc-2{font-weight:600;color:var(--dsw-alias-label-primary);margin-top:4px}
      .ws-md-toc-3{padding-left:16px}
      .ws-md-toc-i:hover{background:var(--ws-accent-soft,rgba(14,159,152,.12))}
      .ws-md-toc-i.ws-on{color:var(--ws-accent);background:var(--ws-accent-soft,rgba(14,159,152,.12));box-shadow:inset 2px 0 0 var(--ws-accent)}
      @media (max-width:1100px){.ws-md-layout{grid-template-columns:minmax(0,1fr)}.ws-md-toc{display:none}}
      .ws-md h3.ws-md-fold{display:flex;align-items:baseline;gap:10px;margin:6px 0}
      .ws-md-fold .ma-link{font:inherit;font-weight:600;color:var(--dsw-alias-label-primary);text-align:left}
      .ws-md-fold small{font-weight:400;font-size:11px;color:var(--wd-ink3,var(--dsw-alias-label-tertiary))}
      .ws-md h4{font-size:13px;margin:12px 0 4px}
      .ws-md p{margin:6px 0}
      .ws-md ul,.ws-md ol{margin:4px 0 8px;padding-left:20px}
      .ws-md li{margin:2px 0;word-break:break-word}
      .ws-md li.ws-md-task{list-style:none;margin-left:-18px}
      .ws-md li.ws-md-task input{margin:0 4px 0 0;vertical-align:-1px}
      .ws-md code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.5px;padding:1px 4px;border-radius:4px;background:color-mix(in srgb,var(--ws-accent) 8%,transparent);word-break:break-all}
      .ws-md blockquote{margin:8px 0;padding:6px 10px;border-left:3px solid var(--dsw-alias-state-warn-primary);background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 7%,transparent);color:var(--dsw-alias-label-secondary)}
      .ws-md-tablewrap{overflow-x:auto;margin:6px 0 10px}
      .ws-md table{border-collapse:collapse;font-size:12.5px;min-width:50%}
      .ws-md th{text-align:left;font-weight:600;background:color-mix(in srgb,var(--ws-accent) 8%,transparent);padding:5px 10px;border:1px solid var(--dsw-alias-border-l1)}
      .ws-md td{padding:4px 10px;border:1px solid var(--dsw-alias-border-l1);vertical-align:top}
      .ws-mem-warn{color:var(--dsw-alias-state-warn-primary);font-weight:600}
      .ws-mem-bad{color:var(--dsw-alias-state-error-primary);font-weight:600}
      .ws-run{position:relative}
      .ws-run-del{position:absolute;right:8px;bottom:8px;width:20px;height:20px;padding:0;border:0;border-radius:4px;background:none;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:18px;cursor:pointer;opacity:0;transition:opacity .15s}
      .ws-run:hover .ws-run-del,.ws-run:focus-within .ws-run-del,.ws-run-del:focus-visible{opacity:1}
      .ws-run-del:hover{background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 14%,transparent);color:var(--dsw-alias-state-error-primary)}
      .ws-modal-del{width:min(520px,100%)}
      .ws-modal-del .ws-modal-head{border-top-color:var(--dsw-alias-state-error-primary)}
      .ws-del{display:flex;flex-direction:column;gap:10px;padding-bottom:16px}
      .ws-del p{margin:0}
      .ws-del .ma-check{align-items:flex-start;word-break:break-all}
      .ws-del-actions{justify-content:flex-end}
      .ws-del-go{background:var(--dsw-alias-state-error-primary);border-color:var(--dsw-alias-state-error-primary);color:#fff}
      .ws-clear{color:var(--dsw-alias-label-secondary)}
      .ws-clear:hover{color:var(--dsw-alias-state-error-primary)}
      .ws-gauge-wrap{display:flex;flex-direction:column;align-items:center;gap:3px;flex:none}
      .ws-gauge-cap{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10px;color:var(--dsw-alias-label-secondary);white-space:nowrap}
      .ws-resume{border-color:var(--ws-accent);color:var(--ws-accent);font-weight:600}
      .ws-picked{flex:1;min-width:0;border:1px solid var(--dsw-alias-border-l2);border-radius:7px;background:var(--dsw-alias-bg-base);padding:6px 8px;display:flex;flex-direction:column;gap:5px}
      .ws-picked-head{display:flex;align-items:center;gap:6px;font-size:12px}
      .ws-picked-head .ma-mono{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .ws-picked-list{display:flex;flex-wrap:wrap;gap:4px;max-height:84px;overflow:auto}
      .ws-picked-item{display:inline-flex;align-items:center;gap:3px;max-width:100%;padding:1px 4px 1px 7px;border-radius:5px;font-size:11.5px;background:var(--ws-accent-soft);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .ws-picked-item button{border:0;background:none;cursor:pointer;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:1;padding:0 2px}
      .ws-speed{color:var(--dsw-alias-label-primary)}
      .ws-count.ws-count-bad{background:var(--dsw-alias-state-error-primary)}
      .ws-page .ws-rv-item .ma-btn.ma-primary{background:var(--ws-accent);border-color:var(--ws-accent);color:#fff}
      .ws-rv{display:flex;flex-direction:column;gap:10px;padding:4px 0}
      .ws-rv-sum{display:flex;align-items:center;flex-wrap:wrap;gap:6px 12px;font-size:12px}
      .ws-rv-file{border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-base);overflow:hidden}
      .ws-rv-head{display:flex;align-items:center;gap:10px;padding:6px 10px;background:color-mix(in srgb,var(--ws-accent) 6%,transparent);border-bottom:1px solid var(--dsw-alias-border-l1)}
      .ws-rv-head .ma-mono{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11.5px;color:var(--dsw-alias-label-primary)}
      .ws-rv-item{display:flex;flex-direction:column;gap:6px;padding:8px 10px;border-top:1px dashed var(--dsw-alias-border-l1)}
      .ws-rv-item:first-of-type{border-top:0}
      .ws-rv-done{opacity:.6}
      .ws-rv-meta{display:flex;align-items:center;gap:8px;font-size:12px}
      .ws-rv-code{font-size:10.5px;padding:0 6px;border-radius:3px;color:#fff;background:var(--dsw-alias-state-warn-primary);line-height:17px}
      .ws-rv-ctx{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:19px;padding:6px 8px;border-radius:6px;background:var(--dsw-alias-bg-layer-2);white-space:pre-wrap;word-break:break-all}
      .ws-rv-ctx mark{background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 22%,transparent);color:var(--dsw-alias-state-error-primary);font-weight:700;border-radius:3px;padding:0 2px}
      .ws-rv-plain{font-family:inherit;color:var(--dsw-alias-label-secondary)}
      .ws-rv-result{font-size:12px;color:var(--dsw-alias-state-success-primary)}
      .ws-more-hot{color:var(--dsw-alias-state-error-primary)!important;font-weight:600}
      .ws-cmp-keys{margin-right:8px}
      .ws-cmp{flex:1;min-height:0;display:grid;grid-template-columns:280px minmax(0,1fr);outline:none}
      .ws-cmp-side{display:flex;flex-direction:column;min-height:0;border-right:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2)}
      .ws-cmp-filters{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px;padding:8px}
      .ws-cmp-filters .ws-cmp-filter{grid-column:span 2}
      .ws-cmp-filters .ws-cmp-filter-review,.ws-cmp-filters .ws-cmp-filter-done{grid-column:span 3}
      .ws-count.ws-count-done{color:var(--dsw-alias-state-success-primary);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 14%,transparent)}
      .ws-cmp-filter{flex:1;min-width:0;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;gap:3px;padding:0 4px;height:26px;border-radius:6px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-base);font:inherit;font-size:12px;color:var(--dsw-alias-label-secondary);cursor:pointer}
      .ws-cmp-filter:disabled{opacity:.45;cursor:default}
      .ws-cmp-filter .ws-img-glyph{margin:0}
      .ws-cmp-filter i{font-style:normal;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10.5px}
      .ws-cmp-filter.ws-on{border-color:var(--ws-accent);color:var(--ws-accent);font-weight:600}
      .ws-cmp-list{flex:1;min-height:0;overflow:auto;padding:0 6px 8px}
      .ws-cmp-item{width:100%;display:grid;grid-template-columns:10px minmax(0,1fr) auto;align-items:center;gap:8px;padding:6px 8px;border:0;border-radius:6px;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
      .ws-cmp-item:hover{background:var(--dsw-alias-bg-overlay)}
      .ws-cmp-item.ws-on{background:var(--ws-accent-soft);box-shadow:inset 3px 0 0 var(--ws-accent)}
      .ws-cmp-dot{width:8px;height:8px;border-radius:2px;background:var(--dsw-alias-state-success-primary)}
      .ws-cmp-dot.ws-p-review{background:var(--dsw-alias-state-warn-primary)}
      .ws-cmp-name{min-width:0;display:flex;flex-direction:column}
      .ws-cmp-name b{font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .ws-cmp-name small{font-size:10.5px;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .ws-cmp-n{font-size:10.5px;color:var(--dsw-alias-label-secondary)}
      .ws-cmp-main{display:flex;flex-direction:column;min-width:0;min-height:0}
      .ws-cmp-bar{display:flex;align-items:center;gap:10px;padding:8px 14px;border-bottom:1px solid var(--dsw-alias-border-l2)}
      .ws-cmp-path{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;color:var(--dsw-alias-label-primary)}
      .ws-cmp-pane{flex:1;min-height:0;overflow:auto;padding:10px 14px 18px;display:flex;flex-direction:column;gap:10px}
      .ws-cmp-pane>*{flex-shrink:0}
      .ws-cmp-review{display:flex;flex-direction:column;border:1px solid var(--dsw-alias-state-warn-primary);border-radius:8px;overflow:hidden;background:var(--dsw-alias-bg-base)}
      .ws-cmp-table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:12.5px}
      .ws-cmp-table th{position:sticky;top:-10px;z-index:1;text-align:left;font-weight:600;font-size:11.5px;color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-1);padding:6px 8px;border-bottom:1px solid var(--dsw-alias-border-l2)}
      .ws-cmp-table th:first-child{width:52px}
      .ws-cmp-table th:nth-child(2){width:150px}
      .ws-cmp-table td.ws-cmp-no,.ws-cmp-table th.ws-cmp-no{text-align:right;padding-right:10px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10.5px;color:var(--dsw-alias-label-tertiary,var(--dsw-alias-label-secondary));user-select:none}
      .ws-cmp-table td.ws-cmp-no{background:none}
      .ws-cmp-table td{padding:6px 8px;border-bottom:1px solid var(--dsw-alias-border-l1);vertical-align:top;white-space:pre-wrap;word-break:break-word;line-height:19px}
      .ws-cmp-table td:nth-child(3){background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 3%,transparent)}
      .ws-cmp-table td:nth-child(4){background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 3%,transparent)}
      .ws-cmp-rec{display:inline-block;margin-right:5px;padding:0 4px;border-radius:3px;font-size:10px;line-height:15px;font-family:-apple-system,BlinkMacSystemFont,'PingFang SC',sans-serif;white-space:nowrap;color:var(--dsw-alias-label-secondary);background:color-mix(in srgb,var(--dsw-alias-label-primary) 7%,transparent)}
      .ws-cmp-field{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;color:var(--dsw-alias-label-secondary);word-break:break-all}
      .ws-cmp-table del{text-decoration:none;background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 18%,transparent);color:var(--dsw-alias-state-error-primary);border-radius:3px;padding:0 1px}
      .ws-cmp-table ins{text-decoration:none;background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 20%,transparent);color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 75%,#000);border-radius:3px;padding:0 1px;font-weight:600}
      .ws-cmp-flag{background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 35%,transparent);color:inherit;border-radius:3px;padding:0 1px;outline:1px solid var(--dsw-alias-state-warn-primary)}
      .ws-cmp-flagged td{box-shadow:inset 0 1px 0 var(--dsw-alias-state-warn-primary),inset 0 -1px 0 var(--dsw-alias-state-warn-primary)}
      .ws-cmp-more{align-self:center}
      .ws-pseudo{cursor:pointer;border-radius:3px}
      .ws-pseudo:hover{outline:1.5px solid var(--dsw-alias-state-error-primary);outline-offset:1px}
      .ws-cmp-table td.ws-cmp-src,.ws-cmp-table td.ws-cmp-dst{user-select:text}
      .ws-mx-tip{margin-left:auto}
      .ws-mx-backdrop{position:fixed;inset:0;z-index:60}
      .ws-keep-confirm{left:50%;top:30%;transform:translateX(-50%);width:380px}.ws-keep-confirm p{margin:0;line-height:1.6}
      .ws-rv-warn{margin:6px 0;padding:6px 8px;border-radius:6px;background:var(--dsw-alias-state-warn-bg, rgba(230,140,0,.12));color:var(--dsw-alias-state-warn-primary, #b26a00);font-size:12px;line-height:1.5}
      .ws-rv-paths{margin:6px 0;font-size:12px}.ws-rv-paths summary{cursor:pointer;color:var(--wd-ink2, inherit)}.ws-rv-paths ul{margin:4px 0 0;padding-left:18px;max-height:260px;overflow:auto}.ws-rv-paths li{word-break:break-all}
      .ws-mx{position:fixed;z-index:61;width:280px;display:flex;flex-direction:column;gap:8px;padding:10px 12px;border-radius:8px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-base);box-shadow:0 6px 24px rgba(0,0,0,.18);font-size:12px}
      .ws-mx-title{font-weight:600}
      .ws-mx-text{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;padding:4px 6px;border-radius:4px;background:var(--dsw-alias-bg-layer-2);word-break:break-all}
      .ws-mx-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
      .ws-mx .ma-hint{margin:0;color:var(--dsw-alias-state-warn-primary)}
      .ws-cmp-judge{display:flex;flex-direction:column;gap:4px;margin:8px 8px 0;padding:8px;border-radius:7px;border:1.5px solid var(--dsw-alias-state-error-primary);background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 7%,transparent);font-size:12px}
      .ws-cmp-judge>b{color:var(--dsw-alias-state-error-primary)}
      .ws-cmp-judge ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px;max-height:180px;overflow:auto}
      .ws-cmp-judge button{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 4px;width:100%;text-align:left;padding:3px 4px;border-radius:4px}
      .ws-cmp-judge button.ws-on,.ws-cmp-judge button:hover{background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 12%,transparent)}
      .ws-cmp-judge small{flex-basis:100%;font-size:10.5px;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .ws-cmp-judge-code{font-weight:600}
      .ws-cmp-counts{display:inline-flex;gap:3px}
      .ws-count.ws-count-muted{background:color-mix(in srgb,var(--dsw-alias-label-primary) 35%,transparent)}
      .ws-rv-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;font-size:12px;font-weight:600;background:color-mix(in srgb,currentColor 4%,transparent)}
      .ws-rv-judge{border-color:var(--dsw-alias-state-error-primary)}
      .ws-rv-judge .ws-rv-head{color:var(--dsw-alias-state-error-primary)}
      .ws-rv-opaque{border-color:var(--dsw-alias-border-l1)}
      .ws-rv-opaque .ws-rv-head{color:var(--dsw-alias-label-secondary);font-weight:400}
      .ws-rv-focus{box-shadow:inset 3px 0 0 var(--dsw-alias-state-error-primary);background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 6%,transparent)}
      .ws-cmp-bulk{display:flex;flex-direction:column;gap:6px;margin:8px 8px 0;padding:8px;border-radius:7px;border:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent);font-size:12px;color:var(--dsw-alias-label-secondary)}
      .ws-mp{position:relative;width:100%}
      .ws-mp-row{display:flex;gap:6px}
      .ws-mp-row .ma-input{flex:1;min-width:0}
      .ws-mp-btn{flex:none;width:34px;padding:0;font-size:12px}
      .ws-mp-menu{position:absolute;z-index:20;left:0;right:0;top:calc(100% + 4px);max-height:240px;overflow:auto;padding:4px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-overlay,var(--dsw-alias-bg-layer-1));box-shadow:0 8px 24px rgba(0,0,0,.14)}
      .ws-mp-item{display:block;width:100%;text-align:left;padding:6px 8px;border:0;border-radius:5px;background:none;color:inherit;font:inherit;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px;cursor:pointer}
      .ws-mp-item:hover{background:var(--dsw-alias-bg-layer-2)}
      .ws-mp-item.ws-on{color:var(--ws-accent,var(--dsw-alias-brand-primary));font-weight:600}
      .ws-mp-clear{font-family:inherit;color:var(--dsw-alias-label-secondary)}
      .ws-mp-note{padding:6px 8px;font-size:12px;color:var(--dsw-alias-label-secondary)}
      .ws-cmp-rowbar{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
      .ws-cmp-rowbar .ws-cmp-filter{flex:none;padding:0 10px}
      .ws-cmp-same td{color:var(--dsw-alias-label-secondary)}
      .ws-cmp-same td:nth-child(3),.ws-cmp-same td:nth-child(4){background:none!important}
      .ws-cmp-suspect{background:none;color:inherit;text-decoration:underline dotted var(--dsw-alias-state-warn-primary);text-decoration-thickness:2px;text-underline-offset:3px}
      .ws-pv{display:flex;flex-wrap:wrap;align-items:flex-end;gap:8px;padding:2px 0}
      .ws-pv-thumb{padding:4px;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;background:repeating-conic-gradient(#e9eef0 0 25%,#fff 0 50%) 0 0/12px 12px;cursor:zoom-in;line-height:0}
      .ws-pv-thumb img{display:block;min-height:56px;max-width:260px;max-height:140px;width:auto;object-fit:contain}
      .ws-pv-note{font-size:11.5px;color:var(--dsw-alias-label-secondary)}
      .ws-pv-zoom{position:fixed;inset:0;z-index:1000;display:grid;place-items:center;background:rgba(0,0,0,.6);cursor:zoom-out}
      .ws-pv-zoom img{max-width:90vw;max-height:88vh;background:#fff;box-shadow:0 10px 40px rgba(0,0,0,.4)}
      .ws-img-glyph{flex:none;vertical-align:-1px;margin-right:2px}
      .ws-count-op{display:inline-flex;align-items:center;gap:2px}
      .ws-cmp-opbulk{flex:none;margin:0;gap:6px}
      .ws-rv-ops{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}
      .ws-rv-inline.ws-rv-inline-op{flex-direction:column;align-items:flex-start;gap:6px;border-left-color:var(--dsw-alias-state-warn-primary);background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 7%,transparent);margin-top:0}
      .ws-rv-op-meta{display:flex;align-items:center;gap:8px;font-size:11.5px;color:var(--dsw-alias-label-secondary)}
      .ws-rv-op-kind{color:var(--dsw-alias-label-primary)}
      .ws-vis{font-size:10.5px;line-height:17px;padding:0 6px;border-radius:4px;white-space:nowrap;border:1px solid transparent}
      .ws-vis-remove{color:var(--dsw-alias-state-error-primary);background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 9%,transparent);border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 30%,transparent)}
      .ws-vis-keep{color:var(--dsw-alias-state-success-primary);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 9%,transparent);border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 30%,transparent)}
      .ws-vis-unknown,.ws-vis-err{color:var(--dsw-alias-label-secondary);background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent)}
      .ws-vis-row{display:flex;flex-direction:column;gap:4px;font-size:11.5px;color:var(--dsw-alias-label-secondary)}
      .ws-vis-row .ma-btn{display:inline-flex;align-items:center;gap:4px;align-self:flex-start}
      .ws-vis-sum{display:flex;flex-wrap:wrap;gap:2px 10px;font-size:11px;color:var(--dsw-alias-label-secondary)}
      .ma-warn-text{color:var(--dsw-alias-state-warn-primary)!important}
      .wd-imgline .ws-img-glyph{color:var(--wd-ink3);margin-right:3px}
      .ws-rv-inline-wrap{display:flex;flex-direction:column;gap:0;margin-top:4px}
      .ws-rv-inline-wrap>.ws-rv-inline{margin-top:0}
      .ws-op{display:grid;grid-template-columns:auto minmax(0,1fr) minmax(0,1fr) auto;gap:3px 12px;margin:4px 0 2px 16px;padding:6px 10px 7px 12px;border:1px dashed color-mix(in srgb,#5b7fa6 40%,transparent);border-left:3px solid color-mix(in srgb,#5b7fa6 55%,transparent);background:color-mix(in srgb,#5b7fa6 8%,var(--dsw-alias-bg-base));border-radius:0 6px 6px 0;font-size:11.5px;line-height:17px;color:var(--dsw-alias-label-secondary)}
      .ws-op-span{grid-column:2 / span 2;color:var(--dsw-alias-label-primary)}
      .ws-op-how{grid-column:1 / -1;margin-top:3px;font-weight:600;color:var(--dsw-alias-label-primary)}
      .ws-op-out-done{color:var(--dsw-alias-state-success-primary);font-weight:600}
      .ws-op-h{display:contents}
      .ws-op-h>span{font-size:10.5px;color:var(--wd-ink3);letter-spacing:.5px}
      .ws-op-h>span:first-child{grid-column:2}
      .ws-op-h>span:nth-child(2){grid-column:3}
      .ws-op-h>span:nth-child(3){grid-column:4}
      .ws-op-h em{font-style:normal;margin-left:6px;font-size:10px}
      .ws-op-row{display:contents}
      .ws-op-round{grid-column:1;font-weight:600;color:var(--dsw-alias-label-primary);white-space:nowrap}
      .ws-op-d{grid-column:2;color:var(--dsw-alias-label-primary)}
      .ws-op-v{grid-column:3;color:var(--dsw-alias-state-error-primary)}
      .ws-op-out{grid-column:4;white-space:nowrap;font-size:10.5px;color:var(--wd-ink3)}
      .ws-op-out-disputed,.ws-op-out-format{color:var(--dsw-alias-state-warn-primary);font-weight:600}
      .ws-op-out-format{white-space:normal;max-width:240px}
      .ws-pv-gone{align-self:center;font-size:11px;color:var(--wd-ink3);padding:6px 10px;border:1px dashed var(--dsw-alias-border-l2);border-radius:6px}
      .ws-pv-wrap{display:flex;flex-direction:column;gap:6px}
      .ws-pv-cell{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:4px;border-radius:7px;border:1.5px solid transparent}
      .ws-pv-cell.ws-pv-rm{border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 45%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 5%,transparent)}
      .ws-pv-cell.ws-pv-rm .ws-pv-thumb img{opacity:.55}
      .ws-pv-cell.ws-pv-keep{border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 45%,transparent)}
      .ws-pv-pick{display:inline-flex;border:1px solid var(--dsw-alias-border-l2);border-radius:5px;overflow:hidden}
      .ws-pv-opt{padding:1px 10px;border:0;border-left:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font:inherit;font-size:11.5px;cursor:pointer}
      .ws-pv-opt:first-child{border-left:0}
      .ws-pv-opt-remove.ws-on{background:var(--dsw-alias-state-error-primary);color:#fff}
      .ws-pv-opt-keep.ws-on{background:var(--dsw-alias-state-success-primary);color:#fff}
      .ws-rv-why{font-size:12px;color:var(--dsw-alias-label-primary)}
      .ws-rv-also{font-size:11px;color:var(--wd-ink3);padding:2px 10px 4px;border-left:3px solid color-mix(in srgb,var(--dsw-alias-state-error-primary) 30%,transparent)}
      .ws-rv-loose{display:flex;flex-direction:column;gap:2px}
      .ws-rv-loose-h{font-size:11px;color:var(--wd-ink3);padding:0 2px}
      .ws-count.ws-out{font-weight:600;border:1px solid transparent}
      .ws-count.ws-out-swap{color:var(--dsw-alias-state-success-primary);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 13%,transparent)}
      .ws-count.ws-out-restore{color:#2f6fd6;background:color-mix(in srgb,#2f6fd6 12%,transparent)}
      .ws-count.ws-out-keep{color:var(--dsw-alias-label-secondary);background:transparent;border-color:var(--dsw-alias-border-l2)}
      .ws-count.ws-out-drop{color:var(--dsw-alias-state-error-primary);background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 10%,transparent)}
      .ws-rv-how{font-size:11.5px;color:var(--dsw-alias-label-secondary);padding:4px 12px 2px 16px}
      .ws-rv-mangled{display:flex;flex-direction:column;align-items:flex-end;gap:4px}
      .ws-rv-habit{font-size:11px;color:var(--dsw-alias-state-success-primary)}
      .ws-rv-whole{display:inline-flex;align-items:center;gap:0}
      .ws-rv-whole .ma-btn{border-top-right-radius:0;border-bottom-right-radius:0}
      .ws-rv-type{height:26px;padding:0 4px;font-size:11.5px;border-top-left-radius:0;border-bottom-left-radius:0;margin-left:-1px;width:auto}
      .ws-rv-all{font-size:11.5px;margin-left:6px;white-space:nowrap}
      .ws-rv-rows{font-style:normal;margin-left:8px;font-size:11px;color:var(--wd-ink3)}
      .ws-cmp-modes{flex:none;display:inline-flex;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;overflow:hidden}
      .ws-cmp-mode{display:inline-flex;align-items:center;gap:5px;padding:3px 10px;border:0;border-left:1px solid var(--dsw-alias-border-l2);background:none;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;cursor:pointer;white-space:nowrap}
      .ws-cmp-mode:first-child{border-left:0}
      .ws-cmp-mode.ws-on{background:var(--ws-accent-soft,rgba(14,159,152,.12));color:var(--ws-accent);font-weight:600}
      .ws-cmp-mode i{font-style:normal;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10.5px;padding:0 5px;border-radius:8px;color:var(--dsw-alias-label-secondary);background:color-mix(in srgb,var(--dsw-alias-label-primary) 8%,transparent)}
      .ws-cmp-mode i.ws-cnt-hot{color:#fff;background:var(--dsw-alias-state-error-primary)}
      .ws-cmp-mode:disabled{cursor:default;opacity:.55}
      .ws-cmp-jump{flex:none;display:inline-flex;align-items:center;gap:5px;font-size:12px;color:var(--dsw-alias-label-secondary);margin:0}
      .ws-cmp-jump input{width:64px;height:24px;padding:0 6px;border:1px solid var(--dsw-alias-border-l2);border-radius:5px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px}
      .ws-cmp-jump input:focus{outline:none;border-color:var(--ws-accent)}
      .ws-cmp-table tr.ws-cmp-jumped td{background:color-mix(in srgb,var(--ws-accent) 12%,transparent)!important}
      .ws-cmp-table tr.ws-cmp-jumped td.ws-cmp-no{box-shadow:inset 3px 0 0 var(--ws-accent);color:var(--ws-accent);font-weight:600}
      .ws-cmp-mode-judge.ws-on{color:var(--dsw-alias-state-error-primary);background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 8%,transparent)}
      .ws-cmp-note{margin:0;padding:6px 14px}
      .ws-cmp-clip{position:relative;max-height:220px;overflow:auto;scrollbar-width:thin}
      .ws-cmp-src mark.ws-cmp-flag{background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 18%,transparent);color:inherit;border-radius:2px}
      .ws-cmp-hosted td{border-bottom:0}
      .ws-cmp-actrow td{padding:0 8px 10px;border-bottom:1px solid var(--dsw-alias-border-l1);background:none!important}
      .ws-rv-inline{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:4px;padding:6px 10px;border-radius:6px;border-left:3px solid var(--dsw-alias-state-error-primary);background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 6%,transparent);font-size:12px}
      .ws-rv-inline .ma-actions{margin:0}
      .ws-rv-inline.ws-rv-done{border-left-color:var(--dsw-alias-state-success-primary);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 6%,transparent)}
      .ws-rv-inline.ws-rv-focus{box-shadow:0 0 0 2px color-mix(in srgb,var(--dsw-alias-state-error-primary) 45%,transparent)}
      .ws-rv-text{background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 18%,transparent);color:var(--dsw-alias-label-primary);padding:0 4px;border-radius:3px}
      .ws-cmp-expand{font-size:11.5px;margin:4px 0 0 4px}
      .ws-cmp-only{flex:none;display:inline-flex;align-items:center;gap:5px;font-size:12px;white-space:nowrap;cursor:pointer}
      .ws-warn-line{color:var(--dsw-alias-state-warn-primary)!important;margin:6px 0 0}
      .ws-run-resume{color:var(--ws-accent);font-weight:600}
      .ws-latest{position:absolute;right:14px;bottom:8px;height:24px;padding:0 10px;border-radius:999px;border:0;background:var(--ws-accent,var(--dsw-alias-brand-primary));color:#fff;font:inherit;font-size:12px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.18)}
      .ws-log-text{overflow:hidden;text-overflow:ellipsis}
      .ws-count{font-size:10px;padding:0 5px;border-radius:999px;background:var(--dsw-alias-state-warn-primary);color:#fff}
      .ws-table td.ma-mono{max-width:320px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .ws-log{display:flex;flex-direction:column;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.5px;line-height:19px}
      .ws-log-line{display:flex;gap:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-bottom:1px dotted var(--dsw-alias-border-l1)}
      .ws-log-time{color:var(--dsw-alias-label-secondary);flex:none}
      .ws-l-clean,.ws-l-completed{color:var(--dsw-alias-state-success-primary)}
      .ws-l-review{color:var(--dsw-alias-state-warn-primary)}
      .ws-l-failed,.ws-l-cancelled,.ws-l-interrupted{color:var(--dsw-alias-state-error-primary)}
      .ws-warn{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
      .ws-mon-top{display:flex;align-items:center;gap:12px}
      .ws-gauge{--ws-pct:0deg;flex:none;width:66px;height:66px;border-radius:50%;background:conic-gradient(var(--ws-accent) var(--ws-pct),var(--dsw-alias-border-l2) 0);display:flex;align-items:center;justify-content:center}
      .ws-gauge-in{width:52px;height:52px;border-radius:50%;background:var(--dsw-alias-bg-layer-1);display:flex;align-items:center;justify-content:center}
      .ws-gauge-in b{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:19px;font-weight:600}
      .ws-gauge-in span{font-size:11px;color:var(--dsw-alias-label-secondary);margin-left:1px}
      .ws-readouts{display:grid;grid-template-columns:1fr 1fr;gap:4px}
      .ws-readout{display:flex;align-items:baseline;justify-content:space-between;gap:6px;padding:4px 8px;border-radius:6px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-base)}
      .ws-readout span{font-size:11px;color:var(--dsw-alias-label-secondary);white-space:nowrap}
      .ws-readout b{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:14px;font-weight:600}
      .ws-readout.ws-tone-warn b{color:var(--dsw-alias-state-warn-primary)}
      .ws-readout.ws-tone-bad b{color:var(--dsw-alias-state-error-primary)}
      .ws-model{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}
      .ws-model>div{display:flex;justify-content:space-between;gap:8px;font-size:12px;color:var(--dsw-alias-label-secondary)}
      .ws-model>div b{color:var(--dsw-alias-label-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .ws-model{justify-content:center;gap:8px}
      .ws-model>div>span{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
      .ws-dot{flex:none;width:8px;height:8px;padding:0;border:0;border-radius:50%;cursor:pointer;background:var(--dsw-alias-label-tertiary,#aaa)}
      .ws-dot-ok{background:var(--dsw-alias-state-success-primary,#22a06b)}
      .ws-dot-bad{background:var(--dsw-alias-state-error-primary,#d0453a)}
      .ws-dot-wait{animation:ws-dot-pulse 1s ease-in-out infinite;cursor:default}
      @keyframes ws-dot-pulse{50%{opacity:.35}}
      .ws-page{--ws-accent:#c8432b;--ws-accent-soft:color-mix(in srgb,#c8432b 12%,transparent);--ws-ink:var(--dsw-alias-label-primary);--ws-paper:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 93%,#d6b47c);background:color-mix(in srgb,var(--dsw-alias-bg-base) 95%,#d6b47c)}
      .ws-page .ws-panel,.ws-page .ws-head{background:var(--ws-paper);position:relative}
      .ws-page .ws-panel::before,.ws-page .ws-panel::after{content:'';position:absolute;width:9px;height:9px;pointer-events:none;border-color:var(--ws-accent);border-style:solid;opacity:.75}
      .ws-page .ws-panel::before{top:-1px;left:-1px;border-width:2px 0 0 2px;border-top-left-radius:10px}
      .ws-page .ws-panel::after{bottom:-1px;right:-1px;border-width:0 2px 2px 0;border-bottom-right-radius:10px}
      .ws-head{border-left:3px solid var(--ws-accent)}
      .ws-head::after{content:'';position:absolute;left:0;right:0;bottom:-1px;height:2px;background:repeating-linear-gradient(90deg,var(--ws-accent) 0 14px,transparent 14px 20px);opacity:.35}
      .ws-brand h2{letter-spacing:2px}
      .ws-brand .ws-brand-mark{background:var(--ws-accent);color:#fff}
      .ws-brand-mark svg{width:20px;height:20px}
      .ws-panel-head h3::before{content:attr(data-code);display:inline-block;margin-right:7px;padding:0 4px;border-radius:3px;background:var(--ws-accent);color:#fff;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10px;line-height:15px;letter-spacing:.5px;vertical-align:1px}
      .ws-panel-head{padding-bottom:6px;border-bottom:1px solid color-mix(in srgb,var(--ws-ink) 12%,transparent)}
      .ws-drawer-head{position:relative;align-self:stretch;width:100%}
      .ws-drawer-head>.ma-tabs{padding-right:30px}
      .ws-drawer-wrap{align-self:stretch;width:100%}
      .ws-drawer-max{position:absolute;right:0;top:50%;transform:translateY(-50%);width:26px;height:26px;padding:0;border:0;background:none;color:var(--dsw-alias-label-secondary);font-size:17px;line-height:1;cursor:pointer}
      .ws-drawer-max:hover{color:var(--ws-accent)}
      .ws-drawer-max:focus-visible{outline:2px solid var(--ws-accent);outline-offset:1px;border-radius:4px}
      .ws-page .ws-panel.ws-drawer-full{position:fixed;inset:14px;z-index:900;box-shadow:0 10px 40px rgba(0,0,0,.25)}
      .ws-drawer-full .ws-drawer-body{max-height:none}
      .ws-drawer-shade{position:fixed;inset:0;z-index:899;background:rgba(15,25,30,.32)}
      .ws-drawer .ma-tabs{box-shadow:inset 0 -1px 0 color-mix(in srgb,var(--ws-ink) 12%,transparent)}
      .ws-drawer .ma-tab[aria-selected="true"]{border-bottom-color:var(--ws-accent)}
      .ws-page .ws-start{background:var(--ws-accent);border-color:var(--ws-accent);letter-spacing:2px}
      .ws-page .ws-start:hover{filter:brightness(1.08)}
      .ws-drawno{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10px;color:var(--dsw-alias-label-secondary);letter-spacing:.5px;padding:1px 6px;border:1px solid color-mix(in srgb,var(--ws-ink) 18%,transparent);border-radius:3px}
      /* The run id gives way first when B1 is narrow (it is also in the header). */
      .ws-floor .ws-panel-head{min-width:0}
      .ws-floor .ws-drawno{flex:0 1 auto;margin-left:auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .ws-floor .ws-panel-head h3{flex:0 0 auto}
      .ws-schematic{max-width:100%}
      .ws-floor{background-color:var(--ws-paper);background-image:linear-gradient(color-mix(in srgb,var(--ws-accent) 9%,transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb,var(--ws-accent) 9%,transparent) 1px,transparent 1px),linear-gradient(color-mix(in srgb,var(--ws-ink) 4%,transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb,var(--ws-ink) 4%,transparent) 1px,transparent 1px);background-size:100px 100px,100px 100px,20px 20px,20px 20px}
      .ws-schematic{display:block;width:100%;height:auto;max-height:290px;overflow:visible;font-family:inherit}
      .ws-schematic text{fill:var(--ws-ink)}
      .ws-dim path{fill:none;stroke:var(--ws-accent);stroke-width:1.2}
      .ws-dim-bg{fill:var(--ws-paper)}
      .ws-dim text{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.5px;letter-spacing:1px;fill:var(--ws-accent)}
      .ws-loop,.ws-loop-head{fill:none;stroke:var(--ws-accent);stroke-width:1.4;stroke-dasharray:5 4}
      .ws-loop-head{stroke-dasharray:none}
      .ws-loop-label{font-size:11.5px;fill:var(--ws-accent)!important}
      .ws-belt{fill:color-mix(in srgb,var(--ws-ink) 10%,var(--ws-paper));stroke:color-mix(in srgb,var(--ws-ink) 45%,transparent);stroke-width:1.2}
      .ws-belt-run{stroke:color-mix(in srgb,var(--ws-ink) 40%,transparent);stroke-width:1.4;stroke-dasharray:10 8}
      .ws-run .ws-belt-run{stroke:var(--ws-accent);animation:ws-belt .9s linear infinite}
      @keyframes ws-belt{to{stroke-dashoffset:-18}}
      .ws-roller{fill:var(--ws-paper);stroke:color-mix(in srgb,var(--ws-ink) 40%,transparent);stroke-width:1}
      .ws-leg{stroke:color-mix(in srgb,var(--ws-ink) 35%,transparent);stroke-width:2.5}
      .ws-feedline path{fill:none;stroke:color-mix(in srgb,var(--ws-ink) 35%,transparent);stroke-width:1.4;stroke-dasharray:4 3}
      .ws-feedline .ws-feedhead{stroke-dasharray:none}
      .ws-run .ws-feedline path:first-child{stroke:var(--ws-accent);animation:ws-belt .8s linear infinite}
      .ws-housing{fill:var(--dsw-alias-bg-base);stroke:color-mix(in srgb,var(--ws-ink) 45%,transparent);stroke-width:1.4}
      .ws-plate{fill:color-mix(in srgb,var(--ws-ink) 8%,transparent)}
      .ws-mc-no{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:9.5px;fill:var(--dsw-alias-label-secondary)!important;letter-spacing:.5px}
      .ws-mc-lamp{fill:color-mix(in srgb,var(--ws-ink) 22%,transparent)}
      .ws-icon *{fill:none;stroke:var(--ws-ink);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
      .ws-mc-name{font-size:16px;font-weight:700;letter-spacing:.5px}
      .ws-mc-sub{font-size:11.5px;fill:var(--dsw-alias-label-secondary)!important}
      .ws-mc-load{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;fill:var(--dsw-alias-label-secondary)!important}
      .ws-mc-idle{opacity:.55}
      .ws-mc-click{cursor:pointer}
      .ws-mc-click:hover .ws-housing{stroke-width:2.4}
      .ws-mc-warn .ws-housing{stroke:var(--dsw-alias-state-error-primary);stroke-width:2.2;fill:color-mix(in srgb,var(--dsw-alias-state-error-primary) 7%,transparent)}
      .ws-mc-warn .ws-plate{fill:var(--dsw-alias-state-error-primary)}
      .ws-mc-warn .ws-mc-no{fill:#fff!important}
      .ws-mc-warn .ws-mc-lamp{fill:#fff;animation:ws-blink 1.2s infinite}
      .ws-mc-warn .ws-icon *{stroke:var(--dsw-alias-state-error-primary)}
      .ws-mc-sub.ws-tone-warn,.ws-mc-load.ws-tone-warn{fill:var(--dsw-alias-state-warn-primary)!important}
      .ws-mc-load.ws-tone-bad{fill:var(--dsw-alias-state-error-primary)!important;font-weight:700}
      .ws-bypass-line,.ws-bypass-head{fill:none;stroke:var(--dsw-alias-label-secondary);stroke-width:1.2;stroke-dasharray:4 4;opacity:.7}
      .ws-bypass-head{stroke-dasharray:none}
      .ws-bypass-label{font-size:11px;fill:var(--dsw-alias-label-secondary)!important}
      .ws-bypass-active .ws-bypass-line,.ws-bypass-active .ws-bypass-head{stroke:var(--ws-accent);opacity:1}
      .ws-bypass-active .ws-bypass-label{fill:var(--ws-accent)!important}
      .ws-bypass-done .ws-bypass-label{fill:var(--dsw-alias-state-success-primary)!important}
      .ws-mc-done .ws-housing{stroke:var(--dsw-alias-state-success-primary)}
      .ws-mc-done .ws-mc-lamp{fill:var(--dsw-alias-state-success-primary)}
      .ws-mc-done .ws-mc-load{fill:var(--dsw-alias-state-success-primary)!important}
      .ws-mc-active .ws-housing{fill:var(--ws-accent-soft);stroke:var(--ws-accent);stroke-width:2.2;animation:ws-glow 1.4s ease-in-out infinite}
      .ws-mc-active .ws-plate{fill:var(--ws-accent)}
      .ws-mc-active .ws-mc-no{fill:#fff!important}
      .ws-mc-active .ws-mc-lamp{fill:#fff;animation:ws-blink .8s infinite}
      .ws-mc-active .ws-icon *{stroke:var(--ws-accent)}
      .ws-mc-active .ws-mc-name,.ws-mc-active .ws-mc-load{fill:var(--ws-accent)!important}
      .ws-mc-active .ws-beam{animation:ws-scan 1.2s ease-in-out infinite alternate}
      .ws-sweep{transform-box:fill-box;transform-origin:0% 100%}
      .ws-pulse{transform-box:fill-box;transform-origin:50% 50%}
      .ws-mc-active .ws-sweep{animation:ws-spin 1.6s linear infinite}
      .ws-mc-active .ws-pulse{animation:ws-pulse 1s ease-in-out infinite alternate}
      @keyframes ws-pulse{to{transform:scale(1.5)}}
      .ws-beam{stroke:var(--ws-accent)!important;opacity:.0}
      .ws-mc-active .ws-beam{opacity:1}
      @keyframes ws-scan{from{transform:translateY(-10px)}to{transform:translateY(10px)}}
      @keyframes ws-spin{to{transform:rotate(360deg)}}
      @keyframes ws-glow{50%{stroke-opacity:.45}}
      .ws-doc path{fill:var(--dsw-alias-bg-base);stroke:color-mix(in srgb,var(--ws-ink) 55%,transparent);stroke-width:1.1}
      .ws-doc-hot path{fill:var(--ws-accent);stroke:var(--ws-accent)}
      .ws-doc-hot path+path{stroke:#fff}
      .ws-doc-flow path{fill:var(--ws-paper)}
      .ws-spark{display:flex;flex-direction:column;gap:2px}
      .ws-spark-head{display:flex;justify-content:space-between;gap:6px;white-space:nowrap;font-size:11px;color:var(--dsw-alias-label-secondary)}
      .ws-spark svg{width:100%;height:34px;display:block;border-bottom:1px solid color-mix(in srgb,var(--ws-ink) 25%,transparent)}
      .ws-spark-grid{stroke:color-mix(in srgb,var(--ws-ink) 8%,transparent);stroke-width:1;vector-effect:non-scaling-stroke}
      .ws-spark-area{fill:var(--ws-accent-soft)}
      .ws-spark-line{fill:none;stroke:var(--ws-accent);stroke-width:1.6;vector-effect:non-scaling-stroke}
      .ws-readout{border-left:2px solid var(--ws-accent)}
      @media (max-width:1280px),(max-height:640px){.ws-page{height:auto;min-height:100%;overflow:visible}.ws-col-right{overflow:visible}.ws-drawer-body{max-height:360px}}
      @media (max-width:1280px){.ws-grid{grid-template-columns:minmax(0,1fr) minmax(260px,300px)}.ws-grid>.ws-col:first-child{grid-column:1 / -1;display:grid;grid-template-columns:1fr 1fr}}
      @media (max-width:920px){.ws-grid,.ws-grid>.ws-col:first-child{grid-template-columns:minmax(0,1fr)}.ws-line{grid-template-columns:repeat(2,minmax(0,1fr))}.ws-station:nth-child(2n)::after{display:none}.ws-twin{grid-template-columns:1fr}}
    `

    // Dark control-room theme (medical teal). Redefines the host colour
    // aliases inside the page, so every existing panel, table and dialog
    // follows; the wd-* classes are the new layout.
    const DARK_CSS = `
      .ws-page.ws-light{--ws-accent:#0e9f98;--ws-accent-soft:rgba(14,159,152,.12);--ws-ink:var(--dsw-alias-label-primary);--ws-paper:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 93%,#0e9f98);--dsw-alias-brand-primary:#0e9f98;--wd-acc2:#08857f;--wd-vio:#7b5cf0;--wd-ink3:var(--dsw-alias-label-tertiary,#7d9298);--wd-track:#c5d6da;--wd-empty:#d2dfe2;--wd-ov-bg:rgba(255,255,255,.9);--wd-pop-bg:var(--dsw-alias-bg-layer-1);--wd-crit:#d23c3c;background:color-mix(in srgb,var(--dsw-alias-bg-base) 86%,#0e9f98);gap:8px;padding:8px 10px 10px}
      .ws-light .ws-head{background:linear-gradient(90deg,rgba(14,159,152,.08),transparent 40%),var(--ws-paper)}
      .ws-light .wd-stage{background:radial-gradient(ellipse at 45% 50%,rgba(14,159,152,.13),transparent 65%),linear-gradient(180deg,#e6f0f1,#d6e4e7)}
      .ws-page.ws-dark{--dsw-alias-label-primary:#e2eef0;--dsw-alias-label-secondary:#8ba5ad;--dsw-alias-label-tertiary:#58717a;--dsw-alias-bg-base:#0a151a;--dsw-alias-bg-layer-1:#0d1a20;--dsw-alias-bg-layer-2:#132229;--dsw-alias-bg-overlay:#16272e;--dsw-alias-border-l1:#1a2c34;--dsw-alias-border-l2:#26404a;--dsw-alias-state-success-primary:#46d17f;--dsw-alias-state-warn-primary:#f5a524;--dsw-alias-state-error-primary:#f05252;--dsw-alias-state-danger-primary:#f05252;--dsw-alias-brand-primary:#22c7c0;--ws-accent:#22c7c0;--ws-accent-soft:rgba(34,199,192,.14);--ws-ink:#e2eef0;--ws-paper:#0d1a20;--wd-acc2:#7fe9e2;--wd-vio:#a58bff;--wd-ink3:#58717a;--wd-track:#1f343d;--wd-empty:#1a2a31;--wd-ov-bg:rgba(10,22,27,.86);--wd-pop-bg:#0f1d23;--wd-crit:#ff9797;background:#081116;color:#e2eef0;color-scheme:dark;gap:8px;padding:8px 10px 10px}
      .ws-ctl .ws-panel,.ws-ctl .ws-head{background:var(--ws-paper);border-color:var(--dsw-alias-border-l1);border-radius:6px}
      .ws-ctl .ws-panel::before,.ws-ctl .ws-panel::after,.ws-ctl .ws-head::after{display:none}
      .ws-ctl .ws-head{border-left:1px solid var(--dsw-alias-border-l1);background:linear-gradient(90deg,rgba(34,199,192,.10),transparent 40%),var(--ws-paper);padding:6px 12px;gap:14px;flex-wrap:nowrap}
      .ws-ctl .ws-brand .ws-brand-mark{background:linear-gradient(135deg,#2fd6cd,#138a96);color:#04201f;border-radius:7px}
      .ws-ctl .ws-brand{flex:0 0 auto;min-width:0}
      .ws-ctl .ws-panel-head h3::before{background:transparent;color:var(--wd-ink3);padding:0;margin-right:6px}
      .ws-dark .ma-btn{background:#112128;border-color:var(--dsw-alias-border-l2);color:var(--dsw-alias-label-primary)}
      .ws-ctl .ma-btn.ma-primary,.ws-ctl .ws-start{background:var(--ws-accent);border-color:var(--ws-accent);color:#032220;font-weight:700}
      .ws-dark .ma-input{background:#0a151a;border-color:var(--dsw-alias-border-l2);color:var(--dsw-alias-label-primary)}
      .ws-ctl .ws-start.ws-stop{background:transparent;border-color:rgba(240,82,82,.6);color:var(--wd-crit)}
      .ws-dark .ws-modal{background:#0d1a20;border:1px solid var(--dsw-alias-border-l2)}
      .ws-ctl .ws-modal-head{border-top-color:var(--ws-accent)}
      .ws-ctl .ma-table th{color:var(--wd-ink3)}
      .ws-ctl .ws-table thead th{background:var(--ws-paper)}
      .wd-mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
      .wd-cap{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10px;letter-spacing:1.4px;text-transform:uppercase;color:var(--wd-ink3);white-space:nowrap}
      .wd-sp{flex:1}
      .wd-icon{width:28px;height:28px;border-radius:5px;border:1px solid var(--dsw-alias-border-l2);background:none;color:var(--dsw-alias-label-secondary);display:grid;place-items:center;cursor:pointer;font:inherit}
      .wd-icon:hover{color:var(--ws-accent);border-color:var(--ws-accent)}
      .wd-act{position:relative}
      .wd-act .ma-btn{height:30px;padding:0 14px;white-space:nowrap}
      .wd-new{border-color:var(--ws-accent)!important;background:var(--ws-accent)!important;color:#fff!important;font-weight:600}
      .wd-new:hover:not(:disabled){filter:brightness(1.06)}
      .ws-dark .wd-new:not(:disabled){color:#04211f!important}
      .wd-new:disabled{background:transparent!important;color:var(--dsw-alias-label-secondary)!important;border-color:var(--dsw-alias-border-l2)!important;font-weight:400}
      .wd-act .ma-btn,.wd-hicon{height:34px;border-radius:7px;border-width:1px}
      .wd-resume{height:34px;padding:0 14px;border-radius:7px;white-space:nowrap;background:var(--dsw-alias-bg-base)}
      .wd-resume:hover:not(:disabled){background:var(--ws-accent);color:#fff}
      .ws-dark .wd-resume:hover:not(:disabled){color:#04211f}
      .wd-act .ma-btn{display:inline-flex;align-items:center;gap:6px;padding:0 14px}
      .wd-act .ma-btn.wd-hbtn{padding:0 10px 0 11px;gap:5px}
      .wd-hbtn{background:var(--dsw-alias-bg-layer-1)!important;border-color:var(--dsw-alias-border-l2)!important;color:var(--dsw-alias-label-primary)!important}
      .wd-hbtn:hover,.wd-hbtn[aria-expanded="true"]{border-color:var(--ws-accent)!important;color:var(--ws-accent)!important}
      .wd-hicon{width:34px;background:var(--dsw-alias-bg-layer-1);border-color:var(--dsw-alias-border-l2);font-size:15px;color:var(--dsw-alias-label-secondary)}
      .wd-caret{font-size:9px;opacity:.7;margin-left:-1px}
      .wd-hcount{font-style:normal;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10.5px;line-height:15px;padding:0 5px;border-radius:8px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 8%,transparent);color:var(--dsw-alias-label-secondary)}
      .wd-pop{position:absolute;right:0;top:38px;z-index:950;width:440px;padding:14px 16px;border:1px solid rgba(34,199,192,.5);border-radius:8px;background:var(--wd-pop-bg);box-shadow:0 20px 60px rgba(0,0,0,.55);display:flex;flex-direction:column;gap:10px}
      .wd-pop .ma-field{gap:4px}
      .wd-shade{position:fixed;inset:0;z-index:940;background:rgba(0,0,0,.35)}
      .wd-tabs{flex:none;display:flex;align-items:stretch;border:1px solid var(--dsw-alias-border-l1);border-radius:6px;background:var(--ws-paper);padding:0 6px;overflow-x:auto;scrollbar-width:none}
      .wd-tab{display:flex;align-items:center;gap:6px;padding:0 14px;height:36px;border:0;border-bottom:2px solid transparent;background:none;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12.5px;cursor:pointer;white-space:nowrap}
      .wd-tab:hover{color:var(--dsw-alias-label-primary)}
      .wd-tab.on{color:var(--dsw-alias-label-primary);border-bottom-color:var(--ws-accent)}
      .wd-tab i{font-style:normal;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;color:var(--wd-ink3)}
      .wd-tab i.hot{color:var(--dsw-alias-state-warn-primary)}
      .wd-tab-sep{flex:none;align-self:center;width:1px;height:20px;margin:0 10px;background:var(--dsw-alias-label-tertiary,var(--dsw-alias-border-l2));opacity:.55}
      .wd-tab.wd-tab-gap{margin-left:14px}
      .wd-body{flex:1;min-height:0;display:flex;flex-direction:column;gap:8px}
      .wd-main{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:8px}
      .wd-left{min-width:0;min-height:0;display:flex;flex-direction:column;gap:8px}
      .wd-left>.wd-stage{flex:1}
      .wd-stage{container-type:inline-size;container-name:wdstage;position:relative;min-height:0;overflow:hidden;border:1px solid var(--dsw-alias-border-l1);border-radius:6px;background:radial-gradient(ellipse at 45% 55%,rgba(34,199,192,.08),transparent 62%),var(--ws-paper);display:flex;flex-direction:column}
      .wd-stage-head{position:absolute;left:12px;right:12px;top:9px;z-index:2;display:flex;align-items:center;gap:12px;font-size:11px;color:var(--dsw-alias-label-secondary)}
      .wd-legend{display:flex;gap:10px}
      .wd-legend i{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:4px}
      .wd-iso{flex:1;min-height:0;width:100%;display:block}
      .wd-iso text{font-family:inherit}
      .wd-st{cursor:pointer}
      .wd-st:hover .wd-st-hit{fill:rgba(34,199,192,.08)}
      .wd-st-hit{fill:transparent}
      .wd-st-sel .wd-st-hit{fill:rgba(34,199,192,.12);stroke:rgba(34,199,192,.55);stroke-dasharray:4 4}
      .wd-ov{position:absolute;z-index:2;border:1px solid var(--dsw-alias-border-l2);background:var(--wd-ov-bg);backdrop-filter:blur(4px);border-radius:6px;padding:8px 10px;display:flex;flex-direction:column;gap:4px}
      .wd-ov-bl{left:12px;bottom:40px;width:min(320px,36%);gap:3px;padding:7px 10px}
      .wd-fl{display:flex;flex-direction:column;gap:2px}
      .wd-fl-row{display:flex;align-items:baseline;gap:8px;font-size:11px;color:var(--dsw-alias-label-primary)}
      .wd-fl-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .wd-fl-row i{flex:none;font-style:normal;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10px;color:var(--wd-acc2)}
      .wd-fl-bar{height:3px;border-radius:2px;background:var(--wd-track);overflow:hidden}
      .wd-fl-bar i{display:block;height:100%;border-radius:2px;background:var(--ws-accent);transition:width .6s ease}
      .wd-fl-more{font-size:10.5px;color:var(--wd-ink3);padding-top:1px}
      .wd-ovh{display:flex;justify-content:space-between;gap:8px;margin-bottom:2px}
      .wd-ovr{display:grid;grid-template-columns:minmax(0,1fr) 48px 40px;gap:8px;font-size:11px;color:var(--dsw-alias-label-secondary);align-items:center}
      .wd-ovr span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .wd-dot{display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:6px;vertical-align:1px}
      .wd-ovr-done i{text-align:right}
      .wd-ovr i{font-style:normal;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10px;color:var(--wd-acc2)}
      .wd-ovr b{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-weight:500;text-align:right;color:var(--dsw-alias-label-primary)}
      .wd-strip{flex:none;padding:0 12px 9px;display:flex;flex-direction:column;gap:4px}
      .wd-strip-h{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
      .wd-hint{color:var(--wd-acc2)}
      .wd-strip .ws-pieces{max-height:none;min-height:11px;padding:0;border:0;background:none;gap:2px;flex-wrap:nowrap;overflow:hidden}
      .wd-strip .ws-piece{flex:1;min-width:2px;width:auto;height:11px;border-radius:1px;border:0;background:var(--wd-empty)}
      .wd-strip .ws-piece.ws-p-clean{background:rgba(70,209,127,.72)}
      .wd-strip .ws-piece.ws-p-review{background:var(--dsw-alias-state-warn-primary)}
      .wd-strip .ws-piece.ws-p-failed,.wd-strip .ws-piece.ws-p-cancelled{background:var(--dsw-alias-state-error-primary)}
      .wd-strip .ws-piece.ws-p-running{background:var(--ws-accent);box-shadow:0 0 6px var(--ws-accent)}
      .wd-side{min-height:0;overflow:auto;border:1px solid var(--dsw-alias-border-l1);border-radius:6px;background:var(--ws-paper);padding:10px 10px 12px;display:flex;flex-direction:column;gap:6px;scrollbar-width:thin}
      .wd-side>.ws-panel{border:0;padding:0;background:none;gap:5px}
      .wd-side .ws-busy{flex:none;height:58px;margin-top:2px}
      .wd-side .ws-panel-head{display:none}
      .wd-sh{display:flex;align-items:baseline;gap:8px}
      .wd-sh b{font-size:14px;letter-spacing:1px}
      .wd-sh small{margin-left:auto;font-size:11px;color:var(--wd-ink3)}
      .wd-sep{height:1px;background:var(--dsw-alias-border-l1)}
      .wd-en{font-style:normal;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:9.5px;font-weight:500;letter-spacing:1.5px;color:var(--wd-ink3);margin-left:8px;text-transform:uppercase}
      .wd-blk{flex:none;display:flex;flex-direction:column;gap:6px;margin-top:0;padding:0 10px 10px;border:1px solid color-mix(in srgb,var(--ws-accent) 22%,var(--dsw-alias-border-l1));border-radius:7px;background:var(--dsw-alias-bg-layer-1);box-shadow:0 1px 2px rgba(0,0,0,.05);overflow:hidden}
      .ws-dark .wd-blk{background:var(--dsw-alias-bg-layer-2);box-shadow:none}
      .wd-blk-h{display:flex;align-items:baseline;font-size:12px;font-weight:600;color:var(--dsw-alias-label-primary);margin:0 -10px 2px;padding:7px 10px;border-left:3px solid var(--ws-accent);border-bottom:1px solid color-mix(in srgb,var(--ws-accent) 18%,transparent);background:color-mix(in srgb,var(--ws-accent) 13%,transparent);line-height:14px}
      .wd-blk-h .wd-en{margin-left:6px}
      .wd-blk>.ws-panel{border:0;padding:0;background:none;gap:5px}
      .wd-blk .ws-panel-head{display:none}
      .wd-blk .ws-busy{flex:none;height:58px;margin-top:2px}
      .wd-blk .ws-m-sum,.wd-blk .ws-splitbox{margin:0}
      .wd-kv{display:grid;grid-template-columns:1fr 1fr;gap:6px}
      .wd-kv div{border:1px solid var(--dsw-alias-border-l1);border-radius:5px;padding:6px 9px}
      .wd-kv span{display:block;font-size:11px;color:var(--wd-ink3)}
      .wd-kv b{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:17px}
      .wd-desc{font-size:11.5px;line-height:18px;color:var(--dsw-alias-label-secondary)}
      .wd-sec{display:flex;flex-direction:column;gap:5px;padding-top:7px;border-top:1px solid var(--dsw-alias-border-l1)}
      .wd-sec-h{display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:600;color:var(--dsw-alias-label-primary)}
      .wd-head2{display:flex;gap:12px;align-items:center}
      .wd-ring{display:flex;flex-direction:column;align-items:center;gap:2px}
      .wd-ring svg{width:76px;height:76px}
      .wd-ring .wd-g-track{fill:none;stroke:var(--wd-track)}
      .wd-ring .wd-g-arc{fill:none;stroke-linecap:round;transform:rotate(-90deg);transform-origin:50% 50%}
      .wd-ring text{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:14px;font-weight:600;fill:var(--dsw-alias-label-primary)}
      .wd-ring small{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10.5px;color:var(--wd-ink3)}
      .wd-hist{display:flex;flex-direction:column;gap:3px}
      .wd-hist-bars{display:flex;align-items:flex-end;gap:2px;height:46px;border-bottom:1px solid var(--dsw-alias-border-l2)}
      .wd-hist-bars i{flex:1;border-radius:2px 2px 0 0;min-height:0;opacity:.85}
      .wd-hist-axis{display:flex;justify-content:space-between;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10px;color:var(--wd-ink3)}
      .wd-rank{display:grid;grid-template-columns:minmax(0,max-content) minmax(40px,1fr) auto;gap:4px 8px;align-items:center;font-size:11.5px;color:var(--dsw-alias-label-secondary)}
      .wd-rank>span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:150px}
      .wd-rank>div{height:8px;border-radius:2px;background:var(--wd-empty);overflow:hidden}
      .wd-rank>div>i{display:block;height:100%;border-radius:2px}
      .wd-rank>b{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-weight:500;color:var(--dsw-alias-label-primary);text-align:right}
      .wd-ovr-list{display:flex;flex-direction:column;gap:3px}
      .wd-bottom{flex:none;display:grid;grid-template-columns:1.15fr 1.3fr .8fr;border:1px solid var(--dsw-alias-border-l1);border-radius:6px;background:var(--ws-paper)}
      .wd-ro{padding:8px 14px 9px;border-right:1px solid var(--dsw-alias-border-l1);display:flex;flex-direction:column;justify-content:space-between;gap:5px;min-width:0;overflow:hidden;container-type:inline-size}
      .wd-ro>.wd-roh{flex:none}
      .wd-ro>.wd-gauges{flex:1;align-items:center}
      .wd-types{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:11px;color:var(--wd-ink3)}
      .wd-types b{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-weight:500;color:var(--dsw-alias-label-secondary);margin-left:3px}
      .wd-ro:last-child{border-right:0}
      .wd-roh{display:flex;justify-content:space-between;align-items:center;gap:8px}
      .wd-roh b{font-size:12px;letter-spacing:2px;font-weight:600}
      .wd-big{display:flex;gap:18px;flex-wrap:wrap}
      .wd-big div span{display:block;font-size:11px;color:var(--wd-ink3)}
      .wd-sub{font-size:12px;font-weight:600;color:var(--dsw-alias-label-primary)}
      .wd-big div b{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:24px;font-weight:600;letter-spacing:.5px;line-height:28px;white-space:nowrap}
      .wd-big div b small{font-size:11px;color:var(--wd-ink3);font-weight:400;margin-left:2px}
      .wd-track{height:9px;position:relative;background:repeating-linear-gradient(90deg,var(--wd-track) 0 2px,transparent 2px 5px)}
      .wd-stack{display:flex;height:6px;gap:1px;border-radius:2px;overflow:hidden;background:var(--wd-empty)}
      .wd-lg{display:flex;gap:12px;font-size:11.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;align-items:center}
      .wd-lg .wd-imgline{display:inline-flex;align-items:center;gap:3px;padding-left:12px;border-left:1px solid var(--dsw-alias-border-l2);color:var(--wd-ink3)}
      .wd-lg .wd-imgline b{margin:0 0 0 2px}
      .wd-lg b{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--dsw-alias-label-primary);margin-left:3px}
      .wd-path{display:flex;gap:6px;align-items:center;font-size:11px;color:var(--wd-ink3);min-width:0}
      .wd-path span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
      .wd-ov-tr{top:10px;right:12px;width:300px;max-height:calc(100% - 60px);overflow:auto;gap:2px;padding:6px 10px}
      .wd-al-head{display:flex;align-items:center;gap:6px;width:100%;padding:2px 0;border:0;background:none;color:inherit;font:inherit;cursor:pointer;text-align:left}
      .wd-al-head b{font-size:12px;font-weight:600;letter-spacing:1px}
      .wd-al-head .wd-en{margin-left:2px}
      .wd-al-n{margin-left:auto;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;color:var(--wd-ink3)}
      .wd-al-dot{flex:none;width:7px;height:7px;border-radius:50%;background:var(--dsw-alias-state-success-primary)}
      .wd-al-list{display:flex;flex-direction:column}
      .wd-al-more{align-self:flex-start;font-size:11px;padding:3px 0 1px}
      .wd-ov-tr.wd-al-crit{border-color:var(--dsw-alias-state-error-primary);box-shadow:inset 3px 0 0 var(--dsw-alias-state-error-primary)}
      .wd-ov-tr.wd-al-crit .wd-al-dot{animation:wd-al-pulse 1.4s ease-in-out infinite}
      @keyframes wd-al-pulse{50%{opacity:.25}}
      .wd-ov-tr.wd-al-ok{flex-direction:row;align-items:center;gap:6px;width:auto;font-size:11px;color:var(--dsw-alias-label-secondary)}
      .wd-ov-shut .wd-al-list{display:none}
      @container wdstage (max-width:820px){.wd-ov-tr:not(.wd-ov-open) .wd-al-list{display:none}.wd-ov-tr:not(.wd-ov-open){width:auto}}
      .wd-ov-shut{width:auto}
      .wd-alert-info i{height:14px}
      .wd-alert small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .wd-alert{display:grid;grid-template-columns:3px 1fr auto;gap:9px;align-items:center;padding:4px 0;border-bottom:1px solid var(--dsw-alias-border-l1);background:none;border-left:0;border-right:0;border-top:0;color:inherit;font:inherit;text-align:left;width:100%}
      .wd-alert[data-click]{cursor:pointer}
      .wd-alert[data-click]:hover b{color:var(--wd-acc2)}
      .wd-alert:last-child{border-bottom:0}
      .wd-alert i{height:26px;border-radius:2px}
      .wd-alert b{display:block;font-size:12px;font-weight:600}
      .wd-alert small{font-size:10.5px;color:var(--wd-ink3)}
      .wd-chip{font-size:10.5px;padding:0 6px;border-radius:3px;border:1px solid;letter-spacing:.5px;white-space:nowrap}
      .wd-c-crit{color:var(--wd-crit);border-color:rgba(240,82,82,.6)}
      .wd-c-warn{color:var(--dsw-alias-state-warn-primary);border-color:rgba(245,165,36,.6)}
      .wd-c-info{color:var(--dsw-alias-label-secondary);border-color:var(--dsw-alias-border-l2)}
      .wd-c-ok{color:var(--dsw-alias-state-success-primary);border-color:rgba(70,209,127,.55)}
      .wd-full{flex:1;min-height:0;border:1px solid var(--dsw-alias-border-l1);border-radius:6px;background:var(--ws-paper);padding:10px 14px;display:flex;flex-direction:column}
      .wd-full .ws-drawer-body{flex:1;min-height:0;overflow:auto}
      .wd-cmp-page{padding:0;overflow:hidden}
      .wd-cmp-head{flex:none;display:flex;align-items:baseline;gap:10px;padding:9px 14px;border-bottom:1px solid var(--dsw-alias-border-l2)}
      .wd-cmp-head b{font-size:13px}
      .ws-lg{margin-left:auto;display:inline-flex;align-items:center;gap:10px;font-size:11px;color:var(--dsw-alias-label-secondary)}
      .ws-lg span{padding:0 5px;border-radius:3px;line-height:17px}
      .ws-lg-del{color:var(--dsw-alias-state-error-primary);background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 12%,transparent)}
      .ws-lg-ins{color:var(--dsw-alias-state-success-primary);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 14%,transparent)}
      .ws-lg-flag{box-shadow:inset 0 0 0 1px var(--dsw-alias-state-warn-primary)}
      .ws-lg .ws-lg-sus{padding:0;border-radius:0;text-decoration:underline dotted;text-underline-offset:3px}
      .ws-lg-info{cursor:help;color:var(--wd-ink3);font-size:13px;margin-left:2px}
      .ws-cmp-tools{flex:none;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:7px 14px;border-bottom:1px solid var(--dsw-alias-border-l1)}
      .ws-cmp-view{display:flex;align-items:center;gap:12px}
      .ws-cmp-act{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding-left:12px;border-left:1px solid var(--dsw-alias-border-l2)}
      .ws-cmp-act .ma-btn{display:inline-flex;align-items:center;gap:4px}
      .ws-cmp-scope{display:inline-flex;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;overflow:hidden}
      .ws-cmp-scope .ws-cmp-mode{padding:2px 9px}
      .ws-cmp-cats{font-size:11px;color:var(--dsw-alias-label-secondary)}
      .ws-cmp-checking{display:inline-flex;flex-direction:column;gap:3px;font-size:11px;color:var(--dsw-alias-label-secondary);min-width:120px}
      .ws-cmp-nextjudge{display:inline-flex;align-items:center;gap:5px;border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 45%,transparent)!important;color:var(--dsw-alias-state-error-primary)!important}
      .ws-cmp-nextjudge i{font-style:normal;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10.5px;padding:0 5px;border-radius:8px;color:#fff;background:var(--dsw-alias-state-error-primary)}
      .ws-cmp-nextjudge:disabled{opacity:.45;color:var(--dsw-alias-label-secondary)!important;border-color:var(--dsw-alias-border-l2)!important}
      .ws-cmp-nextjudge:disabled i{display:none}
      .wd-cmp-run{font-size:11px;color:var(--wd-ink3)}
      .wd-runs{display:flex;flex-direction:column;gap:6px;overflow:auto;max-height:min(60vh,520px);scrollbar-width:thin}
      .wd-runs-act .wd-runs-pop{right:0;width:440px}
      .wd-runs .ws-run{margin:0}
      @media (max-width:1100px){.wd-main{grid-template-columns:minmax(0,1fr)}.wd-bottom{grid-template-columns:1fr 1fr}.wd-ro:nth-child(2){border-right:0}}
      .wd-ro .ws-spark{gap:2px}
      .wd-side .wd-ovr{grid-template-columns:minmax(0,1fr) 40px 40px}
      .wd-ro .ws-spark-head{display:none}
      .wd-big.wd-big-prog{display:flex;flex-wrap:wrap;gap:4px 18px;align-items:flex-end}
      /* Narrow column: smaller numbers first, the file/data pair wraps last. */
      @container (max-width:460px){.wd-big.wd-big-prog{column-gap:10px}.wd-big.wd-big-prog>div>b{font-size:19px;line-height:23px}.wd-big.wd-big-prog>div>b small{margin-left:1px}.wd-big .wd-big-pair p{gap:4px}.wd-big .wd-big-pair p span{min-width:0}.wd-big .wd-big-pair p b{font-size:12px}}
      @container (max-width:520px){.wd-ro>.wd-big:not(.wd-big-prog){column-gap:12px}.wd-ro>.wd-big:not(.wd-big-prog)>div>b{font-size:20px;line-height:24px}}
      .wd-big .wd-big-pair{display:flex;flex-direction:column;justify-content:flex-end;gap:1px;min-width:0}
      .wd-big .wd-big-pair p{margin:0;display:flex;align-items:baseline;gap:6px;white-space:nowrap}
      .wd-big .wd-big-pair p span{display:inline;min-width:36px}
      .wd-big .wd-big-pair p b{font-size:13px;line-height:18px;font-weight:600;letter-spacing:0}
      .wd-big .wd-big-pair p b small{font-size:10.5px}
      .wd-big div.wd-big-sub b{font-size:20px}
      .wd-big div.wd-big-sub b small{font-size:11px}
      .wd-line{font-size:11.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .wd-line b{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--dsw-alias-label-primary);font-weight:500}
      .wd-gauges{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;align-items:start}
      .wd-ro .wd-gauges{grid-template-columns:repeat(2,minmax(0,1fr))}
      .wd-gauge{display:flex;flex-direction:column;align-items:center;gap:1px;min-width:0;text-align:center}
      .wd-gauge svg{width:56px;height:56px}
      .wd-res-line{display:flex;justify-content:center;align-items:baseline;gap:6px;font-size:11px;color:var(--dsw-alias-label-secondary)}
      .wd-res-line b{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-weight:600;color:var(--dsw-alias-label-primary)}
      .wd-res-line span{color:var(--wd-ink3)}
      .wd-gauge .wd-g-track{fill:none;stroke:var(--wd-track);stroke-width:6}
      .wd-gauge .wd-g-peak{fill:var(--dsw-alias-label-secondary);stroke:var(--ws-paper);stroke-width:1.2}
      .wd-gauge .wd-g-arc{fill:none;stroke-width:6;stroke-linecap:round;transform:rotate(-90deg);transform-origin:50% 50%}
      .wd-gauge text{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;font-weight:600;fill:var(--dsw-alias-label-primary)}
      .wd-gauge span{font-size:11px;color:var(--dsw-alias-label-secondary);white-space:nowrap}
      .wd-gauge small{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10px;color:var(--wd-ink3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}

    `

    function tFactory(ctx) {
      return (key, vars) => {
        const dict = ctx.locale?.getLocale?.().active === 'zh' ? ZH : EN
        const template = dict[key] ?? key
        if (!vars) return template
        return template.replace(/\{(\w+)\}/g, (_, name) => String(vars[name] ?? ''))
      }
    }

    function call(endpoint, payload, signal) {
      const connection = services.ctx?.get('connection')
      if (!connection?.rpc) return Promise.reject(new Error('connection unavailable'))
      return connection.rpc.call(CHANNEL, endpoint, payload, signal).then((response) => {
        if (!response || response.ok !== true) {
          throw Object.assign(new Error(response?.error?.message ?? 'RPC failed'), { code: response?.error?.code ?? null, details: response?.error?.details ?? {} })
        }
        return response.value
      })
    }

    /** One folder from the native chooser (macOS), else the Harness picker; null if cancelled. */
    async function pickFolder() {
      try {
        return (await call('pickFolders')).paths?.[0] ?? null
      } catch (cause) {
        const uiWorkspace = services.ctx?.get('uiWorkspace')
        if (!uiWorkspace?.pickDirectory) throw cause
        return (await uiWorkspace.pickDirectory()) ?? null
      }
    }

    function message(cause) {
      return String(cause?.message ?? cause)
    }

    function statusClass(status) {
      if (status === 'completed' || status === 'clean') return 'ma-chip ma-ok'
      if (status === 'review' || status === 'running') return 'ma-chip ma-running'
      return 'ma-chip ma-bad'
    }

    function formatTime(value) {
      if (!value) return '—'
      try { return new Date(value).toLocaleString() } catch { return String(value) }
    }

    function baseName(path) {
      const parts = String(path ?? '').split(/[\\/]/).filter(Boolean)
      return parts[parts.length - 1] ?? ''
    }

    function stat(label, value) {
      return h('div', { className: 'ma-stat' }, h('b', {}, String(value)), h('span', {}, label))
    }

    // ── Small pure helpers (also exercised by test/fix2-client.mjs) ────────

    /** Readable label of a model-call result code; never a raw locale key. */
    function callResultLabel(t, code) {
      if (code === undefined || code === null || code === '') return ''
      const key = `ws.calls.r.${code}`
      const label = t(key)
      if (label !== key) return label
      const http = /^http-(\d{3})$/.exec(String(code))
      if (http) return t('ws.calls.r.http', { status: http[1] })
      return String(code)
    }

    /**
     * Blind-review accounting as a tree for the C3 bars and the flow chart:
     * branches (filtered / unlocated / re-judged) and their leaves. `width`
     * is a percentage of the bar; a non-zero node gets at least MIN_PCT so a
     * single item stays visible, and a branch is exactly as wide as its
     * leaves, so the two tiers line up. Batches from before the itemized
     * accounting only have the re-judged branch.
     */
    function crossFlow(blind, t) {
      const MIN_PCT = 3
      const n = (value) => Math.max(0, Number(value ?? 0) || 0)
      const itemized = blind?.items !== undefined
      const f = blind?.filtered ?? {}
      const outcomes = ['confirmed', 'dismissed', 'disputed', 'unjudged']
      const reported = n(blind?.reported)
      const settled = outcomes.reduce((sum, key) => sum + n(blind?.[key]), 0)
      const leaves = [
        ...['format', 'pseudonym', 'invalid', 'allowed'].map((key) => ({ key: `f-${key}`, branch: 'filtered', filter: 'filtered', label: t(`ws.x.f.${key}`), value: itemized ? n(f[key]) : 0 })),
        { key: 'unlocated', branch: 'unlocated', filter: 'unlocated', label: t('ws.x.unlocated'), value: itemized ? n(blind?.unlocated) : 0 },
        ...outcomes.map((key) => ({ key, branch: 'reported', filter: key, label: t(`ws.x.${key}`), value: n(blind?.[key]) })),
        // Reported but not settled yet (a running batch): re-judged next round.
        ...(reported > settled ? [{ key: 'inflight', branch: 'reported', filter: 'pending', label: t('ws.x.inflight'), value: reported - settled }] : []),
      ]
      const total = leaves.reduce((sum, leaf) => sum + leaf.value, 0)
      const raw = leaves.map((leaf) => (leaf.value > 0 ? Math.max(MIN_PCT, (leaf.value / total) * 100) : 0))
      const scale = raw.reduce((a, b) => a + b, 0) || 1
      leaves.forEach((leaf, i) => { leaf.width = (raw[i] / scale) * 100 })
      const branch = (key, label, hint, filter) => {
        const own = leaves.filter((leaf) => leaf.branch === key)
        return { key, label, hint, filter, value: own.reduce((sum, leaf) => sum + leaf.value, 0), width: own.reduce((sum, leaf) => sum + leaf.width, 0) }
      }
      return {
        total,
        itemized,
        leaves,
        branches: [
          branch('filtered', t('ws.x.filtered'), 'ws.x.filteredHint', 'filtered'),
          branch('unlocated', t('ws.x.unlocated'), 'ws.x.unlocatedHint', 'unlocated'),
          branch('reported', t('ws.x.reported'), 'ws.x.reportedHint', 'all'),
        ],
      }
    }

    /** Status chip of one call row: result label plus retry / dropped markers. */
    function callStatusChip(t, entry) {
      const className = entry.result === 'ok' ? 'ma-chip ma-ok' : (entry.result === 'cancelled' || entry.result === 'cached') ? 'ma-chip' : 'ma-chip ma-bad'
      return h('span', { className }, callResultLabel(t, entry.result),
        entry.attempts > 1 ? h('i', { className: 'ws-call-mark', title: t('ws.calls.retryHint', { n: entry.attempts - 1 }) }, `↻${entry.attempts - 1}`) : null,
        entry.dropped ? h('i', { className: 'ws-call-mark ws-call-drop', title: t('ws.calls.dropHint', { n: entry.dropped }) }, `−${entry.dropped}`) : null)
    }

    // The host keeps at most this many calls per batch and answers 2000 per page.
    const CALL_KEEP = 20000
    const CALL_PAGE = 2000
    /**
     * Pull every call after `have.last`, page by page, so a finished batch
     * shows all its calls and a busy one never falls behind. Returns the
     * merged log, or null when `alive()` turned false before anything new came.
     */
    async function pullCallPages(fetchPage, have, alive = () => true) {
      let entries = have.entries
      let last = have.last
      for (;;) {
        const value = await fetchPage(last)
        if (!alive()) return entries === have.entries ? null : { entries, last }
        const page = Array.isArray(value?.entries) ? value.entries : []
        const next = Number(value?.last) || last
        if (page.length > 0 && next > last) entries = [...entries, ...page].slice(-CALL_KEEP)
        const advanced = next > last
        last = Math.max(last, next)
        if (page.length < CALL_PAGE || !advanced) return { entries, last }
      }
    }

    const sameEndpoint = (a, b) => String(a ?? '').trim().replace(/\/+$/, '') === String(b ?? '').trim().replace(/\/+$/, '')
    /**
     * Key fields of a model test / model listing. The saved key may only be
     * used against the endpoint it was saved for, and never once the user
     * checked "clear the saved key".
     */
    function pingKeyFields({ endpoint, savedEndpoint, apiKey, clearKey }) {
      return { baseURL: String(endpoint ?? '').trim(), apiKey: String(apiKey ?? ''), useSavedKey: !clearKey && sameEndpoint(endpoint, savedEndpoint) }
    }

    /**
     * The batch whose records (report, review items, comparison, advice) can
     * be read: finished, and no longer the host's active batch. The host
     * reports the final status a little before the records are written.
     */
    function recordsRunId(run, activeRunId) {
      return run && run.status !== 'running' && run.id !== activeRunId ? run.id : null
    }

    /** Back-off before retrying a failed records load; null once given up. */
    function recordsRetryDelay(tries) {
      return tries > 5 ? null : Math.min(30000, 1000 * 2 ** tries)
    }

    /** Loaded reports by batch id (oldest dropped beyond `limit`). */
    function createReportCache(limit = 20) {
      const map = new Map()
      return {
        has: (id) => map.has(id),
        get: (id) => map.get(id),
        set(id, markdown) {
          map.delete(id)
          map.set(id, markdown)
          while (map.size > limit) map.delete(map.keys().next().value)
        },
        forget: (id) => { map.delete(id) },
      }
    }

    function GuideBody() {
      const sections = services.ctx?.locale?.getLocale?.().active === 'zh' ? GUIDE.zh : GUIDE.en
      return h('div', { className: 'ma-guide-body ma-card' },
        ...sections.map((section, index) => h(React.Fragment, { key: index },
          h('h4', {}, section.title),
          h(section.ordered ? 'ol' : 'ul', {}, ...section.items.map((item, itemIndex) => h('li', { key: itemIndex }, item))),
        )))
    }

    // ── Settings → Medical Data Anonymization: configuration only ──────────

    function SettingsSection() {
      const t = services.t
      const [config, setConfig] = React.useState(null)
      const [endpoint, setEndpoint] = React.useState('')
      const [model, setModel] = React.useState('')
      const [apiKey, setApiKey] = React.useState('')
      const [clearKey, setClearKey] = React.useState(false)
      const [verifyEndpoint, setVerifyEndpointRaw] = React.useState('')
      const setVerifyEndpoint = (next) => { setVerifyEndpointRaw(next); setVerifyPing(null) }
      const [verifyModelName, setVerifyModelName] = React.useState('')
      const [verifyKey, setVerifyKey] = React.useState('')
      const [clearVerifyKey, setClearVerifyKey] = React.useState(false)
      const [verifyPing, setVerifyPing] = React.useState(null)
      // The prompts each model receives, loaded when first unfolded.
      const [prompts, setPrompts] = React.useState(null)
      const promptView = (which) => h('details', {
        className: 'ma-prompts',
        onToggle: (event) => {
          if (!event.currentTarget.open || prompts) return
          setPrompts({ loading: true })
          call('prompts', {}).then((value) => setPrompts(value), (cause) => setPrompts({ error: message(cause) }))
        },
      },
      h('summary', {}, t('prompt.show')),
      !prompts || prompts.loading ? h('p', { className: 'ma-hint' }, t('detail.loading'))
        : prompts.error ? h('p', { className: 'ma-hint ma-error' }, prompts.error)
          : (prompts[which] ?? []).map((entry) => h('div', { key: entry.stage, className: 'ma-prompt' },
            h('b', {}, entry.stage),
            h('pre', {}, entry.text))),
      which === 'verify' ? h('p', { className: 'ma-hint' }, t('prompt.verifyNote')) : null)
      const [disableThinking, setDisableThinking] = React.useState(true)
      const [outputRoot, setOutputRoot] = React.useState('')
      const [maxRounds, setMaxRounds] = React.useState(3)
      const [maxFiles, setMaxFiles] = React.useState(200)
      const [concurrency, setConcurrency] = React.useState(4)
      const [verifyConcurrency, setVerifyConcurrency] = React.useState(4)
      const [autoConcurrency, setAutoConcurrency] = React.useState(true)
      const [maxDicomFiles, setMaxDicomFiles] = React.useState(50000)
      const [timeoutSec, setTimeoutSec] = React.useState(120)
      const [temperature, setTemperature] = React.useState(0)
      const [passphrase, setPassphrase] = React.useState('')
      const [passphrase2, setPassphrase2] = React.useState('')
      const [clearPassphrase, setClearPassphrase] = React.useState(false)
      const [showSidebar, setShowSidebar] = React.useState(true)
      const [identifierPolicy, setIdentifierPolicy] = React.useState({})
      const [quasiOn, setQuasiOn] = React.useState(false)
      const [quasiPolicy, setQuasiPolicy] = React.useState({})
      const [allowText, setAllowText] = React.useState('')
      const [skipText, setSkipText] = React.useState('')
      const [forceText, setForceText] = React.useState('')
      const [opaquePolicy, setOpaquePolicy] = React.useState('review')
      const [removeImages, setRemoveImages] = React.useState(true)
      const [unwrapEncoded, setUnwrapEncoded] = React.useState(true)
      const [trustHospital, setTrustHospital] = React.useState(true)
      const [imageCheckOn, setImageCheckOn] = React.useState(true)
      const [assessScene, setAssessScene] = React.useState('controlledTwo')
      const [assessOn, setAssessOn] = React.useState(false)
      const [assessEnv, setAssessEnv] = React.useState(1)
      const [assessIgnoreText, setAssessIgnoreText] = React.useState('')
      const [assessExtraText, setAssessExtraText] = React.useState('')
      const [assessBasis, setAssessBasis] = React.useState('')
      const [testing, setTesting] = React.useState(false)
      const [ping, setPing] = React.useState(null)
      const [saving, setSaving] = React.useState(false)
      const [error, setError] = React.useState('')
      const [notice, setNotice] = React.useState('')
      const [tab, setTab] = React.useState('model')

      function applyConfig(info) {
        setConfig(info)
        setEndpoint(info.baseURL ?? '')
        setModel(info.model ?? '')
        setApiKey('')
        setClearKey(false)
        setVerifyEndpoint(info.verifyBaseURL ?? '')
        setVerifyModelName(info.verifyModel ?? '')
        setVerifyKey('')
        setClearVerifyKey(false)
        setDisableThinking(info.disableThinking === true)
        setOutputRoot(info.outputRoot ?? '')
        setMaxRounds(Number(info.maxRounds ?? 3))
        setMaxFiles(Number(info.maxFiles ?? 200))
        setConcurrency(Number(info.concurrency ?? 4))
        setVerifyConcurrency(Number(info.verifyConcurrency ?? info.concurrency ?? 4))
        setAutoConcurrency(info.autoConcurrency !== false)
        setMaxDicomFiles(Number(info.maxDicomFiles ?? 50000))
        setTimeoutSec(Math.round(Number(info.timeoutMs ?? 120000) / 1000))
        setTemperature(Number(info.temperature ?? 0))
        setPassphrase('')
        setPassphrase2('')
        setClearPassphrase(false)
        setShowSidebar(info.showSidebarEntry !== false)
        setIdentifierPolicy({ ...(info.identifierPolicy ?? {}) })
        setQuasiOn(info.quasiIdentifiers === true)
        setQuasiPolicy({ ...(info.quasiPolicy ?? {}) })
        setAllowText((info.allowValues ?? []).join('\n'))
        setForceText((info.forceValues ?? []).join('\n'))
        setSkipText((info.skipFields ?? []).join('\n'))
        setOpaquePolicy(info.opaquePolicy === 'remove' ? 'remove' : 'review')
        setRemoveImages(info.removeImages !== false)
        setUnwrapEncoded(info.unwrapEncoded !== false)
        setTrustHospital(info.trustAgreedHospital !== false)
        setImageCheckOn(info.imageCheck !== false)
        setAssessScene(info.assessScene ?? info.policySchema?.defaultScene ?? 'controlledTwo')
        setAssessOn(info.assessEnabled === true)
        setAssessEnv(Number(info.assessEnvironment ?? 1))
        setAssessIgnoreText((info.assessIgnoreFields ?? []).join('\n'))
        setAssessExtraText((info.assessExtraFields ?? []).join('\n'))
        setAssessBasis(info.assessBasis ?? '')
      }
      const lines = (text) => [...new Set(String(text ?? '').split(/\r?\n/).map((line) => line.trim()).filter(Boolean))]
      const sameList = (text, list) => JSON.stringify(lines(text)) === JSON.stringify(list ?? [])

      const schema = config?.policySchema ?? { identifiers: [], quasi: [] }
      const sameMap = (a, b) => JSON.stringify(Object.entries(a ?? {}).sort()) === JSON.stringify(Object.entries(b ?? {}).sort())
      function resetRules() {
        setIdentifierPolicy(Object.fromEntries(schema.identifiers.map((item) => [item.id, 'pseudonym'])))
        setQuasiOn(false)
        setQuasiPolicy(Object.fromEntries(schema.quasi.map((item) => [item.id, item.default])))
        setAllowText('')
        setSkipText('')
        setForceText('')
        setOpaquePolicy('review')
        setImageCheckOn(true)
        setAssessScene(schema.defaultScene ?? 'controlledTwo')
        setAssessEnv(1)
        setAssessIgnoreText('')
        setAssessExtraText('')
        setAssessBasis('')
      }

      React.useEffect(() => {
        let alive = true
        call('config').then((info) => { if (alive) applyConfig(info) }, (cause) => { if (alive) setError(message(cause)) })
        return () => { alive = false }
      }, [])

      const dirty = config ? [
        ['baseURL', endpoint.trim().replace(/\/+$/, '') !== String(config.baseURL ?? '').replace(/\/+$/, '')],
        ['model', model.trim() !== String(config.model ?? '')],
        ['apiKey', apiKey.length > 0 || clearKey],
        ['verifyModel', verifyModelName.trim() !== String(config.verifyModel ?? '') || verifyEndpoint.trim().replace(/\/+$/, '') !== String(config.verifyBaseURL ?? '').replace(/\/+$/, '') || verifyKey.length > 0 || clearVerifyKey],
        ['disableThinking', disableThinking !== (config.disableThinking === true)],
        ['outputRoot', outputRoot.trim() !== String(config.outputRoot ?? '')],
        ['maxRounds', Number(maxRounds) !== Number(config.maxRounds ?? 3)],
        ['maxFiles', Number(maxFiles) !== Number(config.maxFiles ?? 200)],
        ['concurrency', Number(concurrency) !== Number(config.concurrency ?? 4)],
        ['verifyConcurrency', Number(verifyConcurrency) !== Number(config.verifyConcurrency ?? config.concurrency ?? 4)],
        ['autoConcurrency', autoConcurrency !== (config.autoConcurrency !== false)],
        ['maxDicomFiles', Number(maxDicomFiles) !== Number(config.maxDicomFiles ?? 50000)],
        ['timeoutMs', Number(timeoutSec) * 1000 !== Number(config.timeoutMs ?? 120000)],
        ['temperature', Number(temperature) !== Number(config.temperature ?? 0)],
        ['vaultPassphrase', passphrase.length > 0 || passphrase2.length > 0 || clearPassphrase],
        ['showSidebarEntry', showSidebar !== (config.showSidebarEntry !== false)],
        ['rules', !sameMap(identifierPolicy, config.identifierPolicy) || quasiOn !== (config.quasiIdentifiers === true)
          || !sameMap(quasiPolicy, config.quasiPolicy)
          || !sameList(allowText, config.allowValues) || !sameList(skipText, config.skipFields) || !sameList(forceText, config.forceValues)
          || opaquePolicy !== (config.opaquePolicy === 'remove' ? 'remove' : 'review')
          || removeImages !== (config.removeImages !== false)
          || unwrapEncoded !== (config.unwrapEncoded !== false)
          || trustHospital !== (config.trustAgreedHospital !== false)
          || imageCheckOn !== (config.imageCheck !== false)
          || assessOn !== (config.assessEnabled === true)
          || assessScene !== (config.assessScene ?? 'controlledTwo') || Number(assessEnv) !== Number(config.assessEnvironment ?? 1)
          || !sameList(assessIgnoreText, config.assessIgnoreFields) || !sameList(assessExtraText, config.assessExtraFields)
          || assessBasis.trim() !== String(config.assessBasis ?? '')],
      ].filter(([, changed]) => changed).map(([key]) => key) : []

      // Tests and model listings only use a saved key against the endpoint it
      // was saved for, and never once "clear the saved key" is checked.
      const detectKeyFields = () => pingKeyFields({ endpoint, savedEndpoint: config?.baseURL, apiKey, clearKey })
      const verifyKeyFields = () => ({
        ...pingKeyFields({
          endpoint: verifyEndpoint.trim() || endpoint,
          savedEndpoint: config?.verifyBaseURL || config?.baseURL,
          apiKey: verifyKey,
          clearKey: clearVerifyKey,
        }),
        keySource: 'verify',
      })

      async function testConnection() {
        setTesting(true)
        setPing(null)
        try {
          setPing(await call('ping', { ...detectKeyFields(), model: model.trim() }))
        } catch (cause) {
          setPing({ ok: false, error: message(cause) })
        } finally {
          setTesting(false)
        }
      }

      async function save() {
        setError('')
        setNotice('')
        if (passphrase !== passphrase2) {
          setError(t('vault.mismatch'))
          return
        }
        setSaving(true)
        try {
          const request = {
            baseURL: endpoint.trim(),
            model: model.trim(),
            disableThinking,
            outputRoot: outputRoot.trim(),
            maxRounds: Number(maxRounds),
            maxFiles: Number(maxFiles),
            concurrency: Number(concurrency),
            verifyConcurrency: Number(verifyConcurrency),
            autoConcurrency,
            maxDicomFiles: Number(maxDicomFiles),
            timeoutMs: Math.round(Number(timeoutSec) * 1000),
            temperature: Number(temperature),
            showSidebarEntry: showSidebar,
            identifierPolicy,
            quasiIdentifiers: quasiOn,
            quasiPolicy,
            allowValues: lines(allowText),
            skipFields: lines(skipText),
            forceValues: lines(forceText),
            opaquePolicy,
            removeImages,
            unwrapEncoded,
            trustAgreedHospital: trustHospital,
            imageCheck: imageCheckOn,
            assessEnabled: assessOn,
            assessScene,
            assessEnvironment: Number(assessEnv),
            assessIgnoreFields: lines(assessIgnoreText),
            assessExtraFields: lines(assessExtraText),
            assessBasis: assessBasis.trim(),
          }
          if (apiKey.length > 0) request.apiKey = apiKey
          else if (clearKey) request.apiKey = ''
          request.verifyBaseURL = verifyEndpoint.trim()
          request.verifyModel = verifyModelName.trim()
          if (verifyKey.length > 0) request.verifyApiKey = verifyKey
          else if (clearVerifyKey) request.verifyApiKey = ''
          if (passphrase.length > 0) request.vaultPassphrase = passphrase
          else if (clearPassphrase) request.vaultPassphrase = ''
          await call('saveDefaults', request)
          // Saving re-applies the host plugin; wait until it answers again.
          let info = null
          for (let attempt = 0; attempt < 20 && !info; attempt += 1) {
            await new Promise((resolve) => setTimeout(resolve, 250))
            try { info = await call('config') } catch { /* reloading */ }
          }
          if (info) applyConfig(info)
          services.setSidebarVisible?.(info ? info.showSidebarEntry !== false : showSidebar)
          setNotice(t('save.saved'))
        } catch (cause) {
          setError(message(cause))
        } finally {
          setSaving(false)
        }
      }

      function pingText() {
        if (!ping) return ''
        if (!ping.ok) return t('model.fail', { error: ping.error })
        const models = ping.models ?? []
        if (models.length === 0) return t('model.okEmpty')
        const listed = t('model.ok', { models: models.slice(0, 6).join('、') })
        return model.trim() && !models.includes(model.trim()) ? `${listed} ${t('model.missing', { model: model.trim() })}` : listed
      }
      const pingClass = !ping ? 'ma-hint'
        : !ping.ok || (model.trim() && ping.models?.length && !ping.models.includes(model.trim())) ? 'ma-hint ma-error' : 'ma-hint ma-ok'

      const saveHint = notice || (dirty.length > 0
        ? t('save.dirty', { fields: dirty.map((key) => t(`field.${key}`)).join('、') })
        : t('save.clean'))

      const tabFields = {
        model: ['baseURL', 'model', 'apiKey', 'verifyModel', 'disableThinking', 'timeoutMs', 'temperature'],
        rules: ['rules'],
        batch: ['outputRoot', 'maxRounds', 'maxFiles', 'concurrency', 'verifyConcurrency', 'autoConcurrency', 'maxDicomFiles', 'vaultPassphrase', 'showSidebarEntry'],
        guide: [],
      }
      const tabs = ['model', 'rules', 'batch', 'guide']
      const strategySelect = (value, options, onChange, disabled = false) => h('select', {
        className: 'ma-input ma-select', value, disabled, onChange: (event) => onChange(event.target.value),
      }, ...options.map((option) => h('option', { key: option, value: option }, t(`strategy.${option}`))))

      const sameModel = Boolean(verifyModelName.trim()) && verifyModelName.trim() === model.trim()
      const modelPanel = () => h('div', { className: 'ma-panel' },
        h('div', { className: 'ma-card' },
          h('div', { className: 'ma-block-head' },
            h('div', {},
              h('h3', {}, t('model.detectTitle')),
              h('p', { className: 'ma-hint' }, t('model.detectHint')))),
          h('div', { className: 'ma-grid' },
            h('label', { className: 'ma-field' }, t('model.endpoint'),
              h('input', {
                className: 'ma-input', value: endpoint,
                onChange: (event) => setEndpoint(event.target.value),
                placeholder: 'http://127.0.0.1:11434/v1',
              })),
            h('div', { className: 'ma-field' }, t('model.name'),
              h(ModelPicker, {
                value: model, onChange: setModel, placeholder: t('model.namePlaceholder'),
                source: `${endpoint.trim()}|${apiKey}|${clearKey}`,
                fetchModels: () => call('ping', detectKeyFields()),
              })),
            h('label', { className: 'ma-field ma-wide' }, t('model.key'),
              h('input', {
                className: 'ma-input', value: apiKey, type: 'password', autoComplete: 'off',
                onChange: (event) => { setApiKey(event.target.value); setClearKey(false) },
                placeholder: config?.hasApiKey && !clearKey ? t('model.keySaved') : '',
              })),
          ),
          config?.hasApiKey
            ? h('label', { className: 'ma-check' },
              h('input', { type: 'checkbox', checked: clearKey, onChange: (event) => { setClearKey(event.target.checked); if (event.target.checked) setApiKey('') } }),
              t('model.keyClear'))
            : null,
          dirty.includes('apiKey') ? h('p', { className: 'ma-hint' }, t('save.keyNote')) : null,
          h('div', { className: 'ma-actions' },
            h('button', { className: 'ma-btn ma-small', onClick: testConnection, disabled: testing },
              testing ? t('model.testing') : t('model.test')),
            h('span', { className: pingClass }, pingText()),
          ),
          promptView('detect'),
        ),
        h('div', { className: 'ma-card' },
          h('div', { className: 'ma-block-head' },
            h('div', {},
              h('h3', {}, t('verify.title')),
              h('p', { className: 'ma-hint' }, t('verify.hint')))),
          h('div', { className: 'ma-grid' },
            h('label', { className: 'ma-field' }, t('verify.endpoint'),
              h('input', { className: 'ma-input', value: verifyEndpoint, onChange: (event) => setVerifyEndpoint(event.target.value), placeholder: t('verify.endpointPlaceholder') })),
            h('div', { className: 'ma-field' }, t('model.name'),
              h(ModelPicker, {
                value: verifyModelName, onChange: (next) => { setVerifyModelName(next); setVerifyPing(null) }, placeholder: t('verify.modelPlaceholder'),
                source: `${verifyEndpoint.trim() || endpoint.trim()}|${verifyKey}|${clearVerifyKey}`,
                fetchModels: () => call('ping', verifyKeyFields()),
              })),
            h('label', { className: 'ma-field ma-wide' }, t('model.key'),
              h('input', {
                className: 'ma-input', value: verifyKey, type: 'password', autoComplete: 'off',
                onChange: (event) => { setVerifyKey(event.target.value); setClearVerifyKey(false) },
                placeholder: config?.hasVerifyApiKey && !clearVerifyKey ? t('model.keySaved') : t('verify.keyPlaceholder'),
              })),
          ),
          config?.hasVerifyApiKey
            ? h('label', { className: 'ma-check' },
              h('input', { type: 'checkbox', checked: clearVerifyKey, onChange: (event) => { setClearVerifyKey(event.target.checked); if (event.target.checked) setVerifyKey('') } }),
              t('model.keyClear'))
            : null,
          h('div', { className: 'ma-actions' },
            h('button', {
              className: 'ma-btn ma-small', disabled: !verifyModelName.trim() || verifyPing?.pending,
              onClick: async () => {
                setVerifyPing({ pending: true })
                try {
                  setVerifyPing(await call('ping', { ...verifyKeyFields(), model: verifyModelName.trim() }))
                } catch (cause) { setVerifyPing({ ok: false, error: message(cause) }) }
              },
            }, verifyPing?.pending ? t('model.testing') : t('model.test')),
            verifyPing && !verifyPing.pending && verifyModelName.trim()
              ? h('span', { className: verifyPing.ok && (!verifyPing.models?.length || verifyPing.models.includes(verifyModelName.trim())) ? 'ma-hint ma-ok' : 'ma-hint ma-error' },
                verifyPing.ok
                  ? (verifyPing.models?.length && !verifyPing.models.includes(verifyModelName.trim()) ? t('model.missing', { model: verifyModelName.trim() }) : t('model.ok', { models: (verifyPing.models ?? []).slice(0, 6).join('、') }))
                  : t('model.fail', { error: verifyPing.error }))
              : h('span', { className: 'ma-hint' }, verifyModelName.trim() ? '' : t('verify.same'))),
          sameModel ? h('p', { className: 'ma-hint ws-warn-line' }, t('verify.sameName', { model: model.trim() })) : null,
          promptView('verify'),
        ),
        h('div', { className: 'ma-card' },
          h('div', { className: 'ma-block-head' },
            h('div', {},
              h('h3', {}, t('model.sharedTitle')),
              h('p', { className: 'ma-hint' }, t('model.sharedHint')))),
          h('label', { className: 'ma-check' },
            h('input', { type: 'checkbox', checked: disableThinking, onChange: (event) => setDisableThinking(event.target.checked) }),
            t('model.thinking')),
          h('div', { className: 'ma-grid' },
            h('label', { className: 'ma-field' }, t('model.timeout'),
              h('input', {
                className: 'ma-input', type: 'number', min: 10, max: 1800, value: timeoutSec,
                onChange: (event) => setTimeoutSec(Number(event.target.value)),
              })),
            h('label', { className: 'ma-field' }, t('model.temperature'),
              h('input', {
                className: 'ma-input', type: 'number', min: 0, max: 2, step: 0.1, value: temperature,
                onChange: (event) => setTemperature(Number(event.target.value)),
              })),
          ),
        ),
      )

      const rulesPanel = () => h('div', { className: 'ma-panel' },
        h('div', { className: 'ma-card' },
          h('div', { className: 'ma-block-head' },
            h('div', {},
              h('h3', {}, t('rules.idTitle')),
              h('p', { className: 'ma-hint' }, t('rules.idHint'))),
            h('div', { className: 'ma-actions' },
              h('select', {
                className: 'ma-input ma-select', value: '',
                onChange: (event) => {
                  const value = event.target.value
                  if (value) setIdentifierPolicy(Object.fromEntries(schema.identifiers.map((item) => [item.id, value])))
                },
              },
              h('option', { value: '' }, t('rules.setAll')),
              ...['pseudonym', 'mask', 'redact', 'keep'].map((value) => h('option', { key: value, value }, t(`strategy.${value}`)))),
              h('button', { className: 'ma-btn ma-small', onClick: resetRules, disabled: !config }, t('rules.reset')),
            ),
          ),
          h('div', { className: 'ma-rules' }, ...schema.identifiers.map((item) => {
            const strategy = identifierPolicy[item.id] ?? 'pseudonym'
            const example = `${item.sample} → ${item.examples?.[strategy] ?? ''}`
            return h('div', { key: item.id, className: 'ma-rule' },
              h('span', { className: 'ma-rule-name' }, item.type),
              strategySelect(strategy, ['pseudonym', 'mask', 'redact', 'keep'],
                (value) => setIdentifierPolicy({ ...identifierPolicy, [item.id]: value })),
              h('span', { className: 'ma-mono', title: example }, example))
          })),
        ),
        h('div', { className: 'ma-card' },
          h('div', { className: 'ma-block-head' },
            h('div', {},
              h('h3', {}, t('rules.quasiTitle')),
              h('p', { className: 'ma-hint' }, t('rules.quasiHint'))),
          ),
          h('label', { className: 'ma-check' },
            h('input', { type: 'checkbox', checked: quasiOn, onChange: (event) => setQuasiOn(event.target.checked) }),
            t('rules.quasiToggle')),
          h('div', { className: 'ma-rules' }, ...schema.quasi.map((item) => {
            const strategy = quasiPolicy[item.id] ?? item.default
            const example = `${item.sample} → ${item.examples?.[strategy] ?? ''}`
            // 邮编 is an identifier: always processed, whatever the toggle.
            const on = quasiOn || item.always
            return h('div', { key: item.id, className: `ma-rule${on ? '' : ' ma-off'}`, title: item.always ? t('rules.quasiAlways') : '' },
              h('span', { className: 'ma-rule-name' }, item.type, item.always ? h('small', { className: 'ma-hint' }, ` · ${t('rules.always')}`) : null),
              strategySelect(item.strategies.includes(strategy) ? strategy : item.default, item.strategies,
                (value) => setQuasiPolicy({ ...quasiPolicy, [item.id]: value }), !on),
              h('span', { className: 'ma-mono', title: example }, example))
          })),
        ),
        h('div', { className: 'ma-card' },
          h('div', { className: 'ma-block-head' },
            h('div', {},
              h('h3', {}, t('rules.allowTitle')),
              h('p', { className: 'ma-hint' }, t('rules.allowHint'))),
          ),
          h('label', { className: 'ma-field' }, t('rules.allowValues'),
            h('textarea', {
              className: 'ma-input ma-textarea', value: allowText, spellCheck: false,
              onChange: (event) => setAllowText(event.target.value),
            })),
          h('label', { className: 'ma-field' }, t('rules.skipFields'),
            h('textarea', {
              className: 'ma-input ma-textarea', value: skipText, spellCheck: false,
              onChange: (event) => setSkipText(event.target.value),
            })),
          h('label', { className: 'ma-field' }, t('rules.forceValues'),
            h('textarea', {
              className: 'ma-input ma-textarea', value: forceText, spellCheck: false, placeholder: '姓名:张三',
              onChange: (event) => setForceText(event.target.value),
            })),
        ),
        h('div', { className: 'ma-card' },
          h('div', { className: 'ma-block-head' },
            h('div', {},
              h('h3', {}, t('rules.formatTitle')),
              h('p', { className: 'ma-hint' }, t('rules.formatHint')))),
          h('label', { className: 'ma-check' },
            h('input', { type: 'checkbox', checked: trustHospital, onChange: (event) => setTrustHospital(event.target.checked) }),
            t('rules.trustHospital')),
          h('p', { className: 'ma-hint' }, t('rules.trustHospitalHint')),
          h('details', { className: 'ma-prompts' },
            h('summary', {}, t('rules.formatShow')),
            h('table', { className: 'ma-format-table' },
              h('thead', {}, h('tr', {}, h('th', {}, t('rules.formatType')), h('th', {}, t('rules.formatRule')))),
              h('tbody', {}, FORMAT_RULES.map(([type, rule]) => h('tr', { key: type }, h('td', {}, type), h('td', {}, rule))))),
            h('p', { className: 'ma-hint' }, t('rules.formatAfter')))),
        h('div', { className: 'ma-card' },
          h('div', { className: 'ma-block-head' },
            h('div', {},
              h('h3', {}, t('rules.assessTitle')),
              h('p', { className: 'ma-hint' }, t('rules.assessHint')))),
          h('label', { className: 'ma-check' },
            h('input', { type: 'checkbox', checked: assessOn, onChange: (event) => setAssessOn(event.target.checked) }),
            t('rules.assessOn')),
          h('p', { className: 'ma-hint' }, t(assessOn ? 'rules.assessOnHint' : 'rules.assessOffHint')),
          assessOn ? h(React.Fragment, {}, h('div', { className: 'ma-grid' },
            h('label', { className: 'ma-field' }, t('rules.assessScene'),
              h('select', { className: 'ma-input', value: assessScene, onChange: (event) => setAssessScene(event.target.value) },
                ...(schema.scenes ?? []).map((scene) => h('option', { key: scene.id, value: scene.id }, `${scene.share} · ${scene.label}（S = ${scene.factor}）`)))),
            h('label', { className: 'ma-field' }, t('rules.assessEnv'),
              h('input', {
                className: 'ma-input', type: 'number', min: 0.1, max: 10, step: 0.1, value: assessEnv,
                onChange: (event) => setAssessEnv(event.target.value),
              })),
          ),
          (() => {
            const scene = (schema.scenes ?? []).find((item) => item.id === assessScene)
            const [num, den] = String(scene?.factor ?? '').split('/').map(Number)
            const env = Number(assessEnv)
            if (!scene || !(env > 0) || !(num > 0) || !(den > 0)) return null
            return h('p', { className: 'ma-hint' }, t('rules.assessNeed', { k: Math.max(1, Math.ceil(den / (num * env) - 1e-9)) }))
          })(),
          h('label', { className: 'ma-field' }, t('rules.assessBasis'),
            h('input', {
              className: 'ma-input', value: assessBasis, maxLength: 300, spellCheck: false,
              placeholder: schema.defaultBasis ?? '',
              onChange: (event) => setAssessBasis(event.target.value),
            })),
          h('label', { className: 'ma-field' }, t('rules.assessIgnore'),
            h('textarea', {
              className: 'ma-input ma-textarea', value: assessIgnoreText, spellCheck: false,
              onChange: (event) => setAssessIgnoreText(event.target.value),
            })),
          h('label', { className: 'ma-field' }, t('rules.assessExtra'),
            h('textarea', {
              className: 'ma-input ma-textarea', value: assessExtraText, spellCheck: false,
              onChange: (event) => setAssessExtraText(event.target.value),
            }))) : null,
        ),
        h('div', { className: 'ma-card' },
          h('div', { className: 'ma-block-head' },
            h('div', {},
              h('h3', {}, t('rules.opaqueTitle')),
              h('p', { className: 'ma-hint' }, t('rules.opaqueHint')))),
          h('label', { className: 'ma-check' },
            h('input', { type: 'checkbox', checked: removeImages, onChange: (event) => setRemoveImages(event.target.checked) }),
            t('rules.removeImages')),
          h('p', { className: 'ma-hint' }, t('rules.removeImagesHint')),
          h('label', { className: 'ma-field' }, removeImages ? t('rules.opaqueLabelOther') : t('rules.opaqueLabel'),
            h('select', { className: 'ma-input', value: opaquePolicy, onChange: (event) => setOpaquePolicy(event.target.value) },
              h('option', { value: 'review' }, t('rules.opaqueReview')),
              h('option', { value: 'remove' }, t('rules.opaqueRemove')))),
          h('label', { className: 'ma-check' },
            h('input', { type: 'checkbox', checked: imageCheckOn, onChange: (event) => setImageCheckOn(event.target.checked) }),
            t('rules.imageCheck')),
          h('p', { className: `ma-hint${imageCheckOn ? ' ma-warn-text' : ''}` }, t('rules.imageCheckHint')),
        ),
        h('div', { className: 'ma-card' },
          h('div', { className: 'ma-block-head' },
            h('div', {},
              h('h3', {}, t('rules.unwrapTitle')),
              h('p', { className: 'ma-hint' }, t('rules.unwrapHint')))),
          h('label', { className: 'ma-check' },
            h('input', { type: 'checkbox', checked: unwrapEncoded, onChange: (event) => setUnwrapEncoded(event.target.checked) }),
            t('rules.unwrap'))),
      )

      const batchPanel = () => h('div', { className: 'ma-panel' },
        h('div', { className: 'ma-card' },
          h('h3', {}, t('run.title')),
          h('div', { className: 'ma-grid' },
            h('label', { className: 'ma-field' }, t('run.output'),
              h('div', { className: 'ma-pick-row' },
                h('input', {
                  className: 'ma-input', value: outputRoot,
                  onChange: (event) => setOutputRoot(event.target.value),
                  placeholder: t('run.outputDefault'),
                }),
                h('button', { type: 'button', className: 'ma-btn ma-small', onClick: async (event) => {
                  event.preventDefault()
                  try { const path = await pickFolder(); if (path) setOutputRoot(path) } catch (cause) { setError(message(cause)) }
                } }, t('ws.pickDir')))),
            h('label', { className: 'ma-field', title: t('run.roundsHint') }, t('run.rounds'),
              h('input', {
                className: 'ma-input', type: 'number', min: 1, max: 6, value: maxRounds,
                onChange: (event) => setMaxRounds(Number(event.target.value)),
              })),
            h('label', { className: 'ma-field' }, t('run.maxFiles'),
              h('input', {
                className: 'ma-input', type: 'number', min: 1, max: 2000, value: maxFiles,
                onChange: (event) => setMaxFiles(Number(event.target.value)),
              })),
            h('label', { className: 'ma-field' }, `${autoConcurrency ? t('run.startPrefix') : ''}${verifyModelName.trim() ? t('run.concurrencyDetect') : t('run.concurrency')}`,
              h('input', {
                className: 'ma-input', type: 'number', min: 1, max: 64, value: concurrency,
                onChange: (event) => setConcurrency(Number(event.target.value)),
              })),
            verifyModelName.trim() ? h('label', { className: 'ma-field' }, `${autoConcurrency ? t('run.startPrefix') : ''}${t('run.concurrencyVerify')}`,
              h('input', {
                className: 'ma-input', type: 'number', min: 1, max: 64, value: verifyConcurrency,
                onChange: (event) => setVerifyConcurrency(Number(event.target.value)),
              })) : null,
            h('label', { className: 'ma-field' }, t('run.maxDicom'),
              h('input', {
                className: 'ma-input', type: 'number', min: 1, max: 500000, value: maxDicomFiles,
                onChange: (event) => setMaxDicomFiles(Number(event.target.value)),
              })),
          ),
          h('label', { className: 'ma-check' },
            h('input', { type: 'checkbox', checked: autoConcurrency, onChange: (event) => setAutoConcurrency(event.target.checked) }),
            t('run.autoConcurrency')),
          h('p', { className: 'ma-hint' }, autoConcurrency ? t('run.autoConcurrencyHint') : t('run.concurrencyHint')),
          h('hr', { className: 'ma-divider' }),
          h('h3', {}, t('vault.title')),
          h('p', { className: 'ma-hint' }, t('vault.hint')),
          h('p', { className: 'ma-hint' }, config?.vaultEncrypted ? t('vault.on') : t('vault.off')),
          h('div', { className: 'ma-grid' },
            h('label', { className: 'ma-field' }, t('vault.pass'),
              h('input', {
                className: 'ma-input', type: 'password', autoComplete: 'new-password', value: passphrase,
                onChange: (event) => { setPassphrase(event.target.value); setClearPassphrase(false) },
              })),
            h('label', { className: 'ma-field' }, t('vault.confirm'),
              h('input', {
                className: 'ma-input', type: 'password', autoComplete: 'new-password', value: passphrase2,
                onChange: (event) => { setPassphrase2(event.target.value); setClearPassphrase(false) },
              })),
          ),
          passphrase && passphrase2 && passphrase !== passphrase2 ? h('p', { className: 'ma-hint ma-error' }, t('vault.mismatch')) : null,
          config?.vaultEncrypted
            ? h('label', { className: 'ma-check' },
              h('input', { type: 'checkbox', checked: clearPassphrase, onChange: (event) => { setClearPassphrase(event.target.checked); if (event.target.checked) { setPassphrase(''); setPassphrase2('') } } }),
              t('vault.clear'))
            : null,
          dirty.includes('vaultPassphrase') ? h('p', { className: 'ma-hint ma-error' }, t('vault.warn')) : null,
          h('hr', { className: 'ma-divider' }),
          h('h3', {}, t('ui.title')),
          h('label', { className: 'ma-check' },
            h('input', { type: 'checkbox', checked: showSidebar, onChange: (event) => setShowSidebar(event.target.checked) }),
            t('ui.sidebar')),
          h('p', { className: 'ma-hint' }, t('ui.sidebarHint')),
        ),
      )

      // The processing reference (scope, flow, principles) sits under the
      // usage guide; the workspace title no longer opens it.
      const panels = { model: modelPanel, rules: rulesPanel, batch: batchPanel, guide: () => h('div', { className: 'ma-panel ma-help-host' }, h('style', {}, HELP_CSS), h(GuideBody), h('h3', { className: 'ma-help-title' }, t('ws.helpTitle')), h(HelpBody, { config })) }

      return h('section', { className: 'ma-section ma-settings' },
        h('style', { key: 'ma-style' }, CSS),
        h('h2', { className: 'ma-heading' }, t('settings.title')),
        h('p', { className: 'ma-intro' }, t('settings.short')),
        error ? h('div', { className: 'ma-banner' }, `${t('error.title')}: ${error}`) : null,
        h('div', { className: 'ma-tabs', role: 'tablist' }, ...tabs.map((id) => {
          const unsaved = tabFields[id].some((field) => dirty.includes(field))
          return h('button', {
            key: id, type: 'button', role: 'tab', className: 'ma-tab',
            'aria-selected': tab === id ? 'true' : 'false',
            onClick: () => setTab(id),
          }, t(`tab.${id}`), unsaved ? h('span', { className: 'ma-dot', title: t('tab.unsaved'), 'aria-label': t('tab.unsaved') }) : null)
        })),
        h('div', { role: 'tabpanel' }, panels[tab]()),
        h('div', { className: 'ma-savebar' },
          h('span', { className: notice ? 'ma-hint ma-ok' : (dirty.length > 0 ? 'ma-hint ma-warn' : 'ma-hint') }, saveHint),
          h('button', { className: 'ma-btn', onClick: () => { if (config) applyConfig(config); setNotice('') }, disabled: saving || dirty.length === 0 },
            t('save.revert')),
          h('button', { className: 'ma-btn ma-primary', onClick: save, disabled: saving || !config || dirty.length === 0 },
            saving ? t('save.saving') : t('save.save')),
        ),
      )
    }

    // ── Left sidebar → Anonymize: production-line dashboard ────────────────
    // Center: the per-file pipeline drawn as stations on a line, workpieces on
    // a conveyor, output by type, and a log/report drawer. Left: feed (input)
    // and batch history. Right: live monitor readouts and editable defaults.

    // S01–S10 on the line; DICOM is a bypass (metadata only, no model).
    const STATIONS = ['prescan', 'read', 'discover', 'rules', 'blind', 'repair', 'rescan', 'pack', 'review', 'assess', 'deliver']
    const LOOP_STATIONS = new Set(['discover', 'rules', 'blind', 'repair'])
    const HIDE_ASSESS = new Set(['assess'])
    // Identifiability level, four levels (GB/T 42460—2023; same rule as
    // lib/assess.js identificationLevel): null when not graded.
    function assessLevel(run) {
      const as = run?.assessment
      if (!as) return null
      const kept = Object.values(run.config?.policy?.identifiers ?? {}).includes('keep')
      if (kept || run.withheld === true || (run.status === 'review' && !run.humanReview)) return 1
      if (!as.datasets?.length) return as.unstructured?.text > 0 ? null : 4
      return as.pass ? 3 : 2
    }
    const assessLevelText = (run) => {
      const level = assessLevel(run)
      return level ? services.t('ws.as.levelN', { n: level }) : services.t('ws.as.levelNone')
    }
    const fmtA = (value) => (value === null || value === undefined || !Number.isFinite(Number(value)) ? '—' : String(Math.round(Number(value) * 100) / 100))

    function stationOf(state) {
      const step = String(state?.step ?? '')
      if (step === '批次预扫') return 'prescan'
      if (step === '读取' || step === '画像') return 'read'
      if (step === '发现') return Number(state?.round ?? 1) > 1 ? 'repair' : 'discover'
      if (step === '复判') return 'repair'
      if (step === '规则核验') return 'rules'
      if (step === '复核') return 'blind'
      if (step.startsWith('批次复扫') || step.startsWith('跨组复扫')) return 'rescan'
      if (step === 'DICOM') return 'dicom'
      if (step === '打包' || step === '比对记录') return 'pack'
      if (step === '匿名化效果评估') return 'assess'
      return null
    }

    // Process line drawn as an engineering schematic: machines on a conveyor,
    // dimension lines over the two stages, the repair loop, and workpieces
    // riding the belt while a batch runs.
    const ICONS = {
      prescan: [h('rect', { key: 1, x: -16, y: -11, width: 32, height: 22, rx: 3 }), h('path', { key: 2, d: 'M-11 -5h22M-11 0h22M-11 5h14' }), h('path', { key: 3, className: 'ws-beam', d: 'M-19 0h38' })],
      read: [h('path', { key: 1, d: 'M-10 -15h13l7 7v23h-20z M3 -15v7h7' }), h('path', { key: 2, d: 'M-6 -1h12M-6 4h12M-6 9h8' })],
      discover: [h('circle', { key: 1, cx: -3, cy: -3, r: 9.5 }), h('path', { key: 2, d: 'M4 4l10 10' }), h('path', { key: 3, d: 'M-7 -3h8' })],
      rules: [h('path', { key: 1, d: 'M0 -15l12 5v7c0 8-5 13-12 16c-7-3-12-8-12-16v-7z' }), h('path', { key: 2, d: 'M-5 0l4 4l7-8' })],
      blind: [h('path', { key: 1, d: 'M-16 0c5-8 11-12 16-12s11 4 16 12c-5 8-11 12-16 12s-11-4-16-12z' }), h('circle', { key: 2, r: 5.5, className: 'ws-pulse' }), h('path', { key: 3, d: 'M-14 14l28 -28' })],
      review: [h('circle', { key: 1, cy: -7, r: 6 }), h('path', { key: 2, d: 'M-12 14c0-8 5-12 12-12s12 4 12 12' }), h('path', { key: 3, d: 'M8 -2l3 3l6-7' })],
      deliver: [h('path', { key: 1, d: 'M-14 -2v14h28v-14' }), h('path', { key: 2, d: 'M0 4v-18M-6 -8l6 -6l6 6' })],
      repair: [h('path', { key: 1, d: 'M7 -14a8 8 0 0 0-7 12l-11 11a2.8 2.8 0 0 0 4 4l11-11a8 8 0 0 0 12-7l-5 4l-5-1l-1-5z' })],
      rescan: [h('circle', { key: 1, r: 13 }), h('circle', { key: 2, r: 6.5 }), h('path', { key: 3, className: 'ws-sweep', d: 'M0 0l9.2 -9.2' })],
      dicom: [h('circle', { key: 1, cy: -3, r: 13 }), h('circle', { key: 2, cy: -3, r: 6.5, className: 'ws-pulse' }), h('path', { key: 3, d: 'M-18 13h36' })],
      pack: [h('path', { key: 1, d: 'M-14 -7l14 -8l14 8v15l-14 8l-14 -8z' }), h('path', { key: 2, d: 'M-14 -7l14 8l14 -8M0 1v15' })],
      // Report sheet with a gauge: the assessment and its Word report.
      assess: [h('path', { key: 1, d: 'M-11 -15h15l7 7v23h-22z M4 -15v7h7' }), h('path', { key: 2, d: 'M-6 8a6 6 0 0 1 12 0' }), h('path', { key: 3, d: 'M0 8l4 -5' })],
    }

    function LineSchematic({ load, states, notes, running, inflight, maxRounds, rounds, dicom, onStation, t }) {
      const W = 1300
      const step = W / STATIONS.length
      const cx = (index) => step * index + step / 2
      const belt = 186
      const half = 44
      const doc = (x, y, key, extra = {}) => h('g', { key, transform: `translate(${x} ${y})`, className: 'ws-doc', ...extra },
        h('path', { d: 'M-6 -8h8l4 4v12h-12z' }), h('path', { d: 'M-3 -2h6M-3 2h6' }))
      const dim = (from, to, label, key) => {
        const x1 = cx(from) - half + 2
        const x2 = cx(to) + half - 2
        const width = Math.min(x2 - x1 - 30, 260)
        return h('g', { key, className: 'ws-dim' },
          h('path', { d: `M${x1} 18v12M${x2} 18v12M${x1} 24H${x2}` }),
          h('path', { className: 'ws-dim-arrow', d: `M${x1 + 7} 21l-7 3l7 3M${x2 - 7} 21l7 3l-7 3` }),
          h('rect', { className: 'ws-dim-bg', x: (x1 + x2) / 2 - width / 2, y: 15, width, height: 18 }),
          h('text', { x: (x1 + x2) / 2, y: 28, textAnchor: 'middle' }, label))
      }
      // Loop: 复判修正 (S06) back to 规则核验 (S04).
      const loopFrom = cx(STATIONS.indexOf('repair'))
      const loopTo = cx(STATIONS.indexOf('rules'))
      const roundText = rounds.length ? ` · ${rounds.map(([round, count]) => `R${round} ${count}`).join(' · ')}` : ''
      const loopLabel = `${t('ws.loop', { rounds: maxRounds })}${roundText}`
      const clickable = (id) => Boolean(onStation?.[id])
      return h('svg', { className: `ws-schematic${running ? ' ws-run' : ''}`, viewBox: `0 0 ${W} 290`, role: 'img', 'aria-label': t('ws.line') },
        dim(0, 1, t('ws.stage1'), 'a'),
        dim(2, 5, t('ws.stage2'), 'b'),
        dim(6, 7, t('ws.stage3'), 'c'),
        dim(8, STATIONS.length - 1, t('ws.stage4'), 'd'),
        h('path', { className: 'ws-loop', d: `M${loopFrom} 66 C ${loopFrom} 42, ${loopTo} 42, ${loopTo} 66` }),
        h('path', { className: 'ws-loop-head', d: `M${loopTo - 5} 58l5 8l5 -8` }),
        h('rect', { className: 'ws-dim-bg', x: (loopFrom + loopTo) / 2 - 130, y: 39, width: 260, height: 16, rx: 3 }),
        h('text', { className: 'ws-loop-label', x: (loopFrom + loopTo) / 2, y: 51, textAnchor: 'middle' }, loopLabel),
        h('rect', { className: 'ws-belt', x: 8, y: belt, width: W - 16, height: 16, rx: 8 }),
        h('path', { className: 'ws-belt-run', d: `M18 ${belt}H${W - 18}` }),
        Array.from({ length: 30 }, (_, index) => h('circle', { key: `r${index}`, className: 'ws-roller', cx: 24 + index * ((W - 48) / 29), cy: belt + 8, r: 4 })),
        STATIONS.map((id, index) => {
          const x = cx(index)
          const state = states[id]
          const note = notes[id] ?? {}
          return h('g', {
            key: id, className: `ws-mc ws-mc-${state}${clickable(id) ? ' ws-mc-click' : ''}`,
            onClick: clickable(id) ? onStation[id] : undefined,
          },
            note.title ? h('title', {}, note.title) : null,
            h('path', { className: 'ws-leg', d: `M${x - 28} 154V${belt}M${x + 28} 154V${belt}` }),
            index < STATIONS.length - 1
              ? h('g', { className: 'ws-feedline' },
                h('path', { d: `M${x + half} 112H${x + step - half - 4}` }),
                h('path', { className: 'ws-feedhead', d: `M${x + step - half - 9} 108l5 4l-5 4` }))
              : null,
            h('rect', { className: 'ws-housing', x: x - half, y: 70, width: half * 2, height: 84, rx: 7 }),
            h('rect', { className: 'ws-plate', x: x - half, y: 70, width: half * 2, height: 15, rx: 7 }),
            h('text', { className: 'ws-mc-no', x: x - half + 8, y: 81 }, `S${String(index + 1).padStart(2, '0')}`),
            h('circle', { className: 'ws-mc-lamp', cx: x + half - 10, cy: 77.5, r: 3.6 }),
            h('g', { className: 'ws-icon', transform: `translate(${x} 120)` }, ICONS[id]),
            h('text', { className: 'ws-mc-name', x, y: 224, textAnchor: 'middle' }, t(`ws.st.${id}`)),
            h('text', { className: `ws-mc-sub${note.subTone ? ` ws-tone-${note.subTone}` : ''}`, x, y: 241, textAnchor: 'middle' }, note.sub ?? t(`ws.sub.${id}`)),
            h('text', { className: `ws-mc-load${note.loadTone ? ` ws-tone-${note.loadTone}` : ''}`, x, y: 257, textAnchor: 'middle' },
              load[id] > 0
                ? `${t('ws.load', { count: load[id] })}${note.queue ? ` · ${t('ws.queued', { count: note.queue })}` : ''}`
                : (note.load ?? (state === 'done' ? t('ws.passed') : '·'))))
        }),
        inflight.map((state, index) => {
          const at = STATIONS.indexOf(stationOf(state))
          if (at < 0) return null
          const sameBefore = inflight.slice(0, index).filter((other) => stationOf(other) === stationOf(state)).length
          return doc(cx(at) - 18 + (sameBefore % 4) * 12, belt - 9, `w${index}`, { className: 'ws-doc ws-doc-hot' })
        }),
        running
          ? [0, 1, 2, 3].map((index) => h('g', { key: `m${index}`, className: 'ws-doc ws-doc-flow' },
            h('path', { d: 'M-6 -8h8l4 4v12h-12z' }),
            h('animateMotion', { dur: '10s', begin: `-${index * 2.5}s`, repeatCount: 'indefinite', path: `M14 ${belt - 9}H${W - 14}` })))
          : null,
        // Bypass: DICOM (header only, no model) from 预扫描 to 比对·打包.
        h('g', { className: `ws-bypass ws-bypass-${dicom.state}` },
          h('path', { className: 'ws-bypass-line', d: `M${cx(0)} 262V276H${cx(7)}V262` }),
          h('path', { className: 'ws-bypass-head', d: `M${cx(7) - 4} 268l4 -6l4 6` }),
          h('rect', { className: 'ws-dim-bg', x: (cx(0) + cx(7)) / 2 - 170, y: 268, width: 340, height: 16, rx: 3 }),
          h('text', { className: 'ws-bypass-label', x: (cx(0) + cx(7)) / 2, y: 280, textAnchor: 'middle' }, dicom.label)))
    }

    /**
     * 2.5D process line: ten stations on a slab, files waiting at a station
     * piled in front of it (height = files there), the repair loop and the
     * DICOM bypass. labels[id] = [line1, line2, tone]. Click a station for
     * its detail on the right.
     */
    // 2.5D colours for the dark and the light host theme.
    // Model-call stages behind each step of the line.
    const CALL_STAGES = { discover: ['字段画像', '识别·替换'], blind: ['盲审'], repair: ['复判修正'] }
    // Issue codes in plain words (step details).
    const ISSUE_ZH = {
      opaque: '内容无法解码（图片等）', 'opaque-token': '疑似编码片段', unreadable: '无法读取', implausible: '模型报出值不像该类型', 'implausible-agreed': '两模型一致，格式校验未过',
      'over-match': '替换范围过大', 'verify-dismissed': '核验判为误报', unlocated: '报出值在原文中找不到', 'model-unlocated': '模型报出值找不到',
      disputed: '识别与核验分歧', 'not-removed': '原值未清除', 'model-residual': '盲审仍报出', residual: '仍有残留', embedded: '假名嵌在长串中',
      partial: '数字被部分替换', 'key-identifier': '字段名含标识符', 'model-unchecked': '未经模型核验', structure: '结构变化', pipeline: '处理出错',
    }
    const ISO_DARK = { grid: '#132229', slab: '#14262d', belt: '#21363e', roller: '#2f4952', bDone: '#2c4049', bActive: '#2f4750', bWarn: '#3a3f3c', bIdle: '#1f3036', ok: '#46d17f', acc: '#22c7c0', warn: '#f5a524', vent: '#0b171c', activeTop: '#1f5a5c', warnTop: '#5a4a2a', acc2: '#7fe9e2', cross: '#3d5a64', feeder: '#1b2d33', pileWarn: '#b8781a', pile: '#178d89', pileTop: '#4fd3cb', code: '#58717a', idleText: '#6f8a92', name: '#e2eef0', line: '#8ba5ad', file: '#1aa39d', vio: '#a58bff', bad: '#ff5f5f', stroke: 'rgba(160,230,235,.10)' }
    const ISO_LIGHT = { grid: '#c9d8dc', slab: '#cddcdf', belt: '#b2c6cb', roller: '#93acb2', bDone: '#b4c9ce', bActive: '#9fd6d0', bWarn: '#ebcf96', bIdle: '#c6d5d9', ok: '#1f9d55', acc: '#0e9f98', warn: '#d98a00', vent: '#55717a', activeTop: '#7fd8d0', warnTop: '#f3bd57', acc2: '#08857f', cross: '#86a1a8', feeder: '#a1b9bf', pileWarn: '#e0a23a', pile: '#1bb0a7', pileTop: '#7fe3dc', code: '#7d9298', idleText: '#8aa0a6', name: '#17323a', line: '#4c6870', file: '#18b3aa', vio: '#7b5cf0', bad: '#d23030', stroke: 'rgba(20,60,70,.14)' }

    /** Is the host (DSH) page dark? Reads its background colour. */
    function hostIsDark(el) {
      try {
        const host = el ?? document.documentElement
        let color = getComputedStyle(host).getPropertyValue('--dsw-alias-bg-base').trim()
        if (!color) color = getComputedStyle(document.body).backgroundColor
        const probe = document.createElement('span')
        probe.style.color = color
        document.body.appendChild(probe)
        const rgb = getComputedStyle(probe).color
        probe.remove()
        const parts = (rgb.match(/[\d.]+/g) ?? []).map(Number)
        if (parts.length < 3) throw new Error('no colour')
        const scale = rgb.startsWith('color(') ? 255 : 1
        const [r, g, b] = rgb.startsWith('color(') ? parts.slice(0, 3) : parts
        if ([r, g, b].every((v) => v === 0) && /rgba\(0, 0, 0, 0\)|transparent/.test(rgb)) throw new Error('transparent')
        return (0.2126 * r + 0.7152 * g + 0.0722 * b) * scale / 255 < 0.5
      } catch {
        return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? true
      }
    }

    function IsoLine({ states, labels, load, belt, dicom, loopLabel, onStation, selected, dark = true, hidden = null, t }) {
      const C = dark ? ISO_DARK : ISO_LIGHT
      // Stations turned off (the effect assessment) are left out.
      const SHOWN = hidden?.size ? STATIONS.filter((id) => !hidden.has(id)) : STATIONS
      // Spread over the same slab whatever the number of stations (11 now).
      const STEP = Math.round(1080 / SHOWN.length)
      const P = (x, y, z = 0) => [120 + x * 0.94 - y * 0.66, 236 + x * 0.26 + y * 0.58 - z]
      const pts = (list) => list.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
      const shade = (hex, f) => {
        const n = parseInt(hex.slice(1), 16)
        return `rgb(${[n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.min(255, Math.round(v * f))).join(',')})`
      }
      let key = 0
      const poly = (list, fill, extra = {}) => h('polygon', { key: key++, points: pts(list), fill, stroke: C.stroke, strokeWidth: 0.8, ...extra })
      const box = (x, y, z, w, d, hh, base, top) => [
        poly([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + hh), P(x, y + d, z + hh)], shade(base, 0.62)),
        poly([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + hh), P(x + w, y, z + hh)], shade(base, 0.82)),
        poly([P(x, y, z + hh), P(x + w, y, z + hh), P(x + w, y + d, z + hh), P(x, y + d, z + hh)], top ?? base),
      ]
      const BODY = { done: C.bDone, active: C.bActive, warn: C.bWarn, idle: C.bIdle }
      const LED = { done: C.ok, active: C.acc, warn: C.warn, idle: C.roller }
      const grid = []
      for (let i = -2; i <= 12; i += 1) { const a = P(i * 100, -120); const b = P(i * 100, 260); grid.push(h('line', { key: `gx${i}`, x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: C.grid })) }
      for (let j = -1; j <= 3; j += 1) { const a = P(-200, j * 100 - 20); const b = P(1200, j * 100 - 20); grid.push(h('line', { key: `gy${j}`, x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: C.grid })) }
      const pools = []
      const stations = SHOWN.map((id, i) => {
        const st = states[id] ?? 'idle'
        const x = i * STEP
        const y = 20
        const base = BODY[st]
        const hot = st === 'active'
        const parts = []
        if (hot || st === 'warn') { const p = P(x + 34, y + 40); pools.push(h('ellipse', { key: `pool${id}`, cx: p[0], cy: p[1] + 16, rx: 70, ry: 26, fill: `url(#wd-pool-${st === 'warn' ? 'w' : 'a'})`, filter: 'url(#wd-soft)' })) }
        const hit = [P(x - 6, y - 6, 0), P(x + 76, y - 6, 0), P(x + 76, y + 92, 0), P(x - 6, y + 92, 0)]
        parts.push(h('polygon', { key: 'hit', className: 'wd-st-hit', points: pts(hit) }))
        parts.push(...box(x, y, 0, 70, 66, 26, base))
        for (let v = 0; v < 4; v += 1) parts.push(poly([P(x + 8 + v * 14, y + 66, 8), P(x + 18 + v * 14, y + 66, 8), P(x + 18 + v * 14, y + 66, 18), P(x + 8 + v * 14, y + 66, 18)], C.vent, { stroke: 'none' }))
        const mh = st === 'idle' ? 14 : 20
        parts.push(...box(x + 12, y + 10, 26, 46, 42, mh, base, hot ? C.activeTop : st === 'warn' ? C.warnTop : undefined))
        const zz = 26 + mh + 0.2
        if (hot || st === 'warn') {
          const col = hot ? C.acc2 : C.warn
          for (let gx = 0; gx < 3; gx += 1) {
            for (let gy = 0; gy < 3; gy += 1) {
              const zx = x + 16 + gx * 14
              const zy = y + 14 + gy * 12
              parts.push(poly([P(zx, zy, zz), P(zx + 10, zy, zz), P(zx + 10, zy + 8, zz), P(zx, zy + 8, zz)], col, { stroke: 'none', opacity: (gx + gy) % 3 === 0 ? 0.95 : 0.5, filter: 'url(#wd-glow)', className: hot ? 'wd-blink' : '' }))
            }
          }
        } else {
          const cx = x + 35
          const cy = y + 31
          parts.push(poly([P(cx - 3, cy - 10, zz), P(cx + 3, cy - 10, zz), P(cx + 3, cy + 10, zz), P(cx - 3, cy + 10, zz)], C.cross, { stroke: 'none' }))
          parts.push(poly([P(cx - 10, cy - 3, zz), P(cx + 10, cy - 3, zz), P(cx + 10, cy + 3, zz), P(cx - 10, cy + 3, zz)], C.cross, { stroke: 'none' }))
        }
        const led = P(x + 64, y + 66, 22)
        parts.push(h('circle', { key: 'led', cx: led[0], cy: led[1], r: 3, fill: LED[st], filter: st === 'idle' ? undefined : 'url(#wd-glow)' }))
        parts.push(...box(x + 26, y + 66, 0, 16, 18, 5, C.feeder))
        // Files at this station, piled in front of it.
        const n = Math.min(36, load[id] ?? 0)
        for (let b = 0; b < n; b += 1) {
          const lv = Math.floor(b / 6)
          const a = b % 3
          const c = Math.floor((b % 6) / 3)
          parts.push(...box(x + 14 + a * 13, 136 + c * 12, lv * 9, 11, 10, 8, st === 'warn' ? C.pileWarn : C.pile, st === 'warn' ? C.warn : C.pileTop))
        }
        return { id, i, st, x, y, parts, mh }
      })
      const labelsSvg = stations.map(({ id, i, st, x, y, mh }) => {
        const [line1, line2, tone, tone1] = labels[id] ?? ['', '', '', '']
        const tip = P(x + 35, y + 31, 26 + mh)
        const top = tip[1] - (line2 ? 66 : 54)
        return h('g', { key: `lb${id}`, pointerEvents: 'none' },
          h('line', { x1: tip[0], y1: tip[1] - 4, x2: tip[0], y2: top + (line2 ? 46 : 34), stroke: LED[st], strokeWidth: 1, strokeDasharray: '2 3', opacity: 0.7 }),
          h('text', { x: tip[0], y: top + 4, fill: C.code, fontSize: 9.5, textAnchor: 'middle', className: 'wd-mono', letterSpacing: 1 }, `S${String(i + 1).padStart(2, '0')}`),
          h('text', { x: tip[0], y: top + 19, fill: st === 'idle' ? C.idleText : C.name, fontSize: 12.5, fontWeight: 600, textAnchor: 'middle' }, t(`ws.st.${id}`)),
          h('text', { x: tip[0], y: top + 32, fill: tone1 === 'bad' ? C.bad : st === 'warn' ? C.warn : st === 'active' ? C.acc2 : C.line, fontWeight: tone1 === 'bad' ? 700 : undefined, fontSize: 10.5, textAnchor: 'middle', className: 'wd-mono' }, line1),
          line2 ? h('text', { x: tip[0], y: top + 44, fill: tone === 'warn' ? C.warn : C.line, fontSize: 9.5, textAnchor: 'middle', className: 'wd-mono' }, line2) : null)
      })
      // Belt and the files riding it.
      const beltBoxes = []
      for (let k = 0; k < belt; k += 1) {
        const x = 210 + k * 21 + (k % 3) * 2
        if (x > 960) break
        beltBoxes.push(...box(x, 109, 7, 11, 11, 8, C.file, C.acc2))
      }
      const rollers = []
      for (let x = -30; x < 1070; x += 22) { const a = P(x, 104, 7.2); const b = P(x, 126, 7.2); rollers.push(h('line', { key: `r${x}`, x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: C.roller })) }
      const la = P(5 * STEP + 35, 34, 128)
      const lb = P(3 * STEP + 35, 34, 128)
      const mx = (la[0] + lb[0]) / 2
      const my = Math.min(la[1], lb[1]) - 46
      const da = P(10, 205)
      const db = P(STEP * 7 + 30, 205)
      // Label written along the bypass, just above it (same slope as the line).
      const dm = P(STEP * 2.2, 199)
      const dAngle = (Math.atan2(db[1] - da[1], db[0] - da[0]) * 180) / Math.PI
      return h('svg', { className: 'wd-iso', viewBox: '-95 140 1285 530', preserveAspectRatio: 'xMidYMid meet', role: 'img', 'aria-label': t('ws.line') },
        h('defs', {},
          h('filter', { id: 'wd-glow', x: '-50%', y: '-50%', width: '200%', height: '200%' }, h('feGaussianBlur', { stdDeviation: 3.5, result: 'b' }), h('feMerge', {}, h('feMergeNode', { in: 'b' }), h('feMergeNode', { in: 'SourceGraphic' }))),
          h('filter', { id: 'wd-soft', x: '-50%', y: '-50%', width: '200%', height: '200%' }, h('feGaussianBlur', { stdDeviation: 10 })),
          h('radialGradient', { id: 'wd-pool-a' }, h('stop', { offset: 0, stopColor: C.acc, stopOpacity: 0.55 }), h('stop', { offset: 1, stopColor: C.acc, stopOpacity: 0 })),
          h('radialGradient', { id: 'wd-pool-w' }, h('stop', { offset: 0, stopColor: C.warn, stopOpacity: 0.5 }), h('stop', { offset: 1, stopColor: C.warn, stopOpacity: 0 }))),
        h('g', { opacity: 0.6 }, grid),
        h('g', {}, box(-60, -60, -14, 1140, 290, 14, C.slab)),
        h('g', {}, pools),
        h('g', {}, box(-40, 104, 0, 1110, 22, 7, C.belt), rollers),
        h('line', { x1: da[0], y1: da[1], x2: db[0], y2: db[1], stroke: C.vio, strokeWidth: 1.2, strokeDasharray: '5 5', opacity: dicom.state === 'idle' ? 0.35 : 0.8 }),
        h('text', { x: dm[0], y: dm[1], transform: `rotate(${dAngle.toFixed(2)} ${dm[0].toFixed(1)} ${dm[1].toFixed(1)})`, fill: C.vio, fontSize: 12, textAnchor: 'middle', className: 'wd-mono', opacity: dicom.state === 'idle' ? 0.6 : 1 }, dicom.label),
        stations.map(({ id, parts }) => h('g', {
          key: id, className: `wd-st${selected === id ? ' wd-st-sel' : ''}`,
          onClick: () => onStation(id),
        }, h('title', {}, t(`ws.st.${id}`)), parts)),
        h('g', { pointerEvents: 'none' }, beltBoxes),
        h('path', { d: `M${la[0]},${la[1]} Q${mx},${my} ${lb[0]},${lb[1]}`, fill: 'none', stroke: C.acc, strokeWidth: 1.3, strokeDasharray: '6 5' }),
        h('path', { d: `M${lb[0] + 9},${lb[1] - 9} L${lb[0]},${lb[1]} L${lb[0] + 12},${lb[1] + 1}`, fill: 'none', stroke: C.acc, strokeWidth: 1.3 }),
        h('text', { x: mx, y: my + 12, fill: C.acc2, fontSize: 11, textAnchor: 'middle', className: 'wd-mono' }, loopLabel),
        labelsSvg)
    }

    // Least-squares fit of call duration = c + in/P + out/D over model calls;
    // returns generation (D) and prompt (P) speed in tok/s, or nulls when
    // the sample is too small or degenerate.
    function fitSpeed(f) {
      if (!f || f.n < 30) return { gen: null, prompt: null, n: f?.n ?? 0 }
      const n = f.n
      const s11 = f.aa - (f.a * f.a) / n
      const s22 = f.bb - (f.b * f.b) / n
      const s12 = f.ab - (f.a * f.b) / n
      const s1y = f.ay - (f.a * f.y) / n
      const s2y = f.by - (f.b * f.y) / n
      const det = s11 * s22 - s12 * s12
      if (!(det > 0)) return { gen: null, prompt: null, n }
      const b1 = (s1y * s22 - s2y * s12) / det
      const b2 = (s2y * s11 - s1y * s12) / det
      return { gen: b2 > 0 ? 1000 / b2 : null, prompt: b1 > 0 ? 1000 / b1 : null, n }
    }
    function fitSums(entries) {
      const f = { n: 0, a: 0, b: 0, y: 0, aa: 0, bb: 0, ab: 0, ay: 0, by: 0 }
      for (const e of entries) {
        if (e.result !== 'ok' || !(e.out > 0)) continue
        const x1 = e.in || 0
        const x2 = e.out
        f.n += 1; f.a += x1; f.b += x2; f.y += e.ms
        f.aa += x1 * x1; f.bb += x2 * x2; f.ab += x1 * x2; f.ay += x1 * e.ms; f.by += x2 * e.ms
      }
      return f
    }
    const fmtSpeed = (value) => (value === null ? '—' : value >= 1000 ? compact(Math.round(value)) : value.toFixed(1))

    /**
     * Model name field with a dropdown filled from the endpoint's /models.
     * Typing stays possible (servers that list nothing, or a name to type).
     * The list is fetched when the field is focused or the arrow is clicked,
     * and again whenever the endpoint changes.
     */
    function ModelPicker({ value, onChange, placeholder, fetchModels, source, emptyHint }) {
      const t = services.t
      const [open, setOpen] = React.useState(false)
      const [state, setState] = React.useState({ source: null, loading: false, models: [], error: '' })
      const box = React.useRef(null)
      const load = async (force = false) => {
        if (!force && state.source === source && (state.loading || state.models.length || state.error)) return
        setState({ source, loading: true, models: [], error: '' })
        try {
          const result = await fetchModels()
          setState(result?.ok ? { source, loading: false, models: result.models ?? [], error: '' } : { source, loading: false, models: [], error: result?.error ?? 'failed' })
        } catch (cause) {
          setState({ source, loading: false, models: [], error: message(cause) })
        }
      }
      React.useEffect(() => {
        if (!open) return undefined
        const onDown = (event) => { if (box.current && !box.current.contains(event.target)) setOpen(false) }
        document.addEventListener('mousedown', onDown)
        return () => document.removeEventListener('mousedown', onDown)
      }, [open])
      const stale = state.source !== source
      const filter = value.trim().toLowerCase()
      const models = stale ? [] : state.models
      const matches = filter && models.some((name) => name.toLowerCase() === filter) ? models : models.filter((name) => !filter || name.toLowerCase().includes(filter))
      return h('div', { className: 'ws-mp', ref: box },
        h('div', { className: 'ws-mp-row' },
          h('input', {
            className: 'ma-input', value, placeholder, autoComplete: 'off', spellCheck: false,
            onChange: (event) => { onChange(event.target.value); setOpen(true) },
            onFocus: () => { setOpen(true); load() },
            onKeyDown: (event) => { if (event.key === 'Escape') setOpen(false) },
          }),
          h('button', {
            type: 'button', className: 'ma-btn ws-mp-btn', title: t('model.fetch'),
            onClick: () => { setOpen(true); load(true) },
          }, state.loading && !stale ? '…' : '▾')),
        open
          ? h('div', { className: 'ws-mp-menu', role: 'listbox' },
            state.loading && !stale ? h('div', { className: 'ws-mp-note' }, t('model.fetching'))
              : !stale && state.error ? h('div', { className: 'ws-mp-note ma-error' }, t('model.fail', { error: state.error }))
                : stale ? h('div', { className: 'ws-mp-note' }, t('model.fetching'))
                  : models.length === 0 ? h('div', { className: 'ws-mp-note' }, emptyHint ?? t('model.okEmpty'))
                    : [
                      value ? h('button', { key: '__clear', type: 'button', className: 'ws-mp-item ws-mp-clear', onClick: () => { onChange(''); setOpen(false) } }, t('model.clearChoice')) : null,
                      ...matches.map((name) => h('button', {
                        key: name, type: 'button', role: 'option', 'aria-selected': name === value ? 'true' : 'false',
                        className: `ws-mp-item${name === value ? ' ws-on' : ''}`,
                        onClick: () => { onChange(name); setOpen(false) },
                      }, name)),
                      matches.length === 0 ? h('div', { key: '__none', className: 'ws-mp-note' }, t('model.noMatch')) : null,
                    ])
          : null)
    }

    // The built-in format check (lib/rules.js plausible), shown in settings.
    const FORMAT_RULES = [
      ['身份证号', '18 位身份证（结构与校验位正确，可按 6-8-4 分组）或 15 位数字；护照、港澳台通行证等为 1–2 个字母加 6–10 位数字（按字段名认出的放宽到 6–20 位字母数字、至少 6 位数字）'],
      ['电话', '7–15 位数字，可含空格、括号、+、-、转、#'],
      ['银行卡号', '12–19 位数字，可含空格、-'],
      ['邮箱', 'xxx@xxx.xx 的形式'],
      ['病历号 / 住院号 / 就诊号 / 社保号', '必须含数字；不少于 4 位（按字段名认出的 3 位）；模型从正文报出的不能含中文'],
      ['姓名 / 医生', '不能是字段标签、日期、纯数字；正文里报出的长 2–30 字，不能夹 4 位以上数字'],
      ['医院', '不能是机构类别或通用名（如“区属医院”“医院”），不能像科室、病区；模型从正文报出的必须含机构字样：医院、卫生院、保健院、诊所、卫生服务、卫生室、卫生所、医疗、妇幼、疗养院、医学院、医科大学、研究所、研究院、中心、门诊部、急救站、血站、疾控'],
      ['地址', '不少于 2 个字，不能是纯数字'],
    ]

    // Batch-level items about input not processed at all: acknowledged only.
    const ACK_CODES = new Set(['zip-failed', 'over-limit', 'unsupported-files', 'hidden-files', 'linked-files', 'dicom-pixels'])
    // Only listed, no decision needed (system files, fields / types the settings skip).
    const INFO_CODES = new Set(['system-files', 'skipped-field', 'kept-identifiers'])
    const BATCH_CODES = new Set([...ACK_CODES, ...INFO_CODES])
    // Progress as a whole percent: rounded down, so it shows 100 % only when
    // all of it is done (2742 of 2750 is 99 %, not 100 %).
    // A share as a whole percent (number only, the template adds "%"): a
    // share that is there never shows 0, one short of all never shows 100.
    const sharePct = (value, whole) => {
      if (!(whole > 0) || !(value > 0)) return '0'
      const pct = (value / whole) * 100
      if (pct < 1) return '<1'
      if (value < whole && pct >= 99.5) return '>99'
      return String(Math.round(pct))
    }
    const progressPct = (done, total) => (total > 0 ? (done >= total ? 100 : Math.min(99, Math.floor((done / total) * 100))) : 0)
    const OPAQUE_REVIEW = new Set(['opaque', 'opaque-token', 'unreadable', 'opaque-check', 'dicom-document', ...BATCH_CODES])
    // Everything the batch did not check: content it could not read (images
    // aside), and what it skipped or was told to leave as it is.
    const isUnchecked = (item) => BATCH_CODES.has(item.code) || ['opaque-token', 'unreadable', 'opaque-check', 'dicom-document'].includes(item.code) || (item.code === 'opaque' && !item.image)
    // Keeping it delivers content nobody has read (PDF, Word, binary …).
    const keepNeedsConfirm = (item) => item.code === 'opaque' && !item.image
    // Long strings / short tokens the plugin could not read: text in a field,
    // judged by looking at the values (with the items to judge, not images).
    const READ_REVIEW = new Set(['unreadable', 'opaque-token'])
    // A value cut into a pseudonym and the rest of the original.
    const MANGLED = new Set(['embedded', 'partial'])
    // A comparison row that is an attribute inside decoded markup
    // ("@logicalidpath · base64›utf8›xml›…").
    const isDecodedAttr = (change) => /^@[^ ]+ · .*(?:xml|html)/.test(String(change?.field ?? ''))
    // The decoded value a row belongs to ("12/DCMT_CTT#458" → "12/DCMT_CTT").
    const decodedBase = (change) => { const id = String(change?.id ?? ''); const at = id.indexOf('#'); return at > 0 && String(change?.field ?? '').includes(' · ') ? id.slice(0, at) : null }
    // Embedded content (images, PDF, binary …) and batch-level items.
    const isImageLike = (code) => OPAQUE_REVIEW.has(code) && !READ_REVIEW.has(code)

    // Token-level diff (Myers) between an original segment and its result.
    // Tokens: Latin/digit runs, single CJK characters, single other chars.
    function tokenize(text) {
      // A pseudonym (化名-9F3A2C) is one token, so it never half-matches
      // the original it replaced (北京协和医院 → 医院-5D3E02).
      return String(text).match(/(?:化名|医生|证件|电话|邮箱|地址|病历|住院|就诊|社保|银行卡|医院|标识)-[0-9A-F]{6,}|[A-Za-z0-9]+|[\s\S]/g) ?? []
    }
    function diffTexts(before, after) {
      const a = tokenize(before)
      const b = tokenize(after)
      let start = 0
      while (start < a.length && start < b.length && a[start] === b[start]) start += 1
      let endA = a.length
      let endB = b.length
      while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) { endA -= 1; endB -= 1 }
      const ops = []
      const push = (t, s) => { if (!s) return; const last = ops[ops.length - 1]; if (last && last.t === t) last.s += s; else ops.push({ t, s }) }
      push('eq', a.slice(0, start).join(''))
      const ma = a.slice(start, endA)
      const mb = b.slice(start, endB)
      const n = ma.length
      const m = mb.length
      const max = n + m
      if (max > 0) {
        const off = max + 1
        let v = new Int32Array(2 * max + 3)
        const trace = []
        let found = -1
        for (let d = 0; d <= max && d <= 1500; d += 1) {
          trace.push(v.slice())
          for (let k = -d; k <= d; k += 2) {
            let x = (k === -d || (k !== d && v[off + k - 1] < v[off + k + 1])) ? v[off + k + 1] : v[off + k - 1] + 1
            let y = x - k
            while (x < n && y < m && ma[x] === mb[y]) { x += 1; y += 1 }
            v[off + k] = x
            if (x >= n && y >= m) { found = d; break }
          }
          if (found >= 0) break
        }
        if (found < 0) {
          push('del', ma.join('')); push('ins', mb.join(''))
        } else {
          const middle = []
          let x = n
          let y = m
          for (let d = found; d > 0; d -= 1) {
            const vv = trace[d]
            const k = x - y
            const prevK = (k === -d || (k !== d && vv[off + k - 1] < vv[off + k + 1])) ? k + 1 : k - 1
            const prevX = vv[off + prevK]
            const prevY = prevX - prevK
            while (x > prevX && y > prevY) { middle.push({ t: 'eq', s: ma[x - 1] }); x -= 1; y -= 1 }
            if (x === prevX) middle.push({ t: 'ins', s: mb[y - 1] })
            else middle.push({ t: 'del', s: ma[x - 1] })
            x = prevX
            y = prevY
          }
          while (x > 0 && y > 0) { middle.push({ t: 'eq', s: ma[x - 1] }); x -= 1; y -= 1 }
          for (const op of middle.reverse()) push(op.t, op.s)
        }
      }
      push('eq', a.slice(endA).join(''))
      return ops
    }
    // Wrap occurrences of flagged texts inside plain runs of a rendered side.
    /**
     * Where a review item's text occurs in `text` from `from`, -1 if nowhere.
     * Codes (letters/digits) count only standalone, and a short number never
     * inside a date or time ("2026" in "2026-05-22" or "2026年"), so a flagged
     * record number does not light up every year of the file.
     */
    function flagAt(text, flag, from = 0) {
      if (!/^[0-9A-Za-z][0-9A-Za-z._/-]*$/.test(flag)) return text.indexOf(flag, from)
      let at = text.indexOf(flag, from)
      while (at >= 0) {
        const before = text.slice(Math.max(0, at - 2), at)
        const after = text.slice(at + flag.length, at + flag.length + 2)
        const glued = /[0-9A-Za-z]$/.test(before) || /^[0-9A-Za-z]/.test(after)
        const dated = /^\d{1,6}$/.test(flag) && (/^(?:[年月日时分秒]|[-/.:]\d)/.test(after) || /\d[-/.:]$/.test(before))
        if (!glued && !dated) return at
        at = text.indexOf(flag, at + 1)
      }
      return -1
    }

    // Small picture icon marking images / unreadable content.
    function imageGlyph() {
      return h('svg', { className: 'ws-img-glyph', viewBox: '0 0 16 16', width: 11, height: 11, 'aria-hidden': 'true', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinejoin: 'round' },
        h('rect', { x: 1.5, y: 2.5, width: 13, height: 11, rx: 2 }),
        h('circle', { cx: 5.5, cy: 6.5, r: 1.3 }),
        h('path', { d: 'M2 12l4-4 3 3 2-2 3.5 3.5' }))
    }

    // Thumbnails of an embedded image under review, loaded when the card is
    // drawn. Read from the deliverable on this machine; never sent to a model.
    const previewStore = new Map() // `${runId}:${itemId}` -> result
    // Several images in one record get their own remove / keep choice
    // (`onSplit(removeIndexes)`); one image keeps the card's buttons.
    function OpaquePreview({ runId, item, removed, onSplit = null, busy = false }) {
      const t = services.t
      const key = `${runId}:${item.id}`
      const [state, setState] = React.useState(() => previewStore.get(key) ?? null)
      const [zoom, setZoom] = React.useState(null)
      const [choice, setChoice] = React.useState({}) // index -> 'remove' | 'keep'
      React.useEffect(() => {
        if (removed || !runId || previewStore.has(key)) return undefined
        let live = true
        call('opaquePreview', { runId, itemId: item.id })
          .then((value) => { previewStore.set(key, value); if (live) setState(value) })
          .catch((cause) => { const value = { images: [], error: String(cause?.message ?? cause) }; if (live) setState(value) })
        return () => { live = false }
      }, [key, removed])
      if (removed) return h('div', { className: 'ws-pv ws-pv-note' }, t('ws.pv.removed'))
      if (!state) return h('div', { className: 'ws-pv ws-pv-note' }, t('detail.loading'))
      if (state.error) return h('div', { className: 'ws-pv ws-pv-note' }, state.error)
      if (!state.images.length || state.note === 'removed') return h('div', { className: 'ws-pv ws-pv-note' }, t(state.note === 'removed' ? 'ws.pv.removed' : 'ws.pv.none'))
      const all = state.images.map((image, position) => (typeof image === 'string' ? { index: position, src: image } : image))
      const gone = all.filter((image) => image.removed)
      const images = all.filter((image) => !image.removed)
      const per = new Map((item.vision?.perImage ?? []).map((entry) => [entry.index, entry]))
      const split = Boolean(onSplit) && images.length > 1 && !item.decision
      // Default per image: the model's suggestion; without one, remove.
      const chosen = (index) => choice[index] ?? (per.get(index)?.suggestion === 'keep' ? 'keep' : 'remove')
      const removeList = images.filter((image) => chosen(image.index) === 'remove').map((image) => image.index)
      return h('div', { className: 'ws-pv-wrap' },
        h('div', { className: 'ws-pv' },
          images.map((image, position) => {
            const vision = per.get(image.index)
            const pickRemove = chosen(image.index) === 'remove'
            return h('div', { key: image.index, className: `ws-pv-cell${split ? (pickRemove ? ' ws-pv-rm' : ' ws-pv-keep') : ''}` },
              h('button', { type: 'button', className: 'ws-pv-thumb', title: t('ws.pv.zoom'), onClick: () => setZoom(image.src) },
                h('img', { src: image.src, alt: t('ws.pv.alt', { n: position + 1 }), loading: 'lazy' })),
              vision && images.length > 1 ? h('span', { className: `ws-vis ws-vis-${vision.error ? 'err' : vision.suggestion}`, title: vision.reason ?? '' }, vision.error ? t('ws.vis.failed') : `${t(`ws.vis.cat.${vision.category ?? 'other'}`)} · ${t(`ws.vis.s.${vision.suggestion}`)}`) : null,
              split ? h('div', { className: 'ws-pv-pick', role: 'radiogroup' }, ['remove', 'keep'].map((id) => h('button', {
                key: id, type: 'button', role: 'radio', 'aria-checked': chosen(image.index) === id ? 'true' : 'false',
                className: `ws-pv-opt ws-pv-opt-${id}${chosen(image.index) === id ? ' ws-on' : ''}`,
                onClick: () => setChoice({ ...choice, [image.index]: id }),
              }, t(`ws.pv.${id}`)))) : null)
          }),
          gone.length ? h('span', { className: 'ws-pv-gone' }, t('ws.pv.gone', { n: gone.length })) : null,
          state.skipped ? h('span', { className: 'ws-pv-note' }, t('ws.pv.skipped', { n: state.skipped })) : null),
        split ? h('div', { className: 'ma-actions' },
          h('button', { className: 'ma-btn ma-small ma-primary', disabled: busy, onClick: () => onSplit(removeList) },
            t('ws.pv.apply', { remove: removeList.length, keep: images.length - removeList.length }))) : null,
        zoom ? h('div', { className: 'ws-pv-zoom', role: 'dialog', onClick: () => setZoom(null) }, h('img', { src: zoom, alt: '' })) : null)
    }

    // Buttons of a value replaced in part: replace it as a whole (what the
    // rest of the field got), restore it, or keep it; optionally for every
    // open item of this field in the batch (same field, same meaning).
    const TYPE_CHOICES = ['病历号', '住院号', '就诊号', '身份证号', '社保号', '银行卡号', '电话', '医院', '姓名', '医生', '地址', '邮箱']
    function MangledActions({ file, item, busy, decide, decideField }) {
      const t = services.t
      const habit = item.habit ?? null
      const suggestWhole = Boolean(habit?.type) && habit.whole >= Math.max(1, habit.kept)
      const [type, setType] = React.useState(habit?.type ?? '病历号')
      const [all, setAll] = React.useState(false)
      const field = item.field ?? null
      const run = (action, extra = {}) => (all && field ? decideField(field, action, extra.type ?? null) : decide(file, item, action, extra))
      const whole = h('span', { key: 'w', className: 'ws-rv-whole' },
        h('button', { className: `ma-btn ma-small${suggestWhole ? ' ma-primary' : ''}`, disabled: busy || !file.editable || item.stale, title: !file.editable ? file.reason : t('ws.rv.wholeHint'), onClick: () => run('whole', { type }) }, t('ws.rv.whole')),
        h('select', { className: 'ma-input ws-rv-type', value: type, disabled: busy || item.stale, onChange: (event) => setType(event.target.value) }, TYPE_CHOICES.map((choice) => h('option', { key: choice, value: choice }, choice))))
      const restore = h('button', { key: 'r', className: `ma-btn ma-small${suggestWhole ? '' : ' ma-primary'}`, disabled: busy || !file.editable, title: !file.editable ? file.reason : t('ws.rv.unglueHint'), onClick: () => run('unglue') }, item.stale ? t('ws.rv.settle') : t('ws.rv.unglue'))
      const keep = h('button', { key: 'k', className: 'ma-btn ma-small', disabled: busy, title: t('ws.rv.acceptHint'), onClick: () => run('accept') }, t('ws.rv.accept'))
      return h('div', { className: 'ws-rv-mangled' },
        suggestWhole && !item.stale
          ? h('span', { className: 'ws-rv-habit', title: t('ws.rv.habitHint') }, t('ws.rv.habit', { field: field ?? '', n: habit.whole, type: habit.type }))
          : null,
        h('div', { className: 'ma-actions' },
          ...(item.stale ? [restore, keep] : suggestWhole ? [whole, restore, keep] : [restore, whole, keep]),
          field && item.batchOpen > 1 ? h('label', { className: 'ma-check ws-rv-all', title: t('ws.rv.allFieldHint') },
            h('input', { type: 'checkbox', checked: all, disabled: busy, onChange: (event) => setAll(event.target.checked) }),
            t('ws.rv.allField', { n: item.batchOpen })) : null))
    }

    // Which items one decision may cover for a whole field (the host's
    // fieldGroup): long strings that cannot be read, and texts flagged by the
    // same check. Mangled values have MangledActions; images are one by one.
    const reviewFieldList = (item) => [...new Set([
      ...(Array.isArray(item.fields) ? item.fields : []), ...(item.field ? [item.field] : []),
      ...((/字段：([^）]+)）/.exec(String(item.detail ?? ''))?.[1] ?? '').replace(/\s*等 \d+ 个字段$/, '').split('、').map((part) => part.replace(/×\d+$/, '').trim()).filter(Boolean)),
    ].map(String))]
    const fieldGroupKey = (item) => (READ_REVIEW.has(item.code) ? 'read'
      : item.text && !OPAQUE_REVIEW.has(item.code) ? `text:${item.code}` : null)
    // Open items per "group|field", counted once per review load.
    const fieldCounts = new WeakMap()
    function openInField(reviewData, item) {
      const key = fieldGroupKey(item)
      const fields = reviewFieldList(item)
      if (!reviewData || !key || fields.length !== 1) return null
      let counts = fieldCounts.get(reviewData)
      if (!counts) {
        counts = new Map()
        for (const file of reviewData.files ?? []) {
          for (const entry of file.items ?? []) {
            const group = entry.decision ? null : fieldGroupKey(entry)
            if (!group) continue
            for (const name of reviewFieldList(entry)) counts.set(`${group}|${name}`, (counts.get(`${group}|${name}`) ?? 0) + 1)
          }
        }
        fieldCounts.set(reviewData, counts)
      }
      const n = counts.get(`${key}|${fields[0]}`) ?? 0
      return n > 1 ? { field: fields[0], n } : null
    }

    // Decision buttons with the optional "every open item of this field in
    // the batch" check box. `buttons`: { key, action, label, primary, disabled, title, extra }.
    function ScopedActions({ file, item, busy, scope, buttons, decide, decideField }) {
      const t = services.t
      const [all, setAll] = React.useState(false)
      const wide = all && scope
      const run = (button) => (wide && !button.single ? decideField(scope.field, button.action, button.extra?.type ?? null, item.code, item) : decide(file, item, button.action, button.extra ?? {}))
      return h('div', { className: 'ma-actions' },
        buttons.filter(Boolean).map((button) => h('button', {
          key: button.key ?? button.action, className: `ma-btn ma-small${button.primary ? ' ma-primary' : ''}`,
          disabled: busy || button.disabled, title: button.title ?? '', onClick: () => run(button),
        }, button.label)),
        scope ? h('label', { className: 'ma-check ws-rv-all', title: t(item.text ? 'ws.rv.allFieldHintText' : 'ws.rv.allFieldHintRead') },
          h('input', { type: 'checkbox', checked: all, disabled: busy, onChange: (event) => setAll(event.target.checked) }),
          t('ws.rv.allField', { n: scope.n })) : null)
    }

    // Field column: which record (for files that are lists of records) and the field.
    function fieldCell(change) {
      const record = /^(\d+)\//.exec(String(change.id ?? ''))
      const field = change.field ?? '—'
      if (!record) return field
      return h(React.Fragment, {}, h('span', { className: 'ws-cmp-rec', title: services.t('ws.cmp.recHint') }, services.t('ws.cmp.rec', { n: Number(record[1]) + 1 })), field)
    }

    // Row number of a comparison row: the segment's place in the file. Older
    // records lack it; their rows are in file order up to the 50 000 cap.
    function rowNumber(change, index) {
      return change.i ?? (/^L\d+$/.test(String(change.id)) ? Number(String(change.id).slice(1)) : index < 50000 ? index + 1 : null)
    }

    // Long comparison cells holding a review item are clipped to a window
    // that opens scrolled to the marked text.
    const CLIP_CHARS = 600
    function scrollToFlag(node) {
      if (!node || node.dataset.scrolled) return
      const mark = node.querySelector('mark.ws-cmp-flag')
      if (mark) node.scrollTop = Math.max(0, mark.offsetTop - node.clientHeight / 3)
      node.dataset.scrolled = '1'
    }

    function markFlags(text, flags, keyBase) {
      if (!flags.length || !text) return text
      const out = []
      let rest = text
      let index = 0
      while (rest) {
        let hit = null
        for (const flag of flags) {
          const at = flagAt(rest, flag)
          if (at >= 0 && (!hit || at < hit.at)) hit = { at, flag }
        }
        if (!hit) { out.push(rest); break }
        if (hit.at > 0) out.push(rest.slice(0, hit.at))
        out.push(h('mark', { key: `${keyBase}f${index}`, className: 'ws-cmp-flag' }, hit.flag))
        rest = rest.slice(hit.at + hit.flag.length)
        index += 1
      }
      return out
    }

    // Spot-check aid: besides review flags, mark long digit runs (IDs, phone
    // numbers, record numbers) that remain in the result. Pseudonyms are skipped.
    const SUSPECT = /(?<![0-9A-F-])0\d{2,3}-\d{7,8}(?!\d)|(?<![0-9A-F-])\d{7,}(?:[Xx](?![A-Za-z0-9]))?|1[3-9]\d{9}/g
    function markSuspects(text, flags, keyBase) {
      const out = []
      const parts = flags.length ? markFlags(text, flags, keyBase) : [text]
      ;(Array.isArray(parts) ? parts : [parts]).forEach((part, index) => {
        if (typeof part !== 'string') { out.push(part); return }
        let last = 0
        let match
        SUSPECT.lastIndex = 0
        while ((match = SUSPECT.exec(part))) {
          // Dates and timestamps (20240312, 20240312083000) are not identifiers.
          if (/^(?:19|20)\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])(?:[01]\d|2[0-3])?(?:[0-5]\d){0,2}(?:\d{3})?$/.test(match[0])) continue
          if (match.index > last) out.push(part.slice(last, match.index))
          out.push(h('mark', { key: `${keyBase}d${index}-${match.index}`, className: 'ws-cmp-suspect', title: services.t('ws.cmp.suspectHint') }, match[0]))
          last = match.index + match[0].length
        }
        if (last < part.length) out.push(part.slice(last))
      })
      return out
    }

    // Vault pseudonyms in a result cell: clickable for "revert" (false positive).
    const PSEUDO_CLICK = /(?:化名|患者|医生|证件|电话|邮箱|地址|病历|住院|就诊|社保|银行卡|医院)-(?=[0-9]*[A-F])[0-9A-F]{6}(?![0-9A-Za-z])/g
    // Any vault pseudonym, glued or not (to find one cut into a longer value).
    const PSEUDO_GLUED_SOURCE = '(?:化名|患者|医生|证件|电话|邮箱|地址|病历|住院|就诊|社保|银行卡|医院)-[0-9A-F]{6}'

    /**
     * The result cell of one comparison row: inserted text as <ins>, every
     * pseudonym as one clickable chip (whatever the diff split), the rest
     * with suspect marks. `ops` are diffTexts ops (null for unchanged rows).
     */
    function renderAfterCell(after, ops, flags, keyBase, onPseudo) {
      const inserted = new Uint8Array(after.length)
      if (ops) {
        let at = 0
        for (const op of ops) {
          if (op.t === 'del') continue
          if (op.t === 'ins') inserted.fill(1, at, at + op.s.length)
          at += op.s.length
        }
      }
      const out = []
      const plain = (from, to) => {
        let i = from
        while (i < to) {
          let j = i
          while (j < to && inserted[j] === inserted[i]) j += 1
          const text = after.slice(i, j)
          if (inserted[i]) out.push(h('ins', { key: `${keyBase}i${i}` }, text))
          else out.push(...[].concat(markSuspects(text, flags, `${keyBase}p${i}`)))
          i = j
        }
      }
      let last = 0
      PSEUDO_CLICK.lastIndex = 0
      let match
      while ((match = PSEUDO_CLICK.exec(after))) {
        plain(last, match.index)
        const token = match[0]
        out.push(h('ins', {
          key: `${keyBase}t${match.index}`, className: 'ws-pseudo', title: services.t('ws.mx.pseudoHint'),
          onClick: (event) => { event.stopPropagation(); onPseudo(event, token) },
        }, token))
        last = match.index + token.length
      }
      plain(last, after.length)
      return out
    }

    function clock(ms) {
      const total = Math.max(0, Math.floor(Number(ms || 0) / 1000))
      const pad = (value) => String(value).padStart(2, '0')
      return `${pad(Math.floor(total / 3600))}:${pad(Math.floor(total / 60) % 60)}:${pad(total % 60)}`
    }

    function compact(value) {
      const number = Number(value || 0)
      if (number >= 1e6) return `${(number / 1e6).toFixed(1)}M`
      if (number >= 1e4) return `${(number / 1e3).toFixed(1)}k`
      return String(number)
    }

    function hhmmss(date = new Date()) {
      return date.toTimeString().slice(0, 8)
    }

    function fileEntities(file) {
      return Array.isArray(file.entities) ? file.entities.reduce((sum, entity) => sum + entity.count, 0) : Number(file.entities ?? 0)
    }


    function paramsFrom(info) {
      return {
        maxRounds: Number(info?.maxRounds ?? 3),
        concurrency: Number(info?.concurrency ?? 4),
        verifyConcurrency: Number(info?.verifyConcurrency ?? info?.concurrency ?? 4),
        autoConcurrency: info?.autoConcurrency !== false,
        maxFiles: Number(info?.maxFiles ?? 200),
        timeoutSec: Math.round(Number(info?.timeoutMs ?? 120000) / 1000),
        temperature: Number(info?.temperature ?? 0),
        disableThinking: info?.disableThinking === true,
        quasiIdentifiers: info?.quasiIdentifiers === true,
      }
    }

    function AnonymizerPage() {
      const t = services.t
      const [config, setConfig] = React.useState(null)
      const [inputDir, setInputDir] = React.useState('')
      const [pickedInputs, setPickedInputs] = React.useState([])
      const [outputRoot, setOutputRoot] = React.useState('')
      const [runs, setRuns] = React.useState([])
      const [activeRunId, setActiveRunId] = React.useState(null)
      const [selectedId, setSelectedId] = React.useState(null)
      const [detail, setDetail] = React.useState(null)
      // Loaded reports by batch id: the view may fall back to another batch
      // (after a delete) whose report was fetched earlier.
      const reportCache = React.useRef(createReportCache())
      const reportPending = React.useRef(new Set())
      const [, setReportVersion] = React.useState(0)
      function forgetReport(id) {
        if (id) reportCache.current.forget(id)
        setReportVersion((n) => n + 1)
      }
      const [busy, setBusy] = React.useState(false)
      const [cancelling, setCancelling] = React.useState(false)
      const [error, setError] = React.useState('')
      const [notice, setNotice] = React.useState('')
      const [copied, setCopied] = React.useState(false)
      const [drawer, setDrawer] = React.useState('parts')
      // Dark layout: the main view, the station shown on the right, the new-batch popover.
      const [view, setView] = React.useState('line') // 'line' | 'drawer' | 'runs'
      const [stationSel, setStationSel] = React.useState(null)
      // Alerts overlay on the line: null = automatic (folded when the stage
      // is narrow), 'open' / 'shut' once the reviewer toggles it; all = past 3.
      const [alertFold, setAlertFold] = React.useState(null)
      const [alertAll, setAlertAll] = React.useState(false)
      const [newOpen, setNewOpen] = React.useState(false)
      const [runsOpen, setRunsOpen] = React.useState(false)
      // Follow the Harness theme (light / dark).
      const [hostDark, setHostDark] = React.useState(() => hostIsDark(null))
      React.useEffect(() => {
        const check = () => setHostDark(hostIsDark(rootRef.current?.parentElement ?? null))
        check()
        const observer = new MutationObserver(check)
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style', 'data-theme', 'data-color-scheme'] })
        if (document.body) observer.observe(document.body, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] })
        const media = window.matchMedia?.('(prefers-color-scheme: dark)')
        media?.addEventListener?.('change', check)
        return () => { observer.disconnect(); media?.removeEventListener?.('change', check) }
      }, [])
      const [now, setNow] = React.useState(Date.now())
      const [log, setLog] = React.useState([])
      const [draft, setDraft] = React.useState(null)
      const [ping, setPing] = React.useState(null)
      // Post-run advice, cached per batch: a settings save reloads the host,
      // which may forget where an earlier batch's records are.
      const [adviceByRun, setAdviceByRun] = React.useState({})
      const [picked, setPicked] = React.useState({})
      const [adviceNote, setAdviceNote] = React.useState(null)
      const [adopting, setAdopting] = React.useState(null)
      const [showDraft, setShowDraft] = React.useState(false)
      const [modal, setModal] = React.useState(null) // 'settings' | 'help' | 'report'
      const [deleting, setDeleting] = React.useState(null)
      React.useEffect(() => {
        if (!modal) return undefined
        const onKey = (event) => { if (event.key === 'Escape') closeModal() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [modal])
      const [dismissed, setDismissed] = React.useState(() => {
        try { return JSON.parse(localStorage.getItem('ma-advice-dismissed') ?? '{}') } catch { return {} }
      })
      const seen = React.useRef({ id: null, keys: new Set(), status: null, done: new Set() })
      const lastActive = React.useRef(null)
      const rootRef = React.useRef(null)
      // Log drawer follows new lines while it is scrolled to the bottom; once
      // the user scrolls up it stays put, and following resumes when the user
      // scrolls back down to the bottom.
      const drawerRef = React.useRef(null)
      const followLog = React.useRef(true)
      const [logPinned, setLogPinned] = React.useState(false)
      // File queue: on first view of a batch, a running one opens at the top
      // and a finished one at the bottom; after that the user scrolls freely.
      // A batch that finishes while being watched counts as a new view.
      const piecesRef = React.useRef(null)
      const piecesKey = React.useRef(null)
      React.useLayoutEffect(() => {
        const node = piecesRef.current
        if (!node || !current || detail?.id !== current.id) return
        const key = `${current.id}:${running ? 'running' : 'done'}`
        if (piecesKey.current === key) return
        piecesKey.current = key
        node.scrollTop = running ? 0 : node.scrollHeight
      })
      const callStore = React.useRef({ id: null, entries: [], last: 0 })
      const [callLog, setCallLog] = React.useState(callStore.current)
      const [callFocus, setCallFocus] = React.useState(null)
      function onDrawerScroll(event) {
        if (!(drawer === 'log' || drawer === 'calls')) return
        const node = event.currentTarget
        const atBottom = node.scrollHeight - node.scrollTop - node.clientHeight < 24
        followLog.current = atBottom
        setLogPinned(!atBottom)
      }
      function jumpToLatest() {
        setCallFocus(null)
        const node = drawerRef.current
        if (!node) return
        followLog.current = true
        setLogPinned(false)
        node.scrollTop = node.scrollHeight
      }

      // With the sidebar collapsed, the window controls float over the page's
      // top-left corner; push the header content clear of them.
      React.useLayoutEffect(() => {
        const node = rootRef.current
        if (!node) return undefined
        const update = () => {
          const left = node.getBoundingClientRect().left
          node.style.setProperty('--ws-inset', `${Math.max(0, Math.round(124 - left))}px`)
        }
        update()
        const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(update) : null
        observer?.observe(node)
        window.addEventListener('resize', update)
        return () => { observer?.disconnect(); window.removeEventListener('resize', update) }
      }, [])

      const viewId = selectedId ?? activeRunId ?? runs[0]?.id ?? null

      async function loadConfig() {
        const info = await call('config')
        setConfig(info)
        setDraft(paramsFrom(info))
        return info
      }

      React.useEffect(() => {
        let alive = true
        call('config').then((info) => {
          if (!alive) return
          setConfig(info)
          setDraft(paramsFrom(info))
          setOutputRoot(info.outputRoot ?? '')
        }, (cause) => { if (alive) setError(message(cause)) })
        const timer = setInterval(() => setNow(Date.now()), 1000)
        return () => { alive = false; clearInterval(timer) }
      }, [])

      function appendLog(lines) {
        if (lines.length === 0) return
        // Oldest first, newest at the bottom (like a console).
        setLog((previous) => [...previous, ...lines].slice(-500))
      }

      function trackEvents(run) {
        if (!run) return
        const memory = seen.current
        if (memory.id !== run.id) {
          memory.id = run.id
          memory.keys = new Set()
          memory.status = null
          memory.done = new Set()
          memory.points = []
          setLog([])
        }
        const lines = []
        const stamp = hhmmss()
        const states = [...Object.values(run.inflight ?? {}), run.current].filter(Boolean)
        for (const state of states) {
          const key = `${state.file}|${state.step}|${state.round ?? 0}`
          if (memory.keys.has(key)) continue
          memory.keys.add(key)
          const station = stationOf(state)
          lines.push({ stamp, kind: station ?? 'info', text: `${station ? t(`ws.st.${station}`) : state.step}${state.round ? ` R${state.round}` : ''}  ${state.file || ''}` })
        }
        for (const file of run.files ?? []) {
          if (memory.done.has(file.relPath)) continue
          memory.done.add(file.relPath)
          if (run.status === 'running' || memory.status === 'running') {
            lines.push({ stamp, kind: file.status, text: `${t(`file.${file.status}`)}  ${file.relPath}  · ${fileEntities(file)}` })
          }
        }
        if (memory.status && memory.status !== run.status) {
          lines.push({ stamp, kind: run.status, text: `${t('ws.batch')} ${run.id} → ${t(`status.${run.status}`)}` })
        }
        if (run.status === 'running') {
          memory.points = [...(memory.points ?? []), Number(run.totals?.entities ?? 0)].slice(-90)
        }
        memory.status = run.status
        appendLog(lines)
      }

      React.useEffect(() => {
        let alive = true
        async function tick() {
          try {
            const list = await call('list')
            if (!alive) return
            setRuns(list.runs ?? [])
            setActiveRunId(list.active ?? null)
            // A batch started elsewhere (/anonymize, agent tool) takes the
            // floor as soon as it appears.
            if (list.active && list.active !== lastActive.current) {
              lastActive.current = list.active
              if (selectedId && selectedId !== list.active) {
                setSelectedId(list.active)
                return
              }
            }
            if (!list.active) lastActive.current = null
            const id = selectedId ?? list.active ?? list.runs?.[0]?.id
            if (id) {
              const response = await call('status', { runId: id })
              if (!alive) return
              const run = response?.run ?? null
              setDetail(run)
              trackEvents(run)
              if (run && run.status !== 'running' && !reportCache.current.has(run.id) && !reportPending.current.has(run.id)) {
                reportPending.current.add(run.id)
                try {
                  const report = await call('report', { runId: run.id })
                  // Kept under its own id even if the view moved on meanwhile.
                  reportCache.current.set(run.id, report.markdown ?? '')
                  if (alive) setReportVersion((n) => n + 1)
                } catch { /* not written yet: retried on the next tick */ } finally { reportPending.current.delete(run.id) }
              }
            }
          } catch { /* transient while the host reloads */ }
        }
        tick()
        const timer = setInterval(tick, 2000)
        return () => { alive = false; clearInterval(timer) }
      }, [selectedId])

      async function refreshRuns() {
        try {
          const list = await call('list')
          setRuns(list.runs ?? [])
          setActiveRunId(list.active ?? null)
        } catch (cause) {
          setError(message(cause))
        }
      }

      function selectRun(id) {
        piecesKey.current = null
        setSelectedId(id)
        setDetail(null)
        forgetReport(id)
        forgetRecordFailures(id)
      }

      // Several picks of one folder become a list; one pick fills the field.
      function applyPicked(paths) {
        if (!paths?.length) return
        if (paths.length === 1) { setPickedInputs([]); setInputDir(paths[0]) } else { setPickedInputs(paths); setInputDir('') }
      }

      async function browse() {
        setError('')
        try {
          // Native macOS chooser with multi-select; elsewhere the Harness picker.
          applyPicked((await call('pickFolders')).paths)
        } catch (cause) {
          try {
            const uiWorkspace = services.ctx.get('uiWorkspace')
            if (!uiWorkspace?.pickDirectory) throw cause
            const picked = await uiWorkspace.pickDirectory()
            if (picked) applyPicked([picked])
          } catch (fallback) {
            setError(message(fallback))
          }
        }
      }

      async function browseFile() {
        setError('')
        try {
          const picked = await call('pickFile')
          applyPicked(picked?.paths ?? (picked?.path ? [picked.path] : []))
        } catch (cause) {
          setError(message(cause))
        }
      }

      async function start() {
        setError('')
        setNotice('')
        if (!inputDir.trim() && pickedInputs.length === 0) {
          setError(t('form.inputRequired'))
          return
        }
        setBusy(true)
        try {
          // Parameters shown in A1 apply to this batch, saved as defaults or not.
          const batchParams = draft ? {
            maxRounds: draft.maxRounds,
            concurrency: draft.concurrency,
            verifyConcurrency: draft.verifyConcurrency,
            autoConcurrency: draft.autoConcurrency,
            maxFiles: draft.maxFiles,
            timeoutMs: Math.round(Number(draft.timeoutSec) * 1000),
            temperature: draft.temperature,
            disableThinking: draft.disableThinking,
            quasiIdentifiers: draft.quasiIdentifiers,
          } : {}
          const result = await call('start', pickedInputs.length > 0
            ? { ...batchParams, inputs: pickedInputs, outputRoot: outputRoot.trim() }
            : { ...batchParams, inputDir: inputDir.trim(), outputRoot: outputRoot.trim() })
          // The button turning into "stop" and the pipeline lighting up say it started.
          setNotice('')
          forgetReport(result.runId)
          setActiveRunId(result.runId)
          setSelectedId(result.runId)
          setDetail(null)
          followLog.current = true
          setLogPinned(false)
          setDrawer('log')
          await refreshRuns()
        } catch (cause) {
          setError(message(cause))
        } finally {
          setBusy(false)
        }
      }

      const current = detail && detail.id === viewId ? detail : (runs.find((run) => run.id === viewId) ?? null)
      const running = current?.status === 'running'
      const anyRunning = Boolean(activeRunId)
      // The effect-assessment station: shown for a batch that ran (or runs)
      // the assessment; with no batch open, as the setting says.
      const assessShown = current
        ? Boolean(current.assessment) || current.config?.policy?.assessment?.enabled === true
        : config?.assessEnabled === true
      const reportText = (current && reportCache.current.get(current.id)) ?? ''

      /** One folder (or file) chosen in the native picker, else the Harness picker; null when cancelled. */
      async function pickOne(kind) {
        if (kind === 'file') {
          const picked = await call('pickFile')
          return picked?.paths?.[0] ?? picked?.path ?? null
        }
        return pickFolder()
      }

      // An output root copied from another computer (or not used here yet):
      // its batches join the list, ready for review or to be continued.
      async function openRoot() {
        setError('')
        setNotice('')
        try {
          const path = await pickOne('dir')
          if (!path) return
          const result = await call('openRoot', { path })
          await refreshRuns()
          setNotice(t('runs.opened', { root: result.root, runs: result.runs, review: result.review, resumable: result.resumable }))
          if (result.latest) { selectRun(result.latest); setRunsOpen(false); setView('line') }
        } catch (cause) {
          setError(message(cause))
        }
      }

      async function resumeRun() {
        if (!current?.id) return
        setError('')
        // "Cancellation requested" belongs to the stop before; continuing ends it.
        setNotice('')
        setBusy(true)
        try {
          let result
          try {
            result = await call('start', { resumeFrom: current.id })
          } catch (cause) {
            // The input is not where it was (output root copied from another
            // computer): ask where it is on this one, then continue.
            if (cause?.code !== 'resume-input-missing') throw cause
            setError(message(cause))
            const picked = await pickOne(cause.details?.inputKind === 'file' ? 'file' : 'dir')
            if (!picked) return
            setError('')
            result = await call('start', { resumeFrom: current.id, inputDir: picked })
          }
          // Show what the resumed batch reads and where it writes, as for a new start.
          if (Array.isArray(result.inputs) && result.inputs.length > 1) { setPickedInputs(result.inputs); setInputDir('') }
          else if (result.inputDir) { setPickedInputs([]); setInputDir(result.inputDir) }
          if (result.outputRoot) setOutputRoot(result.outputRoot)
          forgetReport(result.runId)
          piecesKey.current = null
          setActiveRunId(result.runId)
          setSelectedId(result.runId)
          setDetail(null)
          await refreshRuns()
        } catch (cause) {
          setError(message(cause))
        } finally {
          setBusy(false)
        }
      }

      async function cancelRun() {
        if (!current?.id) return
        setError('')
        setCancelling(true)
        try {
          const result = await call('cancel', { runId: current.id })
          if (result?.cancelled) setNotice(t('notice.cancelled'))
          else setError(result?.reason ?? 'cancel failed')
          await refreshRuns()
        } catch (cause) {
          setError(message(cause))
        } finally {
          setCancelling(false)
        }
      }

      async function copyPath() {
        try {
          await navigator.clipboard.writeText(current?.output ?? current?.runDir ?? '')
          setCopied(true)
          setTimeout(() => setCopied(false), 1500)
        } catch {
          setError('clipboard unavailable')
        }
      }

      // ── Parameters (saved defaults; apply to the next batch) ──
      const runParams = running && current?.config ? {
        maxRounds: Number(current.config.maxRounds ?? draft?.maxRounds),
        concurrency: Number(current.config.concurrency ?? draft?.concurrency),
        verifyConcurrency: Number(current.config.verifyConcurrency ?? current.config.concurrency ?? draft?.verifyConcurrency),
        autoConcurrency: current.config.autoConcurrency === true,
        maxFiles: Number(current.config.chunkSize ?? draft?.maxFiles),
        timeoutSec: current.config.timeoutMs ? Math.round(current.config.timeoutMs / 1000) : draft?.timeoutSec,
        temperature: Number(current.config.temperature ?? draft?.temperature ?? 0),
        disableThinking: current.config.disableThinking === true,
        quasiIdentifiers: current.config.policy?.quasiIdentifiers === true || current.config.policy?.quasiEnabled === true,
      } : null
      // A1 header button: opens the full settings; the values the next batch
      // uses (or the running batch's) are its tooltip.

      // Review items, comparison and advice come from the batch's records,
      // which exist once the host no longer runs it (its status turns final
      // a little earlier). A failed load is retried with back-off.
      const adviceRunId = recordsRunId(current, activeRunId)
      const recordsTries = React.useRef({})
      const [recordsRetry, setRecordsRetry] = React.useState(0)
      const recordLoaded = (kind, id) => { delete recordsTries.current[`${kind}:${id}`] }
      function recordFailed(kind, id, setMap) {
        const key = `${kind}:${id}`
        const tries = (recordsTries.current[key] ?? 0) + 1
        recordsTries.current[key] = tries
        const delay = recordsRetryDelay(tries)
        // Data already shown stays; a first load is retried, then given up as null.
        setMap((map) => (map[id] ? map : { ...map, [id]: delay === null ? null : undefined }))
        if (delay !== null) setTimeout(() => setRecordsRetry((n) => n + 1), delay)
      }
      function forgetRecordFailures(id) {
        for (const kind of ['review', 'compare', 'advice']) delete recordsTries.current[`${kind}:${id}`]
        const drop = (map) => (map[id] === null ? (({ [id]: _, ...rest }) => rest)(map) : map)
        setReviewByRun(drop)
        setCompareByRun(drop)
        setAdviceByRun(drop)
      }
      // Manual review: items with context, fetched for a finished batch.
      const [reviewByRun, setReviewByRun] = React.useState({})
      const [reviewBusy, setReviewBusy] = React.useState(null)
      const [reviewNote, setReviewNote] = React.useState(null)
      const loadReview = React.useCallback(async (id) => {
        try {
          const value = await call('reviewItems', { runId: id })
          // Items only listed are settled from the start: never counted as open.
          for (const file of value?.files ?? []) {
            file.items = (file.items ?? []).map((item) => (item.info && !item.decision ? { ...item, decision: { action: 'info' } } : item))
          }
          recordLoaded('review', id)
          setReviewByRun((map) => ({ ...map, [id]: value }))
        } catch { recordFailed('review', id, setReviewByRun) }
      }, [])
      React.useEffect(() => {
        if (!adviceRunId || reviewByRun[adviceRunId] !== undefined) return
        loadReview(adviceRunId)
      }, [adviceRunId, current?.status, recordsRetry])
      const reviewData = adviceRunId ? reviewByRun[adviceRunId] : undefined
      // Image check by the model: refresh the items while it runs.
      const imageJob = reviewData?.imageCheck ?? null
      React.useEffect(() => {
        if (!adviceRunId || imageJob?.state !== 'running') return undefined
        const timer = setTimeout(() => loadReview(adviceRunId), 1500)
        return () => clearTimeout(timer)
      }, [adviceRunId, imageJob?.state, imageJob?.done, reviewData])
      async function startImageCheck() {
        setReviewNote(null)
        try {
          await call('imageCheck', { runId: adviceRunId })
          await loadReview(adviceRunId)
        } catch (cause) { setReviewNote({ ok: false, text: message(cause) }) }
      }
      const reviewOpen = (reviewData?.files ?? []).reduce((sum, file) => sum + file.items.filter((item) => !item.decision).length, 0)

      // Side-by-side comparison: file list per batch, one file's changes.
      const [compareByRun, setCompareByRun] = React.useState({})
      const [compareSel, setCompareSel] = React.useState(0)
      const [compareFilter, setCompareFilter] = React.useState('all')
      const [compareFiles, setCompareFiles] = React.useState({})
      const [compareShow, setCompareShow] = React.useState(300)
      // Rendered window of the table: rows [compareFrom, compareFrom + compareShow).
      const [compareFrom, setCompareFrom] = React.useState(0)
      const [jumpRow, setJumpRow] = React.useState(null)
      React.useEffect(() => { setCompareFrom(0); setJumpRow(null) }, [compareSel, adviceRunId])
      React.useEffect(() => {
        if (jumpRow === null) return undefined
        let tries = 0
        const timer = setInterval(() => {
          const node = document.getElementById(`ws-row-${jumpRow}`)
          tries += 1
          if (node) { node.scrollIntoView({ block: 'center' }); clearInterval(timer) }
          else if (tries > 40) clearInterval(timer)
        }, 60)
        return () => clearInterval(timer)
      }, [jumpRow])
      const [compareRows, setCompareRows] = React.useState('judge') // 'all' | 'changed' | 'judge' | 'opaque'
      // Review items decided while the current file is open: they stay in
      // view (with their outcome) until another file or filter is chosen.
      const [recentDone, setRecentDone] = React.useState(() => new Set())
      // Suspicious replacements of the batch (names that are not names), by run.
      const [suspicious, setSuspicious] = React.useState({})
      // Pseudonyms unticked in the suspicious list (everything else is chosen).
      const [suspiciousSkip, setSuspiciousSkip] = React.useState(() => new Set())
      const [suspiciousBusy, setSuspiciousBusy] = React.useState(null)
      // Comparison: show the attributes of decoded markup; the whole-value view.
      const [showAttrs, setShowAttrs] = React.useState(false)
      const [wholeView, setWholeView] = React.useState(null) // { baseId, field, data | null, error, attrs }
      // Decoded values shown whole in the table: "run:n:base" -> { before, after } | { loading } | { error }.
      const [wholeTexts, setWholeTexts] = React.useState({})
      const wholeLoading = React.useRef(new Set())
      // The deliverable changed (a decision, an edit): read the whole values again.
      React.useEffect(() => { if (Object.keys(compareFiles).length === 0) setWholeTexts({}) }, [compareFiles])
      async function loadWholeText(key, n, baseId) {
        if (wholeLoading.current.has(key)) return
        wholeLoading.current.add(key)
        setWholeTexts((map) => ({ ...map, [key]: { loading: true } }))
        try {
          const value = await call('decodedField', { runId: adviceRunId, n, baseId })
          setWholeTexts((map) => ({ ...map, [key]: value }))
        } catch (cause) {
          setWholeTexts((map) => ({ ...map, [key]: { error: message(cause) } }))
        } finally {
          wholeLoading.current.delete(key)
        }
      }
      React.useEffect(() => { setRecentDone(new Set()) }, [compareSel, compareFilter, adviceRunId])
      // Before an action: every item still open may be settled by it.
      const holdOpenItems = () => setRecentDone((current) => new Set([...current, ...(reviewData?.files ?? []).flatMap((file) => file.items.filter((item) => !item.decision).map((item) => item.id))]))
      // Range of the image actions on the review page: this file or the batch.
      const [opScope, setOpScope] = React.useState('file')
      const rowMode = compareRows
      // Comparison rows whose long cells are shown in full.
      const [expanded, setExpanded] = React.useState({})
      // Review item to bring into view after its file opens (from the
      // "needs your judgement" list), and per-file unfolded image groups.
      const [focusReview, setFocusReview] = React.useState(null)
      const [opaqueOpen, setOpaqueOpen] = React.useState({})
      // Reviewer edit popover: { kind: 'revert' | 'add', text, x, y, relPath, n, type, scope, remember }.
      const [manualMenu, setManualMenu] = React.useState(null)
      // Keeping content nobody read waits for this confirmation.
      const [keepConfirm, setKeepConfirm] = React.useState(null)
      // Concurrency charts: the last 30 minutes or the whole run (null: chosen
      // by the run, recent while a long batch runs).
      const [concView, setConcView] = React.useState(null)
      const [manualBusy, setManualBusy] = React.useState(false)
      React.useEffect(() => {
        if (!manualMenu) return undefined
        const close = (event) => { if (event.key === 'Escape') setManualMenu(null) }
        window.addEventListener('keydown', close)
        return () => window.removeEventListener('keydown', close)
      }, [manualMenu])
      React.useEffect(() => {
        if (!focusReview) return undefined
        let tries = 0
        const timer = setInterval(() => {
          const node = document.getElementById(`ws-rv-${focusReview}`)
          tries += 1
          if (node) { node.scrollIntoView({ block: 'center', behavior: 'smooth' }); clearInterval(timer) }
          else if (tries > 60) clearInterval(timer)
        }, 100)
        return () => clearInterval(timer)
      }, [focusReview, compareSel])
      async function loadCompareList(id) {
        try {
          const value = await call('compareList', { runId: id })
          recordLoaded('compare', id)
          setCompareByRun((map) => ({ ...map, [id]: value?.files ?? null }))
        } catch { recordFailed('compare', id, setCompareByRun) }
      }
      async function loadCompareFile(id, n, force = false) {
        const key = `${id}:${n}`
        if (!force && compareFiles[key] !== undefined) return
        try {
          const value = await call('compareFile', { runId: id, n })
          setCompareFiles((map) => ({ ...map, [key]: value }))
        } catch (cause) { setCompareFiles((map) => ({ ...map, [key]: { error: message(cause) } })) }
      }
      function openCompare({ relPath = null, filter = null } = {}) {
        if (!adviceRunId) return
        // Opens on what is still to do: files to review, rows to judge (the
        // table falls back to all rows in a file with nothing left to judge).
        // A file asked for by name stays visible in the list.
        const openFiles = (reviewData?.files ?? []).filter((file) => file.items.some((item) => !item.decision))
        const wanted = filter ?? (openFiles.length > 0 && (!relPath || openFiles.some((file) => file.relPath === relPath)) ? 'review' : 'all')
        setCompareFilter(wanted)
        if (wanted !== 'images') setCompareRows('judge')
        setCompareShow(300)
        const list = compareByRun[adviceRunId]
        if (relPath && Array.isArray(list)) {
          const hit = list.find((entry) => entry.relPath === relPath)
          if (hit) setCompareSel(hit.n)
        } else if (wanted === 'review') {
          const open = (reviewData?.files ?? []).find((file) => file.items.some((item) => !item.decision))
          if (open) {
            const hit = Array.isArray(list) ? list.find((entry) => entry.relPath === open.relPath) : null
            setCompareSel(hit ? hit.n : `rv:${open.relPath}`)
          }
        }
        if (compareByRun[adviceRunId] === undefined) loadCompareList(adviceRunId)
        // Opens as a tab page, like Files and Model calls.
        setDrawer('review')
        setView('drawer')
      }
      const compareOpen = view === 'drawer' && drawer === 'review'
      React.useEffect(() => {
        if (compareOpen && adviceRunId && typeof compareSel === 'number') loadCompareFile(adviceRunId, compareSel)
      }, [compareOpen, adviceRunId, compareSel])
      React.useEffect(() => {
        if (adviceRunId && compareByRun[adviceRunId] === undefined) loadCompareList(adviceRunId)
      }, [adviceRunId, recordsRetry])

      async function decideReview(file, item, action, extra = {}) {
        if (action === 'accept' && keepNeedsConfirm(item) && !extra.confirmed) {
          setKeepConfirm({ n: Number(item.count ?? 1), total: 1, kind: item.kind ?? '', go: () => decideReview(file, item, action, { ...extra, confirmed: true }) })
          return
        }
        delete extra.confirmed
        // The button may be stale; the host refuses as well.
        if ((action === 'replace' || action === 'span') && anyRunning) { setReviewNote({ ok: false, text: t('ws.rv.runningHint') }); return }
        setReviewBusy(item.id)
        setReviewNote(null)
        holdOpenItems()
        try {
          const result = await call('reviewDecide', { runId: adviceRunId, itemId: item.id, action, ...extra })
          if (action === 'allow' && item.text) await allowLater([item.text])
          await loadReview(adviceRunId)
          if (['replace', 'absorb', 'unglue', 'whole', 'span'].includes(action) && Array.isArray(compareByRun[adviceRunId])) {
            const hit = compareByRun[adviceRunId].find((entry) => entry.relPath === file.relPath)
            if (hit) await loadCompareFile(adviceRunId, hit.n, true)
          }
          if (result.completed) {
            forgetReport(adviceRunId)
            setDetail(null)
            setReviewNote({ ok: true, text: t('ws.rv.allDone') })
            await refreshRuns()
          }
        } catch (cause) {
          setReviewNote({ ok: false, text: message(cause) })
        } finally {
          setReviewBusy(null)
        }
      }
      React.useEffect(() => {
        if (!adviceRunId || adviceByRun[adviceRunId] !== undefined) return undefined
        let alive = true
        const id = adviceRunId
        call('advice', { runId: id }).then((value) => {
          recordLoaded('advice', id)
          if (alive) setAdviceByRun((map) => ({ ...map, [id]: value ?? null }))
        }, () => { if (alive) recordFailed('advice', id, setAdviceByRun) })
        return () => { alive = false }
      }, [adviceRunId, current?.status, recordsRetry])

      async function confirmDelete() {
        if (!deleting) return
        setDeleting({ ...deleting, busy: true, error: '' })
        try {
          if (deleting.all) {
            const result = await call('clearRuns', { deliverable: deleting.deliverable })
            // The running batch survives; a selection of any other (now
            // deleted) batch would hide it and its Stop button.
            if (!activeRunId || selectedId !== activeRunId) setSelectedId(null)
            if (!activeRunId || detail?.id !== activeRunId) setDetail(null)
            for (const run of runs) if (run.id !== activeRunId) forgetReport(run.id)
            setAdviceByRun({})
            if (result.failed?.length) {
              await refreshRuns()
              setDeleting((state) => state && { ...state, busy: false, error: t('ws.del.partial', { removed: result.removed, failed: result.failed.length, first: result.failed[0].error }) })
              return
            }
          } else {
            await call('deleteRun', { runId: deleting.run.id, deliverable: deleting.deliverable })
            if (selectedId === deleting.run.id || viewId === deleting.run.id) { setSelectedId(null); setDetail(null) }
            forgetReport(deleting.run.id)
            setAdviceByRun((map) => { const next = { ...map }; delete next[deleting.run.id]; return next })
          }
          setDeleting(null)
          await refreshRuns()
        } catch (cause) {
          setDeleting((state) => state && { ...state, busy: false, error: message(cause) })
        }
      }

      function closeModal() {
        // The settings dialog may have saved; pick up the new values.
        if (modal === 'settings') loadConfig().catch(() => {})
        setModal(null)
      }

      // "Not an identifier": future batches no longer treat these values as
      // identifiers. A flagged list ("a；b；c") adds each value; the list in
      // the settings holds at most ALLOW_MAX values, the rest are kept only
      // in this batch (the note says so).
      const ALLOW_MAX = 500
      async function allowLater(texts) {
        if (!config || anyRunning) return
        const current = config.allowValues ?? []
        const wanted = [...new Set(texts.flatMap((text) => String(text ?? '').split(/\s*[；;]\s*/)).map((part) => part.trim()).filter((part) => part && part.length <= 200 && !current.includes(part)))]
        const room = Math.max(0, ALLOW_MAX - current.length)
        const added = wanted.slice(0, room)
        if (added.length) await saveAndReload({ allowValues: [...current, ...added] })
        if (wanted.length > added.length) setReviewNote({ ok: false, text: t('ws.rv.allowFull', { n: wanted.length - added.length, max: ALLOW_MAX }) })
      }

      async function saveAndReload(request) {
        await call('saveDefaults', request)
        for (let attempt = 0; attempt < 20; attempt += 1) {
          await new Promise((resolve) => setTimeout(resolve, 250))
          try { await loadConfig(); return } catch { /* reloading */ }
        }
      }

      function dismiss(key) {
        const next = { ...dismissed, [key]: Date.now() }
        setDismissed(next)
        try { localStorage.setItem('ma-advice-dismissed', JSON.stringify(next)) } catch { /* private mode */ }
      }

      function isApplied(item) {
        const patch = item.patch ?? {}
        if (!config) return false
        if (patch.timeoutMs !== undefined && Number(config.timeoutMs) < patch.timeoutMs) return false
        if (patch.concurrency !== undefined && Number(config.concurrency) > patch.concurrency) return false
        if (patch.maxRounds !== undefined && Number(config.maxRounds) !== patch.maxRounds) return false
        if (patch.disableThinking !== undefined && config.disableThinking !== patch.disableThinking) return false
        if (patch.allowValuesAdd && !patch.allowValuesAdd.some((value) => (config.allowValues ?? []).includes(value))) return false
        if (patch.skipFieldsAdd && !patch.skipFieldsAdd.some((field) => (config.skipFields ?? []).map((x) => x.toLowerCase()).includes(field.toLowerCase()))) return false
        return true
      }

      async function adopt(item) {
        const key = `${adviceRunId}:${item.id}`
        const patch = { ...item.patch }
        const request = {}
        if (patch.allowValuesAdd) {
          const chosen = patch.allowValuesAdd.filter((value) => picked[`${key}:${value}`])
          if (chosen.length === 0) { setAdviceNote({ ok: false, text: t('ws.adv.pickFirst') }); return }
          request.allowValues = [...new Set([...(config.allowValues ?? []), ...chosen])]
          delete patch.allowValuesAdd
        }
        if (patch.skipFieldsAdd) {
          const chosen = patch.skipFieldsAdd.filter((field) => picked[`${key}:${field}`])
          if (chosen.length === 0) { setAdviceNote({ ok: false, text: t('ws.adv.pickFirst') }); return }
          request.skipFields = [...new Set([...(config.skipFields ?? []), ...chosen])]
          delete patch.skipFieldsAdd
        }
        Object.assign(request, patch)
        setAdopting(item.id)
        setAdviceNote(null)
        try {
          await saveAndReload(request)
          setAdviceNote({ ok: true, text: t('ws.adv.adopted', { title: item.title }) })
        } catch (cause) {
          setAdviceNote({ ok: false, text: message(cause) })
        } finally {
          setAdopting(null)
        }
      }

      async function copyDraft(text) {
        try {
          await navigator.clipboard.writeText(text)
          setAdviceNote({ ok: true, text: t('ws.adv.copied') })
        } catch {
          setAdviceNote({ ok: false, text: 'clipboard unavailable' })
        }
      }

      // Model status dots in the monitor: checked when the page opens and
      // whenever the configured models change, not while a batch runs (its
      // requests show the endpoint works). Click a dot to check again.
      async function checkModels() {
        if (!config?.model) { setPing(null); return }
        const probe = async (request) => {
          try { return await call('ping', request) } catch (cause) { return { ok: false, error: message(cause) } }
        }
        setPing({ detect: { pending: true }, ...(config.verifyModel ? { verify: { pending: true } } : {}) })
        const [detect, verify] = await Promise.all([
          probe({}),
          config.verifyModel ? probe({ baseURL: config.verifyBaseURL || config.baseURL, model: config.verifyModel, keySource: 'verify' }) : null,
        ])
        setPing({ detect, ...(verify ? { verify } : {}) })
      }
      React.useEffect(() => {
        if (config && !running) checkModels()
        // eslint-disable-next-line react-hooks/exhaustive-deps
      }, [config?.model, config?.baseURL, config?.verifyModel, config?.verifyBaseURL])
      // C2 (model & resources) can be folded; remembered across visits.
      const modelDot = (state, name) => {
        if (!state) return null
        const ok = state.ok && (state.models ?? []).includes(name)
        const tone = state.pending ? 'wait' : ok ? 'ok' : 'bad'
        const title = state.pending ? t('model.testing')
          : ok ? `${t('ws.online')} · ${t('ws.dotRetry')}`
            : `${state.ok ? t('model.missing', { model: name }) : t('model.fail', { error: state.error })} · ${t('ws.dotRetry')}`
        return h('button', { type: 'button', className: `ws-dot ws-dot-${tone}`, title, 'aria-label': title, disabled: state.pending, onClick: checkModels })
      }

      React.useLayoutEffect(() => {
        const node = drawerRef.current
        if ((drawer === 'log' || drawer === 'calls') && node && followLog.current) node.scrollTop = node.scrollHeight
      }, [log, drawer, callLog])

      React.useLayoutEffect(() => {
        if (!callFocus || drawer !== 'calls') return
        const row = document.getElementById(`ws-call-${callFocus}`)
        const body = drawerRef.current
        if (row && body) body.scrollTop = row.offsetTop - body.clientHeight / 2
      }, [callFocus, drawer])

      // Cross-check detail: fetched while its tab is open (polled while running).
      const [crossData, setCrossData] = React.useState({ id: null, entries: undefined })
      const [crossFilter, setCrossFilter] = React.useState('all')
      React.useEffect(() => {
        if (drawer !== 'cross' || !current?.id) return undefined
        const id = current.id
        let alive = true
        const pull = async () => {
          try {
            const value = await call('crossCheck', { runId: id })
            if (alive) setCrossData({ id, entries: value?.entries ?? null })
          } catch { if (alive) setCrossData({ id, entries: null }) }
        }
        pull()
        const timer = running ? setInterval(pull, 3000) : null
        return () => { alive = false; if (timer) clearInterval(timer) }
      }, [drawer, current?.id, running, current?.status, reviewData])
      const openCross = (filter = 'all') => { setCrossFilter(filter); setDrawer('cross'); setView('drawer') }
      // The bottom tab panel (all tabs) can fill the window; Esc leaves.
      const [drawerFull, setDrawerFull] = React.useState(false)
      React.useEffect(() => {
        if (!drawerFull) return undefined
        const onKey = (event) => { if (event.key === 'Escape' && !modal) setDrawerFull(false) }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [drawerFull, modal])

      // Model-call log: fetched incrementally while its tab is open.
      React.useEffect(() => {
        if (!(drawer === 'calls' || CALL_STAGES[stationSel]) || !current?.id) return undefined
        const id = current.id
        let alive = true
        let pulling = false
        const pull = async () => {
          if (pulling) return
          pulling = true
          const have = callStore.current.id === id ? callStore.current : { id, entries: [], last: 0 }
          try {
            // Every page, not only the first 2000 calls of a finished batch.
            const value = await pullCallPages((since) => call('calls', { runId: id, since }), have, () => alive)
            if (!alive || !value) return
            if (value.entries !== have.entries || callStore.current.id !== id) {
              callStore.current = { id, entries: value.entries, last: value.last }
              setCallLog(callStore.current)
            }
          } catch { /* transient */ } finally { pulling = false }
        }
        pull()
        const timer = running ? setInterval(pull, 2000) : null
        return () => { alive = false; if (timer) clearInterval(timer) }
      }, [drawer, stationSel, current?.id, running])

      // ── Derived line state ──
      const files = Array.isArray(current?.files) ? current.files : []
      const totals = current?.totals ?? {}
      const inflight = running ? Object.values(current?.inflight ?? {}) : []
      if (running && inflight.length === 0 && current?.current) inflight.push(current.current)
      const load = Object.fromEntries(STATIONS.map((id) => [id, 0]))
      for (const state of inflight) {
        const station = stationOf(state)
        if (station) load[station] += 1
      }
      const planned = Number(current?.planned ?? 0) || (running ? 0 : files.length)
      const done = files.length
      // Rounded down until every file is done: 2742 / 2750 is 99 %, not 100 %
      // (also for a stopped or interrupted batch).
      const percent = planned > 0
        ? (!running && (done >= planned || current?.status === 'completed' || current?.status === 'review') ? 100 : Math.min(99, Math.floor((done / planned) * 100)))
        : (current && !running ? 100 : 0)
      // Ring: progress by data volume, including in-flight files' estimated
      // share; batches from before 0.8.1 have no byte counts and use files.
      const plannedBytes = Number(current?.plannedBytes ?? 0)
      const inflightBytes = running ? inflight.reduce((sum, state) => sum + (Number(state.bytes) || 0) * Math.min(1, Number(state.fraction) || 0), 0) : 0
      // Finished batches: all of it; stopped / failed ones: what was done.
      const processedBytes = running ? Number(current?.doneBytes ?? 0) + inflightBytes
        : (current?.status === 'completed' || current?.status === 'review' ? plannedBytes : Number(current?.doneBytes ?? 0))
      const bytePercent = plannedBytes > 0
        ? (running ? Math.min(99, Math.floor((processedBytes / plannedBytes) * 100)) : (current?.status === 'completed' || current?.status === 'review' ? 100 : Math.min(99, Math.floor((Number(current?.doneBytes ?? 0) / plannedBytes) * 100))))
        : percent
      const fmtBytes = (bytes) => bytes >= 1024 ** 3 ? `${(bytes / 1024 ** 3).toFixed(2)} GB` : bytes >= 1024 ** 2 ? `${(bytes / 1024 ** 2).toFixed(1)} MB` : `${Math.max(0, Math.round(bytes / 1024))} KB`
      // Running time over every run of the batch: a continued batch goes on
      // from the time it had (priorMs), counted from when this run began.
      const startedMs = Date.parse(current?.resumedAt ?? current?.startedAt ?? '') || 0
      const priorMs = Number(current?.priorMs) || 0
      const stoppedMs = () => {
        const recorded = Number(current?.durationMs)
        if (recorded > 0) return recorded
        // Cut off without a recorded duration: up to its last sign of life.
        const last = Date.parse(current?.heartbeatAt ?? current?.finishedAt ?? '')
        return priorMs + (startedMs && last > startedMs ? last - startedMs : 0)
      }
      const elapsed = running ? priorMs + (now - startedMs) : stoppedMs()
      const rate = elapsed > 0 ? (done / (elapsed / 60000)) : 0
      const counts = { clean: 0, review: 0, failed: 0, cancelled: 0 }
      for (const file of files) counts[file.status] = (counts[file.status] ?? 0) + 1
      // Station states. While files are still in the loop (识别 → 核验 →
      // 盲审 → 复判修正), the loop stations are never shown as done: a file
      // in 复判修正 goes back through 规则核验 and 盲审.
      const stationStates = Object.fromEntries(STATIONS.map((id) => [id, 'idle']))
      const stationNotes = {}
      const blindStats = totals.blind ?? null
      // A batch shows the verifier it ran with; with no batch, the configured one.
      const verifierName = current?.config ? String(current.config.verifyModel ?? '') : String(config?.verifyModel ?? '')
      const detectorName = current?.config?.model ?? config?.model ?? ''
      const withheld = current?.withheld === true
      if (current) {
        if (running) {
          const active = new Set(inflight.map(stationOf).filter(Boolean))
          const loopBusy = [...active].some((id) => LOOP_STATIONS.has(id))
          const lastActive = Math.max(-1, ...[...active].map((id) => STATIONS.indexOf(id)))
          STATIONS.forEach((id, index) => {
            if (active.has(id)) stationStates[id] = 'active'
            else if (index < lastActive && !(loopBusy && LOOP_STATIONS.has(id))) stationStates[id] = 'done'
            else if (loopBusy && LOOP_STATIONS.has(id) && index < lastActive) { stationStates[id] = 'idle'; stationNotes[id] = { load: t('ws.loopWait') } }
          })
          stationStates.review = 'idle'
          if (!active.has('assess')) stationStates.assess = 'idle'
          stationStates.deliver = 'idle'
        } else {
          for (const id of STATIONS) stationStates[id] = 'done'
          if (!(Number(current.config?.maxRounds ?? 1) > 1) || !files.some((file) => Number(file.rounds ?? 0) > 1)) {
            stationStates.repair = 'idle'
            stationNotes.repair = { load: t('ws.notNeeded') }
          }
          if (!current.config?.modelConfigured) {
            stationStates.blind = 'idle'
            stationNotes.blind = { load: t('ws.noModel') }
          }
          const ended = current.status === 'completed' || current.status === 'review'
          if (!ended) {
            for (const id of ['rescan', 'pack', 'review', 'assess', 'deliver']) stationStates[id] = 'idle'
            stationNotes.deliver = { load: t('ws.notDelivered') }
          } else if (reviewOpen > 0 || withheld) {
            stationStates.review = 'warn'
            stationNotes.review = { load: t('ws.reviewHeld', { count: reviewOpen }), loadTone: 'bad' }
            stationStates.deliver = 'idle'
            stationNotes.deliver = { load: t('ws.awaitReview'), loadTone: 'warn' }
          } else {
            stationNotes.review = { load: current.humanReview ? t('ws.reviewed') : t('ws.reviewNone') }
            stationNotes.deliver = { load: current.output ? t('ws.delivered') : t('ws.notDelivered') }
            if (!current.output) stationStates.deliver = 'idle'
          }
          // Effect assessment: red when A < 1 (delivery is not held for it).
          const assessment = current.assessment
          if (ended && assessment) {
            if (!assessment.datasets?.length) {
              stationStates.assess = 'done'
              stationNotes.assess = { load: t('ws.as.none') }
            } else {
              stationStates.assess = assessment.pass ? 'done' : 'warn'
              stationNotes.assess = {
                load: t('ws.as.line', { a: fmtA(assessment.a), mark: assessment.pass ? '✓' : '✗' }),
                loadTone: assessment.pass ? '' : 'bad',
                ...(withheld ? { sub: t('ws.as.draft'), subTone: 'warn' } : {}),
              }
            }
          } else if (ended) {
            stationStates.assess = 'idle'
            stationNotes.assess = { load: '—' }
          }
        }
      }
      // 独立盲审: which model, and whether it is independent.
      if (detectorName || verifierName) {
        const sameAsDetector = Boolean(verifierName) && verifierName === detectorName
        stationNotes.blind = {
          ...(stationNotes.blind ?? {}),
          sub: !verifierName ? t('ws.blindShared') : sameAsDetector ? t('ws.blindSame') : verifierName,
          subTone: !verifierName || sameAsDetector ? 'warn' : '',
          title: !verifierName ? t('ws.blindSharedHint') : sameAsDetector ? t('ws.blindSameHint', { model: verifierName }) : t('ws.blindHint', { model: verifierName }),
        }
      }
      if (blindStats && (blindStats.reported || blindStats.confirmed || blindStats.dismissed) && !(running && stationStates.blind === 'active')) {
        stationNotes.blind = { ...(stationNotes.blind ?? {}), load: t('ws.blindStats', { confirmed: blindStats.confirmed ?? 0, dismissed: blindStats.dismissed ?? 0, disputed: blindStats.disputed ?? 0 }), loadTone: blindStats.disputed ? 'warn' : '' }
      }
      stationNotes.discover = { ...(stationNotes.discover ?? {}), title: detectorName ? t('ws.modelOf', { model: detectorName }) : undefined }
      stationNotes.repair = { ...(stationNotes.repair ?? {}), title: detectorName ? t('ws.modelOf', { model: detectorName }) : undefined }
      // Requests waiting for a model slot, per station.
      if (running && current?.stageRequests) {
        const waiting = { discover: 0, blind: 0, repair: 0 }
        for (const [stage, counts] of Object.entries(current.stageRequests)) {
          const id = stage === '识别·替换' ? 'discover' : stage === '盲审' ? 'blind' : stage === '复判修正' ? 'repair' : null
          if (id) waiting[id] += Number(counts?.queued ?? 0)
        }
        for (const [id, count] of Object.entries(waiting)) if (count > 0) stationNotes[id] = { ...(stationNotes[id] ?? {}), queue: count }
      }
      // Files in the loop by round, for the loop label.
      const roundCounts = new Map()
      for (const state of inflight) {
        if (!LOOP_STATIONS.has(stationOf(state))) continue
        const round = Math.max(1, Number(state.round ?? 1))
        roundCounts.set(round, (roundCounts.get(round) ?? 0) + 1)
      }
      const rounds = [...roundCounts].sort((a, b) => a[0] - b[0])
      const dicomCount = Number(totals.dicom ?? 0)
      const dicomActive = running && inflight.some((state) => stationOf(state) === 'dicom')
      const dicomBypass = {
        state: dicomActive ? 'active' : dicomCount ? 'done' : 'idle',
        label: dicomActive ? t('ws.dicomActive') : dicomCount ? t('ws.dicomDone', { count: dicomCount }) : t('ws.dicomIdle'),
      }
      const byType = Object.entries(totals.byType ?? {}).sort((a, b) => b[1] - a[1])
      const maxType = Math.max(1, ...byType.map(([, value]) => value))
      const sumType = Math.max(1, byType.reduce((sum, [, value]) => sum + value, 0))
      const lineStatus = !current ? 'idle' : current.status
      const inflightSet = new Set(inflight.map((state) => state.file))

      // Throughput over time (files/min), from each file's completion time.
      const finishedAt = files.map((file) => Number(file.doneMs)).filter((value) => Number.isFinite(value) && value >= 0).sort((x, y) => x - y)
      // Bins are at least 30 s wide: with concurrent workers files finish in
      // bursts, and a 3-second bin would turn one burst into a fake peak.
      const span = Math.max(elapsed, finishedAt[finishedAt.length - 1] ?? 0, 1)
      const binMs = Math.max(span / 40, 30000)
      const BINS = Math.max(1, Math.ceil(span / binMs))
      const bins = new Array(BINS).fill(0)
      for (const at of finishedAt) bins[Math.min(BINS - 1, Math.floor(at / binMs))] += 1
      // The last bin may be partial; rate it over the time it actually covers.
      const series = bins.map((count, index) => count / (Math.max(1000, Math.min(binMs, span - index * binMs)) / 60000))
      const recentRate = running && finishedAt.length > 0
        ? finishedAt.filter((at) => at >= elapsed - 120000).length / (Math.min(elapsed, 120000) / 60000)
        : rate
      const remaining = Math.max(0, planned - done)
      // ETA from data volume when known (file sizes vary a lot), else files.
      const etaMs = !running ? null
        : plannedBytes > 0 && processedBytes > 0 && elapsed > 5000
          ? ((plannedBytes - processedBytes) / (processedBytes / elapsed))
          : (done > 0 && recentRate > 0 ? (remaining / recentRate) * 60000 : null)
      const spark = () => {
        const W = 260
        const H = 44
        const has = finishedAt.length > 1
        const max = Math.max(1, ...series)
        const pts = has
          ? series.map((value, index) => `${((index + 0.5) / BINS) * W},${H - 3 - (value / max) * (H - 8)}`)
          : [`0,${H - 3}`, `${W},${H - 3}`]
        const avgY = H - 3 - (rate / max) * (H - 8)
        // Short labels that fit the narrow column; units and details in the tooltip.
        const peakRate = BINS > 1 && has ? Math.max(...series) : null
        const sparkTip = has ? t('ws.spark.tip', { avg: rate.toFixed(1), secs: rate > 0 ? (60 / rate).toFixed(1) : '—', peak: peakRate === null ? '—' : peakRate.toFixed(1) }) : ''
        return h('div', { className: 'ws-spark', title: sparkTip },
          h('div', { className: 'ws-spark-head' },
            h('span', {}, t('ws.spark.title')),
            h('b', { className: 'ma-mono', title: running ? t('ws.spark.nowHint') : '' }, has ? `${running ? `${t('ws.spark.nowShort')} ` : ''}${(running ? recentRate : rate).toFixed(1)}` : '—')),
          h('svg', { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'none' },
            [1, 2, 3].map((index) => h('path', { key: index, className: 'ws-spark-grid', d: `M0 ${(H / 4) * index}H${W}` })),
            has ? h('path', { className: 'ws-spark-area', d: `M0 ${H} L${pts.join(' L')} L${W} ${H} Z` }) : null,
            h('polyline', { className: 'ws-spark-line', points: pts.join(' ') }),
            has && rate > 0 ? h('path', { className: 'ws-spark-avg', d: `M0 ${avgY}H${W}` }) : null),
          has ? h('div', { className: 'ws-spark-foot' },
            h('span', {}, t('ws.spark.avgShort', { rate: rate.toFixed(1) })),
            peakRate !== null ? h('span', {}, t('ws.spark.peakShort', { rate: peakRate.toFixed(1) })) : null) : null)
      }

      // ── Render helpers ──
      const readout = (label, value, tone = '', title = '') => h('div', { className: `ws-readout${tone ? ` ws-tone-${tone}` : ''}`, title },
        h('span', {}, label), h('b', {}, value))

      // File queue: one cell per file; past CELL_CAP files each cell stands
      // for a group of consecutive files (finished, running, waiting), so the
      // whole batch fits without scrolling. A group's colour is its worst file.
      const CELL_CAP = 240
      const workpieces = () => {
        const seq = [
          ...files.map((file) => ({ key: file.relPath, status: file.status, title: `${file.relPath} · ${t(`file.${file.status}`)}` })),
          ...inflight.filter((state) => state.file).map((state) => ({ key: `r-${state.file}`, status: 'running', title: `${state.file} · ${state.step}` })),
        ]
        const total = Math.max(planned, seq.length)
        if (total <= CELL_CAP) {
          const cells = seq.map((item) => h('span', { key: item.key, className: `ws-piece ws-p-${item.status}`, title: item.title }))
          for (let index = seq.length; index < total; index += 1) cells.push(h('span', { key: `p-${index}`, className: 'ws-piece' }))
          return cells
        }
        const size = Math.ceil(total / CELL_CAP)
        const rank = ['failed', 'cancelled', 'review', 'running', 'clean']
        const cells = []
        for (let start = 0; start < total; start += size) {
          const end = Math.min(total, start + size)
          const counts = {}
          for (let index = start; index < Math.min(end, seq.length); index += 1) counts[seq[index].status] = (counts[seq[index].status] ?? 0) + 1
          const waiting = end - start - Object.values(counts).reduce((sum, n) => sum + n, 0)
          // Failed shows whenever present; otherwise the most common status,
          // so a few review files do not paint the whole strip orange.
          const major = Object.entries(counts).sort((a, b) => b[1] - a[1] || rank.indexOf(a[0]) - rank.indexOf(b[0]))[0]?.[0] ?? null
          const worst = counts.failed ? 'failed' : counts.cancelled ? 'cancelled' : major
          const status = waiting > 0 && worst && worst !== 'failed' ? 'running' : worst
          const parts = Object.entries(counts).map(([key, n]) => `${t(`file.${key}`)} ${n}`)
          if (waiting > 0) parts.push(`${t('ws.queue.waiting')} ${waiting}`)
          cells.push(h('span', {
            key: `g-${start}`, className: `ws-piece${status ? ` ws-p-${status}` : ''}`,
            title: `${t('ws.queue.group', { from: start + 1, to: end })}\n${parts.join(' · ')}`,
          }))
        }
        return cells
      }

      const drawerBody = () => {
        if (!current) return h('p', { className: 'ma-empty' }, t('ws.noRun'))
        if (drawer === 'parts') {
          const rows = [
            ...inflight.filter((state) => state.file).map((state) => ({ relPath: state.file, status: 'running', step: state, entities: null, rounds: state.round })),
            ...files,
          ]
          return rows.length === 0
            ? h('p', { className: 'ma-empty' }, t('detail.noFiles'))
            : h('table', { className: 'ma-table ws-table' },
              h('thead', {}, h('tr', {},
                h('th', {}, t('runs.file')), h('th', {}, t('ws.station')), h('th', {}, t('runs.status')),
                h('th', {}, t('ws.col.replaced')), h('th', {}, t('runs.rounds')))),
              h('tbody', {}, rows.map((file) => h('tr', {
                key: file.relPath,
                className: adviceRunId && Array.isArray(compareByRun[adviceRunId]) && file.status !== 'running' ? 'ma-click' : '',
                title: adviceRunId && Array.isArray(compareByRun[adviceRunId]) ? t('ws.cmp.rowHint') : '',
                onClick: () => { if (adviceRunId && Array.isArray(compareByRun[adviceRunId]) && file.status !== 'running') openCompare({ relPath: file.relPath }) },
              },
                h('td', { className: 'ma-mono', title: file.relPath }, file.relPath),
                h('td', {}, file.step ? `${t(`ws.st.${stationOf(file.step) ?? 'read'}`)}` : t('ws.st.pack')),
                h('td', {}, h('span', { className: file.status === 'running' ? 'ma-chip ma-running' : statusClass(file.status) }, t(`file.${file.status}`))),
                h('td', {}, file.entities === null ? '…' : String(fileEntities(file))),
                h('td', {}, String(file.rounds ?? 0))))))
        }
        if (drawer === 'log') {
          return log.length === 0
            ? h('p', { className: 'ma-empty' }, t('ws.logEmpty'))
            : h('div', { className: 'ws-log' }, log.map((line, index) => h('div', { key: index, className: `ws-log-line ws-l-${line.kind}` },
              h('span', { className: 'ws-log-time' }, line.stamp), h('span', { className: 'ws-log-text', title: line.text }, line.text))))
        }
        if (drawer === 'calls') {
          const entries = callLog.id === current.id ? callLog.entries : []
          if (entries.length === 0) {
            return h('p', { className: 'ma-empty' }, current.config?.modelConfigured === false ? t('ws.calls.noModel') : t('ws.calls.empty'))
          }
          const ok = entries.filter((entry) => entry.result === 'ok')
          const avg = ok.length ? ok.reduce((sum, entry) => sum + entry.ms, 0) / ok.length : 0
          const sorted = ok.map((entry) => entry.ms).sort((a, b) => a - b)
          const p95 = sorted.length ? sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95))] : 0
          const timeouts = entries.filter((entry) => entry.result === 'timeout').length
          const failed = entries.filter((entry) => !['ok', 'timeout', 'cancelled', 'cached'].includes(entry.result)).length
          const replayed = entries.filter((entry) => entry.result === 'cached').length
          const tokens = entries.reduce((sum, entry) => sum + (entry.tokens || 0), 0)
          const callFit = fitSpeed(fitSums(entries))
          const secs = (ms) => `${(ms / 1000).toFixed(1)} s`
          const focusIndex = callFocus ? entries.findIndex((entry) => entry.seq === callFocus) : -1
          const shown = focusIndex >= 0
            ? entries.slice(Math.max(0, focusIndex - 250), focusIndex + 250)
            : entries.slice(-500)
          // Duration strip: one bar per call (or per bucket of calls), height =
          // duration, colour = worst outcome; click jumps to the rows.
          const BARS = Math.min(entries.length, 400)
          const per = entries.length / BARS
          const maxMs = Math.max(1, ...entries.map((entry) => entry.ms))
          const rank = { cached: -1, ok: 0, cancelled: 1, 'bad-json': 2, timeout: 3 }
          const bars = Array.from({ length: BARS }, (_, index) => {
            const group = entries.slice(Math.floor(index * per), Math.max(Math.floor(index * per) + 1, Math.floor((index + 1) * per)))
            let worst = group[0]
            for (const entry of group) if ((rank[entry.result] ?? 4) > (rank[worst.result] ?? 4) || (entry.result === worst.result && entry.ms > worst.ms)) worst = entry
            return { seq: worst.seq, ms: Math.max(...group.map((entry) => entry.ms)), result: worst.result, at: group[0].at }
          })
          const strip = h('div', { className: 'ws-strip' },
            h('svg', { viewBox: `0 0 ${BARS} 40`, preserveAspectRatio: 'none', role: 'img', 'aria-label': t('ws.calls.strip') },
              bars.map((bar, index) => h('rect', {
                key: index, x: index + 0.12, width: 0.76, y: 40 - Math.max(1.5, (bar.ms / maxMs) * 38), height: Math.max(1.5, (bar.ms / maxMs) * 38),
                className: `ws-bar-${bar.result === 'ok' ? 'ok' : (bar.result === 'cancelled' || bar.result === 'cached') ? 'cancel' : bar.result === 'timeout' ? 'timeout' : 'bad'}${bar.seq === callFocus ? ' ws-bar-focus' : ''}`,
                onClick: () => { followLog.current = false; setLogPinned(true); setCallFocus(bar.seq) },
              }, h('title', {}, `${hhmmss(new Date(bar.at))} · ${secs(bar.ms)} · ${callResultLabel(t, bar.result)}`)))),
            h('div', { className: 'ws-strip-axis' }, h('span', {}, hhmmss(new Date(entries[0].at))), h('span', {}, `max ${secs(maxMs)}`), h('span', {}, hhmmss(new Date(entries[entries.length - 1].at)))))
          return h(React.Fragment, {},
            h('div', { className: 'ws-calls-top' },
            strip,
            h('div', { className: 'ws-calls-sum' },
              h('span', {}, t('ws.calls.count', { count: entries.length })),
              h('span', {}, `${t('ws.calls.avg')} ${secs(avg)}`),
              h('span', {}, `P95 ${secs(p95)}`),
              h('span', {}, `Token ${compact(tokens)}`),
              callFit.n > 0 ? h('span', { title: callFit.gen === null ? t('ws.m.fitFew', { n: callFit.n }) : t('ws.m.fitHint', { n: callFit.n }) }, t('ws.calls.fit', { gen: fmtSpeed(callFit.gen), prompt: fmtSpeed(callFit.prompt) })) : null,
              h('span', { className: timeouts ? 'ws-c-bad' : '' }, `${t('ws.calls.timeout')} ${timeouts}`),
              h('span', { className: failed ? 'ws-c-bad' : '' }, `${t('ws.calls.failed')} ${failed}`),
              replayed ? h('span', {}, `${t('ws.calls.r.cached')} ${replayed}`) : null,
              (() => { const retries = entries.reduce((sum, entry) => sum + Math.max(0, (entry.attempts ?? 1) - 1), 0); return retries ? h('span', { title: t('ws.calls.retrySumHint') }, `${t('ws.calls.retries')} ${retries}`) : null })(),
              (() => { const dropped = entries.reduce((sum, entry) => sum + (entry.dropped ?? 0), 0); return dropped ? h('span', { title: t('ws.calls.dropSumHint') }, `${t('ws.calls.dropped')} ${dropped}`) : null })(),
              entries.length > shown.length ? h('span', {}, focusIndex >= 0 ? t('ws.calls.window', { count: shown.length }) : t('ws.calls.latest', { count: shown.length })) : null)),
            h('table', { className: 'ma-table ws-table ws-calls' },
              h('thead', {}, h('tr', {},
                h('th', {}, t('runs.time')), h('th', {}, t('runs.file')), h('th', {}, t('ws.station')), h('th', {}, t('runs.rounds')),
                h('th', {}, t('ws.calls.segments')), h('th', {}, t('ws.calls.ms')), h('th', {}, 'Token'), h('th', {}, t('ws.calls.io')), h('th', {}, t('runs.status')))),
              h('tbody', {}, shown.map((entry) => h('tr', { key: entry.seq, id: `ws-call-${entry.seq}`, className: `${entry.ms > p95 * 1.5 && entry.ms > 5000 ? 'ws-slow' : ''}${entry.seq === callFocus ? ' ws-focus' : ''}` },
                h('td', { className: 'ma-mono' }, hhmmss(new Date(entry.at))),
                h('td', { className: 'ma-mono', title: entry.file }, entry.file),
                h('td', {}, entry.stage),
                h('td', {}, `R${entry.round}`),
                h('td', {}, String(entry.segments)),
                h('td', { className: 'ma-mono' }, secs(entry.ms)),
                h('td', { className: 'ma-mono' }, entry.tokens ? compact(entry.tokens) : '—'),
                h('td', { className: 'ma-mono' }, entry.out ? `${compact(entry.in || 0)} / ${entry.out}` : '—'),
                h('td', {}, callStatusChip(t, entry)))))))
        }
        if (drawer === 'cross') {
          const list = crossData.id === current?.id ? crossData.entries : undefined
          if (list === undefined) return h('p', { className: 'ma-empty' }, t('detail.loading'))
          if (list === null) return h('p', { className: 'ma-empty' }, t('ws.xt.none'))
          const OUTCOMES = ['confirmed', 'dismissed', 'disputed', 'unjudged', 'unlocated', 'filtered', 'pending']
          const counts = Object.fromEntries(OUTCOMES.map((key) => [key, list.filter((entry) => entry.outcome === key).length]))
          const shown = crossFilter === 'all' ? list : list.filter((entry) => entry.outcome === crossFilter)
          // Where the shown findings concentrate, by identifier type.
          const byType = new Map()
          for (const entry of shown) byType.set(entry.type, (byType.get(entry.type) ?? 0) + 1)
          const types = [...byType].sort((a, b) => b[1] - a[1]).slice(0, 6)
          const verdictLabel = (entry) => (entry.verdict === 'verifier' ? t('ws.xt.vVerifier') : entry.verdict === 'detector' ? t('ws.xt.vDetector') : entry.verdict === 'pending' ? t('ws.xt.vPending') : '—')
          const outcomeLabel = (key) => t(key === 'pending' ? 'ws.x.inflight' : `ws.x.${key}`)
          return h('div', { className: 'ws-xt' },
            current?.totals?.blind?.items !== undefined
              ? h('div', { className: 'ma-hint' }, `${t('ws.x.callsLine', { calls: current.totals.blind.calls ?? 0, flagged: current.totals.blind.flaggedCalls ?? 0 })} · ${t('ws.x.items')} ${current.totals.blind.items}`)
              : null,
            h('div', { className: 'ws-xt-bar' },
              ['all', ...OUTCOMES].filter((key) => key === 'all' || counts[key] > 0 || !['pending', 'unlocated', 'filtered'].includes(key)).map((key) => h('button', {
                key, type: 'button', className: `ws-cmp-filter${crossFilter === key ? ' ws-on' : ''}`, onClick: () => setCrossFilter(key),
              }, key === 'all' ? null : h('i', { className: `ws-xt-dot ws-x-${key}` }), key === 'all' ? t('ws.xt.all') : outcomeLabel(key), h('i', {}, String(key === 'all' ? list.length : counts[key])))),
              types.length ? h('span', { className: 'ma-hint ws-xt-types' }, `${t('ws.xt.byType')}：${types.map(([type, count]) => `${type} ${count}`).join(' · ')}`) : null),
            shown.length === 0
              ? h('p', { className: 'ma-empty' }, t('ws.xt.empty'))
              : h('table', { className: 'ma-table ws-table ws-xt-table' },
                h('thead', {}, h('tr', {},
                  h('th', {}, t('runs.rounds')), h('th', {}, t('ws.xt.where')), h('th', {}, t('ws.xt.type')), h('th', {}, t('ws.xt.text')),
                  h('th', {}, t('ws.xt.reason')), h('th', {}, t('ws.xt.judge')), h('th', {}, t('ws.xt.outcome')), h('th', {}, t('ws.xt.verdict')))),
                h('tbody', {}, shown.slice(0, 2000).map((entry) => h('tr', { key: entry.n },
                  h('td', {}, `R${entry.round}`),
                  h('td', { className: 'ws-xt-where', title: `${entry.file}${entry.field ? ` · ${entry.field}` : ''}` },
                    adviceRunId
                      ? h('button', { type: 'button', className: 'ma-link', onClick: () => openCompare({ relPath: entry.file }) }, baseName(entry.file))
                      : h('span', {}, baseName(entry.file)),
                    entry.field ? h('small', {}, entry.field) : null),
                  h('td', {}, entry.type),
                  h('td', { className: 'ws-xt-ctx' }, entry.before, h('mark', {}, entry.text), entry.after),
                  h('td', { className: 'ws-xt-reason' }, entry.reason || '—'),
                  h('td', { className: 'ws-xt-reason' }, entry.judge || '—'),
                  h('td', {}, h('span', { className: `ws-xt-chip ws-xt-${entry.outcome}` }, outcomeLabel(entry.outcome))),
                  h('td', {}, entry.outcome === 'filtered' ? '—' : entry.reviewId && entry.verdict === 'pending' && adviceRunId
                    ? h('button', { type: 'button', className: 'ma-link', onClick: () => openCompare({ relPath: entry.file }) }, `${verdictLabel(entry)} →`)
                    : verdictLabel(entry)))))),
            shown.length > 2000 ? h('p', { className: 'ma-hint' }, t('ws.xt.more', { n: shown.length })) : null)
        }
        if (drawer === 'advice') return advicePanel()
        if (drawer === 'warn') {
          const warnings = current.warnings ?? []
          return warnings.length === 0
            ? h('p', { className: 'ma-empty' }, t('ws.noWarn'))
            : h('ul', { className: 'ws-warn' }, warnings.map((text, index) => h('li', { key: index }, text)))
        }
        return running
          ? h('p', { className: 'ma-empty' }, t('detail.noReport'))
          : (reportText
            ? h('div', { className: 'ws-report' },
              h(MarkdownView, { text: reportText, outline: true }))
            : h('p', { className: 'ma-empty' }, t('detail.loading')))
      }

      const modelName = config ? (config.model || t('ws.rulesOnly')) : '—'

      const sourceLabel = (source) => {
        const label = t(`ws.src.${source.kind}`)
        if (!source.sessionId) return h('span', { className: 'ws-src' }, label)
        return h('button', {
          type: 'button', className: 'ws-src ws-src-link', title: source.sessionId,
          onClick: () => {
            try { services.ctx.get('uiWorkspace').openSession(source.sessionId) } catch (cause) { setError(message(cause)) }
          },
        }, `${label} ↗`)
      }

      // `pick` narrows the items (e.g. only those the model suggests removing).
      async function bulkReview(action, files = reviewData?.files ?? [], pick = null, bySuggestion = false, confirmed = false) {
        const chosen = files.flatMap((file) => file.items)
          .filter((item) => !item.decision && isImageLike(item.code) && !BATCH_CODES.has(item.code) && (action === 'accept' || item.code === 'opaque') && (!pick || pick(item)))
        const ids = chosen.map((item) => item.id)
        if (ids.length === 0) return
        const risky = action === 'accept' ? chosen.filter(keepNeedsConfirm).length : 0
        if (risky > 0 && !confirmed) { setKeepConfirm({ n: risky, total: ids.length, go: () => bulkReview(action, files, pick, bySuggestion, true) }); return }
        setReviewBusy('bulk')
        setReviewNote(null)
        try {
          const result = await call('reviewBulk', { runId: adviceRunId, itemIds: ids, action, bySuggestion })
          await loadReview(adviceRunId)
          setCompareFiles({})
          // The open file was dropped from the cache with the rest: fetch it again.
          if (typeof compareSel === 'number') await loadCompareFile(adviceRunId, compareSel, true)
          if (result.completed) {
            forgetReport(adviceRunId)
            setDetail(null)
            setReviewNote({ ok: true, text: t('ws.rv.allDone') })
            await refreshRuns()
          } else {
            setReviewNote({ ok: true, text: t('ws.rv.bulkDone', { count: result.decided }) })
          }
        } catch (cause) {
          setReviewNote({ ok: false, text: message(cause) })
        } finally {
          setReviewBusy(null)
        }
      }

      // One decision for every open mangled value of this field in the batch.
      async function decideField(field, action, type = null, code = null) {
        if (action === 'replace' && anyRunning) { setReviewNote({ ok: false, text: t('ws.rv.runningHint') }); return }
        setReviewBusy('field')
        setReviewNote({ ok: true, text: t('ws.rv.fieldStarting', { field }) })
        holdOpenItems()
        // The host works item by item: show how far it got, once a second.
        const runId = adviceRunId
        const started = Date.now()
        const stopped = { value: false }
        const poll = setInterval(async () => {
          try {
            const job = await call('reviewFieldProgress', { runId })
            if (stopped.value || !job || job.state !== 'running' || job.startedAt < started - 5000) return
            const elapsed = (Date.now() - job.startedAt) / 1000
            const left = job.done > 0 ? Math.round((elapsed / job.done) * (job.total - job.done)) : null
            setReviewNote({ ok: true, text: t('ws.rv.fieldProgress', { field, done: job.done, total: job.total, left: left === null ? '—' : left >= 90 ? t('ws.rv.leftMin', { n: Math.ceil(left / 60) }) : t('ws.rv.leftSec', { n: left }) }) })
          } catch { /* next tick */ }
        }, 1000)
        try {
          const result = await call('reviewField', { runId: adviceRunId, field, action, type, ...(code ? { code } : {}) })
          clearInterval(poll)
          stopped.value = true
          setReviewNote({ ok: !result.failed?.length, text: result.failed?.length
            ? t('ws.rv.fieldPartly', { field, n: result.decided, failed: result.failed.length, first: result.failed[0].error })
            : t('ws.rv.fieldDone', { field, n: result.decided }) })
          if (action === 'allow' && result.texts?.length) await allowLater(result.texts)
          await loadReview(adviceRunId)
          setCompareFiles({})
          if (typeof compareSel === 'number') await loadCompareFile(adviceRunId, compareSel, true)
          if (result.completed) { forgetReport(adviceRunId); setDetail(null); await refreshRuns() }
        } catch (cause) {
          clearInterval(poll)
          stopped.value = true
          setReviewNote({ ok: false, text: message(cause) })
        } finally {
          clearInterval(poll)
          setReviewBusy(null)
        }
      }

      const codeLabel = (item) => (t(`ws.rv.code.${item.code}`) === `ws.rv.code.${item.code}` ? item.code : t(`ws.rv.code.${item.code}`))
      // A pseudonym right before or after the item's text in its context: the
      // text is the rest of that value (split by markup) and can be merged in.
      const PSEUDO_EDGE_END = new RegExp(`(?:化名|患者|医生|证件|电话|邮箱|地址|病历|住院|就诊|社保|银行卡|医院)-[0-9A-F]{6}$`)
      const PSEUDO_EDGE_START = new RegExp(`^(?:化名|患者|医生|证件|电话|邮箱|地址|病历|住院|就诊|社保|银行卡|医院)-[0-9A-F]{6}(?![0-9A-Za-z])`)
      // An identifier cut into pieces (original text glued to a pseudonym,
      // e.g. "浙江省杭州市地址-7073B6区河上镇紫东村"): the whole run, as the host
      // computes it (lib/service.js spanEdits), or null when there is none.
      const SPAN_DELIM = /[\s，,。.；;、：:（）()[\]【】<>《》"“”'‘’|/\\!！?？]/
      const SPAN_PSEUDO = /(?:化名|患者|医生|证件|电话|邮箱|地址|病历|住院|就诊|社保|银行卡|医院)-[0-9A-F]{6}(?![0-9A-Za-z])/g
      const spanOf = (item) => {
        if (!item.text) return null
        const before = String(item.before ?? '').replace(/^…/, '')
        const value = `${before}${item.text}${String(item.after ?? '').replace(/…$/, '')}`
        const at = before.length
        const spans = [...value.matchAll(SPAN_PSEUDO)].map((m) => ({ start: m.index, end: m.index + m[0].length }))
        let start = at
        for (let left = spans.find((span) => span.end === start); left; left = spans.find((span) => span.end === start)) start = left.start
        if (start < at) {
          while (start > 0 && !SPAN_DELIM.test(value[start - 1]) && at + item.text.length - start < 80) {
            const glued = spans.find((span) => span.end === start)
            start = glued ? glued.start : start - 1
          }
        }
        let end = at + item.text.length
        while (end < value.length && !SPAN_DELIM.test(value[end]) && end - start < 80) end += 1
        const cut = spans.find((span) => end > span.start && end < span.end)
        if (cut) end = end - start < 80 ? cut.end : cut.start
        return spans.some((span) => span.start >= start && span.end <= end) ? value.slice(start, end) : null
      }
      const neighbour = (item) => (item.text ? (String(item.before ?? '').match(PSEUDO_EDGE_END)?.[0] ?? String(item.after ?? '').match(PSEUDO_EDGE_START)?.[0] ?? null) : null)
      // The decision buttons of one review item, or its recorded outcome.
      const reviewActions = (file, item) => (item.decision
        ? h('div', { className: 'ws-rv-result' }, item.decision.action === 'replace'
          ? (item.decision.already ? t('ws.rv.replacedAlready', { to: item.decision.replacement }) : t('ws.rv.replaced', { to: item.decision.replacement, count: item.decision.count }))
          : item.decision.action === 'span' ? (item.decision.with ? t('ws.rv.spanWith', { to: item.decision.replacement ?? '' }) : t('ws.rv.spanDone', { to: item.decision.replacement ?? '', count: item.decision.count }))
          : item.decision.action === 'absorb' ? t('ws.rv.absorbed', { count: item.decision.count })
          : item.decision.action === 'unglue' ? (item.decision.count ? t('ws.rv.unglued', { count: item.decision.count }) : t('ws.rv.ungluedWith'))
          : item.decision.action === 'whole' ? (item.decision.count ? t('ws.rv.wholeDone', { type: item.decision.type ?? '', count: item.decision.count }) : t('ws.rv.wholeWith', { type: item.decision.type ?? '' }))
          : item.decision.action === 'split' ? t('ws.rv.split', { removed: item.decision.removed?.length ?? 0, kept: item.decision.kept ?? 0 })
          : item.decision.action === 'remove' ? t('ws.rv.removed')
            : item.decision.action === 'info' ? t('ws.rv.infoOnly')
            : ACK_CODES.has(item.code) ? t('ws.rv.acked')
            : item.decision.action === 'allow' ? t('ws.rv.allowed') : t('ws.rv.accepted'))
        : ACK_CODES.has(item.code)
          ? h('div', { className: 'ma-actions' },
            h('button', { className: 'ma-btn ma-small ma-primary', disabled: reviewBusy !== null, title: t('ws.rv.ackHint'), onClick: () => decideReview(file, item, 'accept') }, reviewBusy === item.id ? t('save.saving') : t('ws.rv.ack')))
        : OPAQUE_REVIEW.has(item.code)
          ? h('div', { className: 'ma-actions' },
            item.code === 'opaque' && !(item.image && Number(item.count ?? 1) > 1)
              ? h('button', { className: 'ma-btn ma-small ma-primary', disabled: reviewBusy !== null || !file.editable, title: file.editable ? t('ws.rv.removeHint') : file.reason, onClick: () => decideReview(file, item, 'remove') }, reviewBusy === item.id ? t('save.saving') : t('ws.rv.remove'))
              : null,
            h('button', { className: 'ma-btn ma-small', disabled: reviewBusy !== null, title: t('ws.rv.keepHint'), onClick: () => decideReview(file, item, 'accept') }, item.image && Number(item.count ?? 1) > 1 ? t('ws.pv.keepAll') : t('ws.rv.keepOpaque')))
          : READ_REVIEW.has(item.code)
            // Long strings that cannot be read: keep, for one file or the whole field.
            ? h(ScopedActions, { file, item, busy: reviewBusy !== null, scope: openInField(reviewData, item), decide: decideReview, decideField, buttons: [
              { action: 'accept', label: t('ws.rv.keepOpaque'), title: t('ws.rv.keepReadHint') },
            ] })
          : (item.code === 'embedded' || item.code === 'partial') && !item.text
            ? h(MangledActions, { file, item, busy: reviewBusy !== null, decide: decideReview, decideField })
          : h(ScopedActions, { file, item, busy: reviewBusy !== null, scope: openInField(reviewData, item), decide: decideReview, decideField, buttons: [
            spanOf(item) && item.type ? {
              key: 'span', action: 'span', primary: true, disabled: !file.editable || anyRunning, extra: { type: item.type },
              title: !file.editable ? file.reason : anyRunning ? t('ws.rv.runningHint') : t('ws.rv.spanHint', { run: spanOf(item), type: item.type, label: { 姓名: '化名', 身份证号: '证件', 病历号: '病历', 住院号: '住院', 就诊号: '就诊', 社保号: '社保', 银行卡号: '银行卡' }[item.type] ?? item.type }),
              label: reviewBusy === item.id ? t('save.saving') : t('ws.rv.span', { type: item.type }),
            } : null,
            neighbour(item) ? {
              key: 'absorb', action: 'absorb', single: true, primary: !spanOf(item), disabled: !file.editable,
              title: !file.editable ? file.reason : t('ws.rv.absorbHint', { token: neighbour(item), text: item.text }),
              label: reviewBusy === item.id ? t('save.saving') : t('ws.rv.absorb', { token: neighbour(item) }),
            } : null,
            {
              // A replacement writes the mapping vault, which a running batch holds.
              action: 'replace', primary: !neighbour(item) && !spanOf(item), disabled: !file.editable || !item.text || anyRunning,
              title: !item.text ? t('ws.rv.noText') : !file.editable ? file.reason : anyRunning ? t('ws.rv.runningHint') : '',
              label: reviewBusy === item.id ? t('save.saving') : (item.replacement ? t('ws.rv.replaceWith', { to: item.replacement }) : t('ws.rv.replace')),
            },
            item.text ? { action: 'allow', disabled: anyRunning, title: t('ws.rv.allowHint'), label: t('ws.rv.allow') } : null,
            { action: 'accept', title: t('ws.rv.acceptHint'), label: t('ws.rv.accept') },
          ] }))
      // Stand-alone card: items the comparison table cannot show (no text,
      // no comparison for the file) and content that cannot be checked.
      const reviewCard = (file, item) => h('div', { key: item.id, id: `ws-rv-${item.id}`, className: `ws-rv-item${item.decision ? ' ws-rv-done' : ''}${focusReview === item.id ? ' ws-rv-focus' : ''}` },
        h('div', { className: 'ws-rv-meta' },
          h('span', { className: 'ws-rv-code' }, codeLabel(item)),
          item.type ? h('b', {}, item.type) : null,
          item.field ? h('span', { className: 'ma-mono' }, item.field) : null,
          visionChip(item)),
        item.text
          ? h('div', { className: 'ws-rv-ctx' }, item.before, h('mark', {}, item.text), item.after)
          : h('div', { className: 'ws-rv-ctx ws-rv-plain' }, item.detail),
        keepNeedsConfirm(item) && !item.decision ? h('div', { className: 'ws-rv-warn' }, t('ws.rv.unreadWarn')) : null,
        Array.isArray(item.paths) && item.paths.length ? pathList(item) : null,
        item.image && item.baseId ? h(OpaquePreview, { runId: adviceRunId, item, removed: item.decision?.action === 'remove', busy: reviewBusy !== null || !file.editable, onSplit: (removeIndexes) => decideReview(file, item, 'split', { removeIndexes }) }) : null,
        item.history?.length ? processBlock(item) : null,
        reviewActions(file, item))
      // The files (or folders) an item is about, folded; long lists in pages.
      const PATHS_SHOWN = 300
      const pathList = (item) => h('details', { className: 'ws-rv-paths' },
        h('summary', {}, t(item.code === 'skipped-field' ? 'ws.rv.pathsFiles' : 'ws.rv.paths', { n: item.paths.length })),
        h('ul', {}, item.paths.slice(0, PATHS_SHOWN).map((path, index) => h('li', { key: index, className: 'ma-mono' }, path))),
        item.paths.length > PATHS_SHOWN ? h('p', { className: 'ma-hint' }, t('ws.rv.pathsMore', { n: item.paths.length - PATHS_SHOWN })) : null)
      // The model's reading of an image under review: category and suggestion.
      const visionChip = (item) => (item.vision
        ? h('span', { className: `ws-vis ws-vis-${item.vision.error ? 'err' : item.vision.suggestion}`, title: item.vision.error ? item.vision.error : `${item.vision.reason ?? ''}${item.vision.ruleTypes?.length ? `\n${t('ws.vis.rules', { types: item.vision.ruleTypes.join('、') })}` : ''}` },
          item.vision.error ? t('ws.vis.failed') : `${t(`ws.vis.cat.${item.vision.category}`)} · ${t(`ws.vis.s.${item.vision.suggestion}`)}`)
        : null)
      // In the comparison: an image (or other unreadable content) under the
      // row of the record that embeds it, with its thumbnail and decision.
      const opaqueInline = (file, item) => h('div', { key: item.id, id: `ws-rv-${item.id}`, className: `ws-rv-inline ws-rv-inline-op${item.decision ? ' ws-rv-done' : ''}${focusReview === item.id ? ' ws-rv-focus' : ''}` },
        h('div', { className: 'ws-rv-op-meta' },
          h('span', { className: 'ws-rv-code ws-rv-code-op' }, codeLabel(item)),
          item.kind ? h('span', { className: 'ws-rv-op-kind' }, item.kind) : null,
          item.field ? h('span', { className: 'ma-mono' }, item.field) : null,
          visionChip(item)),
        item.image && item.baseId ? h(OpaquePreview, { runId: adviceRunId, item, removed: item.decision?.action === 'remove', busy: reviewBusy !== null || !file.editable, onSplit: (removeIndexes) => decideReview(file, item, 'split', { removeIndexes }) })
          : !item.baseId && (item.code === 'unreadable' || item.code === 'opaque-token') ? h('div', { className: 'ws-pv-note' }, item.detail)
            : h('div', { className: 'ws-pv-note' }, item.detail, keepNeedsConfirm(item) && !item.decision ? h('div', { className: 'ws-rv-warn' }, t('ws.rv.unreadWarn')) : null),
        reviewActions(file, item))
      // Both models' opinions, round by round (cross-checked items).
      const OUTCOME = { dismissed: 'ws.op.dismissed', disputed: 'ws.op.disputed', confirmed: 'ws.op.confirmed', unjudged: 'ws.op.unjudged', unlocated: 'ws.op.unlocated' }
      const REJUDGED = new Set(['dismissed', 'disputed', 'confirmed'])
      const outcomeText = (row) => (row.outcome === 'format' ? t('ws.op.format', { why: row.format || '—' })
        : OUTCOME[row.outcome] ? t(OUTCOME[row.outcome]) : row.outcome)
      // How an open item got here, in one look for every kind: the models'
      // rounds when there were any, otherwise the reason the check gave.
      // detailShown: the reason is already the item's main text.
      // The same table for every open item: identification, verification,
      // outcome. Items the models argued over show their rounds; for the
      // others the step that sent them here is one row (`step` names it,
      // `span` fills both model columns when the step was the program's).
      const stepsOf = (item) => {
        if (item.history?.length) return { rows: item.history, how: null }
        const mangled = item.code === 'embedded' || item.code === 'partial'
        const label = /^(\S+?)-[0-9A-F]+$/.exec(String(item.token ?? ''))?.[1] ?? null
        if (mangled) {
          // Who made the replacement, when the batch recorded it.
          const by = (item.by ?? []).map((source) => (t(`ws.op.by.${source}`) === `ws.op.by.${source}` ? source : t(`ws.op.by.${source}`))).join('、')
          return {
            rows: [{
              round: item.round ?? null, lastRound: item.lastRound ?? null, legacy: Boolean(item.round && !item.lastRound),
              detector: `${item.token && label ? t('ws.op.mangledToken', { label, token: item.token }) : t('ws.op.mangledValue')}${by ? t('ws.op.byWrap', { by }) : ''}`,
              verifier: t('ws.op.verifierSawPseudo'),
              text: item.stale ? t('ws.op.staleOut') : t('ws.op.mangledOut'),
              tone: item.stale ? 'done' : 'disputed',
            }],
            how: null,
          }
        }
        return {
          rows: [{
            round: item.round ?? null, lastRound: item.lastRound ?? null, legacy: Boolean(item.round && !item.lastRound),
            // The item's line above already quotes the check's sentence.
            span: READ_REVIEW.has(item.code) && !item.text ? t('ws.op.readDid') : item.text ? item.detail : t('ws.op.checkDid', { check: codeLabel(item) }),
            text: t('ws.op.toPerson'), tone: 'disputed',
          }],
          how: null,
        }
      }
      const processBlock = (item) => (item.decision ? null : opinions(item))
      const opinions = (item) => {
        const { rows, how } = stepsOf(item)
        return h('div', { className: 'ws-op' },
          h('div', { className: 'ws-op-h' },
            h('span', {}, t(rows.some((row) => REJUDGED.has(row.outcome)) ? 'ws.op.detector' : 'ws.op.detectorFirst'), h('em', { className: 'ma-mono' }, item.models?.detect || '—')),
            h('span', {}, t('ws.op.verifier'), h('em', { className: 'ma-mono' }, item.models?.verify || '—')),
            h('span', {}, t('ws.op.outcome'))),
          rows.map((row, index) => h('div', { key: index, className: 'ws-op-row' },
            h('b', {
              className: 'ws-op-round',
              title: !row.round ? t('ws.op.roundUnknown') : row.legacy ? t('ws.op.roundLastHint', { n: row.round }) : row.lastRound > row.round ? t('ws.op.roundSpanHint', { from: row.round, to: row.lastRound }) : row.lastRound ? t('ws.op.roundOnceHint', { n: row.round }) : '',
            }, !row.round ? '—' : row.lastRound > row.round ? t('ws.op.roundSpan', { from: row.round, to: row.lastRound }) : t('ws.op.round', { n: row.round })),
            row.span !== undefined
              ? h('span', { className: 'ws-op-span' }, row.span || '—')
              : [h('span', { key: 'd', className: 'ws-op-d' }, row.detector || '—'), h('span', { key: 'v', className: 'ws-op-v' }, row.verifier || '—')],
            h('span', { className: `ws-op-out ws-op-out-${row.tone ?? row.outcome}` }, row.text ?? outcomeText(row)))),
          how ? h('b', { className: 'ws-op-how' }, how) : null)
      }
      // In the comparison: one line per item right under the row holding it.
      const reviewInline = (file, item) => h('div', { key: item.id, id: `ws-rv-${item.id}`, className: `ws-rv-inline-wrap${focusReview === item.id ? ' ws-rv-focus-wrap' : ''}` },
        h('div', { className: `ws-rv-inline${item.decision ? ' ws-rv-done' : ''}${focusReview === item.id ? ' ws-rv-focus' : ''}` },
          h('span', { className: 'ws-rv-code' }, codeLabel(item)),
          item.type ? h('b', {}, item.type) : null,
          item.text ? h('mark', { className: 'ws-rv-text' }, item.text)
            : item.stale ? h('span', { className: 'ws-rv-why' }, t('ws.rv.staleValue'))
            : READ_REVIEW.has(item.code) || !MANGLED.has(item.code) ? h('span', { className: 'ws-rv-why' }, item.detail)
            : item.token ? h('span', { className: 'ws-rv-why' }, t('ws.rv.gluedToken', { token: item.token }), item.places > 1 ? h('em', { className: 'ws-rv-rows' }, t('ws.rv.rowsHere', { n: item.places })) : null)
              : h('span', { className: 'ws-rv-why' }, t('ws.rv.gluedValue'), item.places > 1 ? h('em', { className: 'ws-rv-rows' }, t('ws.rv.rowsHere', { n: item.places })) : null),
          h('span', { className: 'wd-sp' }),
          reviewActions(file, item)),
        processBlock(item))

      // About the whole file, not a value in it (structure check, read
      // error, a model call that failed): no row to stand under.
      const fileLevel = (item) => !item.text && !MANGLED.has(item.code) && !READ_REVIEW.has(item.code) && !item.segments?.length && !item.fields?.length

      // One file's review items: what needs a human judgement first, then the
      // content that cannot be checked (images …) folded into one bar.
      const isOpaque = (item) => isImageLike(item.code)
      // judgeShown / opaqueShown: only these items (the ones the table cannot
      // place); null = every item of the file (no table to place them in).
      const reviewBlocks = (file, judgeShown = null, opaqueShown = null) => {
        const judge = judgeShown ?? file.items.filter((item) => !isOpaque(item))
        const opaque = opaqueShown ?? file.items.filter(isOpaque)
        const opaqueLeft = opaque.filter((item) => !item.decision)
        const unfolded = opaqueOpen[file.relPath] ?? Boolean(file.batch)
        return h(React.Fragment, {},
          judge.length ? h('div', { className: 'ws-rv-loose' },
            h('div', { className: 'ws-rv-loose-h' }, t(judge.every(fileLevel) ? 'ws.rv.fileHead' : 'ws.rv.looseHead', { n: judge.filter((item) => !item.decision).length || judge.length })),
            judge.map((item) => reviewInline(file, item))) : null,
          opaque.length ? h('div', { className: 'ws-cmp-review ws-rv-opaque' },
            h('div', { className: 'ws-rv-head' },
              h('button', { type: 'button', className: 'ma-link', onClick: () => setOpaqueOpen({ ...opaqueOpen, [file.relPath]: !unfolded }) }, `${unfolded ? '▾' : '▸'} ${file.batch ? t('ws.rv.batchHead', { n: opaqueLeft.length, total: opaque.length }) : opaqueShown ? t('ws.rv.opaqueUnlocated', { n: opaqueLeft.length }) : t('ws.rv.opaqueHead', { n: opaqueLeft.length, total: opaque.length })}`),
              opaqueLeft.length && !opaqueShown && !file.batch ? h('span', { className: 'ma-actions' },
                opaqueLeft.some((item) => item.code === 'opaque') ? h('button', { className: 'ma-btn ma-small', disabled: reviewBusy !== null || !file.editable, title: file.editable ? t('ws.rv.removeHint') : file.reason, onClick: () => bulkReview('remove', [file]) }, t('ws.rv.fileRemove')) : null,
                h('button', { className: 'ma-btn ma-small', disabled: reviewBusy !== null, title: t('ws.rv.keepHint'), onClick: () => bulkReview('accept', [file]) }, t('ws.rv.fileKeep'))) : null),
            unfolded ? opaque.map((item) => reviewCard(file, item)) : null) : null)
      }

      // Reviewer edits in the comparison: revert a pseudonym (false positive)
      // or replace selected text (a miss).
      const guessType = (text) => (/^1[3-9]\d{9}$/.test(text) || /^0\d{2,3}-?\d{7,8}$/.test(text) ? '电话'
        : /^\d{15}$|^\d{17}[\dXx]$/.test(text) ? '身份证号'
          : /(?:医院|卫生院|诊所|保健院)$/.test(text) ? '医院'
            : /^[\u4e00-\u9fa5·]{2,4}$/.test(text) ? '姓名'
              : /[省市区县镇乡路街道号弄村]/.test(text) ? '地址' : '病历号')
      function openManual(event, menu) {
        if (!adviceRunId || anyRunning) return
        const x = Math.min(event.clientX, window.innerWidth - 300)
        const y = Math.min(event.clientY + 12, window.innerHeight - 220)
        setManualMenu({ scope: 'file', remember: false, type: menu.kind === 'add' ? guessType(menu.text) : null, ...menu, x, y })
      }
      function onCompareSelect(event, selected) {
        if (!selected || event.target.closest?.('.ws-pseudo')) return
        const selection = window.getSelection?.()
        const text = selection ? String(selection).trim() : ''
        if (!text || text.length < 2 || text.length > 200 || /\n/.test(text)) return
        const cell = event.target.closest?.('td')
        if (!cell || cell.classList.contains('ws-cmp-field')) return
        openManual(event, { kind: 'add', text, relPath: selected.relPath, n: selected.n })
      }
      async function doManual() {
        const menu = manualMenu
        if (!menu) return
        setManualBusy(true)
        setReviewNote(null)
        try {
          const result = await call('manualEdit', { runId: adviceRunId, relPath: menu.relPath, action: menu.kind === 'revert' ? 'revert' : 'replace', text: menu.text, type: menu.type, scope: menu.scope })
          if (menu.remember && config && !anyRunning) {
            if (menu.kind === 'revert' && result.original) await saveAndReload({ allowValues: [...new Set([...(config.allowValues ?? []), result.original])] })
            if (menu.kind === 'add') await saveAndReload({ forceValues: [...new Set([...(config.forceValues ?? []), `${result.type}:${menu.text}`])] })
          }
          setManualMenu(null)
          setCompareFiles({})
          if (typeof menu.n === 'number') await loadCompareFile(adviceRunId, menu.n, true)
          await loadReview(adviceRunId)
          forgetReport(adviceRunId)
          setReviewNote({ ok: true, text: menu.kind === 'revert'
            ? t('ws.mx.reverted', { token: menu.text, count: result.count, files: result.files })
            : t('ws.mx.added', { token: result.pseudonym, count: result.count, files: result.files }) })
        } catch (cause) {
          setReviewNote({ ok: false, text: message(cause) })
        } finally {
          setManualBusy(false)
        }
      }
      // Values replaced as names that do not look like names ("脉搏"): listed
      // above the comparison, each restorable across the batch in one go.
      React.useEffect(() => {
        const status = current?.status
        if (!adviceRunId || suspicious[adviceRunId] !== undefined || !['review', 'completed'].includes(status)) return
        setSuspicious((map) => ({ ...map, [adviceRunId]: null }))
        call('suspicious', { runId: adviceRunId }).then(
          (value) => setSuspicious((map) => ({ ...map, [adviceRunId]: value })),
          () => setSuspicious((map) => ({ ...map, [adviceRunId]: { items: [] } })))
      }, [adviceRunId, current?.status])
      React.useEffect(() => { setSuspiciousSkip(new Set()) }, [adviceRunId])
      // Restore the chosen pseudonyms across the batch in one pass, with
      // progress; their originals go to the allow list.
      async function revertSuspicious(entries) {
        if (anyRunning) { setReviewNote({ ok: false, text: t('ws.rv.runningHint') }); return }
        if (entries.length === 0) return
        const runId = adviceRunId
        setSuspiciousBusy({ done: 0, total: 0 })
        setReviewNote(null)
        const stopped = { value: false }
        const poll = setInterval(async () => {
          try {
            const job = await call('reviewFieldProgress', { runId })
            if (!stopped.value && job?.kind === 'revert' && job.state === 'running') setSuspiciousBusy({ done: job.done, total: job.total })
          } catch { /* next tick */ }
        }, 1000)
        try {
          const result = await call('revertMany', { runId, pseudonyms: entries.map((entry) => entry.pseudonym) })
          stopped.value = true
          if (config && result.originals?.length) await allowLater(result.originals)
          setReviewNote({ ok: !result.failed, text: t('ws.sus.done', { n: result.reverted, count: result.count, tail: result.failed ? t('ws.sus.failedTail', { n: result.failed }) : '' }) })
          // The list again from the host: reverted ones are gone, the next ones come in.
          try { const value = await call('suspicious', { runId }); setSuspicious((map) => ({ ...map, [runId]: value })) } catch { /* keep the old list */ }
          setSuspiciousSkip(new Set())
          setCompareFiles({})
          if (typeof compareSel === 'number') await loadCompareFile(runId, compareSel, true)
          forgetReport(runId)
        } catch (cause) {
          setReviewNote({ ok: false, text: message(cause) })
        } finally {
          stopped.value = true
          clearInterval(poll)
          setSuspiciousBusy(null)
        }
      }
      const suspiciousCount = () => (adviceRunId ? suspicious[adviceRunId]?.total ?? suspicious[adviceRunId]?.items?.length ?? 0 : 0)
      // The list as a view of the comparison page (left filter "可疑替换").
      const suspiciousPanel = () => {
        const data = adviceRunId ? suspicious[adviceRunId] : null
        if (data === null || data === undefined) return h('p', { className: 'ma-empty' }, t('detail.loading'))
        const items = data.items ?? []
        if (items.length === 0) return h('p', { className: 'ma-empty' }, t('ws.sus.none'))
        const chosen = items.filter((entry) => !suspiciousSkip.has(entry.pseudonym))
        const busy = suspiciousBusy !== null
        const toggle = (token) => { const next = new Set(suspiciousSkip); if (next.has(token)) next.delete(token); else next.add(token); setSuspiciousSkip(next) }
        return h('div', { className: 'ws-sus' },
          h('div', { className: 'ws-sus-top' },
            h('b', {}, t('ws.sus.head', { n: data.total ?? items.length })),
            h('span', { className: 'wd-sp' }),
            h('button', { type: 'button', className: 'ma-link', disabled: busy, onClick: () => setSuspiciousSkip(new Set()) }, t('ws.sus.all')),
            h('button', { type: 'button', className: 'ma-link', disabled: busy, onClick: () => setSuspiciousSkip(new Set(items.map((entry) => entry.pseudonym))) }, t('ws.sus.none2')),
            h('button', { className: 'ma-btn ma-small ma-primary', disabled: busy || anyRunning || chosen.length === 0, title: t('ws.sus.revertHint'), onClick: () => revertSuspicious(chosen) },
              busy ? t('ws.sus.progress', { done: suspiciousBusy.done, total: suspiciousBusy.total || '…' }) : t('ws.sus.revertChosen', { n: chosen.length }))),
          h('p', { className: 'ma-hint' }, t('ws.sus.hint')),
          h('div', { className: 'ws-sus-body' },
            h('table', { className: 'ma-format-table' },
              h('thead', {}, h('tr', {}, h('th', {}, ''), ...['ws.sus.original', 'ws.sus.pseudonym', 'ws.sus.count', 'ws.sus.files'].map((key) => h('th', { key }, t(key))))),
              h('tbody', {}, items.map((entry) => h('tr', { key: entry.pseudonym, className: suspiciousSkip.has(entry.pseudonym) ? 'ws-sus-off' : '' },
                h('td', {}, h('input', { type: 'checkbox', checked: !suspiciousSkip.has(entry.pseudonym), disabled: busy, onChange: () => toggle(entry.pseudonym) })),
                h('td', {}, h('mark', { className: 'ws-rv-text' }, entry.original)),
                h('td', { className: 'ma-mono' }, `${entry.pseudonym}（${entry.type}）`),
                h('td', {}, String(entry.count)),
                h('td', {}, String(entry.files))))))),
          (data.total ?? 0) > items.length ? h('p', { className: 'ma-hint' }, t('ws.sus.more', { shown: items.length, total: data.total })) : null)
      }
      // A whole decoded value side by side: the original pieces (from the
      // comparison) and what the delivered file decodes to now.
      async function openWhole(selected, baseId) {
        if (!selected || !adviceRunId) return
        setWholeView({ baseId, data: null, error: null, attrs: false })
        try {
          const value = await call('decodedField', { runId: adviceRunId, n: selected.n, baseId })
          setWholeView((view) => (view?.baseId === baseId ? { ...view, data: value } : view))
        } catch (cause) {
          setWholeView((view) => (view?.baseId === baseId ? { ...view, error: message(cause) } : view))
        }
      }
      const wholeModal = () => {
        const view = wholeView
        if (!view) return null
        const close = () => setWholeView(null)
        const pick = (list) => (list ?? []).filter((piece) => view.attrs || !String(piece.field ?? '').startsWith('@'))
        let body
        if (view.error) body = h('p', { className: 'ma-hint ma-error' }, view.error)
        else if (!view.data) body = h('p', { className: 'ma-empty' }, t('detail.loading'))
        else {
          const before = pick(view.data.before).map((piece) => piece.text).join('\n')
          const after = pick(view.data.after).map((piece) => piece.text).join('\n')
          // Large values: side by side without word-level marks.
          const ops = before.length + after.length <= 120000 ? diffTexts(before, after) : null
          const pane = (side) => h('pre', { className: 'ws-whole-pane' }, ops
            ? ops.filter((op) => op.t !== (side === 'before' ? 'ins' : 'del')).map((op, i) => (op.t === 'eq' ? h(React.Fragment, { key: i }, op.s) : h(side === 'before' ? 'del' : 'ins', { key: i }, op.s)))
            : side === 'before' ? before : after)
          body = h(React.Fragment, {},
            view.data.note ? h('p', { className: 'ma-hint' }, view.data.note) : null,
            h('div', { className: 'ws-whole-cols' },
              h('div', {}, h('b', {}, t('ws.cmp.wholeBefore', { n: pick(view.data.before).length })), pane('before')),
              h('div', {}, h('b', {}, t('ws.cmp.wholeAfter', { n: pick(view.data.after).length })), pane('after'))))
        }
        return h(React.Fragment, {},
          h('div', { className: 'ws-mx-backdrop', onMouseDown: close }),
          h('div', { className: 'ws-mx ws-whole', role: 'dialog' },
            h('div', { className: 'ws-whole-head' },
              h('b', {}, t('ws.cmp.wholeTitle', { field: view.data?.field ?? view.baseId })),
              h('span', { className: 'wd-sp' }),
              h('label', { className: 'ma-check' }, h('input', { type: 'checkbox', checked: view.attrs, onChange: (event) => setWholeView({ ...view, attrs: event.target.checked }) }), t('ws.cmp.wholeAttrs')),
              h('button', { type: 'button', className: 'ma-btn ma-small', onClick: close }, t('ws.cmp.wholeClose'))),
            body))
      }

      const manualPopover = () => {
        const menu = manualMenu
        if (!menu) return null
        const types = (config?.policySchema?.identifiers ?? []).map((item) => item.type)
        const set = (patch) => setManualMenu({ ...menu, ...patch })
        return h(React.Fragment, {},
          h('div', { className: 'ws-mx-backdrop', onMouseDown: () => setManualMenu(null) }),
          h('div', { className: 'ws-mx', style: { left: `${menu.x}px`, top: `${menu.y}px` }, role: 'dialog' },
            h('div', { className: 'ws-mx-title' }, menu.kind === 'revert' ? t('ws.mx.revertTitle') : t('ws.mx.addTitle')),
            h('div', { className: 'ws-mx-text' }, menu.text),
            menu.kind === 'add' ? h('label', { className: 'ws-mx-row' }, t('ws.mx.type'),
              h('select', { className: 'ma-input ma-small', value: menu.type ?? '', onChange: (event) => set({ type: event.target.value }) },
                types.map((type) => h('option', { key: type, value: type }, type)))) : null,
            h('div', { className: 'ws-mx-row' },
              ['file', 'batch'].map((scope) => h('label', { key: scope, className: 'ma-check' },
                h('input', { type: 'radio', checked: menu.scope === scope, onChange: () => set({ scope }) }), t(`ws.mx.scope.${scope}`)))),
            h('label', { className: 'ma-check ws-mx-row', title: menu.kind === 'revert' ? t('ws.mx.rememberAllowHint') : t('ws.mx.rememberForceHint') },
              h('input', { type: 'checkbox', checked: menu.remember, onChange: (event) => set({ remember: event.target.checked }) }),
              menu.kind === 'revert' ? t('ws.mx.rememberAllow') : t('ws.mx.rememberForce')),
            menu.kind === 'revert' ? h('p', { className: 'ma-hint' }, t('ws.mx.revertWarn')) : null,
            h('div', { className: 'ma-actions' },
              h('button', { className: 'ma-btn ma-small ma-primary', disabled: manualBusy || (menu.kind === 'add' && !menu.type), onClick: doManual },
                manualBusy ? t('save.saving') : menu.kind === 'revert' ? t('ws.mx.revertDo') : t('ws.mx.addDo')),
              h('button', { className: 'ma-btn ma-small', disabled: manualBusy, onClick: () => setManualMenu(null) }, t('ws.mx.cancel')))))
      }

      const compareBody = () => {
        let list = adviceRunId ? compareByRun[adviceRunId] : undefined
        if (list === undefined) return h('p', { className: 'ma-empty' }, t('detail.loading'))
        if (!Array.isArray(list)) list = []
        if (list.length === 0 && !(reviewData?.files?.length)) return h('p', { className: 'ma-empty' }, t('ws.cmp.none'))
        const reviewByPath = new Map((reviewData?.files ?? []).map((file) => [file.relPath, file]))
        const openOf = (relPath) => (reviewByPath.get(relPath)?.items ?? []).filter((item) => !item.decision).length
        const judgeOf = (relPath) => (reviewByPath.get(relPath)?.items ?? []).filter((item) => !item.decision && !isOpaque(item)).length
        const listed = new Set(list.map((entry) => entry.relPath))
        const extra = (reviewData?.files ?? []).filter((file) => !listed.has(file.relPath))
          .map((file) => ({ n: `rv:${file.relPath}`, relPath: file.relPath, status: 'review', changed: 0, total: 0, reviewOnly: true }))
        list = [...extra, ...list]
        // Files with images (or other unreadable content), handled or not:
        // the ones still open are also under "to review".
        const hasImages = (relPath) => (reviewByPath.get(relPath)?.items ?? []).some((item) => isOpaque(item) && !BATCH_CODES.has(item.code))
        const hasUnchecked = (relPath) => (reviewByPath.get(relPath)?.items ?? []).some(isUnchecked)
        // To review: files with something still open; reviewed: every item decided.
        const decidedOf = (relPath) => (reviewByPath.get(relPath)?.items ?? []).filter((item) => item.decision).length
        const isOpen = (relPath) => openOf(relPath) > 0
        const isDone = (relPath) => reviewByPath.has(relPath) && (reviewByPath.get(relPath).items ?? []).length > 0 && openOf(relPath) === 0
        const inFilter = (entry, id) => (id === 'all' ? true
          : id === 'changed' ? entry.changed > 0
            : id === 'images' ? hasImages(entry.relPath)
              : id === 'unchecked' ? hasUnchecked(entry.relPath)
              : id === 'suspicious' ? false
              : id === 'done' ? isDone(entry.relPath)
                : isOpen(entry.relPath))
        // The open file stays listed after its last item is decided, until you move on.
        const shown = list.filter((entry) => inFilter(entry, compareFilter) || (compareFilter === 'review' && entry.n === compareSel && isDone(entry.relPath)))
        const position = shown.findIndex((entry) => entry.n === compareSel)
        // The open file always belongs to the current filter.
        const selected = (position >= 0 ? shown[position] : shown[0]) ?? null
        if (selected && selected.n !== compareSel) Promise.resolve().then(() => setCompareSel(selected.n))
        const go = (step) => {
          if (shown.length === 0) return
          const next = shown[Math.min(shown.length - 1, Math.max(0, (position < 0 ? 0 : position) + step))]
          setCompareSel(next.n)
          setCompareShow(300)
        }
        const data = selected ? compareFiles[`${adviceRunId}:${selected.n}`] : undefined
        const reviewFile = selected ? reviewByPath.get(selected.relPath) : null
        const flags = (reviewFile?.items ?? []).filter((item) => !item.decision && item.text).map((item) => item.text)
        const dir = (path) => path.includes('/') ? path.slice(0, path.lastIndexOf('/')) : ''
        const name = (path) => path.slice(path.lastIndexOf('/') + 1)
        // Open items of the whole batch, for the image actions and "next to judge".
        const batchOpaqueOpen = (reviewData?.files ?? []).flatMap((file) => file.items).filter((item) => !item.decision && isOpaque(item) && !BATCH_CODES.has(item.code))
        const fileOpaqueOpen = (reviewFile?.items ?? []).filter((item) => !item.decision && isOpaque(item) && !BATCH_CODES.has(item.code))
        const fileJudgeOpen = (reviewFile?.items ?? []).filter((item) => !item.decision && !isOpaque(item)).length
        // Under "reviewed" the judgement view lists the decided items, to check them.
        const showDecided = compareFilter === 'done'
        const fileJudgeDone = (reviewFile?.items ?? []).filter((item) => item.decision && !isOpaque(item)).length
        const fileJudgeView = showDecided ? fileJudgeDone : fileJudgeOpen
        // Items decided while this file is open stay where they were, with
        // their outcome, until you move on: you see what the action did.
        const inView = (item) => showDecided || !item.decision || recentDone.has(item.id)
        const fileJudgeShown = (reviewFile?.items ?? []).filter((item) => !isOpaque(item) && inView(item)).length
        const batchOpaqueAll = (reviewData?.files ?? []).some((file) => file.items.some(isOpaque))
        const fileOpaqueAll = (reviewFile?.items ?? []).filter(isOpaque)
        const viewMode = (compareRows === 'judge' && fileJudgeShown === 0) || (compareRows === 'opaque' && !batchOpaqueAll) ? 'all' : compareRows
        const pane = () => {
          if (!selected) return h('p', { className: 'ma-empty' }, t('ws.cmp.pick'))
          if (selected.reviewOnly) {
            return reviewFile
              ? reviewBlocks(reviewFile)
              : h('p', { className: 'ma-empty' }, t('ws.cmp.pick'))
          }
          if (selected.skipped) return h('p', { className: 'ma-empty' }, t(`ws.cmp.skipped.${selected.skipped}`))
          if (data === undefined) return h('p', { className: 'ma-empty' }, t('detail.loading'))
          if (data.error) return h('p', { className: 'ma-hint ma-error' }, data.error)
          const rows = data.changes ?? []
          const full = data.all === true
          // Judgement items sit in the row whose text holds them (same field
          // preferred); the rest keep a card above the table.
          const judgeItems = (reviewFile?.items ?? []).filter((item) => !isOpaque(item))
          const hosts = new Map() // row index -> items
          const unlocated = []
          // Mangled values (a pseudonym cut into a longer ID): rows by segment
          // id, or for older records by field and the glued pseudonym.
          const textOf = (change) => (change.same ? change.before : change.after)
          const alsoRows = new Map() // row index -> item (further places of a mangled value)
          const byField = new Set() // items shown on all rows of their field (no note per row)
          const gluedTokens = new Map() // row index -> pseudonyms glued there
          const glued = (text, token = null) => {
            const found = []
            PSEUDO_CLICK.lastIndex = 0
            for (const match of String(text).matchAll(new RegExp(PSEUDO_GLUED_SOURCE, 'g'))) {
              const at = match.index
              const end = at + match[0].length
              if ((token && match[0] !== token)) continue
              if (/[0-9A-Za-z]/.test(text[at - 1] ?? '') || /[0-9A-Za-z]/.test(text[end] ?? '')) found.push(match[0])
            }
            return found
          }
          // How the rest of a field was treated in this file: the most common
          // label of rows replaced as a whole ("病历-…"), to suggest the same.
          const LABEL_TYPE = { 化名: '姓名', 医生: '医生', 证件: '身份证号', 电话: '电话', 邮箱: '邮箱', 地址: '地址', 病历: '病历号', 住院: '住院号', 就诊: '就诊号', 社保: '社保号', 银行卡: '银行卡号', 医院: '医院' }
          const WHOLE = /^(化名|医生|证件|电话|邮箱|地址|病历|住院|就诊|社保|银行卡|医院)-[0-9A-F]{6}$/
          const fieldHabit = (name) => {
            const counts = {}
            let whole = 0
            let kept = 0
            for (const change of rows) {
              if (String(change.field ?? '正文').split(' · ')[0] !== name) continue
              if (change.same) { kept += 1; continue }
              const label = WHOLE.exec(String(change.after ?? '').trim())?.[1]
              if (label) { whole += 1; counts[label] = (counts[label] ?? 0) + 1 }
            }
            const top = Object.entries(counts).sort((x, y) => y[1] - x[1])[0]
            return { whole, kept, type: top ? LABEL_TYPE[top[0]] : null }
          }
          for (const original of judgeItems) {
            let item = original
            const fieldsOfItem = (candidate) => candidate.fields ?? ((/字段：([^）]+)）/.exec(String(candidate.detail ?? ''))?.[1] ?? '').replace(/\s*等 \d+ 个字段$/, '').split('、').map((part) => part.replace(/×\d+$/, '').trim()).filter(Boolean))
            if (!item.text && (item.code === 'embedded' || item.code === 'partial') && fieldsOfItem(item).length === 1) {
              const name = fieldsOfItem(item)[0]
              const batchOpen = (reviewData?.files ?? []).reduce((sum, other) => sum + other.items.filter((candidate) => !candidate.decision && !candidate.text && (candidate.code === 'embedded' || candidate.code === 'partial') && fieldsOfItem(candidate).includes(name)).length, 0)
              item = { ...item, field: name, habit: fieldHabit(name), batchOpen }
            }
            let at = -1
            if (item.text) {
              const sameField = (change) => item.field && String(change.field ?? '').split(' · ')[0] === item.field
              at = rows.findIndex((change) => sameField(change) && flagAt(textOf(change), item.text) >= 0)
              if (at < 0) at = rows.findIndex((change) => flagAt(textOf(change), item.text) >= 0)
              // Replaced (or merged) already: the text is gone from the result
              // but still in the original column.
              if (at < 0 && item.decision) {
                at = rows.findIndex((change) => sameField(change) && flagAt(String(change.before ?? ''), item.text) >= 0)
                if (at < 0) at = rows.findIndex((change) => flagAt(String(change.before ?? ''), item.text) >= 0)
              }
            } else if (item.segments?.length || item.fields?.length || item.token) {
              const ids = item.segments ? new Set(item.segments) : null
              const fields = item.fields?.length ? new Set(item.fields) : null
              const places = []
              rows.forEach((change, index) => {
                if (ids ? !ids.has(String(change.id)) : (fields && !fields.has(String(change.field ?? '正文').split(' · ')[0]))) return
                const tokens = glued(textOf(change), item.token ?? null)
                if (tokens.length === 0) return
                places.push(index)
                gluedTokens.set(index, [...new Set([...(gluedTokens.get(index) ?? []), ...tokens])])
              })
              if (places.length) {
                at = places[0]
                item = { ...item, places: places.length }
                for (const index of places.slice(1)) alsoRows.set(index, item)
              }
            }
            // A restored value has no pseudonym left to find: its rows come from
            // the decision, the original put back, or the item it was settled with.
            if (at < 0 && item.decision?.action === 'unglue') {
              const byId = new Map(rows.map((change, index) => [String(change.id), index]))
              const placesOf = (entry, depth = 0) => {
                const ids = entry.decision?.rows
                if (ids?.length) return ids.map((rowId) => byId.get(String(rowId))).filter((index) => index !== undefined)
                if (entry.restored) {
                  const fields = entry.fields?.length ? new Set(entry.fields) : null
                  return rows.map((change, index) => (fields && !fields.has(String(change.field ?? '正文').split(' · ')[0])) || !String(textOf(change)).includes(entry.restored) ? -1 : index).filter((index) => index >= 0)
                }
                const other = entry.decision?.with && depth < 2 ? judgeItems.find((candidate) => candidate.id === entry.decision.with) : null
                return other ? placesOf(other, depth + 1) : []
              }
              const places = placesOf(item)
              if (places.length) {
                at = places[0]
                for (const index of places.slice(1)) if (!alsoRows.has(index)) alsoRows.set(index, item)
              }
            }
            // Still nowhere: show the rows of the item's fields, so what is under
            // review is always visible (original and result side by side).
            if (at < 0) {
              // The exact rows when the item names them, else its fields.
              const ids = item.segments?.length ? new Set(item.segments.map(String)) : null
              const fields = new Set([...(item.fields ?? fieldsOfItem(item)), ...(item.field ? [item.field] : [])])
              if (ids || fields.size) {
                const places = []
                const longOnly = READ_REVIEW.has(item.code)
                const collect = (byIds) => rows.forEach((change, index) => {
                  if (byIds ? !ids.has(String(change.id)) : !fields.has(String(change.field ?? '正文').split(' · ')[0])) return
                  if (longOnly && !/^[A-Za-z0-9+/=_\-:.]{24,}$/.test(String(change.before ?? '').trim())) return
                  places.push(index)
                })
                if (ids) collect(true)
                // Segment ids of values decoded from inside a field ("…~246")
                // are not the comparison's row ids ("…#245"): then by field.
                if (places.length === 0 && fields.size) collect(false)
                // A partly replaced value: the rows where a pseudonym sits next to
                // what is left of the original ("…0000-病历-1A2B3C"), not the whole field.
                if (item.code === 'embedded' || item.code === 'partial') {
                  const TOKEN = new RegExp(PSEUDO_GLUED_SOURCE, 'g')
                  const partly = places.filter((index) => {
                    const change = rows[index]
                    if (change.same) return false
                    const after = String(change.after ?? '').trim()
                    const tokens = after.match(TOKEN) ?? []
                    // Has a pseudonym, but is not one whole pseudonym.
                    return tokens.length > 0 && !(tokens.length === 1 && tokens[0] === after)
                  })
                  if (partly.length) places.splice(0, places.length, ...partly)
                }
                if (places.length) {
                  at = places[0]
                  byField.add(item.id)
                  // A mangled value whose rows all match the original: nothing left to restore.
                  if (!item.decision && !item.text && (item.code === 'embedded' || item.code === 'partial') && places.every((index) => rows[index].same)) item = { ...item, stale: true }
                  for (const index of places.slice(1, 200)) if (!alsoRows.has(index)) alsoRows.set(index, item)
                }
              }
            }
            // Once handled, a mangled value may no longer be found (the pseudonym
            // was taken out): its outcome needs no card above the table.
            // Not found in the table proves nothing about the data: such an
            // item stays open as it is (never "restored with another one").
            if (at < 0) { if (inView(item)) unlocated.push(item); continue }
            hosts.set(at, [...(hosts.get(at) ?? []), item])
          }
          // Images and other unreadable content sit under the first row of
          // the record (base segment) that embeds them.
          const opaqueItems = (reviewFile?.items ?? []).filter(isOpaque)
          const opHosts = new Map() // row index -> items
          const opAlso = new Map() // row index -> item (further rows of a field-wide item)
          const opUnlocated = []
          if (opaqueItems.length) {
            const firstRow = new Map()
            rows.forEach((change, index) => {
              const id = String(change.id ?? '')
              const base = id.includes('#') ? id.slice(0, id.indexOf('#')) : id
              if (!firstRow.has(base)) firstRow.set(base, index)
            })
            // Unreadable strings / undecodable tokens carry only their field:
            // the rows of that field holding a long code-like value.
            const LONG_CODE = /^[A-Za-z0-9+/=_\-:.]{24,}$/
            // Content that cannot be read at all (an image stored as the
            // whole field) has no row of its own: it goes under the first
            // row of the record that holds it ("0/RECORDCONTENT" → record "0").
            let firstUnder = null // record path -> first row inside it
            const recordRow = (baseId) => {
              if (!firstUnder) {
                firstUnder = new Map()
                rows.forEach((change, index) => {
                  let path = String(change.id ?? '').split('#')[0]
                  while (path.includes('/')) {
                    path = path.slice(0, path.lastIndexOf('/'))
                    if (firstUnder.has(path)) break
                    firstUnder.set(path, index)
                  }
                })
              }
              let path = String(baseId)
              while (path.includes('/')) {
                path = path.slice(0, path.lastIndexOf('/'))
                if (firstUnder.has(path)) return firstUnder.get(path)
              }
              return undefined
            }
            for (const item of opaqueItems) {
              let at = item.baseId ? (firstRow.get(item.baseId) ?? recordRow(item.baseId)) : undefined
              if (at === undefined && !item.baseId && item.field) {
                const places = []
                rows.forEach((change, index) => {
                  if (String(change.field ?? '正文').split(' · ')[0] !== item.field) return
                  if (LONG_CODE.test(String(change.before ?? '').trim())) places.push(index)
                })
                if (places.length) {
                  at = places[0]
                  for (const index of places.slice(1)) if (!opAlso.has(index)) opAlso.set(index, item)
                }
              }
              if (at === undefined) { opUnlocated.push(item); continue }
              opHosts.set(at, [...(opHosts.get(at) ?? []), item])
            }
          }
          const openHere = judgeItems.filter((item) => !item.decision)
          const openOpaque = opaqueItems.filter((item) => !item.decision)
          const mode = viewMode
          const indexed = rows.map((change, index) => ({ change, index }))
          // Items about a whole field (413 unreadable strings …) list only a few
          // of their rows in the judgement view; the full view has them all.
          const ALSO_SHOWN = 3
          const alsoSeen = new Map() // item id -> rows listed
          const hiddenAlso = new Map() // item id -> rows not listed
          // Unchanged attributes of decoded markup are noise unless asked for;
          // a row that holds a review item or a replacement always shows.
          const attrNoise = ({ change, index }) => !showAttrs && change.same && isDecodedAttr(change) && !hosts.has(index) && !alsoRows.has(index) && !change.flagged
          const pieces = mode === 'judge'
            ? indexed.filter(({ index }) => {
              if ((hosts.get(index) ?? []).some(inView)) return true
              const also = alsoRows.get(index)
              if (!also || !inView(also)) return false
              const seen = alsoSeen.get(also.id) ?? 0
              if (seen >= ALSO_SHOWN) { hiddenAlso.set(also.id, (hiddenAlso.get(also.id) ?? 0) + 1); return false }
              alsoSeen.set(also.id, seen + 1)
              return true
            })
            : mode === 'opaque' ? indexed.filter(({ index }) => opHosts.has(index) || opAlso.has(index))
              : mode === 'changed' ? indexed.filter(({ change, index }) => !change.same || change.flagged || hosts.has(index)) : indexed.filter((row) => !attrNoise(row))
          // A value decoded from inside a field (the EMR record in DCMT_CTT) is
          // one row: its decoded text before and in the delivered file. Its
          // pieces (attributes, text nodes) show one by one with the attribute
          // switch. Review items of any piece sit under that row.
          const groupOf = new Map() // base id -> row indexes
          if (!showAttrs && mode !== 'opaque') rows.forEach((change, index) => { const base = decodedBase(change); if (base) { if (!groupOf.has(base)) groupOf.set(base, []); groupOf.get(base).push(index) } })
          const visible = []
          {
            const seenBase = new Set()
            for (const row of pieces) {
              const base = groupOf.size ? decodedBase(row.change) : null
              if (!base || !groupOf.has(base)) { visible.push(row); continue }
              if (seenBase.has(base)) continue
              seenBase.add(base)
              visible.push({ ...row, whole: { base, indexes: groupOf.get(base) } })
            }
          }
          const wholeRow = (selectedFile, change, row, whole) => {
            const key = `${adviceRunId}:${selectedFile.n}:${whole.base}`
            const value = wholeTexts[key]
            if (value === undefined) Promise.resolve().then(() => loadWholeText(key, selectedFile.n, whole.base))
            const textOf = (list) => (list ?? []).filter((piece) => !String(piece.field ?? '').startsWith('@')).map((piece) => piece.text).join('\n')
            let left
            let right
            if (!value || value.loading) {
              left = h('span', { className: 'ma-hint' }, t('detail.loading'))
              right = left
            } else if (value.error) {
              left = h('span', { className: 'ma-hint ma-error' }, value.error)
              right = null
            } else {
              const before = textOf(value.before)
              const after = textOf(value.after)
              const ops = before.length + after.length <= 120000 ? diffTexts(before, after) : null
              const onPseudo = (event, token) => openManual(event, { kind: 'revert', text: token, relPath: selectedFile.relPath, n: selectedFile.n })
              left = h('div', { className: 'ws-cmp-wholecell' }, ops ? ops.filter((op) => op.t !== 'ins').map((op, i) => (op.t === 'del' ? h('del', { key: i }, op.s) : h(React.Fragment, { key: i }, op.s))) : before)
              right = h('div', { className: 'ws-cmp-wholecell' }, renderAfterCell(after, ops, flags, `w${row}-`, onPseudo))
            }
            // Review items on any piece of the value, each once.
            const seen = new Set()
            const here = []
            let also = null
            for (const index of whole.indexes) {
              for (const item of hosts.get(index) ?? []) if (!seen.has(item.id) && inView(item)) { seen.add(item.id); here.push(item) }
              const other = alsoRows.get(index)
              if (other && !seen.has(other.id) && inView(other)) { seen.add(other.id); if (!also) also = other }
            }
            const number = rowNumber(change, row)
            const rowKey = `whole:${whole.base}`
            const out = [h('tr', { key: rowKey, id: number !== null ? `ws-row-${number}` : undefined, className: `ws-cmp-wholerow${here.some((item) => !item.decision) ? ' ws-cmp-flagged ws-cmp-hosted' : ''}` },
              h('td', { className: 'ws-cmp-no' }, number ?? '—'),
              h('td', { className: 'ws-cmp-field' }, fieldCell({ id: whole.base, field: whole.base.replace(/^\d+\//, '') }), h('small', { className: 'ws-cmp-wholetag', title: t('ws.cmp.wholeTagHint', { n: whole.indexes.length }) }, t('ws.cmp.wholeTag'))),
              h('td', { className: 'ws-cmp-src' }, left),
              h('td', { className: 'ws-cmp-dst' }, right))]
            const shownItems = [...here, ...(also && !here.length ? [also] : [])]
            if (shownItems.length) {
              out.push(h('tr', { key: `${rowKey}-rv`, className: 'ws-cmp-actrow' },
                h('td', { className: 'ws-cmp-no' }),
                h('td', { colSpan: 3 }, shownItems.map((item) => reviewInline(reviewFile, item)))))
            }
            return out
          }
          const judgeFlags = openHere.filter((item) => item.text).map((item) => item.text)
          // Only rows holding a review item are clipped (they carry the expand link).
          const clipped = new Set([...hosts.keys(), ...(mode === 'opaque' ? opHosts.keys() : [])].map((index) => rows[index].id ?? index))
          // A long cell holding an item is shown as a window scrolled to it.
          const clip = (content, length, rowKey) => (clipped.has(rowKey) && length > CLIP_CHARS && !expanded[rowKey]
            ? h('div', { key: `${selected.n}:${rowKey}`, className: 'ws-cmp-clip', ref: scrollToFlag }, content)
            : content)
          return h(React.Fragment, {},
            reviewFile ? reviewBlocks(reviewFile, unlocated, opUnlocated) : null,
            full ? null : h('p', { className: 'ma-hint' }, t('ws.cmp.legacy')),
            mode === 'opaque' && opaqueItems.length === 0 ? h('p', { className: 'ma-empty' }, t('ws.cmp.noImagesHere')) : null,
            compareFrom > 0 && visible.length > 0 ? h('button', { className: 'ma-btn ma-small ws-cmp-more', onClick: () => { const from = Math.max(0, compareFrom - 300); setCompareShow(compareShow + (compareFrom - from)); setCompareFrom(from) } }, t('ws.cmp.earlier', { n: compareFrom })) : null,
            visible.length === 0
              ? (mode === 'opaque' ? null : h('p', { className: 'ma-empty' }, rows.length === 0 ? t('ws.cmp.empty') : mode === 'judge' ? t(unlocated.length ? 'ws.cmp.judgeAbove' : 'ws.cmp.judgeNone') : t('ws.cmp.nochange')))
              : h('table', { className: 'ws-cmp-table', onMouseUp: (event) => onCompareSelect(event, selected) },
                h('thead', {}, h('tr', {}, h('th', { className: 'ws-cmp-no', title: t('ws.cmp.noHint') }, '#'), h('th', {}, t('ws.cmp.field')), h('th', {}, t('ws.cmp.before')), h('th', {}, t('ws.cmp.after')))),
                // Rows flagged for review stay listed beyond the page size.
                h('tbody', {}, visible.filter(({ change, index, whole }, position) => (position >= compareFrom && position < compareFrom + compareShow) || whole || change.flagged || hosts.has(index) || (mode === 'opaque' && (opHosts.has(index) || opAlso.has(index)))).flatMap(({ change, index: row, whole }) => {
                  if (whole) return wholeRow(selected, change, row, whole)
                  const after = change.same ? change.before : change.after
                  const here = hosts.get(row) ?? []
                  const also = alsoRows.get(row) ?? null
                  // Glued pseudonyms of an open mangled value are marked in the result.
                  const rowFlags = gluedTokens.has(row) && [...here, also].some((item) => item && !item.decision) ? [...flags, ...gluedTokens.get(row)] : flags
                  // Images are listed under their row in the full and image views.
                  const opHere = mode === 'all' || mode === 'opaque' ? (opHosts.get(row) ?? []) : []
                  const flaggedRow = here.some((item) => !item.decision) || (also && !also.decision) || (change.flagged && flags.some((flag) => flagAt(after, flag) >= 0))
                  const onPseudo = (event, token) => openManual(event, { kind: 'revert', text: token, relPath: selected.relPath, n: selected.n })
                  const rowKey = change.id ?? row
                  // Row number: the segment's place in the file. Older records
                  // lack it; their rows are in file order up to the cap.
                  const number = rowNumber(change, row)
                  const noCell = h('td', { key: 'n', className: 'ws-cmp-no' }, number ?? '—')
                  const longest = Math.max(String(change.before ?? '').length, after.length)
                  const marks = here.length ? judgeFlags : []
                  let cells
                  const base = decodedBase(change)
                  const wholeLink = base ? h('button', { type: 'button', className: 'ma-link ws-cmp-whole', title: t('ws.cmp.wholeHint'), onClick: () => openWhole(selected, base) }, t('ws.cmp.whole')) : null
                  // An older comparison of a value saved decoded pairs its pieces
                  // by number: the result shown may be another piece. Not shown;
                  // the whole value read from the delivered file instead.
                  if (base && data.misalignedDecoded) {
                    cells = [
                      noCell,
                      h('td', { key: 'f', className: 'ws-cmp-field' }, fieldCell(change)),
                      h('td', { key: 's', className: 'ws-cmp-src' }, clip(marks.length ? markFlags(change.before, marks, `b${row}`) : change.before, longest, rowKey)),
                      h('td', { key: 'd', className: 'ws-cmp-dst' }, h('button', { type: 'button', className: 'ma-link', title: t('ws.cmp.wholeOldHint'), onClick: () => openWhole(selected, base) }, t('ws.cmp.wholeOld'))),
                    ]
                  } else if (change.same) {
                    cells = [
                      noCell,
                      h('td', { key: 'f', className: 'ws-cmp-field' }, fieldCell(change), wholeLink),
                      h('td', { key: 's', className: 'ws-cmp-src' }, clip(marks.length ? markFlags(change.before, marks, `b${row}`) : change.before, longest, rowKey)),
                      h('td', { key: 'd', className: 'ws-cmp-dst' }, clip(renderAfterCell(after, null, rowFlags, `s${row}`, onPseudo), longest, rowKey)),
                    ]
                  } else {
                    const ops = diffTexts(change.before, after)
                    cells = [
                      noCell,
                      h('td', { key: 'f', className: 'ws-cmp-field' }, fieldCell(change), wholeLink),
                      h('td', { key: 's', className: 'ws-cmp-src' }, clip(ops.filter((op) => op.t !== 'ins').map((op, i) => op.t === 'del' ? h('del', { key: i }, op.s) : h(React.Fragment, { key: i }, marks.length ? markFlags(op.s, marks, `b${row}-${i}`) : op.s)), longest, rowKey)),
                      h('td', { key: 'd', className: 'ws-cmp-dst' }, clip(renderAfterCell(after, ops, rowFlags, `${row}-`, onPseudo), longest, rowKey)),
                    ]
                  }
                  const out = [h('tr', { key: rowKey, id: number !== null ? `ws-row-${number}` : undefined, className: `${change.same ? 'ws-cmp-same' : ''}${flaggedRow ? ' ws-cmp-flagged' : ''}${here.length ? ' ws-cmp-hosted' : ''}${jumpRow !== null && number === jumpRow ? ' ws-cmp-jumped' : ''}` }, cells)]
                  if (also && !here.length && !byField.has(also.id) && also.code !== 'embedded' && also.code !== 'partial' && inView(also) && (mode === 'judge' || mode === 'all' || mode === 'changed')) {
                    out.push(h('tr', { key: `${rowKey}-also`, className: 'ws-cmp-actrow' },
                      h('td', { className: 'ws-cmp-no' }),
                      h('td', { colSpan: 3 }, h('div', { className: 'ws-rv-also' }, also.decision ? t('ws.rv.alsoDone', { code: codeLabel(also) }) : t('ws.rv.alsoHere', { code: codeLabel(also) })))))
                  }
                  if (here.length || opHere.length) {
                    out.push(h('tr', { key: `${rowKey}-rv`, className: 'ws-cmp-actrow' },
                      h('td', { className: 'ws-cmp-no' }),
                      h('td', { colSpan: 3 },
                        here.map((item) => reviewInline(reviewFile, item)),
                        opHere.length ? h('div', { className: 'ws-rv-ops' }, opHere.map((item) => opaqueInline(reviewFile, item))) : null,
                        clipped.has(rowKey) && longest > CLIP_CHARS ? h('button', { type: 'button', className: 'ma-link ws-cmp-expand', onClick: () => setExpanded({ ...expanded, [rowKey]: !expanded[rowKey] }) }, expanded[rowKey] ? t('ws.cmp.collapse') : t('ws.cmp.expand')) : null)))
                  }
                  return out
                }))),
            hiddenAlso.size > 0 ? h('p', { className: 'ma-hint ws-cmp-alsohidden' }, t('ws.cmp.alsoHidden', { n: [...hiddenAlso.values()].reduce((sum, value) => sum + value, 0), shown: ALSO_SHOWN })) : null,
            visible.length > compareFrom + compareShow ? h('button', { className: 'ma-btn ma-small ws-cmp-more', onClick: () => setCompareShow(compareShow + 300) }, t('ws.cmp.more', { shown: compareFrom + compareShow, total: visible.length })) : null,
            selected.truncated ? h('p', { className: 'ma-hint' }, t('ws.cmp.truncated', { shown: selected.truncated, total: selected.total })) : null)
        }
        return h('div', { className: 'ws-cmp', tabIndex: 0, onKeyDown: (event) => {
          if (manualMenu) return
          if (event.target.tagName === 'INPUT') return
          if (event.key === 'ArrowDown' || event.key === 'j') { event.preventDefault(); go(1) }
          if (event.key === 'ArrowUp' || event.key === 'k') { event.preventDefault(); go(-1) }
        } },
          manualPopover(),
          wholeModal(),
          keepConfirm ? h(React.Fragment, {},
            h('div', { className: 'ws-mx-backdrop', onMouseDown: () => setKeepConfirm(null) }),
            h('div', { className: 'ws-mx ws-keep-confirm', role: 'alertdialog' },
              h('div', { className: 'ws-mx-title' }, t('ws.rv.keepConfirmTitle')),
              h('p', {}, keepConfirm.total > 1 ? t('ws.rv.keepConfirmMany', { n: keepConfirm.n, total: keepConfirm.total }) : t('ws.rv.keepConfirmOne', { kind: keepConfirm.kind || t('ws.rv.keepConfirmKind') })),
              h('div', { className: 'ma-actions' },
                h('button', { className: 'ma-btn ma-small', onClick: () => setKeepConfirm(null) }, t('ws.mx.cancel')),
                h('button', { className: 'ma-btn ma-small ma-danger', onClick: () => { const go = keepConfirm.go; setKeepConfirm(null); go() } }, t('ws.rv.keepConfirmDo'))))) : null,
          h('aside', { className: 'ws-cmp-side' },
            h('div', { className: 'ws-cmp-filters' }, ['all', 'changed', 'images', 'unchecked', 'review', 'done', 'suspicious'].map((id) => {
              const n = id === 'suspicious' ? suspiciousCount() : list.filter((entry) => inFilter(entry, id)).length
              return h('button', {
                key: id, type: 'button', className: `ws-cmp-filter ws-cmp-filter-${id}${compareFilter === id ? ' ws-on' : ''}`, disabled: (id === 'images' || id === 'done' || id === 'unchecked' || id === 'suspicious') && n === 0 && compareFilter !== id,
                title: id === 'images' ? t('ws.cmp.f.imagesHint') : id === 'unchecked' ? t('ws.cmp.f.uncheckedHint') : id === 'done' ? t('ws.cmp.f.doneHint') : id === 'review' ? t('ws.cmp.f.reviewHint') : id === 'suspicious' ? t('ws.cmp.f.suspiciousHint') : undefined,
                // Image files open in the image view; reviewed files show the decisions.
                onClick: () => {
                  setCompareFilter(id)
                  if (id === 'images') { setCompareRows('opaque'); setCompareShow(300); setCompareFrom(0) }
                  if (id === 'done') { setCompareRows('judge'); setCompareShow(300); setCompareFrom(0) }
                },
              }, id === 'images' ? imageGlyph() : null, t(`ws.cmp.f.${id}`), h('i', {}, String(n)))
            })),
            h('div', { className: 'ws-cmp-list' }, shown.map((entry) => {
              const open = openOf(entry.relPath)
              return h('button', {
                key: entry.n, type: 'button', className: `ws-cmp-item${entry.n === selected?.n ? ' ws-on' : ''}`, title: entry.relPath,
                onClick: () => { setCompareSel(entry.n); setCompareShow(300) },
              },
                h('span', { className: `ws-cmp-dot ws-p-${open > 0 ? 'review' : isDone(entry.relPath) ? 'clean' : entry.status}` }),
                h('span', { className: 'ws-cmp-name' }, h('b', {}, reviewByPath.get(entry.relPath)?.batch ? t('ws.rv.batchName') : name(entry.relPath)), reviewByPath.get(entry.relPath)?.batch ? h('small', {}, t('ws.rv.batchSub')) : dir(entry.relPath) ? h('small', {}, dir(entry.relPath)) : null),
                open > 0
                  ? h('span', { className: 'ws-cmp-counts' },
                    judgeOf(entry.relPath) > 0 ? h('span', { className: 'ws-count ws-count-bad', title: t('ws.rv.judgeBadge') }, String(judgeOf(entry.relPath))) : null,
                    open - judgeOf(entry.relPath) > 0
                      ? (reviewByPath.get(entry.relPath)?.batch
                        // Files not processed, to acknowledge: no image glyph.
                        ? h('span', { className: 'ws-count ws-count-bad', title: t('ws.rv.batchBadge') }, String(open - judgeOf(entry.relPath)))
                        : h('span', { className: 'ws-count ws-count-muted ws-count-op', title: t('ws.rv.opaqueBadge') }, imageGlyph(), String(open - judgeOf(entry.relPath))))
                      : null)
                  : isDone(entry.relPath)
                    ? (() => {
                      // What was done: replaced, restored, kept as it was, removed.
                      const KIND = { replace: 'swap', absorb: 'swap', whole: 'swap', unglue: 'restore', accept: 'keep', allow: 'keep', remove: 'drop', split: 'drop' }
                      const tally = {}
                      for (const item of reviewByPath.get(entry.relPath)?.items ?? []) {
                        if (item.decision?.action === 'info') continue
                        const kind = KIND[item.decision?.action] ?? 'keep'
                        tally[kind] = (tally[kind] ?? 0) + 1
                      }
                      return h('span', { className: 'ws-cmp-counts' }, ['swap', 'restore', 'keep', 'drop'].filter((kind) => tally[kind]).map((kind) => h('span', { key: kind, className: `ws-count ws-out ws-out-${kind}`, title: t(`ws.out.${kind}Hint`, { n: tally[kind] }) }, `${t(`ws.out.${kind}`)} ${tally[kind]}`)))
                    })()
                    : h('span', { className: 'ma-mono ws-cmp-n' }, String(entry.changed)))
            }))),
          compareFilter === 'suspicious' ? h('section', { className: 'ws-cmp-main ws-cmp-sus' }, suspiciousPanel()) : null,
          compareFilter === 'suspicious' ? null : h('section', { className: 'ws-cmp-main' },
            // Row 2: the open file and moving between files / items to judge.
            (() => {
              // Items to judge across the batch, in file-list order.
              const order = new Map(list.map((entry, index) => [entry.relPath, index]))
              const pairs = (reviewData?.files ?? []).flatMap((file) => file.items.filter((item) => !item.decision && !isOpaque(item)).map((item) => ({ file, item })))
                .sort((x, y) => (order.get(x.file.relPath) ?? 0) - (order.get(y.file.relPath) ?? 0))
              const at = pairs.findIndex((pair) => pair.item.id === focusReview)
              const here = order.get(selected?.relPath) ?? -1
              const next = pairs.length === 0 ? null
                : at >= 0 ? pairs[(at + 1) % pairs.length]
                  : pairs.find((pair) => (order.get(pair.file.relPath) ?? 0) >= here && pair.file.relPath !== selected?.relPath) ?? pairs.find((pair) => pair.file.relPath === selected?.relPath) ?? pairs[0]
              const goJudge = () => {
                if (!next) return
                const entry = list.find((candidate) => candidate.relPath === next.file.relPath)
                if (compareFilter === 'changed' && entry && !(entry.changed > 0)) setCompareFilter('review')
                if (entry) setCompareSel(entry.n)
                setCompareRows('judge')
                setCompareShow(300)
                setCompareFrom(0)
                setFocusReview(next.item.id)
              }
              return h('div', { className: 'ws-cmp-bar' },
                h('span', { className: 'ma-mono ws-cmp-path', title: selected?.relPath ?? '' }, reviewFile?.batch ? t('ws.rv.batchName') : selected?.relPath ?? ''),
                selected ? h('span', { className: 'ma-hint' }, t('ws.cmp.stats', { changed: selected.changed, total: selected.total })) : null,
                h('span', { className: 'ma-mono' }, shown.length ? `${position < 0 ? '—' : position + 1} / ${shown.length}` : ''),
                h('button', { className: 'ma-btn ma-small', disabled: position <= 0, onClick: () => go(-1) }, `↑ ${t('ws.cmp.prev')}`),
                h('button', { className: 'ma-btn ma-small', disabled: position < 0 || position >= shown.length - 1, onClick: () => go(1) }, `↓ ${t('ws.cmp.next')}`),
                h('button', { className: 'ma-btn ma-small ws-cmp-nextjudge', disabled: !next, title: next ? `${codeLabel(next.item)} · ${next.file.relPath}` : '', onClick: goJudge },
                  t('ws.cmp.nextJudge'), pairs.length ? h('i', {}, String(pairs.length)) : null, ' →'))
            })(),
            // Row 3: how the table is shown (left) and what changes the data (right).
            (() => {
              const count = { changed: Number(selected?.changed ?? 0), judge: fileJudgeView, opaque: fileOpaqueOpen.length }
              const scope = fileOpaqueOpen.length === 0 ? 'batch' : opScope
              const scoped = scope === 'file' ? fileOpaqueOpen : batchOpaqueOpen
              const scopeFiles = scope === 'file' && reviewFile ? [reviewFile] : undefined
              const removable = scoped.filter((item) => item.code === 'opaque').length
              const images = batchOpaqueOpen.filter((item) => item.image && item.baseId)
              // Read = has a verdict; several images also need one per image.
              const seen = images.filter((item) => item.vision && !item.vision.error && (Number(item.count ?? 1) <= 1 || item.vision.perImage?.length))
              const suggestRemove = scoped.filter((item) => item.code === 'opaque' && item.vision?.suggestion === 'remove').length
              const suggestKeep = scoped.filter((item) => item.vision?.suggestion === 'keep').length
              const cats = Object.entries(scoped.filter((item) => item.vision && !item.vision.error).reduce((map, item) => ({ ...map, [item.vision.category]: (map[item.vision.category] ?? 0) + 1 }), {})).sort((x, y) => y[1] - x[1])
              const checking = imageJob?.state === 'running'
              const visionOn = config?.imageCheck !== false
              const busy = reviewBusy !== null
              return h('div', { className: 'ws-cmp-tools' },
                h('div', { className: 'ws-cmp-view' },
                  h('div', { className: 'ws-cmp-modes', role: 'radiogroup' }, ['all', 'changed', 'judge', 'opaque'].map((id) => h('button', {
                    key: id, type: 'button', role: 'radio', 'aria-checked': viewMode === id ? 'true' : 'false',
                    className: `ws-cmp-mode${viewMode === id ? ' ws-on' : ''}${id === 'judge' ? ' ws-cmp-mode-judge' : ''}`,
                    title: id === 'changed' ? t('ws.cmp.onlyHint') : id === 'opaque' ? t('ws.rv.bulkHint') : undefined,
                    disabled: (id === 'judge' && fileJudgeView === 0) || (id === 'opaque' && fileOpaqueAll.length === 0 && batchOpaqueOpen.length === 0),
                    onClick: () => { setCompareRows(id); setCompareShow(300); setCompareFrom(0); setJumpRow(null) },
                  }, id === 'opaque' ? imageGlyph() : null, t(id === 'judge' && showDecided ? 'ws.cmp.mode.judged' : `ws.cmp.mode.${id}`), id in count ? h('i', { className: id === 'judge' && count.judge > 0 && !showDecided ? 'ws-cnt-hot' : '' }, String(count[id])) : null))),
                  // Jump to a row number (the # column): shown in the full view.
                  h('form', {
                    className: 'ws-cmp-jump', title: t('ws.cmp.jumpHint'),
                    onSubmit: (event) => {
                      event.preventDefault()
                      const input = event.currentTarget.elements.row
                      const n = Number(String(input.value).trim())
                      const rows = data?.changes ?? []
                      if (!Number.isInteger(n) || n < 1 || rows.length === 0) return
                      const index = rows.findIndex((change, i) => rowNumber(change, i) === n)
                      if (index < 0) { setReviewNote({ ok: false, text: selected?.truncated && n <= Number(selected.total ?? 0) ? t('ws.cmp.jumpCapped', { n, shown: selected.truncated }) : t('ws.cmp.jumpMissing', { n }) }); return }
                      setReviewNote(null)
                      setCompareRows('all')
                      setCompareFrom(Math.max(0, index - 100))
                      setCompareShow(300)
                      setJumpRow(n)
                    },
                  },
                    h('span', {}, t('ws.cmp.jumpTo')),
                    h('input', { name: 'row', type: 'text', inputMode: 'numeric', autoComplete: 'off', placeholder: '#', disabled: !data?.changes?.length })),
                  // Attributes of decoded markup (ids, paths, control names): hidden by default.
                  (data?.changes ?? []).some((change) => decodedBase(change)) ? h('label', { className: 'ma-check ws-cmp-attrs', title: t('ws.cmp.attrsHint') },
                    h('input', { type: 'checkbox', checked: showAttrs, onChange: (event) => setShowAttrs(event.target.checked) }),
                    t('ws.cmp.attrs', { n: (data?.changes ?? []).filter((change) => decodedBase(change)).length })) : null),
                // Actions on images and other unreadable content, in the image view only.
                viewMode === 'opaque' && batchOpaqueOpen.length ? h('div', { className: 'ws-cmp-act' },
                  h('div', { className: 'ws-cmp-scope', role: 'radiogroup', title: t('ws.cmp.scopeHint') }, ['file', 'batch'].map((id) => h('button', {
                    key: id, type: 'button', role: 'radio', 'aria-checked': scope === id ? 'true' : 'false',
                    className: `ws-cmp-mode${scope === id ? ' ws-on' : ''}`, disabled: id === 'file' && fileOpaqueOpen.length === 0,
                    onClick: () => setOpScope(id),
                  }, t(`ws.cmp.scope.${id}`), h('i', {}, String(id === 'file' ? fileOpaqueOpen.length : batchOpaqueOpen.length))))),
                  cats.length ? h('span', { className: 'ws-cmp-cats' }, cats.slice(0, 4).map(([category, n]) => `${t(`ws.vis.cat.${category}`)} ${n}`).join(' · ')) : null,
                  checking
                    ? h('span', { className: 'ws-cmp-checking' }, t('ws.vis.running', { done: imageJob.done, total: imageJob.total }), h('span', { className: 'wd-fl-bar' }, h('i', { style: { width: `${imageJob.total ? Math.round((imageJob.done / imageJob.total) * 100) : 0}%` } })))
                    : seen.length < images.length
                      ? h('button', { className: 'ma-btn ma-small', disabled: !visionOn || anyRunning || busy, title: !visionOn ? t('ws.vis.offHint') : anyRunning ? t('ws.vis.busyHint') : imageJob?.state === 'failed' ? imageJob.error : t('ws.vis.runHint'), onClick: startImageCheck },
                        imageGlyph(), ` ${seen.length ? t('ws.vis.runRest', { n: images.length - seen.length }) : t('ws.vis.run', { n: images.length })}`)
                      : null,
                  suggestRemove ? h('button', { className: 'ma-btn ma-small ma-primary', disabled: busy, title: t('ws.vis.removeHint'), onClick: () => bulkReview('remove', scopeFiles, (item) => item.vision?.suggestion === 'remove', true) }, t('ws.vis.removeSuggested', { n: suggestRemove })) : null,
                  suggestKeep ? h('button', { className: 'ma-btn ma-small', disabled: busy, title: t('ws.vis.keepHint'), onClick: () => bulkReview('accept', scopeFiles, (item) => item.vision?.suggestion === 'keep') }, t('ws.vis.keepSuggested', { n: suggestKeep })) : null,
                  removable ? h('button', { className: `ma-btn ma-small${suggestRemove ? '' : ' ma-primary'}`, disabled: busy || (scope === 'file' && !reviewFile?.editable), title: scope === 'file' && !reviewFile?.editable ? reviewFile?.reason : t('ws.rv.removeHint'), onClick: () => bulkReview('remove', scopeFiles) }, reviewBusy === 'bulk' ? t('save.saving') : t('ws.rv.bulkRemove', { count: removable })) : null,
                  h('button', { className: 'ma-btn ma-small', disabled: busy, title: t('ws.rv.keepHint'), onClick: () => bulkReview('accept', scopeFiles) }, t('ws.rv.bulkKeep'))) : null)
            })(),
            reviewNote ? h('p', { className: `ws-cmp-note ${reviewNote.ok ? 'ma-hint ma-ok' : 'ma-hint ma-error'}` }, reviewNote.text) : null,
            h('div', { className: 'ws-cmp-pane' }, pane())))
      }

      // C3: blind review findings and how the detector re-judged them.
      const [crossCollapsed, setCrossCollapsed] = React.useState(() => {
        try { return window.localStorage.getItem('ma-ws-cross-collapsed') === '1' } catch { return false }
      })
      const toggleCross = () => setCrossCollapsed((value) => {
        try { window.localStorage.setItem('ma-ws-cross-collapsed', value ? '0' : '1') } catch { /* private mode */ }
        return !value
      })
      const crossCheckPanel = ({ open = false } = {}) => {
        // The side panel hides the fold header, so it always shows the body.
        const collapsed = !open && crossCollapsed
        const blind = current?.totals?.blind ?? null
        const verifierName = current?.config ? String(current.config.verifyModel ?? '') : String(config?.verifyModel ?? '')
        const parts = [
          ['confirmed', Number(blind?.confirmed ?? 0)],
          ['dismissed', Number(blind?.dismissed ?? 0)],
          ['disputed', Number(blind?.disputed ?? 0)],
          ['unjudged', Number(blind?.unjudged ?? 0)],
        ]
        const reported = Number(blind?.reported ?? 0)
        const judged = parts[0][1] + parts[1][1] + parts[2][1]
        // Itemized accounting exists for batches from 0.8.1-dev.77 on.
        const itemized = blind?.items !== undefined
        const items = Number(blind?.items ?? 0)
        const flow = crossFlow(blind, t)
        // Human verdicts on verifier findings (disputed / not re-judged), live.
        const judgedItems = (reviewData?.files ?? []).flatMap((file) => file.items).filter((item) => item.code === 'disputed' || item.code === 'model-residual')
        const verifierRight = judgedItems.filter((item) => item.decision?.action === 'replace').length
        const detectorRight = judgedItems.filter((item) => item.decision && item.decision.action !== 'replace' && item.decision.action !== 'remove').length
        const waiting = judgedItems.filter((item) => !item.decision).length
        return h('section', { className: `ws-panel ws-cross${collapsed ? ' ws-collapsed' : ''}` },
          h('div', { className: 'ws-panel-head' },
            h('button', { type: 'button', className: 'ws-fold', onClick: toggleCross, 'aria-expanded': collapsed ? 'false' : 'true', title: collapsed ? t('ws.expand') : t('ws.collapse') },
              h('h3', { 'data-code': 'C3' }, t('ws.x.title')),
              h('span', { className: 'ws-fold-arrow' }, collapsed ? '▸' : '▾')),
            collapsed && judged >= 5 ? h('span', { className: 'ma-mono ws-res-mini' }, t('ws.x.agreeShort', { pct: sharePct(parts[0][1], judged) })) : null),
          // Always the full layout: values are "—" / 0 until a batch has data.
          collapsed ? null : h(React.Fragment, {},
            // One header line, the two-tier bar, one line per non-empty branch
            // (zero leaves left out), and rates + pending verdicts in one line.
            h('div', { className: 'ws-x-line', title: t('ws.x.itemsHint') },
              h('span', { className: 'ws-x-nowrap' }, blind
                ? t('ws.x.head', { calls: blind.calls ?? 0, flagged: blind.flaggedCalls ?? 0, items: itemized ? items : reported })
                : (running ? t('ws.x.waiting') : t('ws.x.head', { calls: '—', flagged: '—', items: '—' }))),
              items > 0 || reported > 0 ? h('button', { type: 'button', className: 'ma-link ws-x-detail ws-x-sub', onClick: () => openCross('all') }, `${t('ws.xt.detail')} →`) : null),
            // Two aligned tiers: branches on top, their leaves below (same
            // widths), so a 1-in-47 outcome stays visible and clickable.
            h('div', { className: 'ws-x-tiers', title: t('ws.x.itemsHint') },
              ['branch', 'leaf'].map((tier) => h('div', { key: tier, className: `ws-x-tier ws-x-tier-${tier}` },
                flow.total > 0
                  ? (tier === 'branch' ? flow.branches : flow.leaves).filter((node) => node.value > 0).map((node) => h('i', {
                    key: node.key, className: `ws-x-${node.key} ws-x-click`, style: { width: `${node.width}%` },
                    title: `${node.label} ${node.value}`, onClick: () => openCross(node.filter),
                  }))
                  : null))),
            flow.total > 0 ? h('div', { className: 'ws-x-groups' }, flow.branches.filter((branch) => branch.value > 0).map((branch) => h('div', { key: branch.key, className: 'ws-x-group' },
              h('span', { className: 'ws-x-glabel ws-x-click', title: t(branch.hint), onClick: () => openCross(branch.filter) },
                h('i', { className: `ws-x-${branch.key}` }), t(`ws.x.short.${branch.key}`), h('b', {}, String(branch.value))),
              h('span', { className: 'ws-split-legend ws-x-gleaves' }, branch.key === 'unlocated'
                ? h('span', {}, t('ws.x.toHuman'))
                : flow.leaves.filter((leaf) => leaf.branch === branch.key && leaf.value > 0).map((leaf) => h('span', {
                  key: leaf.key, className: 'ws-x-click', onClick: () => openCross(leaf.filter),
                }, h('i', { className: `ws-x-${leaf.key}` }), `${leaf.label} ${leaf.value}`)))))) : null,
            h('div', { className: 'ws-x-line ws-x-foot' },
              h('span', { title: judged > 0 && judged < 5 ? t('ws.x.fewHint') : `${t('ws.x.agreeHint')}\n${t('ws.x.splitHint')}` },
                judged >= 5
                  ? t('ws.x.rates', { agree: sharePct(parts[0][1], judged), dispute: sharePct(parts[2][1], reported) })
                  : judged > 0 ? t('ws.x.fewRates', { n: judged }) : t('ws.x.noRates')),
              judgedItems.some((item) => item.decision) ? h('span', { title: t('ws.x.humanHint') }, t('ws.x.humanVal', { v: verifierRight, d: detectorRight })) : null,
              waiting ? h('button', { type: 'button', className: 'ma-link ws-x-sub', title: t('ws.x.humanHint'), onClick: () => openCompare({ filter: 'review' }) }, t('ws.x.pending', { n: waiting })) : null),
            !verifierName ? h('p', { className: 'ma-hint ws-warn-line' }, t('ws.x.shared')) : null))
      }

      const adviceCount = (() => {
        const advice = adviceRunId ? adviceByRun[adviceRunId] : undefined
        if (!advice) return 0
        return (advice.findings?.length ?? 0) + (advice.suggestions ?? []).filter((item) => !dismissed[`${adviceRunId}:${item.id}`] && !isApplied(item)).length
      })()
      const advicePanel = () => {
        const advice = adviceRunId ? adviceByRun[adviceRunId] : undefined
        const items = (advice?.suggestions ?? []).filter((item) => !dismissed[`${adviceRunId}:${item.id}`])
        const open = items.filter((item) => !isApplied(item))
        const done = items.filter((item) => isApplied(item))
        const draft = advice?.draft ?? null
        const body = []
        if (!adviceRunId) body.push(h('p', { key: 'e', className: 'ma-empty' }, running ? t('ws.adv.running') : t('ws.adv.none')))
        else if (advice === undefined) body.push(h('p', { key: 'e', className: 'ma-empty' }, t('detail.loading')))
        else if (open.length === 0 && !draft) body.push(h('p', { key: 'e', className: 'ma-empty' }, done.length > 0 ? t('ws.adv.allDone') : t('ws.adv.clean')))
        if (open.length > 0) body.push(h('h4', { key: 'ph', className: 'ws-adv-sec' }, t('ws.adv.paramsTitle')))
        for (const item of open) {
          const key = `${adviceRunId}:${item.id}`
          const choices = item.values
            ? item.values.map((entry) => ({ id: entry.value, label: entry.value, sub: `${entry.type} · ${t('ws.adv.spread', { count: entry.spread })} · ${entry.fields.join('、')}` }))
            : item.fields ? item.fields.map((entry) => ({ id: entry.field, label: entry.field, sub: t('ws.adv.hits', { count: entry.hits }) })) : null
          body.push(h('div', { key: item.id, className: `ws-adv ws-adv-${item.level}` },
            h('div', { className: 'ws-adv-title' },
              item.level === 'confirm' ? h('span', { className: 'ws-adv-flag' }, t('ws.adv.confirm')) : null,
              h('b', {}, item.title)),
            h('p', { className: 'ws-adv-reason' }, item.reason),
            choices ? h('div', { className: 'ws-adv-choices' }, choices.map((choice) => h('label', { key: choice.id, className: 'ws-adv-choice', title: choice.sub },
              h('input', { type: 'checkbox', checked: Boolean(picked[`${key}:${choice.id}`]), onChange: (event) => setPicked({ ...picked, [`${key}:${choice.id}`]: event.target.checked }) }),
              h('span', { className: 'ma-mono' }, choice.label),
              h('i', {}, choice.sub)))) : null,
            h('div', { className: 'ma-actions' },
              h('button', { className: 'ma-btn ma-small ma-primary', disabled: anyRunning || adopting !== null || !config, onClick: () => adopt(item) },
                adopting === item.id ? t('save.saving') : t('ws.adv.adopt')),
              h('button', { className: 'ma-btn ma-small', onClick: () => dismiss(key) }, t('ws.adv.dismiss')))))
        }
        if (draft) {
          // Plugin capability gaps come first: what the plugin itself should
          // learn to handle, beyond parameter changes.
          body.unshift(h('div', { key: 'draft', className: 'ws-adv ws-adv-draft' },
            h('div', { className: 'ws-adv-title' }, h('span', { className: 'ws-adv-flag' }, t('ws.adv.plugin')), h('b', {}, t('ws.adv.draftTitle', { count: advice.findings.length }))),
            h('ul', { className: 'ws-adv-findings' }, advice.findings.map((finding, index) => h('li', { key: index },
              h('b', {}, finding.area), h('span', {}, finding.detail), h('i', {}, finding.hint)))),
            h('p', { className: 'ws-adv-reason' }, t('ws.adv.draftHint')),
            showDraft ? h('pre', { className: 'ma-pre ws-adv-pre' }, draft) : null,
            h('div', { className: 'ma-actions' },
              h('button', { className: 'ma-btn ma-small ma-primary', onClick: () => copyDraft(draft) }, t('ws.adv.copyDraft')),
              h('button', { className: 'ma-btn ma-small', onClick: () => setShowDraft(!showDraft) }, showDraft ? t('ws.adv.hide') : t('ws.adv.preview')))))
        }
        if (done.length > 0) body.push(h('p', { key: 'done', className: 'ma-hint ma-ok' }, t('ws.adv.doneCount', { count: done.length })))
        if (adviceNote) body.push(h('p', { key: 'note', className: adviceNote.ok ? 'ma-hint ma-ok' : 'ma-hint ma-error' }, adviceNote.text))
        if (anyRunning && open.length > 0) body.push(h('p', { key: 'lock', className: 'ma-hint' }, t('ws.paramsLocked')))
        const pending = open.length + (draft ? 1 : 0)
        void pending
        return h('div', { className: 'ws-adv-body' }, ...body)
      }

      // Panel titles carry a small English kicker in the Chinese UI.
      const zhUI = () => services.ctx?.locale?.getLocale?.().active === 'zh'
      const enKicker = (en) => (zhUI() ? h('em', { className: 'wd-en' }, en) : null)
      // One titled block of the batch overview.
      const block = (key, en, ...children) => h('section', { className: 'wd-blk' },
        h('div', { className: 'wd-blk-h' }, h('span', {}, t(key)), enKicker(en)),
        ...children)

      // Batch overview, models: the former C2 body (inference-server load
      // moved to the Resources readout).
      const modelOverview = () => {
                // Secondary readouts: one aligned label/value grid instead of
                // a wrapping run of text.
                // Totals (both models): calls, reuse, tokens, memory.
                // Where the work went: sent to a model / replayed / skipped.
                // All three counted in segments, so the bar compares like with like.
                const sent = Number(totals.sentSegments ?? 0)
                const replayed = Number(totals.replayedSegments ?? 0)
                const skipped = Number(totals.memoHits ?? 0)
                const whole = sent + replayed + skipped
                const pct = (value) => `${sharePct(value, whole)}%`
                const splitBar = whole > 0 && sent + replayed > 0
                  ? h('div', { className: 'ws-splitbox', title: t('ws.m.splitHint', { sent, replayed, skipped }) },
                    h('div', { className: 'ws-split' },
                      [['sent', sent], ['replayed', replayed], ['skipped', skipped]].filter(([, value]) => value > 0)
                        .map(([kind, value]) => h('i', { key: kind, className: `ws-split-${kind}`, style: { flexGrow: value } }))),
                    h('div', { className: 'ws-split-legend' },
                      h('span', {}, h('i', { className: 'ws-split-sent' }), t('ws.m.segCount', { label: t('ws.m.segSent'), n: compact(sent), pct: pct(sent) })),
                      replayed ? h('span', {}, h('i', { className: 'ws-split-replayed' }), t('ws.m.segCount', { label: t('ws.m.segReplayed'), n: compact(replayed), pct: pct(replayed) })) : null,
                      skipped ? h('span', { title: t('ws.m.memoHint') }, h('i', { className: 'ws-split-skipped' }), t('ws.m.segCount', { label: t('ws.m.segSkipped'), n: compact(skipped), pct: pct(skipped) })) : null))
                  : null
                // Totals in one line (skipped segments are in the bar legend;
                // per-model calls in the table). Replayed only when there are any.
                const callsTotal = running ? (current?.current?.modelCalls ?? totals.modelCalls ?? 0) : (totals.modelCalls ?? 0)
                const tokensText = totals.tokens ? compact(totals.tokens) : ((totals.modelCalls ?? 0) > 0 && !totals.tokensReported ? t('ws.m.noUsage') : '0')
                const sumLine = h('div', { className: 'ws-m-sum' },
                  h('span', { title: t('ws.m.callsHint') }, t('ws.m.cellCalls'), h('b', {}, compact(callsTotal))),
                  h('span', { title: t('ws.m.replayedHint') }, t('ws.m.cellReplayed'), h('b', {}, compact(totals.replayedCalls ?? 0))),
                  h('span', { title: t('ws.m.tokensHint') }, t('ws.m.cellTokens'), h('b', {}, tokensText)))
                // Per model: detector on the left, verifier on the right.
                const models = totals.models ?? {}
                const separate = Boolean(models.verify || current?.requests?.verify || (current?.config ? current.config.verifyModel : config?.verifyModel))
                const cols = separate ? ['detect', 'verify'] : ['detect']
                const fits = Object.fromEntries(cols.map((key) => [key, fitSpeed(models[key]?.fit ?? (key === 'detect' ? totals.speedFit : null))]))
                // One speed per model; the prefill / decode split is in the hint.
                const speedOf = (key) => {
                  const m = models[key]
                  if (m?.ioMs > 0) return (m.ioTokens / m.ioMs) * 1000
                  const f = m?.fit ?? (key === 'detect' ? totals.speedFit : null)
                  return f?.y > 0 ? ((f.a + f.b) / f.y) * 1000 : null
                }
                const speedHint = (key) => {
                  const fit = fits[key]
                  const split = fit.gen === null ? t('ws.m.speedFew') : t('ws.m.speedSplit', { prompt: fmtSpeed(fit.prompt), gen: fmtSpeed(fit.gen) })
                  return `${t('ws.m.speedHint')}\n${split}`
                }
                // Context distribution: 7 buckets, bar heights relative to the largest.
                const HIST_LABELS = ['<0.5k', '0.5–1k', '1–2k', '2–4k', '4–8k', '8–16k', '≥16k']
                const histBar = (hist) => {
                  if (!hist?.some((value) => value > 0)) return '—'
                  const top = Math.max(...hist)
                  // Every bucket keeps its slot (empty ones as a faint stub) so the
                  // shape reads against the same axis in both columns.
                  return h('span', { className: 'ws-histbox', title: hist.map((value, index) => `${HIST_LABELS[index]}: ${value}`).join('\n') },
                    h('span', { className: 'ws-hist' },
                      hist.map((value, index) => h('i', { key: index, className: `${index >= 5 ? 'ws-hist-hot' : ''}${value ? '' : ' ws-hist-empty'}`, style: { height: `${value ? Math.max(12, (value / top) * 100) : 0}%` } }))),
                    h('span', { className: 'ws-hist-ax', 'aria-hidden': 'true' }, ['<.5', '.5', '1', '2', '4', '8', '16+'].map((label) => h('i', { key: label }, label))))
                }
                // Token counts as 2.3k / 4.6k so a cell stays narrow.
                const kTok = (value) => (value >= 1000 ? `${(value / 1000).toFixed(value >= 100000 ? 0 : 1)}k` : String(Math.round(value)))
                // Throughput per model from the completed-call samples: the last
                // ~30 s while running, the whole batch afterwards.
                const doneSeries = current?.loadSeries?.done ?? []
                const stepMs = Number(current?.loadSeries?.step ?? 2000)
                const doneAt = (row, key) => (key === 'verify' ? [row?.[2] ?? 0, row?.[3] ?? 0] : [row?.[0] ?? 0, row?.[1] ?? 0])
                const throughput = (key, window) => {
                  if (doneSeries.length < 2) return null
                  const last = doneSeries.length - 1
                  const first = window ? Math.max(0, last - Math.max(1, Math.round(window / stepMs))) : 0
                  const span = ((last - first) * stepMs) / 1000
                  if (span <= 0) return null
                  const [c1, o1] = doneAt(doneSeries[last], key)
                  const [c0, o0] = doneAt(doneSeries[first], key)
                  return { perMin: ((c1 - c0) / span) * 60, outPerSec: (o1 - o0) / span }
                }
                const peakThroughput = (key) => {
                  const k = Math.max(1, Math.round(30000 / stepMs))
                  let best = 0
                  for (let i = k; i < doneSeries.length; i += 1) best = Math.max(best, ((doneAt(doneSeries[i], key)[0] - doneAt(doneSeries[i - k], key)[0]) / ((k * stepMs) / 1000)) * 60)
                  return best
                }
                const thruHint = (key) => {
                  const now = throughput(key, 30000)
                  const all = throughput(key, 0)
                  return `${t('ws.m.thruHint')}\n${now ? t('ws.m.thruNow', { calls: now.perMin.toFixed(1), out: Math.round(now.outPerSec) }) : ''}${all ? `\n${t('ws.m.thruAll', { calls: all.perMin.toFixed(1), out: Math.round(all.outPerSec), peak: peakThroughput(key).toFixed(1) })}` : ''}`
                }
                // Inference-server load (vLLM /metrics): running / waiting, KV cache.
                const srv = (key) => current?.server?.[key] ?? null
                const srvHint = (key) => {
                  const v = srv(key)
                  const base = t('ws.m.srvHint')
                  if (!v) return base
                  if (v.available === false) return `${base}\n${t('ws.m.srvNaHint')}`
                  return `${base}\n${t('ws.m.srvNow', { running: v.running ?? 0, waiting: v.waiting ?? 0, kv: Math.round((v.kv ?? 0) * 100), gen: v.genRate === null || v.genRate === undefined ? '—' : Math.round(v.genRate) })}\n${t('ws.m.srvPeak', { running: v.peakRunning, waiting: v.peakWaiting, kv: Math.round((v.peakKv ?? 0) * 100) })}`
                }
                // Verdict per model over the last minute: should concurrency go up?
                const verdict = (key) => {
                  const pts = (current?.loadSeries?.points ?? []).slice(-30)
                  const limit = Number(current?.requests?.[key]?.limit ?? 0)
                  if (pts.length < 10 || !limit) return null
                  const [ai, qi] = key === 'verify' ? [2, 3] : [0, 1]
                  const fullShare = pts.filter((p) => (p[ai] ?? 0) >= limit).length / pts.length
                  const queuedShare = pts.filter((p) => (p[qi] ?? 0) > 0).length / pts.length
                  const v = srv(key)
                  const samples = v?.available ? v.samples.slice(-12) : []
                  const avg = (index) => (samples.length ? samples.reduce((sum, row) => sum + (row[index] ?? 0), 0) / samples.length : null)
                  const waiting = avg(1)
                  const kv = samples.length ? Math.max(...samples.map((row) => row[2] ?? 0)) : null
                  const running_ = avg(0)
                  if (fullShare < 0.6) return { tone: 'idle', text: t('ws.m.vIdle', { pct: Math.round(fullShare * 100) }) }
                  if (samples.length && (waiting >= 1 || kv >= 0.9)) return { tone: 'full', text: t('ws.m.vFull', { waiting: waiting.toFixed(1), kv: Math.round(kv * 100) }) }
                  if (samples.length) return { tone: 'up', text: t('ws.m.vUp', { running: running_.toFixed(1), kv: Math.round(kv * 100), next: Math.min(64, limit * 2) }) }
                  return { tone: 'up', text: t(queuedShare > 0.5 ? 'ws.m.vTry' : 'ws.m.vTryLite', { next: Math.min(64, limit * 2) }) }
                }
                // Automatic concurrency: the tuner's path and its last reason.
                const AUTO_REASON = { up: t('ws.m.aUp'), flat: t('ws.m.aFlat'), server: t('ws.m.aServer'), back: t('ws.m.aBack'), errors: t('ws.m.aErrors') }
                const autoLine = (key) => {
                  const state = current?.autoTune?.[key]
                  if (!state) return null
                  const steps = state.history ?? []
                  const path = [state.start, ...steps.map((step) => step.to)].slice(-6).join('→')
                  const lastStep = steps[steps.length - 1]
                  const text = steps.length
                    ? t('ws.m.aPath', { path, reason: AUTO_REASON[lastStep.reason] ?? '' })
                    : t('ws.m.aHold', { n: state.limit })
                  const tone = lastStep?.reason === 'up' ? 'up' : lastStep && lastStep.reason !== 'up' ? 'full' : 'idle'
                  const title = steps.length
                    ? steps.map((step) => `${hhmmss(new Date(step.at))}  ${step.from}→${step.to}  ${AUTO_REASON[step.reason] ?? step.reason}（${t('ws.m.aThr', { n: step.thr })}）`).join('\n')
                    : t('ws.m.aHint')
                  return { tone, text: `${t('ws.m.aTag')} ${text}${state.ceiling ? t('ws.m.aCeil', { n: state.ceiling }) : ''}`, title }
                }
                const autoOn = current?.config?.autoConcurrency === true
                const verdicts = autoOn
                  ? cols.map((key) => [key, autoLine(key)]).filter(([, v]) => v)
                  : (running ? cols.map((key) => [key, verdict(key)]).filter(([, v]) => v) : [])
                const verdictBox = verdicts.length
                  ? h('div', { className: 'ws-verdicts', title: autoOn ? t('ws.m.aHint') : t('ws.m.verdictHint') }, verdicts.map(([key, v]) => h('div', { key, className: `ws-verdict ws-verdict-${v.tone}`, title: v.title ?? '' },
                    h('b', {}, key === 'verify' ? t('ws.verifyModel') : (separate ? t('ws.model') : t('ws.modelShared'))), h('span', {}, v.text))))
                  : null
                // Failed calls (cancelled ones excluded) and retries per model.
                const FAIL_LABEL = (code) => callResultLabel(t, code)
                const failCell = (m) => {
                  if (!m?.calls) return '—'
                  const fails = Object.values(m.fails ?? {}).reduce((a, b) => a + b, 0)
                  const pct = (fails / m.calls) * 100
                  return h('span', { className: fails ? 'ws-fail-bad' : '' }, `${fails > 0 && pct < 0.1 ? '<0.1' : pct < 10 && pct > 0 ? pct.toFixed(1) : Math.round(pct)}%${m.retries ? ` ↻${m.retries}` : ''}`)
                }
                const failHint = (m) => {
                  const parts = Object.entries(m?.fails ?? {}).map(([code, count]) => `${FAIL_LABEL(code)} ${count}`)
                  return `${t('ws.m.failHint')}\n${parts.length ? parts.join(' · ') : t('ws.m.failNone')}${m?.retries ? `\n${t('ws.m.retryLine', { n: m.retries })}` : ''}`
                }
                const avgCtx = (m) => (m?.ctxN ? compact(Math.round(m.ctxSum / m.ctxN)) : '—')
                const lines = [
                  [t('ws.m.mCalls'), (key) => compact(models[key]?.calls ?? 0), t('ws.m.callsHint')],
                  [t('ws.m.failRate'), (key) => failCell(models[key]), (key) => failHint(models[key])],
                  [t('ws.m.ctx'), (key) => (models[key]?.ctxN
                    ? h('span', { className: 'ws-ctxcell' }, histBar(models[key].ctxHist), `${kTok(models[key].ctxSum / models[key].ctxN)} / ${kTok(models[key].ctxMax)}`)
                    : '—'), `${t('ws.m.ctxHint')}\n${t('ws.m.ctxDistHint')}`],
                  // One row: average output tokens / average time per call.
                  [t('ws.m.perCall'), (key) => (models[key]?.okN ? `${models[key].outSum ? kTok(models[key].outSum / models[key].okN) : '—'} / ${(models[key].msSum / models[key].okN / 1000).toFixed(1)}s` : '—'),
                    (key) => `${t('ws.m.outPerHint')}\n${t('ws.m.msPerHint')}\n${t('ws.m.speed')} ${fmtSpeed(speedOf(key))}\n${speedHint(key)}`],
                ]
                const table = h('div', { className: `ws-mtable${separate ? '' : ' ws-mtable-one'}` },
                  h('span', { className: 'ws-mt-head' }),
                  ...cols.map((key) => {
                    const name = key === 'verify' ? (current?.config?.verifyModel ?? config?.verifyModel ?? '') : (current?.config?.model ?? config?.model ?? '')
                    const role = key === 'detect' ? (separate ? t('ws.model') : t('ws.modelShared')) : t('ws.verifyModel')
                    return h('span', { key: `h${key}`, className: 'ws-mt-head', title: `${role} · ${name}` },
                      h('em', {}, role),
                      h('span', { className: 'ws-mt-name' }, name ? modelDot(ping?.[key], name) : null, h('i', {}, name || '—')))
                  }),
                  // Zebra rows: the 2nd, 4th … row gets a light band across all cells.
                  ...lines.flatMap(([label, value, hint, tone], rowIndex) => [
                    h('span', { key: `l${label}`, className: `ws-mt-label${rowIndex % 2 ? ' ws-mt-z' : ''}`, title: typeof hint === 'function' ? hint(cols[0]) : hint }, label),
                    ...cols.map((key) => h('b', { key: `${label}${key}`, className: `${tone?.(key) ? `ws-mt-${tone(key)}` : ''}${rowIndex % 2 ? ' ws-mt-z' : ''}`, title: typeof hint === 'function' ? hint(key) : hint }, value(key))),
                  ]))
                // Busy chart: requests in flight per model over time; the
                // queued part is shaded above each line, the dashed line is the limit.
                const fullSeries = current?.loadSeries
                // Every `n` readings as one point: load averaged, running totals
                // and limits from the last reading of the group.
                const averaged = (rows, n) => {
                  const out = { step: Number(rows.step ?? 2000) * n, points: [], limits: [], done: [], io: [], srv: [] }
                  // Groups end at the newest reading, so "now" is always a full point.
                  for (let end = rows.points.length; end > 0; end -= n) {
                    const from = Math.max(0, end - n)
                    const group = rows.points.slice(from, end)
                    out.points.unshift(group[0].map((_, slot) => group.reduce((sum, row) => sum + (Number(row[slot]) || 0), 0) / group.length))
                    for (const key of ['limits', 'done', 'io']) if (rows[key]?.length === rows.points.length) out[key].unshift(rows[key][end - 1])
                    if (rows.srv?.length === rows.points.length) {
                      const cells = rows.srv.slice(from, end)
                      out.srv.unshift(cells[cells.length - 1]?.map((entry, slot) => {
                        const seen = cells.map((row) => row?.[slot]).filter(Boolean)
                        return seen.length ? entry?.map((_, i) => seen.reduce((sum, value) => sum + value[i], 0) / seen.length) ?? null : null
                      }) ?? null)
                    }
                  }
                  return out
                }
                // A long run is read up close: the last 30 minutes at 2 s while it
                // runs (the whole run is a click away). Older batches keep only the
                // whole run; their last 30 minutes are cut from it.
                const RECENT_MS = 30 * 60 * 1000
                const fullSpan = (fullSeries?.points?.length ?? 0) * Number(fullSeries?.step ?? 2000)
                const longRun = fullSpan > RECENT_MS * 1.2
                const view = !longRun ? 'all' : concView ?? (running ? 'recent' : 'all')
                const series = (() => {
                  if (view === 'all' || !fullSeries) return fullSeries
                  // 2 s readings, averaged to 10 s points: the plot is ~300 px wide.
                  if (fullSeries.recent?.points?.length >= 2) return averaged(fullSeries.recent, 5)
                  const keep = Math.max(2, Math.round(RECENT_MS / Number(fullSeries.step ?? 2000)))
                  const cut = (rows) => (Array.isArray(rows) ? rows.slice(-keep) : rows)
                  return { ...fullSeries, points: cut(fullSeries.points), limits: cut(fullSeries.limits), done: cut(fullSeries.done), io: cut(fullSeries.io), srv: cut(fullSeries.srv) }
                })()
                // Current slots per model sit in the chart legend.
                // Concurrency per model, one chart each. The solid line and area
                // are the requests actually in flight; the dashed step line is the
                // concurrency limit (automatic concurrency moves it); the violet
                // line is throughput (input + output tokens per second, 30 s
                // window, own scale on the right), which the tuner climbs on;
                // requests queued in the plugin hang below the axis.
                const CHIP = { up: t('ws.m.cUp'), flat: t('ws.m.cFlat'), server: t('ws.m.cServer'), back: t('ws.m.cBack'), errors: t('ws.m.cErrors') }
                const fmtTok = (value) => (value >= 1000 ? `${(value / 1000).toFixed(value >= 10000 ? 0 : 1)}k` : String(Math.round(value)))
                const concPanel = (key) => {
                  const slot = key === 'verify' ? 1 : 0
                  const [ai, qi] = slot ? [2, 3] : [0, 1]
                  const points = series?.points ?? []
                  const limitsAt = series?.limits ?? []
                  const stepMs = Number(series?.step ?? 2000)
                  const fixed = Number(current?.requests?.[key]?.limit ?? (slot ? current?.config?.verifyConcurrency : current?.config?.concurrency) ?? config?.concurrency ?? 4)
                  const limOf = (i) => { const at = limitsAt[i]; return Number(at ? (at[slot] ?? at[0]) : fixed) || fixed }
                  const empty = points.length < 2
                  const state = current?.autoTune?.[key] ?? null
                  const steps = state?.history ?? []
                  const last = steps[steps.length - 1]
                  const nowLimit = empty ? fixed : limOf(points.length - 1)
                  // Scale fitted to the load shown: a slot limit far above it (64
                  // slots, 5 in use) would flatten the line, so such a limit is
                  // drawn on the top edge and named in the gutter instead.
                  const loadTop = Math.max(1, ...points.map((p) => p[ai] ?? 0))
                  const limTop = Math.max(1, ...points.map((_, i) => limOf(i)))
                  const limitOff = limTop > Math.max(4, loadTop * 2)
                  const top = limitOff ? Math.max(2, Math.ceil(loadTop * 1.25)) : Math.max(loadTop, limTop)
                  const qMax = Math.max(1, ...points.map((p) => p[qi] ?? 0), ...(series?.srv?.length === points.length ? series.srv.map((row) => row?.[slot]?.[1] ?? 0) : []))
                  const spanMs = points.length * stepMs
                  // Throughput per sample over the tuner's window; batches before
                  // the io series fall back to output tokens.
                  const ioRows = series?.io
                  const cum = ioRows?.length === points.length
                    ? ioRows.map((row) => Number(row?.[slot] ?? 0))
                    : (series?.done ?? []).map((row) => Number(row?.[slot ? 3 : 1] ?? 0))
                  const thrLabel = ioRows?.length === points.length ? t('ws.m.cThr') : t('ws.m.cThrOut')
                  const k = Math.max(1, Math.round(30000 / stepMs))
                  const thr = cum.length === points.length ? cum.map((value, i) => (i === 0 ? 0 : Math.max(0, value - cum[Math.max(0, i - k)]) / ((Math.min(i, k) * stepMs) / 1000))) : []
                  // The first point has nothing before it: it takes the next one's value.
                  if (thr.length > 1) thr[0] = thr[1]
                  const thrMax = Math.max(1, ...thr)
                  // The inference server over the same samples (whole server,
                  // other clients included): its own queue is drawn below the axis.
                  const srvRows = series?.srv?.length === points.length ? series.srv.map((row) => row?.[slot] ?? null) : []
                  const srvSeen = srvRows.some(Boolean)
                  const srvNow = current?.server?.[key] ?? null
                  const srvQMax = srvSeen ? Math.max(0, ...srvRows.map((row) => row?.[1] ?? 0)) : 0
                  const thrNow = thr.length ? thr[thr.length - 1] : 0
                  const thrPeak = thr.length ? Math.max(...thr) : 0
                  const W = 300
                  const H = 72
                  const AX = 54
                  const x = (i) => (i / Math.max(1, points.length - 1)) * W
                  const up = (v) => AX - (Math.min(v, top) / top) * (AX - 3)
                  const upT = (v) => AX - (v / thrMax) * (AX - 3)
                  const down = (v) => AX + (v / qMax) * (H - AX - 2)
                  const line = (pick) => points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${pick(p, i).toFixed(1)}`).join(' ')
                  const stepLine = points.map((p, i) => (i ? `H${x(i).toFixed(1)} V${up(limOf(i)).toFixed(1)}` : `M0 ${up(limOf(0)).toFixed(1)}`)).join(' ')
                  const thrLine = thr.length > 1 ? thr.map((value, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${upT(value).toFixed(1)}`).join(' ') : ''
                  const peakA = Math.max(0, ...points.map((p) => p[ai] ?? 0))
                  const peakQ = Math.max(0, ...points.map((p) => p[qi] ?? 0))
                  const nowReq = running ? current?.requests?.[key] : null
                  const role = key === 'verify' ? t('ws.verifyModel') : (separate ? t('ws.model') : t('ws.modelShared'))
                  const tone = !state ? 'idle' : last?.reason === 'up' ? 'up' : last ? 'full' : 'idle'
                  const chip = autoOn && state ? (last ? CHIP[last.reason] ?? last.reason : t('ws.m.cHold')) : null
                  const history = steps.length
                    ? steps.map((step) => `${hhmmss(new Date(step.at))}  ${step.from}→${step.to}  ${AUTO_REASON[step.reason] ?? step.reason}（${t('ws.m.aThr', { n: step.thr })}）`).join('\n')
                    : (autoOn ? t('ws.m.aHint') : '')
                  const path = state ? [state.start, ...steps.map((step) => step.to)].slice(-7).join('→') : String(fixed)
                  const cls = slot ? 'v' : 'd'
                  return h('div', { key, className: `wd-conc wd-conc-${key}`, title: `${t('ws.m.cHint')}${history ? `\n\n${history}` : ''}` },
                    h('div', { className: 'wd-conc-h' },
                      h('b', {}, role),
                      h('span', {}, t('ws.m.cLimit'), h('em', {}, String(nowLimit))),
                      thr.length ? h('span', { className: 'wd-conc-thr', title: thruHint(key) }, `${thrLabel} `, h('em', {}, fmtTok(running ? thrNow : thrPeak)), running ? '' : ` ${t('ws.m.cPeakShort')}`) : null,
                      chip ? h('span', { className: `wd-conc-chip wd-conc-${tone}` }, chip) : null),
                    h('div', { className: 'ws-busy-plot wd-conc-plot' },
                      h('div', { className: 'ws-busy-gutter', 'aria-hidden': 'true' },
                        h('span', { title: limitOff ? t('ws.m.cLimOffHint', { n: limTop }) : undefined }, limitOff ? `${Math.round(top)}↑` : String(Math.round(top))), h('span', { className: 'ws-busy-zero' }, '0'), h('span', {}, t('ws.m.queueTag'))),
                      h('svg', { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'none', role: 'img', 'aria-label': `${role} ${t('ws.m.busy')}` },
                        empty ? null : h('path', { className: `ws-busy-f${cls}`, d: `${line((p) => up(p[ai] ?? 0))} L${W} ${AX} L0 ${AX} Z` }),
                        empty ? null : h('path', { className: `ws-busy-l${cls} ws-busy-q`, d: line((p) => down(p[qi] ?? 0)) }),
                        srvSeen ? h('path', { className: 'wd-conc-srvq', d: line((p, i) => down(srvRows[i]?.[1] ?? 0)) }) : null,
                        h('line', { className: 'ws-busy-axis', x1: 0, x2: W, y1: AX, y2: AX }),
                        empty ? h('line', { className: `wd-conc-lim wd-conc-lim-${cls}`, x1: 0, x2: W, y1: up(fixed), y2: up(fixed) }) : h('path', { className: `wd-conc-lim wd-conc-lim-${cls}`, d: stepLine }),
                        thrLine ? h('path', { className: 'wd-conc-thrline', d: thrLine }) : null,
                        empty ? null : h('path', { className: `wd-conc-act ws-busy-l${cls}`, d: line((p) => up(p[ai] ?? 0)) })),
                      h('div', { className: 'wd-conc-rg', 'aria-hidden': 'true' }, thr.length ? h('span', {}, fmtTok(thrMax)) : null),
                      empty ? h('span', { className: 'ws-busy-wait' }, running ? t('ws.m.busyCollect') : t('ws.m.busyIdle')) : null),
                    // Time span shown, under the plot.
                    empty ? null : h('div', { className: 'wd-conc-span' }, h('span', {}, `−${fmtSpan(spanMs)}`), h('span', {}, running ? t('ws.m.cNowTick') : t('ws.m.cEndTick'))),
                    srvNow?.available === true
                      ? h('div', { className: 'wd-conc-srv', title: srvHint(key) },
                        h('span', { className: 'wd-conc-srv-k' }, t('ws.m.srvTag')),
                        running
                          ? t('ws.m.srvLine', { running: srvNow.running ?? 0, waiting: srvNow.waiting ?? 0, kv: Math.round((srvNow.kv ?? 0) * 100), gen: srvNow.genRate === null || srvNow.genRate === undefined ? '—' : fmtTok(srvNow.genRate) })
                          : t('ws.m.srvPeakLine', { running: srvNow.peakRunning ?? 0, waiting: srvNow.peakWaiting ?? 0, kv: Math.round((srvNow.peakKv ?? 0) * 100) }))
                      : srvNow?.available === false ? h('div', { className: 'wd-conc-srv', title: t('ws.m.srvNaHint') }, h('span', { className: 'wd-conc-srv-k' }, t('ws.m.srvTag')), t('ws.m.srvNa')) : null,
                    h('div', { className: 'wd-conc-f' },
                      h('span', { className: 'ma-mono' }, autoOn ? path : t('ws.m.cFixed', { n: fixed })),
                      nowReq
                        ? h('span', {}, t('ws.m.cNow', { a: nowReq.active ?? 0, q: nowReq.queued ?? 0 }))
                        : (empty ? null : h('span', {}, t('ws.m.cPeak', { a: peakA, q: peakQ })))))
                }
                const fmtSpan = (ms) => (ms >= 3600000 ? `${(ms / 3600000).toFixed(ms >= 36000000 ? 0 : 1)} h` : `${Math.max(1, Math.round(ms / 60000))} min`)
                const viewSwitch = longRun ? h('div', { className: 'wd-conc-view', role: 'group' },
                  ['recent', 'all'].map((id) => h('button', { key: id, type: 'button', className: `ws-cmp-filter${view === id ? ' ws-on' : ''}`, onClick: () => setConcView(id) },
                    id === 'recent' ? t('ws.m.cRecent') : t('ws.m.cAll', { span: fmtSpan(fullSpan) })))) : null
                const concLegend = h('div', { className: 'wd-conc-lg' },
                  h('span', {}, h('i', { className: 'wd-lg-act' }), t('ws.m.lgAct')),
                  h('span', {}, h('i', { className: 'wd-lg-lim' }), t('ws.m.lgLim')),
                  h('span', {}, h('i', { className: 'wd-lg-thr' }), t('ws.m.lgThr')),
                  h('span', {}, h('i', { className: 'wd-lg-q' }), t('ws.m.lgQ')),
                  h('span', { title: t('ws.m.lgSrvQHint') }, h('i', { className: 'wd-lg-srvq' }), t('ws.m.lgSrvQ')))
                const concPanels = h('div', { className: 'wd-concs' }, viewSwitch, concLegend, cols.map((key) => concPanel(key)))
                return h(React.Fragment, {},
                  block('wd.secLoad', 'WORKLOAD', splitBar, sumLine),
                  block('wd.secModels', 'MODELS', table),
                  block('wd.secConc', 'CONCURRENCY', autoOn ? null : verdictBox, concPanels))
      }

      // ── Dark layout: station labels, alerts and readouts ──
      const lineTotal = planned || done
      const atIndex = (state) => STATIONS.indexOf(stationOf(state))
      const passedAt = (index) => done + inflight.filter((state) => atIndex(state) > index).length
      const stationLabels = {}
      STATIONS.forEach((id, index) => {
        const st = stationStates[id]
        const note = stationNotes[id] ?? {}
        let line1 = current ? `${passedAt(index)} / ${lineTotal || '—'}` : '—'
        let line2 = ''
        let tone = ''
        if (current && !running && st === 'idle' && note.load) line1 = note.load
        if (id === 'repair' && rounds.length) line1 = rounds.map(([round, count]) => `R${round} ${count}`).join(' · ')
        if (id === 'rescan' && current?.chunks) line1 = t('wd.chunks', { n: current.chunks })
        if (id === 'review' && current) line1 = reviewOpen > 0 ? t('wd.reviewLine', { files: counts.review, items: reviewOpen }) : (note.load ?? '—')
        if (id === 'deliver' && current) line1 = note.load ?? (current.output ? t('ws.delivered') : '—')
        let tone1 = ''
        // Assessment runs once, after review: no file count to show.
        if (id === 'assess' && running && !load[id]) line1 = '—'
        if (id === 'assess' && current && !running && note.load) {
          line1 = note.load
          tone1 = note.loadTone ?? ''
          if (note.sub) { line2 = note.sub; tone = 'warn' }
        }
        if (running && load[id] > 0) {
          line2 = t('wd.atStation', { n: load[id] })
          if (note.queue) {
            line2 += ` · ${t('wd.reqQueue', { n: note.queue })}`
            tone = note.queue >= 20 ? 'warn' : ''
          }
        }
        stationLabels[id] = [line1, line2, tone, tone1]
      })
      const shortPath = (path) => { const parts = String(path ?? '').split('/'); return parts.length > 2 ? `${parts[0]}/…/${parts[parts.length - 1]}` : String(path ?? '') }
      const GB = 1024 ** 3
      const mem = current?.memory
      const memRatio = mem?.heapLimit ? (running ? mem.heapUsed : mem.peakHeap) / mem.heapLimit : null
      const disk = current?.disk ?? null
      const failOf = (m) => (m?.calls ? Object.values(m.fails ?? {}).reduce((a, b) => a + b, 0) / m.calls : 0)
      const reviewItemsOpen = (reviewData?.files ?? []).flatMap((file) => file.items).filter((item) => !item.decision)
      const judgeOpen = reviewItemsOpen.filter((item) => !isImageLike(item.code)).length
      // Embedded images under review and what the model made of them.
      const imageItems = (reviewData?.files ?? []).flatMap((file) => file.items).filter((item) => item.code === 'opaque' && item.image)
      const imagesOpen = imageItems.filter((item) => !item.decision)
      const imagesSeen = imageItems.filter((item) => item.vision && !item.vision.error)
      const imageSuggest = imagesOpen.reduce((map, item) => (item.vision && !item.vision.error ? { ...map, [item.vision.suggestion]: (map[item.vision.suggestion] ?? 0) + 1 } : map), {})
      const imageCats = imagesSeen.reduce((map, item) => ({ ...map, [item.vision.category]: (map[item.vision.category] ?? 0) + 1 }), {})
      const openImages = () => {
        const first = (reviewData?.files ?? []).find((file) => file.items.some((item) => item.code === 'opaque' && item.image && !item.decision))
        openCompare({ relPath: first?.relPath ?? null, filter: 'images' })
        setCompareRows('opaque')
      }
      const alerts = []
      if (current?.status === 'failed') alerts.push({ tone: 'crit', tag: '失败', title: t('wd.aFailed'), sub: current.error ?? '' })
      if (disk?.free !== undefined && disk.free < 20 * GB) alerts.push({ tone: disk.free < 5 * GB ? 'crit' : 'warn', tag: '磁盘', title: t('wd.aDisk', { gb: (disk.free / GB).toFixed(1) }), sub: t('wd.aDiskSub') })
      if (memRatio !== null && memRatio >= 0.7) alerts.push({ tone: memRatio >= 0.85 ? 'crit' : 'warn', tag: '内存', title: t('wd.aMem', { pct: Math.round(memRatio * 100) }), sub: t('wd.aMemSub') })
      if (current && !running && current.assessment?.datasets?.length && current.assessment.pass === false) {
        const as = current.assessment
        const lv = assessLevelText(current)
        alerts.push({ tone: 'crit', tag: '评估', onClick: () => setStationSel('assess'), title: t('ws.as.alert', { a: fmtA(as.a), k: as.k, need: as.requiredK }), sub: t('ws.as.alertSub', { level: lv }) })
      }
      if (judgeOpen > 0) {
        alerts.push({ tone: 'warn', tag: '复核', onClick: () => openCompare({ filter: 'review' }), title: t('wd.aJudge', { n: judgeOpen }), sub: t('wd.aReviewSub') })
      }
      if (suspiciousCount() > 0) {
        alerts.push({ tone: 'warn', tag: '复核', onClick: () => openCompare({ filter: 'suspicious' }), title: t('wd.aSuspicious', { n: suspiciousCount() }), sub: t('wd.aSuspiciousSub') })
      }
      if (imagesOpen.length > 0) {
        // Images: how many, and once read by the model, its suggestions.
        const job = reviewData?.imageCheck
        const sub = job?.state === 'running' ? t('ws.vis.running', { done: job.done, total: job.total })
          : imageSuggest.remove || imageSuggest.keep ? [imageSuggest.remove ? `${t('ws.vis.s.remove')} ${imageSuggest.remove}` : null, imageSuggest.keep ? `${t('ws.vis.s.keep')} ${imageSuggest.keep}` : null, imageSuggest.unknown ? `${t('ws.vis.s.unknown')} ${imageSuggest.unknown}` : null].filter(Boolean).join(' · ')
            : config?.imageCheck ? t('wd.aImagesRead') : t('wd.aImagesBulk')
        alerts.push({ tone: 'warn', tag: '图片', onClick: openImages, title: t('wd.aImages', { n: imagesOpen.length }), sub })
      }
      const otherOpaque = reviewOpen - judgeOpen - imagesOpen.length
      if (otherOpaque > 0) alerts.push({ tone: 'info', tag: '复核', onClick: () => openCompare({ filter: 'review' }), title: t('wd.aOpaque', { n: otherOpaque }), sub: t('wd.aReviewSub') })
      for (const key of ['detect', 'verify']) {
        const m = totals.models?.[key]
        const rateFail = failOf(m)
        if (m?.calls >= 20 && rateFail > 0.02) alerts.push({ tone: 'warn', tag: '模型', title: t('wd.aModelFail', { role: key === 'verify' ? t('ws.verifyModel') : t('ws.model'), pct: (rateFail * 100).toFixed(1) }), sub: t('wd.aModelFailSub', { n: m.retries ?? 0 }) })
      }
      if ((current?.warnings?.length ?? 0) > 0) alerts.push({ tone: 'info', tag: '提示', title: t('wd.aNotes', { n: current.warnings.length }), sub: current.warnings[0].slice(0, 60), onClick: () => { setView('drawer'); setDrawer('warn') } })
      if (!running && current?.resumable && !anyRunning) alerts.push({ tone: 'info', tag: '续跑', title: t('wd.aResume'), sub: t('ws.resumeHint'), onClick: resumeRun })
      const RANK = { crit: 0, warn: 1, info: 2, ok: 3 }
      alerts.sort((a, b) => RANK[a.tone] - RANK[b.tone])
      if (alerts.length === 0) alerts.push({ tone: 'ok', tag: '正常', title: current ? t('wd.aNone') : t('wd.aIdle'), sub: '' })
      // To do and alerts, top-right of the line: at most 3 (then "+N"),
      // notices in one line, the worst one marked; folds to a pill when narrow.
      const ALERT_COLOR = { crit: 'var(--dsw-alias-state-error-primary)', warn: 'var(--dsw-alias-state-warn-primary)', ok: 'var(--dsw-alias-state-success-primary)', info: 'var(--wd-ink3)' }
      const alertOverlay = () => {
        if (!current) return null
        const real = alerts.filter((a) => a.tone !== 'ok')
        const worst = real[0]?.tone ?? 'ok'
        if (real.length === 0) {
          return h('div', { className: 'wd-ov wd-ov-tr wd-al-ok' }, h('i', { className: 'wd-al-dot' }), h('span', {}, alerts[0].title))
        }
        const shown = alertAll ? real : real.slice(0, 3)
        const toggle = (event) => {
          const list = event.currentTarget.parentElement.querySelector('.wd-al-list')
          const visible = list && window.getComputedStyle(list).display !== 'none'
          setAlertFold(visible ? 'shut' : 'open')
        }
        return h('div', { className: `wd-ov wd-ov-tr wd-al-${worst}${alertFold ? ` wd-ov-${alertFold}` : ''}` },
          h('button', { type: 'button', className: 'wd-al-head', onClick: toggle, title: t('ws.collapse') },
            h('i', { className: 'wd-al-dot', style: { background: ALERT_COLOR[worst] } }),
            h('b', {}, t('wd.alerts')), enKicker('ALERTS'),
            h('span', { className: 'wd-al-n' }, String(real.length))),
          h('div', { className: 'wd-al-list' },
            shown.map((a, index) => h('button', {
              key: index, type: 'button', className: `wd-alert wd-alert-${a.tone}`, 'data-click': a.onClick ? '1' : undefined, onClick: a.onClick, disabled: !a.onClick,
            },
              h('i', { style: { background: ALERT_COLOR[a.tone] } }),
              h('div', { style: { minWidth: 0 } }, h('b', {}, a.title), a.sub && a.tone !== 'info' ? h('small', {}, a.sub) : null),
              h('span', { className: `wd-chip wd-c-${a.tone}` }, a.tag))),
            real.length > 3 ? h('button', { type: 'button', className: 'ma-link wd-al-more', onClick: () => setAlertAll(!alertAll) },
              alertAll ? t('wd.aLess') : t('wd.aMore', { n: real.length - 3 })) : null))
      }
      const etaMin = running && rate > 0 && planned > done ? (planned - done) / rate : null
      const fmtEta = (min) => (min >= 60 ? `${Math.floor(min / 60)}:${String(Math.round(min % 60)).padStart(2, '0')}` : `${Math.max(1, Math.round(min))}`)
      // Ring gauge; `peak` (0..1) puts a gray dot where the highest value so far sits.
      const gauge = (label, ratio, detail, tone = '', title = '', peak = null) => {
        const r = 23
        const len = 2 * Math.PI * r
        const v = ratio === null || ratio === undefined || !Number.isFinite(ratio) ? null : Math.max(0, Math.min(1, ratio))
        const pk = peak === null || peak === undefined || !Number.isFinite(peak) || v === null ? null : Math.max(v, Math.min(1, peak))
        const angle = pk === null ? 0 : pk * 2 * Math.PI - Math.PI / 2
        const color = tone === 'crit' ? 'var(--dsw-alias-state-error-primary)' : tone === 'warn' ? 'var(--dsw-alias-state-warn-primary)' : 'var(--ws-accent)'
        return h('div', { className: 'wd-gauge', title },
          h('svg', { viewBox: '0 0 58 58' },
            h('circle', { className: 'wd-g-track', cx: 29, cy: 29, r }),
            v === null ? null : h('circle', { className: 'wd-g-arc', cx: 29, cy: 29, r, stroke: color, strokeDasharray: `${(len * v).toFixed(1)} ${len.toFixed(1)}` }),
            pk !== null && pk > 0 ? h('circle', { className: 'wd-g-peak', cx: (29 + r * Math.cos(angle)).toFixed(2), cy: (29 + r * Math.sin(angle)).toFixed(2), r: 3.4 }, h('title', {}, t('wd.peakAt', { pct: Math.round(pk * 100) }))) : null,
            h('text', { x: 29, y: 33, textAnchor: 'middle' }, v === null ? '—' : `${Math.round(v * 100)}%`)),
          h('span', {}, label),
          h('small', {}, detail))
      }
      // Batch switcher: the header status card opens the list of all batches.
      const runsPopover = () => h('div', { className: 'wd-pop wd-runs-pop', role: 'dialog' },
            h('div', { className: 'wd-roh' },
              h('b', {}, t('runs.title')),
              h('span', { className: 'wd-sp' }),
              runs.some((run) => run.status !== 'running')
                ? h('button', { className: 'ma-btn ma-small ws-clear', onClick: () => setDeleting({ all: true, deliverable: false, busy: false, error: '' }) }, t('ws.del.clear'))
                : null,
              h('button', { className: 'ma-btn ma-small', onClick: openRoot, title: t('runs.openHint') }, t('runs.open')),
              h('button', { className: 'ma-btn ma-small', onClick: refreshRuns }, t('runs.refresh'))),
            runs.length === 0
              ? h('p', { className: 'ma-empty' }, t('runs.empty'))
              : h('div', { className: 'wd-runs' }, runs.map((run) => h('div', {
                key: run.id, role: 'button', tabIndex: 0,
                className: `ws-run${run.id === viewId ? ' ws-run-on' : ''}`,
                onClick: () => { selectRun(run.id); setRunsOpen(false); setView('line') },
                onKeyDown: (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); selectRun(run.id); setRunsOpen(false); setView('line') } },
              },
                h('div', { className: 'ws-run-top' },
                  h('span', { className: 'ws-run-name', title: run.selection?.length ? run.selection.join('\n') : (run.inputDir ?? '') }, run.selection?.length > 1 ? t('ws.pickedName', { first: run.selection[0], count: run.selection.length }) : (baseName(run.inputDir) || run.id)),
                  h('span', { className: statusClass(run.status) }, t(`status.${run.status}`)),
                  run.status !== 'running'
                    ? h('button', {
                      type: 'button', className: 'ws-run-del', title: t('ws.del.title'), 'aria-label': t('ws.del.title'),
                      onClick: (event) => { event.stopPropagation(); setDeleting({ run, deliverable: false, busy: false, error: '' }) },
                    }, '✕')
                    : null),
                h('div', { className: 'ws-run-meta' },
                  h('span', {}, `${formatTime(run.startedAt)}${run.source ? ` · ${t(`ws.src.${run.source.kind}`)}` : ''}`),
                  run.resumes ? h('span', { className: 'ws-run-resume' }, t('ws.resumes', { n: run.resumes }))
                    : run.resumedFrom ? h('span', { className: 'ws-run-resume', title: run.resumedFrom }, t('ws.resumedFrom', { id: run.resumedFrom.slice(-6) })) : null,
                  h('span', {}, `${run.files ?? 0} ${t('ws.unitFiles')} · ${run.entities ?? 0} ${t('ws.unitEntities')}${run.unresolved ? ` · ⚠ ${run.unresolved}` : ''}`))))))
      // [id, label, count, hot, group start]: the line view, then its details
      // grouped as results / process / conclusions ('sep' = divider, 'gap' = spacing).
      const TABS = [
        ['line', t('wd.tab.line')],
        ['parts', t('ws.tab.parts'), 0, false, 'sep'],
        ['review', t('wd.tab.review'), reviewOpen, true],
        ['calls', t('ws.tab.calls'), 0, false, 'gap'],
        ['cross', t('ws.tab.cross')],
        ['log', t('ws.tab.log')],
        ['warn', t('ws.tab.warn'), current?.warnings?.length ?? 0, false, 'gap'],
        ['advice', t('ws.tab.advice'), adviceCount],
        ['report', t('ws.tab.report')],
      ]
      const tabOn = (id) => (id === 'line' ? view === 'line' : view === 'drawer' && drawer === id)
      const openTab = (id) => {
        if (id === 'line') { setView(id); return }
        if (id === 'review') { if (adviceRunId) openCompare(); return }
        if (id === 'log' || id === 'calls') { followLog.current = true; setLogPinned(false) }
        setDrawer(id)
        setView('drawer')
      }
      const helpRows = (services.ctx?.locale?.getLocale?.().active === 'zh' ? HELP.zh : HELP.en).stageRows
      const modelRow = (key) => {
        const m = totals.models?.[key]
        const name = key === 'verify' ? verifierName : detectorName
        return h('div', { className: 'wd-kv' },
          h('div', {}, h('span', {}, 'MODEL'), h('b', { style: { fontSize: 12 } }, name || '—')),
          h('div', {}, h('span', {}, 'CALLS'), h('b', {}, compact(m?.calls ?? 0))),
          h('div', {}, h('span', {}, 'FAIL'), h('b', { style: failOf(m) > 0.02 ? { color: 'var(--dsw-alias-state-warn-primary)' } : undefined }, `${(failOf(m) * 100).toFixed(1)}%`)),
          h('div', {}, h('span', {}, 'PER CALL'), h('b', {}, m?.okN ? `${(m.msSum / m.okN / 1000).toFixed(1)}s` : '—')))
      }
      // Small charts for the step details.
      const histo = (values, { bins = 12, fmt = (v) => String(Math.round(v)), color = 'var(--ws-accent)', unit = '' } = {}) => {
        const list = values.filter((v) => Number.isFinite(v) && v >= 0)
        if (list.length < 2) return h('p', { className: 'wd-desc', style: { margin: 0 } }, '—')
        const sorted = [...list].sort((x, y) => x - y)
        const hi = sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.98))] || sorted[sorted.length - 1] || 1
        const counts = new Array(bins).fill(0)
        for (const v of list) counts[Math.min(bins - 1, Math.floor((v / (hi || 1)) * bins))] += 1
        const max = Math.max(1, ...counts)
        const med = sorted[Math.floor(sorted.length / 2)]
        return h('div', { className: 'wd-hist' },
          h('div', { className: 'wd-hist-bars' }, counts.map((n, i) => h('i', { key: i, title: `${fmt((hi / bins) * i)}–${fmt((hi / bins) * (i + 1))}${unit}：${n}`, style: { height: `${Math.max(n ? 6 : 0, (n / max) * 100)}%`, background: color } }))),
          h('div', { className: 'wd-hist-axis' }, h('span', {}, `0`), h('span', {}, `${t('wd.median')} ${fmt(med)}${unit}`), h('span', {}, `${fmt(hi)}${unit}`)))
      }
      const rankBars = (rows, color = 'var(--ws-accent)') => {
        const max = Math.max(1, ...rows.map(([, n]) => n))
        return h('div', { className: 'wd-rank' }, rows.map(([label, n, tone]) => h(React.Fragment, { key: label },
          h('span', { title: label }, label),
          h('div', {}, h('i', { style: { width: `${(n / max) * 100}%`, background: tone ?? color } })),
          h('b', {}, compact(n)))))
      }
      const ring = (ratio, center, sub) => {
        const r = 30
        const len = 2 * Math.PI * r
        const v = Math.max(0, Math.min(1, ratio || 0))
        return h('div', { className: 'wd-ring' },
          h('svg', { viewBox: '0 0 76 76' },
            h('circle', { className: 'wd-g-track', cx: 38, cy: 38, r, style: { strokeWidth: 7 } }),
            h('circle', { className: 'wd-g-arc', cx: 38, cy: 38, r, stroke: 'var(--ws-accent)', style: { strokeWidth: 7 }, strokeDasharray: `${(len * v).toFixed(1)} ${len.toFixed(1)}` }),
            h('text', { x: 38, y: 42, textAnchor: 'middle' }, center)),
          sub ? h('small', {}, sub) : null)
      }
      const section = (title, body, extra = null) => h('div', { className: 'wd-sec' }, h('div', { className: 'wd-sec-h' }, h('span', {}, title), extra), body)
      const stepCalls = (id) => {
        const stages = CALL_STAGES[id]
        if (!stages || callLog.id !== current?.id) return null
        return callLog.entries.filter((entry) => stages.includes(entry.stage))
      }
      // Effect assessment (K anonymity, A = K × S × E) and its Word report.
      const openFormal = async (options) => {
        setError('')
        try {
          await call('formalReport', { runId: current.id, ...options })
        } catch (cause) {
          setError(message(cause))
        }
      }
      const assessDetail = () => {
        const as = current?.assessment
        const RED = 'var(--dsw-alias-state-error-primary)'
        const GREEN = 'var(--dsw-alias-state-success-primary)'
        if (!as) return [h('p', { key: 'none', className: 'wd-desc', style: { margin: 0 } }, running ? t('wd.loading') : '—')]
        const level = assessLevel(current)
        const out = []
        out.push(h('p', { key: 'basis', className: 'wd-desc', style: { margin: 0 } }, t('ws.as.basis')))
        if (as.datasets?.length) {
          out.push(h('div', {
            key: 'verdict',
            style: { border: `1px solid ${as.pass ? GREEN : RED}`, borderRadius: 8, padding: '10px 12px', background: `color-mix(in srgb, ${as.pass ? GREEN : RED} 8%, transparent)` },
          },
          h('div', { style: { display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' } },
            h('b', { style: { fontSize: 26, color: as.pass ? GREEN : RED } }, `A = ${fmtA(as.a)}`),
            h('span', { style: { color: as.pass ? GREEN : RED, fontWeight: 700 } }, as.pass ? t('ws.as.pass') : t('ws.as.fail'))),
          h('div', { className: 'wd-desc', style: { marginTop: 4 } }, `A = K × S × E = ${as.k} × ${as.scene?.factor} × ${fmtA(as.environment)}`)))
        } else {
          out.push(h('p', { key: 'nc', className: 'wd-desc', style: { margin: 0 } }, t('ws.as.notComputed')))
        }
        out.push(h('div', { key: 'kv', className: 'wd-kv' },
          h('div', {}, h('span', {}, t('ws.as.k')), h('b', { style: as.datasets?.length && !as.pass ? { color: RED } : undefined }, as.k ?? '—'), h('small', { className: 'wd-desc' }, ` ${t('ws.as.need', { k: as.requiredK })}`)),
          h('div', {}, h('span', {}, t('ws.as.scene')), h('b', {}, as.scene?.factor ?? '—'), h('small', { className: 'wd-desc' }, ` ${as.scene?.share ?? ''}`)),
          h('div', {}, h('span', {}, t('ws.as.env')), h('b', {}, fmtA(as.environment))),
          h('div', {}, h('span', {}, t('ws.as.level')), h('b', { style: { color: level && level >= 3 ? GREEN : RED } }, level ? t('ws.as.levelN', { n: level }) : t('ws.as.levelNone')))))
        if (current?.withheld) out.push(h('p', { key: 'draft', className: 'wd-desc', style: { margin: 0, color: 'var(--dsw-alias-state-warn-primary)' } }, t('ws.as.draftNote')))
        if (as.datasets?.length) {
          out.push(section(t('ws.as.datasets'), h('div', { className: 'wd-ovr-list' }, as.datasets.slice(0, 30).map((item) => h('div', {
            key: item.name, title: item.columns.map((column) => `${column.name}(${column.distinct})`).join('、'),
            style: { padding: '4px 0', borderBottom: '1px solid var(--wd-line, rgba(127,127,127,.15))' },
          },
          h('div', { style: { display: 'flex', gap: 8, justifyContent: 'space-between' } },
            h('span', { style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0 } }, shortPath(item.name)),
            h('b', { style: { color: item.pass ? GREEN : RED, whiteSpace: 'nowrap' } }, `K ${item.k} · A ${fmtA(item.a)}${item.pass ? '' : ' ✗'}`)),
          h('div', { className: 'wd-desc', style: { fontSize: 11 } }, item.columns.map((column) => `${column.name}(${column.distinct})`).join('、')),
          !item.pass && item.bestDrop ? h('div', { style: { fontSize: 11, color: RED } }, t('ws.as.drop', { column: item.bestDrop.column, k: item.bestDrop.k })) : null)))))
        }
        if (as.unstructured?.text) out.push(h('p', { key: 'un', className: 'wd-desc', style: { margin: 0 } }, t('ws.as.unstructured', { n: as.unstructured.text })))
        if (as.unstructured?.tooLarge) out.push(h('p', { key: 'big', className: 'wd-desc', style: { margin: 0 } }, t('ws.as.tooLarge', { n: as.unstructured.tooLarge })))
        out.push(h('div', { key: 'btns', className: 'ma-actions', style: { flexWrap: 'wrap' } },
          h('button', { className: 'ma-btn ma-primary', onClick: () => openFormal({ open: true }) }, t('ws.as.open')),
          h('button', { className: 'ma-btn ma-small', onClick: () => openFormal({ open: true, reveal: true }) }, t('ws.as.reveal')),
          h('button', { className: 'ma-btn ma-small', onClick: () => openFormal({ regenerate: true }) }, t('ws.as.regen'))))
        if (current?.formalReport?.path) out.push(h('div', { key: 'path', className: 'wd-path' }, h('span', { title: current.formalReport.path }, current.formalReport.path)))
        out.push(h('p', { key: 'sign', className: 'wd-desc', style: { margin: 0, fontSize: 11 } }, t('ws.as.signNote')))
        return out
      }
      const stationDetail = (id) => {
        const index = STATIONS.indexOf(id)
        const st = stationStates[id]
        const note = stationNotes[id] ?? {}
        const here = inflight.filter((state) => stationOf(state) === id)
        const row = helpRows?.[id] ?? ['', '']
        const passed = current ? passedAt(index) : 0
        const calls = stepCalls(id)
        const parts = []
        // Model steps: outcomes, latency and token use of this step's calls.
        if (CALL_STAGES[id]) {
          if (!calls) parts.push(section(t('wd.dCalls'), h('p', { className: 'wd-desc', style: { margin: 0 } }, t('wd.loading'))))
          else {
            const ok = calls.filter((c) => c.result === 'ok').length
            const cached = calls.filter((c) => c.result === 'cached').length
            const failed = calls.length - ok - cached
            const byResult = {}
            for (const c of calls) if (c.result !== 'ok' && c.result !== 'cached') byResult[c.result] = (byResult[c.result] ?? 0) + 1
            parts.push(section(t('wd.dCalls'), h(React.Fragment, {},
              h('div', { className: 'wd-stack', style: { height: 10 } },
                ok ? h('i', { style: { flex: ok, background: 'var(--dsw-alias-state-success-primary)' } }) : null,
                cached ? h('i', { style: { flex: cached, background: 'var(--wd-ink3)' } }) : null,
                failed ? h('i', { style: { flex: failed, background: 'var(--dsw-alias-state-warn-primary)' } }) : null),
              h('div', { className: 'wd-lg' },
                h('span', {}, t('wd.dOk'), h('b', {}, compact(ok))),
                cached ? h('span', {}, t('wd.dCached'), h('b', {}, compact(cached))) : null,
                h('span', {}, t('wd.dFailed'), h('b', { style: failed ? { color: 'var(--dsw-alias-state-warn-primary)' } : undefined }, compact(failed))),
                Object.keys(byResult).length ? h('span', { style: { color: 'var(--wd-ink3)' } }, Object.entries(byResult).map(([k, n]) => `${callResultLabel(t, k)} ${n}`).join(' · ')) : null)),
              h('span', { className: 'wd-cap' }, `${compact(calls.length)} ${t('wd.dTimes')}`)))
            parts.push(section(t('wd.dLatency'), histo(calls.filter((c) => c.result === 'ok').map((c) => c.ms / 1000), { fmt: (v) => (v < 10 ? v.toFixed(1) : String(Math.round(v))), unit: 's' })))
            parts.push(section(t('wd.dInput'), histo(calls.filter((c) => c.result === 'ok').map((c) => c.in ?? 0), { fmt: (v) => compact(Math.round(v)), color: 'var(--wd-vio)' })))
          }
        }
        if (id === 'prescan') {
          const byExt = {}
          for (const f of files) { const ext = (String(f.relPath).match(/\.([a-z0-9]+)$/i)?.[1] ?? '—').toLowerCase(); byExt[ext] = (byExt[ext] ?? 0) + 1 }
          parts.push(section(t('wd.dTypes'), rankBars(Object.entries(byExt).sort((x, y) => y[1] - x[1]).slice(0, 6))))
          const sk = current?.skipped ?? {}
          const skipped = Object.entries(sk.unsupportedByExt ?? {})
          parts.push(section(t('wd.dSkipped'), skipped.length || sk.overLimit || sk.zipFailed
            ? rankBars([...skipped.map(([ext, n]) => [ext, n, 'var(--wd-ink3)']), ...(sk.overLimit ? [[t('wd.dOverLimit'), sk.overLimit, 'var(--dsw-alias-state-warn-primary)']] : []), ...(sk.zipFailed ? [[t('wd.dZipFailed'), sk.zipFailed, 'var(--dsw-alias-state-error-primary)']] : [])])
            : h('p', { className: 'wd-desc', style: { margin: 0 } }, t('wd.dNone'))))
          if (current?.paths?.renamed) parts.push(h('p', { className: 'wd-desc', style: { margin: 0 } }, t('wd.dRenamed', { n: current.paths.renamed })))
        }
        if (id === 'read') {
          const cov = totals.coverage
          if (cov?.total) {
            const plain = Math.max(0, cov.inspected - cov.decoded)
            parts.push(section(t('wd.dCoverage'), h(React.Fragment, {},
              h('div', { className: 'wd-stack', style: { height: 10 } },
                h('i', { style: { flex: plain, background: 'var(--ws-accent)' } }),
                h('i', { style: { flex: cov.decoded, background: 'var(--wd-vio)' } }),
                h('i', { style: { flex: cov.opaqueBytes || 0, background: 'var(--dsw-alias-state-warn-primary)' } }),
                h('i', { style: { flex: Math.max(0, cov.total - cov.inspected - (cov.opaqueBytes || 0)), background: 'var(--wd-empty)' } })),
              h('div', { className: 'wd-lg', style: { flexWrap: 'wrap' } },
                h('span', {}, t('wd.dPlain'), h('b', {}, fmtBytes(plain))),
                h('span', {}, t('wd.dDecoded'), h('b', {}, fmtBytes(cov.decoded))),
                h('span', {}, t('wd.dOpaque'), h('b', {}, `${fmtBytes(cov.opaqueBytes || 0)} · ${cov.opaque}`)),
                h('span', {}, t('wd.dStructure'), h('b', {}, fmtBytes(Math.max(0, cov.total - cov.inspected - (cov.opaqueBytes || 0)))))))))
          }
          parts.push(section(t('wd.dSizes'), histo(files.map((f) => (f.bytes ?? 0) / 1024), { fmt: (v) => (v >= 1024 ? `${(v / 1024).toFixed(1)}M` : `${Math.round(v)}K`) })))
        }
        if (id === 'discover') parts.push(section(t('ws.byType'), rankBars(byType.slice(0, 8))))
        if (id === 'rules' || id === 'review') {
          const codes = {}
          for (const f of files) for (const issue of f.issues ?? []) if (issue.severity === 'error' || id === 'rules') codes[issue.code] = (codes[issue.code] ?? 0) + 1
          const rows = Object.entries(codes).sort((x, y) => y[1] - x[1]).slice(0, 8).map(([code, n]) => [ISSUE_ZH[code] ?? code, n, OPAQUE_REVIEW.has(code) ? 'var(--wd-ink3)' : 'var(--dsw-alias-state-warn-primary)'])
          parts.push(section(id === 'rules' ? t('wd.dFindings') : t('wd.dReviewWhy'), rows.length ? rankBars(rows) : h('p', { className: 'wd-desc', style: { margin: 0 } }, t('wd.dNone'))))
        }
        if (id === 'review' && reviewOpen > 0) {
          parts.push(h('div', { className: 'wd-kv' },
            h('div', {}, h('span', {}, t('wd.dJudge')), h('b', { style: { color: 'var(--dsw-alias-state-warn-primary)' } }, String(judgeOpen))),
            h('div', {}, h('span', {}, t('wd.dBulk')), h('b', {}, String(Math.max(0, reviewOpen - judgeOpen))))))
          parts.push(h('button', { className: 'ma-btn ma-primary', onClick: () => openCompare({ filter: 'review' }) }, `${t('ws.cmp.openReview', { count: reviewOpen })} →`))
        }
        if (id === 'review' && imageItems.length) {
          const job = reviewData?.imageCheck
          const decidedImages = imageItems.length - imagesOpen.length
          parts.push(section(t('wd.dImages', { n: imageItems.length }), h(React.Fragment, {},
            h('div', { className: 'wd-kv' },
              h('div', {}, h('span', {}, t('wd.dImagesRead')), h('b', {}, job?.state === 'running' ? `${job.done}/${job.total}` : `${imagesSeen.length}`)),
              h('div', {}, h('span', {}, t('wd.dImagesDone')), h('b', {}, `${decidedImages}`))),
            imagesSeen.length ? rankBars(Object.entries(imageCats).sort((x, y) => y[1] - x[1]).map(([category, n]) => [t(`ws.vis.cat.${category}`), n, ['signature', 'seal', 'face', 'id_document'].includes(category) ? 'var(--dsw-alias-state-error-primary)' : 'var(--ws-accent)'])) : h('p', { className: 'wd-desc', style: { margin: 0 } }, config?.imageCheck ? t('wd.dImagesNone') : t('ws.vis.offHint')),
            imagesSeen.length ? h('div', { className: 'wd-lg' },
              ['remove', 'keep', 'unknown'].map((key) => h('span', { key }, t(`ws.vis.s.${key}`), h('b', { style: key === 'remove' && imageSuggest.remove ? { color: 'var(--dsw-alias-state-error-primary)' } : undefined }, String(imageSuggest[key] ?? 0))))) : null)))
          if (imagesOpen.length) parts.push(h('button', { className: 'ma-btn', onClick: openImages }, `${t('wd.dImagesOpen', { n: imagesOpen.length })} →`))
        }
        if (id === 'repair' && rounds.length) parts.push(section(t('wd.dRounds'), rankBars(rounds.map(([r, n]) => [t('wd.dRound', { n: r }), n]))))
        if (id === 'repair' || id === 'pack' || id === 'rescan') {
          const fileRounds = {}
          for (const f of files) fileRounds[f.rounds ?? 1] = (fileRounds[f.rounds ?? 1] ?? 0) + 1
          if (id === 'repair') parts.push(section(t('wd.dFileRounds'), rankBars(Object.entries(fileRounds).sort((x, y) => x[0] - y[0]).map(([r, n]) => [t('wd.dRound', { n: r }), n]))))
        }
        if (id === 'pack' || id === 'deliver') {
          parts.push(section(t('wd.dOutcome'), h(React.Fragment, {},
            h('div', { className: 'wd-stack', style: { height: 10 } }, ['clean', 'review', 'failed'].map((key) => counts[key] ? h('i', { key, style: { flex: counts[key], background: key === 'clean' ? 'var(--dsw-alias-state-success-primary)' : key === 'review' ? 'var(--dsw-alias-state-warn-primary)' : 'var(--dsw-alias-state-error-primary)' } }) : null)),
            h('div', { className: 'wd-lg' }, h('span', {}, t('file.clean'), h('b', {}, String(counts.clean))), h('span', {}, t('file.review'), h('b', {}, String(counts.review))), h('span', {}, t('file.failed'), h('b', {}, String(counts.failed)))))))
        }
        if (id === 'pack' || id === 'rescan') parts.push(section(t('wd.dFileTime'), histo(files.map((f) => (f.durationMs ?? 0) / 1000), { fmt: (v) => (v < 10 ? v.toFixed(1) : String(Math.round(v))), unit: 's' })))
        if (id === 'rescan') parts.push(h('p', { className: 'wd-desc', style: { margin: 0 } }, t('wd.dChunks', { n: current?.chunks ?? 1, files: files.length })))
        if (id === 'assess') parts.push(...assessDetail())
        if (id === 'deliver') {
          parts.push(h('p', { className: 'wd-desc', style: { margin: 0 } }, current?.withheld ? t('ws.withheld') : current?.output ? t('ws.delivered') : '—'))
          if (current?.output || current?.runDir) parts.push(h('div', { className: 'wd-path' }, h('span', { title: current.output ?? current.runDir }, current.output ?? current.runDir), h('button', { className: 'ma-btn ma-small', onClick: copyPath }, copied ? t('detail.copied') : t('detail.copy'))))
        }
        if (id === 'blind') parts.push(crossCheckPanel())
        // Slowest files at this step (by whole-file time), for model steps and packing.
        if (['discover', 'blind', 'repair', 'pack'].includes(id) && files.length > 3) {
          const slow = [...files].sort((x, y) => (y.durationMs ?? 0) - (x.durationMs ?? 0)).slice(0, 5)
          parts.push(section(t('wd.dSlow'), h('div', { className: 'wd-ovr-list' }, slow.map((f) => h('div', { key: f.relPath, className: 'wd-ovr', style: { gridTemplateColumns: 'minmax(0,1fr) 54px' }, title: f.relPath },
            h('span', {}, shortPath(f.relPath)), h('b', {}, `${((f.durationMs ?? 0) / 1000).toFixed(1)}s`))))))
        }
        return h(React.Fragment, {},
          h('div', { className: 'wd-sh' },
            h('span', { className: 'wd-cap' }, `S${String(index + 1).padStart(2, '0')}`),
            h('b', {}, t(`ws.st.${id}`)),
            h('span', { className: `wd-chip ${st === 'active' ? 'wd-c-ok' : st === 'warn' ? 'wd-c-warn' : 'wd-c-info'}` }, t(`wd.state.${st}`)),
            h('small', {}, h('button', { type: 'button', className: 'ma-link', onClick: () => setStationSel(null) }, `← ${t('wd.backOverview')}`))),
          h('p', { className: 'wd-desc', style: { margin: 0 } }, row[0], h('br'), h('span', { style: { color: 'var(--wd-ink3)' } }, `→ ${row[1]}`)),
          h('div', { className: 'wd-head2' },
            (() => {
              // Manual review: items decided out of all items; elsewhere files passed.
              if (id === 'review') {
                const all = (reviewData?.files ?? []).flatMap((file) => file.items)
                const decided = all.filter((item) => item.decision).length
                return all.length ? ring(decided / all.length, `${progressPct(decided, all.length)}%`, t('wd.decided', { n: decided, total: all.length })) : ring(1, '—', t('wd.dNone'))
              }
              return ring(lineTotal ? passed / lineTotal : 0, lineTotal ? `${Math.round((passed / lineTotal) * 100)}%` : '—', `${passed} / ${lineTotal || '—'}`)
            })(),
            h('div', { className: 'wd-kv', style: { flex: 1 } },
              h('div', {}, h('span', {}, t('wd.kHere')), h('b', {}, String(load[id] ?? 0))),
              h('div', {}, h('span', {}, t('wd.kQueue')), h('b', { style: note.queue >= 20 ? { color: 'var(--dsw-alias-state-warn-primary)' } : undefined }, String(note.queue ?? 0))),
              id === 'discover' || id === 'repair' ? h('div', { style: { gridColumn: '1 / -1' } }, h('span', {}, t('ws.model')), h('b', { style: { fontSize: 12 } }, detectorName || '—')) : null,
              id === 'blind' ? h('div', { style: { gridColumn: '1 / -1' } }, h('span', {}, t('ws.verifyModel')), h('b', { style: { fontSize: 12 } }, verifierName || detectorName || '—')) : null)),
          ...parts.map((part, i) => h(React.Fragment, { key: i }, part)),
          here.length
            ? section(`${t('wd.inflight')} · ${here.length}`, h('div', { className: 'wd-ovr-list' }, here.slice(0, 8).map((state) => h('div', { key: state.file, className: 'wd-ovr', style: { gridTemplateColumns: 'minmax(0,1fr) 40px 40px' }, title: state.file },
              h('span', {}, shortPath(state.file)), h('i', {}, `R${state.round || 1}`), h('b', {}, `${progressPct(Math.min(1, Number(state.fraction) || 0), 1)}%`)))))
            : null)
      }

      return h('div', { className: `ma-page ws-page ws-ctl ${hostDark ? 'ws-dark' : 'ws-light'}`, ref: rootRef },
        h('style', { key: 'ma-style' }, CSS + WS_CSS + DARK_CSS),
        // ── Header ──
        h('header', { className: 'ws-head' },
          h('div', { className: 'ws-brand' },
            h('span', { className: 'ws-brand-mark' }, h(AnonymizerIcon, { size: 18 })),
            h('div', {},
              h('h2', {}, t('ws.title')),
              h('span', {}, t('ws.subtitle')))),
          h('div', { className: `ws-status ws-s-${lineStatus}` },
            h('span', { className: 'ws-lamp' }),
            h('div', {},
              h('b', {}, lineStatus === 'idle' ? t('ws.idle') : t(`status.${lineStatus}`)),
              h('span', { className: 'ma-mono' }, current?.id ?? '—'),
              current?.resumes
                ? h('span', { className: 'ws-run-resume', title: t('ws.resumesHint', { at: formatTime(current.resumedAt) }) }, t('ws.resumes', { n: current.resumes }))
                : current?.resumedFrom
                  ? h('span', { className: 'ws-run-resume', title: current.resumedFrom }, t('ws.resumedFrom', { id: current.resumedFrom.slice(-6) }))
                  : (current?.source ? sourceLabel(current.source) : null))),
          h('span', { className: 'wd-sp' }),
          h('div', { className: 'ws-clock wd-clk' }, h('span', {}, t('ws.m.elapsed')), h('b', {}, clock(elapsed))),
          // Completion beside the clock: visible on every tab.
          current ? h('div', { className: 'ws-clock wd-pct', title: `${done} / ${planned || '—'} ${t('ws.unitFiles')}` },
            h('span', {}, t('wd.bFiles')),
            h('b', {}, String(percent), h('small', {}, '%'))) : null,
          // Plugin version after the readouts.
          config?.version ? h('div', { className: 'ws-clock wd-ver' }, h('span', {}, t('wd.version')), h('b', {}, `v${config.version}`)) : null,
          // An unfinished batch is continued from here, beside "new batch".
          !running && current?.resumable && !anyRunning
            ? h('button', { type: 'button', className: 'ma-btn ws-resume wd-resume', onClick: () => resumeRun(), disabled: busy, title: t('ws.resumeHint') }, `↻ ${t('ws.resume')}`)
            : null,
          h('div', { className: 'wd-act' },
            running
              ? h('button', { className: 'ma-btn ws-start ws-stop', onClick: cancelRun, disabled: cancelling }, cancelling ? t('run.cancelling') : t('ws.stop'))
              : h('button', { className: 'ma-btn wd-new', onClick: () => setNewOpen(!newOpen), disabled: anyRunning }, anyRunning ? t('ws.lineBusy') : h(React.Fragment, {}, `＋ ${t('wd.newRun')}`, h('span', { className: 'wd-caret' }, '▾'))),
            !running && newOpen ? h('div', { className: 'wd-shade', onMouseDown: () => setNewOpen(false) }) : null,
            !running && newOpen ? h('div', { className: 'wd-pop', role: 'dialog' },
              h('div', { className: 'wd-roh' }, h('b', { style: { color: 'var(--wd-acc2)' } }, t('wd.newRun'))),
              h('label', { className: 'ma-field' }, t('form.input'),
                pickedInputs.length > 0
                  ? h('div', { className: 'ws-picked', title: pickedInputs.join('\n') },
                    h('div', { className: 'ws-picked-head' },
                      h('b', {}, t('ws.picked', { count: pickedInputs.length })),
                      h('span', { className: 'ma-mono' }, baseName(pickedInputs[0].replace(/\/[^/]+$/, ''))),
                      h('button', { type: 'button', className: 'ma-link', onClick: () => setPickedInputs([]) }, t('ws.pickedClear'))),
                    h('div', { className: 'ws-picked-list' }, pickedInputs.map((path) => h('span', { key: path, className: 'ws-picked-item' },
                      baseName(path),
                      h('button', { type: 'button', 'aria-label': t('ws.pickedRemove'), onClick: () => { const next = pickedInputs.filter((item) => item !== path); applyPicked(next.length ? next : []); if (!next.length) setPickedInputs([]) } }, '×')))))
                  : h('input', { className: 'ma-input', value: inputDir, onChange: (event) => setInputDir(event.target.value), placeholder: t('form.inputPlaceholder'), title: inputDir }),
                h('div', { className: 'ws-pick' },
                  h('button', { className: 'ma-btn ma-small', onClick: browse }, t('ws.pickDir')),
                  h('button', { className: 'ma-btn ma-small', onClick: browseFile }, t('ws.pickFile')))),
              h('label', { className: 'ma-field' }, t('form.output'),
                h('div', { className: 'ma-pick-row' },
                  h('input', { className: 'ma-input', value: outputRoot, onChange: (event) => setOutputRoot(event.target.value), placeholder: t('run.outputDefault'), title: outputRoot }),
                  h('button', { type: 'button', className: 'ma-btn ma-small', onClick: async (event) => {
                    event.preventDefault()
                    setError('')
                    try { const path = await pickFolder(); if (path) setOutputRoot(path) } catch (cause) { setError(message(cause)) }
                  } }, t('ws.pickDir')))),
              h('div', { className: 'ma-actions' },
                h('button', { className: 'ma-btn ma-primary ws-start', style: { flex: 1 }, disabled: busy || anyRunning, onClick: async () => { await start(); setNewOpen(false); setView('line') } },
                  busy ? t('form.starting') : `▶ ${t('form.start')}`)))
              : null),
          h('div', { className: 'wd-act wd-runs-act' },
            h('button', { type: 'button', className: 'ma-btn wd-hbtn', onClick: () => setRunsOpen(!runsOpen), title: t('wd.switchHint'), 'aria-expanded': runsOpen ? 'true' : 'false', 'aria-label': t('runs.title') }, t('wd.runsShort'), runs.length ? h('i', { className: 'wd-hcount' }, String(runs.length)) : null),
            runsOpen ? h('div', { className: 'wd-shade', onMouseDown: () => setRunsOpen(false) }) : null,
            runsOpen ? runsPopover() : null),
          h('button', { type: 'button', className: 'wd-icon wd-hicon', title: t('settings.title'), 'aria-label': t('settings.title'), onClick: () => setModal('settings') }, '⚙')),
        error ? h('div', { className: 'ma-banner' }, `${t('error.title')}: ${error}`, h('button', { className: 'ma-link', style: { marginLeft: 8 }, onClick: () => setError('') }, '×')) : null,
        notice ? h('div', { className: 'ma-banner ma-banner-info' }, notice, h('button', { className: 'ma-link', style: { marginLeft: 8 }, onClick: () => setNotice('') }, '×')) : null,
        // ── Tabs ──
        h('nav', { className: 'wd-tabs', role: 'tablist' }, TABS.map(([id, label, count, hot, group]) => h(React.Fragment, { key: id },
          group === 'sep' ? h('span', { className: 'wd-tab-sep', 'aria-hidden': 'true' }) : null,
          h('button', {
            type: 'button', role: 'tab', className: `wd-tab${tabOn(id) ? ' on' : ''}${group === 'gap' ? ' wd-tab-gap' : ''}`, 'aria-selected': tabOn(id) ? 'true' : 'false', onClick: () => openTab(id),
          }, id === 'line' ? `◈ ${label}` : label, count ? h('i', { className: hot ? 'hot' : '' }, String(count)) : null)))),
        h('div', { className: 'wd-body' },
          view === 'line' ? h(React.Fragment, {},
            h('div', { className: 'wd-main' },
              h('div', { className: 'wd-left' },
              h('section', { className: 'wd-stage' },
                h('div', { className: 'wd-stage-head' },
                  h('b', { style: { fontSize: 12.5 } }, t('ws.line')),
                  h('span', { className: 'wd-legend' },
                    h('span', {}, h('i', { style: { background: 'var(--ws-accent)' } }), t('ws.kActive')),
                    h('span', {}, h('i', { style: { background: 'var(--dsw-alias-state-success-primary)' } }), t('ws.kDone')),
                    h('span', {}, h('i', { style: { background: 'var(--dsw-alias-state-warn-primary)' } }), t('wd.kReview')),
                    h('span', {}, h('i', { style: { background: 'var(--wd-empty)' } }), t('ws.kIdle'))),
                  h('span', { className: 'wd-sp' })),
                h(IsoLine, {
                  states: stationStates, labels: stationLabels, load, belt: running ? Math.min(30, inflight.length * 2) : 0,
                  dicom: dicomBypass, loopLabel: t('wd.loop', { rounds: Number(current?.config?.maxRounds ?? config?.maxRounds ?? 3) }),
                  selected: stationSel, onStation: (id) => setStationSel(stationSel === id ? null : id), dark: hostDark, t,
                  hidden: assessShown ? null : HIDE_ASSESS,
                }),
                // Bottom-left: while running, the files in progress (name, station ·
                // round, a thin progress bar); afterwards the last five finished.
                // File names only; the full path is in the tooltip.
                current && (inflight.length || files.length) ? (() => {
                  const fileName = (path) => { const text = String(path ?? ''); return text.slice(text.lastIndexOf('/') + 1) || text }
                  const TONE = { clean: 'var(--dsw-alias-state-success-primary)', review: 'var(--dsw-alias-state-warn-primary)', failed: 'var(--dsw-alias-state-error-primary)', cancelled: 'var(--dsw-alias-state-error-primary)' }
                  if (running && inflight.length) {
                    const live = inflight.slice(0, 5)
                    return h('div', { className: 'wd-ov wd-ov-bl' },
                      h('div', { className: 'wd-ovh' }, h('span', { className: 'wd-cap', style: { color: 'var(--wd-acc2)' } }, `● ${t('wd.inflight')} · ${inflight.length}`)),
                      live.map((state) => {
                        const pct = progressPct(Math.min(1, Number(state.fraction) || 0), 1)
                        return h('div', { key: `l${state.file}`, className: 'wd-fl', title: `${state.file}\n${pct}%` },
                          h('div', { className: 'wd-fl-row' },
                            h('span', { className: 'wd-fl-name' }, fileName(state.file)),
                            h('i', {}, atIndex(state) >= 0 ? `S${String(atIndex(state) + 1).padStart(2, '0')} · R${state.round || 1}` : `R${state.round || 1}`)),
                          h('div', { className: 'wd-fl-bar' }, h('i', { style: { width: `${pct}%` } })))
                      }),
                      inflight.length > live.length ? h('div', { className: 'wd-fl-more' }, t('wd.inflightMore', { n: inflight.length - live.length })) : null)
                  }
                  const recent = [...files].filter((f) => Number.isFinite(Number(f.doneMs))).sort((x, y) => Number(y.doneMs) - Number(x.doneMs)).slice(0, 5)
                  if (recent.length === 0) return null
                  return h('div', { className: 'wd-ov wd-ov-bl' },
                    h('div', { className: 'wd-ovh' }, h('span', { className: 'wd-cap', style: { color: 'var(--dsw-alias-label-secondary)' } }, t('wd.recent', { n: files.length })), h('span', { className: 'wd-cap' }, t('wd.recentCols'))),
                    recent.map((f) => h('div', { key: `d${f.relPath}`, className: 'wd-ovr wd-ovr-done', title: `${f.relPath} · ${t(`file.${f.status}`)}` },
                      h('span', {}, h('i', { className: 'wd-dot', style: { background: TONE[f.status] ?? 'var(--wd-ink3)' } }), fileName(f.relPath)),
                      h('i', { style: { color: 'var(--dsw-alias-label-secondary)' } }, compact(fileEntities(f))),
                      h('b', {}, `${((f.durationMs ?? 0) / 1000).toFixed(f.durationMs < 10000 ? 1 : 0)}s`))))
                })() : null,
                !current ? h('div', { className: 'wd-ov', style: { left: '50%', top: '42%', transform: 'translate(-50%,-50%)', textAlign: 'center' } }, h('span', {}, t('wd.empty'))) : null,
                alertOverlay(),
                h('div', { className: 'wd-strip' },
                  // Strip caption on the left; the station hint sits bottom-right of the line.
                  h('div', { className: 'wd-strip-h' },
                    h('span', { className: 'wd-cap' }, planned > 240 ? t('wd.stripGroup', { n: Math.ceil(planned / 240) }) : t('wd.strip')),
                    h('span', { className: 'wd-cap wd-hint' }, `◈ ${t('wd.clickStation')}`)),
                  h('div', { className: 'ws-pieces', ref: piecesRef }, workpieces()))),
            h('section', { className: 'wd-bottom' },
              // Progress
              h('div', { className: 'wd-ro' },
                h('div', { className: 'wd-roh' }, h('b', {}, t('wd.progress'), enKicker('PROGRESS')), running ? h('span', { className: 'wd-chip wd-c-ok' }, t('wd.live')) : null),
                h('div', { className: 'wd-big wd-big-prog' },
                  h('div', {}, h('span', {}, t('wd.bFiles')), h('b', {}, `${percent}`, h('small', {}, '%'))),
                  h('div', {}, h('span', {}, t('wd.bRate')), h('b', {}, (running ? recentRate : rate).toFixed(1), h('small', {}, t('wd.perMin')))),
                  // Running: time left; finished: average time per file.
                  running || !current
                    ? h('div', {}, h('span', {}, t('wd.bEta')), h('b', { style: { color: 'var(--dsw-alias-label-secondary)' } }, etaMin === null ? '—' : fmtEta(etaMin), h('small', {}, etaMin !== null && etaMin >= 60 ? 'h' : etaMin !== null ? t('wd.min') : '')))
                    : h('div', { title: t('wd.bPerFileHint') }, h('span', {}, t('wd.bPerFile')), h('b', { style: { color: 'var(--dsw-alias-label-secondary)' } }, done > 0 ? (elapsed / done / 1000).toFixed(elapsed / done < 10000 ? 1 : 0) : '—', h('small', {}, 's'))),
                  // Files and data: two small lines in one column of the same row.
                  h('div', { className: 'wd-big-pair' },
                    h('p', {}, h('span', {}, t('wd.bDone')), h('b', {}, String(done), h('small', {}, ` / ${planned || '—'}`))),
                    plannedBytes ? h('p', {}, h('span', {}, t('wd.bData')), h('b', {}, fmtBytes(Math.min(processedBytes, plannedBytes)), processedBytes < plannedBytes ? h('small', {}, ` / ${fmtBytes(plannedBytes)}`) : null)) : null)),
                spark()),
              // Results
              h('div', { className: 'wd-ro' },
                h('div', { className: 'wd-roh' }, h('b', {}, t('wd.results'), enKicker('RESULTS')), current?.withheld ? h('span', { className: 'wd-chip wd-c-warn', title: t('ws.withheld') }, t('ws.withheldTag')) : null),
                h('div', { className: 'wd-big' },
                  h('div', { title: t('ws.m.distinctHint') }, h('span', {}, t('wd.bIds')), h('b', {}, compact(totals.distinctIds ?? totals.newMappings ?? 0))),
                  h('div', { title: t('ws.m.entitiesHint') }, h('span', {}, t('wd.bReplaced')), h('b', {}, compact(totals.entities ?? 0))),
                  h('div', {}, h('span', {}, t('wd.bFailed')), h('b', { style: { color: (totals.filesFailed ?? 0) > 0 ? 'var(--wd-crit)' : 'var(--dsw-alias-label-secondary)' } }, String(totals.filesFailed ?? 0)))),
                h('div', { className: 'wd-stack' }, ['clean', 'review', 'failed'].map((key) => counts[key] > 0
                  ? h('i', { key, style: { flex: counts[key], background: key === 'clean' ? 'var(--dsw-alias-state-success-primary)' : key === 'review' ? 'var(--dsw-alias-state-warn-primary)' : 'var(--dsw-alias-state-error-primary)' } })
                  : null)),
                // Outcome and, after a divider, the embedded images in one line.
                h('div', { className: 'wd-lg' },
                  h('span', {}, t('file.clean'), h('b', {}, String(counts.clean))),
                  h('span', {}, t('file.review'), h('b', { style: counts.review ? { color: 'var(--dsw-alias-state-warn-primary)' } : undefined }, String(counts.review))),
                  imageItems.length ? h('span', { className: 'wd-imgline', title: t('wd.imgLineHint') }, imageGlyph(),
                    t('wd.imgLine'), h('b', {}, String(imageItems.length)),
                    imagesSeen.length && imagesSeen.length < imageItems.length ? h(React.Fragment, {}, ` · ${t('wd.imgSeen')}`, h('b', {}, String(imagesSeen.length))) : null,
                    imageSuggest.remove ? h(React.Fragment, {}, ` · ${t('ws.vis.s.remove')}`, h('b', { style: { color: 'var(--dsw-alias-state-error-primary)' } }, String(imageSuggest.remove))) : null,
                    ` · ${t('wd.imgDone')}`, h('b', {}, `${imageItems.length - imagesOpen.length}`)) : null),
                byType.length ? h('div', { className: 'wd-types', title: t('ws.byType') }, byType.slice(0, 5).map(([type, value]) => h('span', { key: type }, type, h('b', {}, `${Math.round((value / sumType) * 100)}%`)))) : null,
                !current?.withheld && (current?.output || current?.runDir)
                  ? h('div', { className: 'wd-path' }, h('span', { title: current.output ?? current.runDir }, current.output ?? current.runDir), h('button', { className: 'ma-btn ma-small', onClick: copyPath }, copied ? t('detail.copied') : t('detail.copy')))
                  : null),
              // Resources: this machine (inference servers: see the concurrency block)
              h('div', { className: 'wd-ro' },
                h('div', { className: 'wd-roh' }, h('b', {}, t('wd.resources'), enKicker('RESOURCES')), h('span', { className: 'wd-cap' }, t('wd.resScope'))),
                h('div', { className: 'wd-gauges' },
                  gauge(t('wd.heap'), memRatio, mem?.heapLimit ? `${((running ? mem.heapUsed : mem.peakHeap) / GB).toFixed(1)} / ${(mem.heapLimit / GB).toFixed(1)}G` : '—', memRatio >= 0.85 ? 'crit' : memRatio >= 0.7 ? 'warn' : '', t('ws.m.memHint'), mem?.heapLimit && mem.peakHeap ? mem.peakHeap / mem.heapLimit : null),
                  gauge(t('wd.disk'), disk?.total ? 1 - disk.free / disk.total : null, disk?.total ? t('wd.diskFree', { gb: (disk.free / GB).toFixed(disk.free < 10 * GB ? 1 : 0) }) : '—', disk?.total && disk.free < 5 * GB ? 'crit' : disk?.total && disk.free < 20 * GB ? 'warn' : '', t('wd.diskHint'), disk?.total && Number.isFinite(disk.minFree) ? 1 - disk.minFree / disk.total : null)),
                mem?.peakRss ? h('div', { className: 'wd-res-line', title: t('wd.rssHint') }, t('wd.rss'), h('b', {}, `${((running ? mem.rss ?? mem.peakRss : mem.peakRss) / GB).toFixed(1)}G`), running ? h('span', {}, t('wd.rssPeak', { gb: (mem.peakRss / GB).toFixed(1) })) : h('span', {}, t('wd.peakWord'))) : null))),
              h('aside', { className: 'wd-side' },
                stationSel
                  ? stationDetail(stationSel)
                  : h(React.Fragment, {},
                    h('div', { className: 'wd-sh' }, h('b', {}, t('wd.overview')), enKicker('BATCH OVERVIEW')),
                    modelOverview(),
                    block('wd.secCross', 'CROSS-CHECK', crossCheckPanel({ open: true })))))) : null,
          compareOpen ? h('section', { className: 'wd-full wd-cmp-page' },
            h('div', { className: 'wd-cmp-head' },
              h('b', {}, t('ws.cmp.title')), h('span', { className: 'ma-mono wd-cmp-run' }, current?.id ?? ''),
              h('span', { className: 'ws-lg' },
                h('span', { className: 'ws-lg-del' }, t('ws.lg.del')),
                h('span', { className: 'ws-lg-ins' }, t('ws.lg.ins')),
                h('span', { className: 'ws-lg-flag' }, t('ws.lg.flag')),
                h('span', { className: 'ws-lg-sus' }, t('ws.lg.sus'))),
              h('span', { className: 'ws-lg-info', tabIndex: 0, title: `${t('ws.mx.tip')}\n${t('ws.cmp.keys')}` }, 'ⓘ')),
            compareBody()) : null,
          view === 'drawer' && !compareOpen ? h('section', { className: 'wd-full' },
            h('div', { className: 'ws-drawer-wrap', style: { flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' } },
              h('div', { className: 'ws-drawer-body', ref: drawerRef, onScroll: onDrawerScroll }, drawerBody()),
              (drawer === 'log' || drawer === 'calls') && logPinned
                ? h('button', { type: 'button', className: 'ws-latest', onClick: jumpToLatest }, `↓ ${t('ws.latest')}`)
                : null)) : null,
          null),
        deleting ? h('div', { className: 'ws-modal-back', onMouseDown: (event) => { if (event.target === event.currentTarget && !deleting.busy) setDeleting(null) } },
          h('div', { className: 'ws-modal ws-modal-del', role: 'alertdialog', 'aria-modal': 'true', 'aria-label': t('ws.del.title') },
            h('div', { className: 'ws-modal-head' }, h('h3', {}, deleting.all ? t('ws.del.clearTitle') : t('ws.del.title'))),
            h('div', { className: 'ws-modal-body ws-del' },
              deleting.all
                ? h('p', {}, h('b', {}, t('ws.del.allCount', { count: runs.filter((run) => run.status !== 'running').length })), activeRunId ? h('span', { className: 'ma-hint' }, ` ${t('ws.del.keepRunning')}`) : null)
                : h('p', {}, h('b', {}, baseName(deleting.run.inputDir) || deleting.run.id), h('span', { className: 'ma-mono' }, ` · ${deleting.run.id}`)),
              h('p', { className: 'ma-hint' }, deleting.all ? t('ws.del.allRecords') : t('ws.del.records')),
              h('label', { className: 'ma-check' },
                h('input', { type: 'checkbox', checked: deleting.deliverable, disabled: !deleting.all && !deleting.run.output, onChange: (event) => setDeleting({ ...deleting, deliverable: event.target.checked }) }),
                deleting.all ? t('ws.del.allDeliverable') : deleting.run.output ? t('ws.del.deliverable', { path: deleting.run.output }) : t('ws.del.noDeliverable')),
              h('p', { className: 'ma-hint' }, t('ws.del.vault')),
              deleting.error ? h('p', { className: 'ma-hint ma-error' }, deleting.error) : null,
              h('div', { className: 'ma-actions ws-del-actions' },
                h('button', { className: 'ma-btn', disabled: deleting.busy, onClick: () => setDeleting(null) }, t('ws.del.cancel')),
                h('button', { className: 'ma-btn ws-del-go', disabled: deleting.busy, onClick: confirmDelete }, deleting.busy ? t('ws.del.busy') : deleting.all ? t('ws.del.clearGo') : t('ws.del.go'))))))
          : null,
        modal ? h('div', { className: 'ws-modal-back', onMouseDown: (event) => { if (event.target === event.currentTarget) closeModal() } },
          h('div', { className: `ws-modal ws-modal-${modal}`, role: 'dialog', 'aria-modal': 'true', 'aria-label': (modal === 'help' ? t('ws.helpTitle') : modal === 'report' ? `${t('ws.tab.report')} · ${current?.id ?? ''}` : t('settings.title')) },
            h('div', { className: 'ws-modal-head' },
              h('h3', {}, (modal === 'help' ? t('ws.helpTitle') : modal === 'report' ? `${t('ws.tab.report')} · ${current?.id ?? ''}` : t('settings.title'))),
              h('button', { className: 'ma-btn ma-small', onClick: closeModal, 'aria-label': t('detail.close') }, '✕')),
            h('div', { className: 'ws-modal-body' },
              modal === 'help'
                ? h(HelpBody, { config })
                : (modal === 'settings' && anyRunning ? h('div', { className: 'ma-banner' }, t('ws.paramsLocked')) : null),
              modal === 'settings' ? h(SettingsSection) : null,
              modal === 'report' ? (reportText ? h(MarkdownView, { text: reportText }) : h('p', { className: 'ma-empty' }, t('detail.noReport'))) : null)))
          : null)
    }

    // Panel help (opened from the title): scope, method and output as tables
    // and diagrams rather than prose. Identifier treatments come from the
    // live configuration.
    const HELP = {
      zh: {
        title: '处理说明',
        scope: '一、处理范围',
        scopeHead: ['对象', '内容', '默认处理'],
        scopeRows: [
          ['文本类文件', 'txt · md · csv · json · xlsx', '识别并替换标识符'],
          ['字段里的编码内容', 'base64 · gzip · URL 编码 · \\u 转义 · HTML 实体 · HTML/XML · 嵌套 JSON · HL7', '逐层拆开后识别，按原编码写回'],
          ['无法检查的内容', '图片 · PDF · 二进制 · 未知编码 · 加密内容', '转人工复核，复核完成前不交付'],
          ['压缩包', 'zip（最多 3 层嵌套）', '解压处理，按同名文件夹交付（不再打包）'],
          ['医学影像', 'DICOM', '仅处理元数据，像素不变'],
          ['文件名 / 目录名', '姓名、证件号、病人编号、住院号、门诊号', '替换为对应假名'],
          ['邮编', '6 位邮政编码（带「邮编」标签或邮编字段）', '始终处理，保留前 3 位（如 100***）'],
          ['准标识符', '日期 · 年龄 · 性别', '不处理（可在处理参数中开启）'],
          ['不支持', 'Word · PDF · 图片', '跳过，并在「提示」中列出'],
        ],
        ids: '直接标识符及当前处理方式',
        flow: '二、处理流程',
        flowNote: '每个文件在 S03–S06 之间循环：识别·替换后先做规则核验，再交给独立盲审；盲审报出的可疑项由识别模型复判，确认的补替换后回到规则核验。最多 {rounds} 轮；两个模型意见不一致、或仍有残留的进入人工复核，复核完成前交付数据暂扣。',
        stageHead: ['环节', '方法', '产出'],
        stageRows: {
          prescan: ['列出文件、解压压缩包、替换路径中的标识符', '批次字典；匿名化后的输出路径'],
          read: ['解析格式；逐层解码编码内容（base64、HTML 等），超长字段切成小段；结构化文件按列做字段画像（标识符列 / 临床词表 / 编码 / 自由文本）', '待处理片段；拆不开的转人工复核'],
          discover: ['规则匹配 + 识别模型识别；插件逐字定位并替换为假名', '替换后的内容（识别模型）'],
          rules: ['规则复扫 · 原值清除检查 · 结构校验', '通过 / 残留'],
          blind: ['把替换后的内容交给核验模型，不告知识别结果，尝试重新认出具体的人；数字和短编码按字段合并送审', '盲审报出的可疑项（核验模型）'],
          repair: ['识别模型逐条复判可疑项：确认的补替换，误报保留，回到规则核验', '修正后的内容；分歧项转人工复核'],
          rescan: ['一组文件处理完后，以全部已知标识符回扫各文件及分组之间', '跨文件一致性'],
          pack: ['生成比对记录；整理待交付数据', '待交付数据 · 报告 · 比对记录'],
          review: ['处理分歧项、无法检查的内容；未处理完时交付数据暂扣', '人工复核记录'],
          assess: ['计算 K 匿名值与匿名化程度 A = K × S × E，评定标识度；未达标标红（不暂扣）；有复核项时复核完成后按最终数据重算', '《匿名化效果评估报告》Word（_records）'],
          deliver: ['复核全部处理完后放到输出根目录的 output', '交付数据'],
          dicom: ['旁路，不经模型：删除姓名与 ID、重生成 UID、平移日期', '去标识化影像'],
        },
        principles: '三、处理原则',
        principleRows: [
          ['一致性', '同一原值在同一输出根目录下始终对应同一假名'],
          ['结构保持', '行列、表头、JSON 键与类型不变，仅替换命中片段'],
          ['源数据只读', '不写入输入目录；运行前后核对源文件指纹'],
          ['数据不外发', '原文仅发往设置中配置的模型端点'],
          ['可还原', '映射库保存原值与假名的对应关系，权限 600'],
        ],
        output: '四、输出结构',
        tree: [
          ['<输出根目录>/', ''],
          ['  <输入名>/ 或 <文件名>', '交付数据，可直接取用'],
          ['  _records/', '记录（与交付数据分开保管）'],
          ['    vault.sqlite', '映射库（敏感）'],
          ['    runs/<批次>/report.md', '审计报告'],
          ['    runs/<批次>/review/', '待复核文件副本'],
          ['    records.sqlite', '记录库：批次、复核裁定、模型调用等（敏感）'],
        ],
        status: '五、结果判定',
        statusHead: ['状态', '含义', '处置'],
        statusRows: [
          ['clean', '通过', '核验无残留，结构一致', '可交付'],
          ['review', '待复核', '仍有未解决的残留或异常', '人工确认后再交付'],
          ['failed', '失败', '文件无法读取或处理出错', '查看报告，修正后重跑'],
        ],
      },
      en: {
        title: 'Processing reference',
        scope: '1. Scope',
        scopeHead: ['Object', 'Content', 'Default treatment'],
        scopeRows: [
          ['Text files', 'txt · md · csv · json · xlsx', 'Identifiers detected and replaced'],
          ['Encoded field content', 'base64 · gzip · URL encoding · \\u escapes · HTML entities · HTML/XML · nested JSON · HL7', 'Unwrapped layer by layer, written back in the same encoding'],
          ['Content that cannot be checked', 'Images · PDF · binary · unknown encodings · encrypted data', 'Manual review; nothing is delivered until reviewed'],
          ['Archives', 'zip (up to 3 levels)', 'Processed and delivered as a folder named after the zip (not re-packed)'],
          ['Medical images', 'DICOM', 'Metadata only; pixels unchanged'],
          ['File / folder names', 'Names, ID, patient, admission and visit numbers', 'Replaced with pseudonyms'],
          ['Postal code', '6-digit codes (labelled or in a postal-code field)', 'Always processed, first 3 digits kept (e.g. 100***)'],
          ['Quasi-identifiers', 'Date · age · sex', 'Not processed (switch in Processing settings)'],
          ['Unsupported', 'Word · PDF · images', 'Skipped and listed under Notices'],
        ],
        ids: 'Direct identifiers and current treatment',
        flow: '2. Pipeline',
        flowNote: 'Each file loops through S03–S06: after detection and replacement come the rule checks and the blind review; suspects are re-judged by the detection model, confirmed ones replaced, then back to the rule checks. Up to {rounds} rounds; disagreements and remaining residuals go to manual review, and the result is held until review is complete.',
        stageHead: ['Stage', 'Method', 'Output'],
        stageRows: {
          prescan: ['List files, extract archives, replace identifiers in paths', 'Batch dictionary; anonymized output paths'],
          read: ['Parse formats; unwrap encoded content (base64, HTML …); cut long fields into pieces', 'Segments; what cannot be unwrapped goes to manual review'],
          discover: ['Rules + detection model; exact location and replacement by the plugin', 'Replaced content (detection model)'],
          rules: ['Rule rescan · absence check · structure check', 'Pass / residuals'],
          blind: ['The replaced content goes to the verification model, which is not told what was found and tries to re-identify people; numbers and short codes are sent as per-field lists', 'Suspects (verification model)'],
          repair: ['The detection model re-judges each suspect: confirmed ones are replaced, false positives kept, back to the rule checks', 'Remediated content; disagreements to manual review'],
          rescan: ['After a chunk: rescan every file with all known identifiers, within and across chunks', 'Cross-file consistency'],
          pack: ['Write the comparison; prepare the data to deliver', 'Data to deliver · report · comparison'],
          review: ['Disagreements and content that cannot be checked; the result is held until all are decided', 'Review record'],
          assess: ['K-anonymity and A = K × S × E; identifiability level; shown red when below requirement (not held); recomputed after review', 'Assessment report, Word (_records)'],
          deliver: ['Move into output/ once review is complete', 'Deliverable'],
          dicom: ['Bypass, no model: remove names and IDs, regenerate UIDs, shift dates', 'De-identified images'],
        },
        principles: '3. Principles',
        principleRows: [
          ['Consistency', 'One value maps to one pseudonym within an output root'],
          ['Structure', 'Rows, columns, headers, JSON keys and types are kept; only matches change'],
          ['Read-only source', 'Nothing is written to the input; source fingerprints are compared'],
          ['No egress', 'Text goes only to the model endpoint configured in Settings'],
          ['Reversible', 'The vault maps values to pseudonyms (mode 600)'],
        ],
        output: '4. Output layout',
        tree: [
          ['<output root>/', ''],
          ['  <input name>/ or <file>', 'Deliverable, ready to take'],
          ['  _records/', 'Records (keep apart from the deliverable)'],
          ['    vault.sqlite', 'Vault (sensitive)'],
          ['    runs/<batch>/report.md', 'Audit report'],
          ['    runs/<batch>/review/', 'Copies of files needing review'],
          ['    records.sqlite', 'Records: batches, review decisions, model calls… (sensitive)'],
        ],
        status: '5. Outcomes',
        statusHead: ['Status', 'Meaning', 'Action'],
        statusRows: [
          ['clean', 'Clean', 'No residuals; structure intact', 'Deliverable'],
          ['review', 'Needs review', 'Unresolved residuals or anomalies', 'Confirm manually before delivery'],
          ['failed', 'Failed', 'File unreadable or processing error', 'See the report, fix, re-run'],
        ],
      },
    }

    function HelpBody({ config }) {
      const t = services.t
      const zh = services.ctx?.locale?.getLocale?.().active === 'zh'
      const c = zh ? HELP.zh : HELP.en
      const rounds = Number(config?.maxRounds ?? 3)
      const table = (head, rows, className = '') => h('table', { className: `ws-help-table ${className}` },
        h('thead', {}, h('tr', {}, head.map((cell, index) => h('th', { key: index }, cell)))),
        h('tbody', {}, rows))
      const schema = config?.policySchema?.identifiers ?? []
      const policy = config?.identifierPolicy ?? {}
      const flowMain = ['prescan', 'read', 'discover', 'rules', 'blind', 'rescan', 'pack', 'review', 'assess', 'deliver']
      return h('div', { className: 'ws-help' },
        h('h4', {}, c.scope),
        table(c.scopeHead, c.scopeRows.map((row, index) => h('tr', { key: index }, row.map((cell, i) => h('td', { key: i }, cell))))),
        schema.length > 0
          ? h('div', { className: 'ws-help-ids' },
            h('div', { className: 'ws-help-sub' }, c.ids),
            h('div', { className: 'ws-help-chips' }, schema.map((item) => h('span', { key: item.id, className: `ws-help-chip ws-hc-${policy[item.id] ?? 'pseudonym'}` },
              h('b', {}, item.type), h('i', {}, t(`strategy.${policy[item.id] ?? 'pseudonym'}`))))))
          : null,

        h('h4', {}, c.flow),
        h('div', { className: 'ws-help-flow' },
          flowMain.map((id, index) => h(React.Fragment, { key: id },
            index > 0 ? h('span', { className: 'ws-hf-arrow' }, '→') : null,
            h('span', { className: `ws-hf-node${id === 'discover' || id === 'blind' ? ' ws-hf-core' : ''}` },
              h('em', {}, String(STATIONS.indexOf(id) + 1).padStart(2, '0')), t(`ws.st.${id}`))))),
        h('div', { className: 'ws-help-loop' },
          h('span', { className: 'ws-hf-node ws-hf-small' }, t('ws.st.blind')),
          h('span', { className: 'ws-hf-arrow' }, '⇢'),
          h('span', { className: 'ws-hf-node ws-hf-small' }, t('ws.st.repair')),
          h('span', { className: 'ws-hf-arrow' }, '⇢'),
          h('span', { className: 'ws-hf-node ws-hf-small' }, t('ws.st.rules')),
          h('span', { className: 'ws-hf-max' }, `≤ ${rounds}`),
          h('span', { className: 'ws-hf-side' }, `DICOM：${t('ws.sub.dicom')}`)),
        h('p', { className: 'ws-help-note' }, c.flowNote.replace('{rounds}', String(rounds))),
        table(c.stageHead, [...STATIONS, 'dicom'].map((id) => h('tr', { key: id },
          h('td', { className: 'ws-help-stage' }, h('em', {}, id === 'dicom' ? '旁路' : String(STATIONS.indexOf(id) + 1).padStart(2, '0')), t(`ws.st.${id}`)),
          h('td', {}, c.stageRows[id][0]),
          h('td', {}, c.stageRows[id][1])))),

        h('div', { className: 'ws-help-two' },
          h('div', {},
            h('h4', {}, c.principles),
            h('dl', { className: 'ws-help-dl' }, c.principleRows.map(([term, desc]) => h(React.Fragment, { key: term }, h('dt', {}, term), h('dd', {}, desc))))),
          h('div', {},
            h('h4', {}, c.output),
            h('div', { className: 'ws-help-tree' }, c.tree.map(([path, note], index) => h('div', { key: index },
              h('code', {}, path), note ? h('span', {}, note) : null))))),

        h('h4', {}, c.status),
        table(c.statusHead, c.statusRows.map(([key, label, meaning, action]) => h('tr', { key },
          h('td', {}, h('span', { className: statusClass(key) }, label)), h('td', {}, meaning), h('td', {}, action)))))
    }

    // Minimal Markdown renderer for the batch report (headings, lists, task
    // lists, tables, quotes, bold, inline code). Builds React elements only;
    // no HTML is injected, so report text can never become markup.
    function inlineMd(text, keyBase) {
      const out = []
      const pattern = /(`[^`]+`|\*\*[^*]+\*\*)/g
      let last = 0
      let match
      let index = 0
      while ((match = pattern.exec(text))) {
        if (match.index > last) out.push(text.slice(last, match.index))
        const token = match[0]
        out.push(token.startsWith('`')
          ? h('code', { key: `${keyBase}-${index}` }, token.slice(1, -1))
          : h('strong', { key: `${keyBase}-${index}` }, token.slice(2, -2)))
        last = match.index + token.length
        index += 1
      }
      if (last < text.length) out.push(text.slice(last))
      return out
    }

    // Markdown blocks for a slice of lines (keys stay unique across slices).
    function markdownBlocks(lines, base = 0) {
      const blocks = []
      let i = 0
      const cells = (line) => line.trim().replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim())
      while (i < lines.length) {
        const line = lines[i]
        const key = `b${base + i}`
        if (!line.trim()) { i += 1; continue }
        const heading = /^(#{1,4})\s+(.*)$/.exec(line)
        if (heading) {
          blocks.push(h(`h${heading[1].length}`, { key, id: `md-l${base + i}` }, inlineMd(heading[2], key)))
          i += 1
          continue
        }
        if (line.trim().startsWith('|') && /^\s*\|?\s*:?-{3,}/.test(lines[i + 1] ?? '')) {
          const head = cells(line)
          const rows = []
          i += 2
          while (i < lines.length && lines[i].trim().startsWith('|')) { rows.push(cells(lines[i])); i += 1 }
          blocks.push(h('div', { key, className: 'ws-md-tablewrap' }, h('table', {},
            h('thead', {}, h('tr', {}, head.map((cell, c) => h('th', { key: c }, inlineMd(cell, `${key}h${c}`))))),
            h('tbody', {}, rows.map((row, r) => h('tr', { key: r }, row.map((cell, c) => h('td', { key: c }, inlineMd(cell, `${key}r${r}c${c}`)))))))))
          continue
        }
        if (line.startsWith('>')) {
          const quote = []
          while (i < lines.length && lines[i].startsWith('>')) { quote.push(lines[i].replace(/^>\s?/, '')); i += 1 }
          blocks.push(h('blockquote', { key }, inlineMd(quote.join(' '), key)))
          continue
        }
        if (/^\s*[-*]\s+/.test(line) || /^\s*\d+\.\s+/.test(line)) {
          const ordered = /^\s*\d+\.\s+/.test(line)
          const items = []
          while (i < lines.length && (ordered ? /^\s*\d+\.\s+/ : /^\s*[-*]\s+/).test(lines[i])) {
            const body = lines[i].replace(/^\s*(?:[-*]|\d+\.)\s+/, '')
            const task = /^\[( |x)\]\s+(.*)$/i.exec(body)
            items.push(task
              ? h('li', { key: i, className: 'ws-md-task' }, h('input', { type: 'checkbox', checked: task[1].toLowerCase() === 'x', readOnly: true, tabIndex: -1 }), ' ', inlineMd(task[2], `${key}i${i}`))
              : h('li', { key: i }, inlineMd(body, `${key}i${i}`)))
            i += 1
          }
          blocks.push(h(ordered ? 'ol' : 'ul', { key }, items))
          continue
        }
        const para = []
        while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|>|\s*[-*]\s|\s*\d+\.\s|\s*\|)/.test(lines[i])) { para.push(lines[i]); i += 1 }
        if (para.length === 0) { para.push(line); i += 1 }
        blocks.push(h('p', { key }, inlineMd(para.join(' '), key)))
      }
      return blocks
    }

    // A report runs to tens of thousands of lines (one section per file), so
    // long "###" sections start folded and are only built when opened; the
    // split is cached per text, so reopening the tab is instant.
    const MD_FOLD_LINES = 40
    let markdownMemo = { text: null, sections: [] }
    function markdownSections(text) {
      if (markdownMemo.text === text) return markdownMemo.sections
      const lines = String(text ?? '').split(/\r?\n/)
      const sections = []
      let cur = { head: null, start: 0, lines: [] }
      lines.forEach((line, index) => {
        if (/^#{1,3}\s/.test(line)) {
          if (cur.head !== null || cur.lines.length) sections.push(cur)
          cur = { head: line, start: index, lines: [] }
        } else cur.lines.push(line)
      })
      sections.push(cur)
      for (const section of sections) {
        section.fold = section.head !== null && /^###\s/.test(section.head) && section.lines.length > MD_FOLD_LINES
        section.blocks = null
      }
      markdownMemo = { text, sections }
      return sections
    }
    function MarkdownView({ text, outline = false }) {
      const [open, setOpen] = React.useState({})
      const [active, setActive] = React.useState(null)
      const rootRef = React.useRef(null)
      const sections = markdownSections(text)
      const build = (section) => (section.blocks ??= markdownBlocks(section.head === null ? section.lines : [section.head, ...section.lines], section.start))
      // Outline: level-2 and level-3 headings (the level-1 title is the page itself).
      const toc = outline ? sections.filter((section) => section.head !== null && /^#{2,3}\s/.test(section.head)).map((section) => ({
        start: section.start, level: /^###\s/.test(section.head) ? 3 : 2, title: section.head.replace(/^#{1,3}\s+/, '').replace(/[`*]/g, ''), fold: section.fold,
        n: section.fold ? section.lines.filter((line) => line.trim()).length : 0,
      })) : []
      // Highlight the section at the top of the scrolling report.
      React.useEffect(() => {
        if (!outline) return undefined
        const box = rootRef.current?.closest('.ws-drawer-body')
        if (!box) return undefined
        let frame = 0
        const onScroll = () => {
          cancelAnimationFrame(frame)
          frame = requestAnimationFrame(() => {
            const top = box.getBoundingClientRect().top + 24
            let hit = null
            for (const item of toc) {
              const node = document.getElementById(`md-l${item.start}`)
              if (node && node.getBoundingClientRect().top <= top) hit = item.start
              else if (node) break
            }
            setActive(hit)
          })
        }
        onScroll()
        box.addEventListener('scroll', onScroll, { passive: true })
        return () => { box.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame) }
      }, [outline, text, open])
      // Jumping to a folded file section also opens it.
      const jump = (item) => {
        const start = item.start
        if (item.fold && open[start] !== true) setOpen({ ...open, [start]: true })
        const node = document.getElementById(`md-l${start}`)
        if (node) node.scrollIntoView({ block: 'start', behavior: 'smooth' })
      }
      const body = h('div', { className: 'ws-md', ref: rootRef }, sections.map((section) => {
        if (!section.fold) return h(React.Fragment, { key: `s${section.start}` }, build(section))
        const on = open[section.start] === true
        const title = section.head.replace(/^###\s+/, '')
        return h(React.Fragment, { key: `s${section.start}` },
          h('h3', { className: 'ws-md-fold', id: `md-l${section.start}` },
            h('button', { type: 'button', className: 'ma-link', 'aria-expanded': on ? 'true' : 'false', onClick: () => setOpen({ ...open, [section.start]: !on }) },
              `${on ? '▾' : '▸'} `, inlineMd(title, `f${section.start}`)),
            h('small', {}, services.t('ws.md.lines', { n: section.lines.filter((line) => line.trim()).length }))),
          on ? (section.body ??= markdownBlocks(section.lines, section.start + 1)) : null)
      }))
      if (!outline || toc.length < 2) return body
      return h('div', { className: 'ws-md-layout' },
        body,
        h('nav', { className: 'ws-md-toc', 'aria-label': services.t('ws.md.toc') },
          h('div', { className: 'ws-md-toc-h' }, services.t('ws.md.toc')),
          toc.map((item) => {
            // File sections: the file name first, its folder after.
            const slash = item.title.lastIndexOf('/')
            const label = item.level === 3 && slash > 0 ? item.title.slice(slash + 1) : item.title
            return h('button', {
              key: item.start, type: 'button', title: item.title,
              className: `ws-md-toc-i ws-md-toc-${item.level}${active === item.start ? ' ws-on' : ''}`,
              onClick: () => jump(item),
            }, h('span', {}, label), item.n ? h('i', {}, String(item.n)) : null)
          })))
    }

    // Original artwork: a medical record (clipboard with a cross) whose text
    // lines are redacted, drawn in currentColor so it follows the theme.
    function AnonymizerIcon({ size = 16 }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round',
        'aria-hidden': 'true',
      },
      h('rect', { x: 4.5, y: 4, width: 15, height: 17.5, rx: 2.2 }),
      h('rect', { x: 9, y: 2.5, width: 6, height: 3, rx: 1 }),
      h('path', { d: 'M12 8.3v4.4M9.8 10.5h4.4' }),
      h('path', { d: 'M8 15.6h8', strokeWidth: 2.4 }),
      h('path', { d: 'M8 18.4h4.5', strokeWidth: 2.4 }))
    }

    const plugin = {
      inject: ['slots', 'locale'],
      apply(ctx) {
        services.ctx = ctx
        services.t = tFactory(ctx)
        const t = services.t
        ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section',
          id: 'medical-anonymizer',
          order: 30,
          label: () => t('nav'),
        }, SettingsSection))
        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: PANEL_ID,
        }, AnonymizerPage))
        // The sidebar entry is user-toggleable (Settings → Interface). It is
        // shown by default and removed once the saved config says otherwise.
        let disposeEntry = null
        services.setSidebarVisible = (visible) => {
          if (visible && !disposeEntry) {
            disposeEntry = ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
              name: 'sidebar.panellist',
              id: PANEL_ID,
              order: 30,
              label: () => t('panel'),
            }, AnonymizerIcon))
          } else if (!visible && disposeEntry) {
            disposeEntry()
            disposeEntry = null
          }
        }
        services.setSidebarVisible(true)
        let stopped = false
        ;(async () => {
          for (let attempt = 0; attempt < 10 && !stopped; attempt += 1) {
            try {
              const info = await call('config')
              if (!stopped) services.setSidebarVisible(info.showSidebarEntry !== false)
              return
            } catch {
              await new Promise((resolve) => setTimeout(resolve, 1000))
            }
          }
        })()
        ctx.effect?.(() => () => {
          stopped = true
          services.setSidebarVisible?.(false)
          services.setSidebarVisible = null
        })
      },
    }
    // Pure helpers for the Node test suite; non-enumerable, so the plugin
    // object the host sees still has only `inject` and `apply`.
    Object.defineProperty(plugin, 'helpers', {
      value: { callResultLabel, callStatusChip, crossFlow, renderAfterCell, diffTexts, flagAt, pullCallPages, pingKeyFields, recordsRunId, recordsRetryDelay, createReportCache, locales: { zh: ZH, en: EN } },
    })
    return plugin
  },
})
