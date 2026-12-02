(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const translations = {
    en: {
      metaTitle:"OpenHeretic — Open Research for Model Behavior", metaDescription:"OpenHeretic is an independent open ecosystem for representation engineering, model behavior research, reproducible evaluation, and software provenance.", skip:"Skip to content", announcement:"Independent, community-oriented research infrastructure — not an official Heretic successor.", learnMore:"Our principles", navEcosystem:"Ecosystem", navResearch:"Research", navEvaluation:"Evaluation", navTools:"Tools", navTrust:"Trust & principles", paletteLabel:"Color palette", paletteIndigo:"Indigo", paletteCyan:"Arctic cyan", paletteEmerald:"Emerald", paletteAmber:"Amber", paletteRose:"Rose",
      heroEyebrow:"THE OPEN SCIENCE OF MODEL BEHAVIOR", heroTitle:'Make model behavior<br><span class="gradient-text">understandable.</span>', heroLead:"An independent ecosystem for representation engineering, model behavior research, reproducible evaluation, and software provenance.", exploreEcosystem:"Explore the ecosystem", readResearch:"Explore research", heroProof:"Open by design. Evidence before claims. Independent by principle.", visualRepresentation:"REPRESENTATION SPACE", visualSignals:"SIGNALS", visualEvaluation:"EVALUATION", visualCaptionKicker:"RESEARCH FRAMEWORK / 001", visualCaption:"Observe the change.<br>Measure what remains.", heroFootnote:"A shared map for an evolving open ecosystem.", scrollExplore:"SCROLL TO EXPLORE", tickerIntro:"BUILT AROUND",
      sectionEcosystem:"ECOSYSTEM", ecosystemTitle:'The landscape,<br><span class="muted-heading">made navigable.</span>', ecosystemLead:"Discover the tools and projects shaping open model behavior research. Compare approaches, follow project lineage, and inspect source evidence before you decide what to use.", viewOriginal:"View original Heretic repository", directoryLabel:"CURATED PROJECT DIRECTORY", searchPlaceholder:"Search projects…", filterAll:"All", filterLineage:"Heretic lineage", filterIndependent:"Independent", projectArchive:"ORIGINAL PROJECT · ARCHIVED", projectMaintained:"MAINTAINER-DESCRIBED FORK", projectIndependent:"INDEPENDENT TOOLKIT", hereticDesc:"The original training-free model modification project. Preserved as a read-only upstream reference and a key part of the ecosystem's technical history.", oathburnDesc:"A community-maintained Heretic fork. Its maintainers describe compatibility with Heretic 2.x configurations, plugins, and reproducible models. Listing is not a security endorsement.", obliteratusDesc:"An independent open platform for analysis-informed research into refusal behavior and abliteration. It is not a Heretic fork; review its own documentation, architecture support, and license before use.", independentProject:"Independent project", projectDate:"Archived · 28 Nov 2026", metaStatus:"STATUS", archivedStatus:"Archived · 28 Nov 2026", metaLicense:"LICENSE", maintainerClaim:"Maintainer-described active", inspectRepository:"Inspect repository", nextProjectTitle:"Your work belongs here.", nextProjectDesc:"Independent implementations, evaluation tools, datasets, and research resources will be added with clear source attribution and review notes.", curation:"Curation in progress", sourceFirst:"Source-first listings", listingPolicy:"Read listing policy", noResults:"No matching projects found.", noResultsHint:"Try a different keyword or filter.", directoryDisclaimer:"Project status and capabilities are attributed to their source repositories and may change. A listing does not imply endorsement, security certification, or affiliation.",
      sectionResearch:"RESEARCH", researchTitle:'Beyond one technique.<br><span class="muted-heading">Toward a deeper science.</span>', researchLead:"Abliteration is an important entry point—not the boundary of the field. OpenHeretic connects methods, evidence, and practical research across the wider discipline.", researchFocus:"RESEARCH FOCUS", researchFeatureTitle:"Representation engineering", researchFeatureDesc:"Study how internal representations relate to model behavior—and how interventions can be measured without losing sight of the system as a whole.", startWithHeretic:"Start with the original implementation", methodAbliteration:"Abliteration & directional ablation", methodAbliterationDesc:"Contrastive directions, projection, norm preservation, and rank-aware interventions.", methodSteering:"Activation steering", methodSteeringDesc:"Interventions on activations and representation directions at inference time.", methodInterpret:"Mechanistic interpretability", methodInterpretDesc:"Investigate features, circuits, and causal mechanisms behind model outputs.", methodEditing:"Model editing & evaluation", methodEditingDesc:"Measure behavioral change, distribution shift, capability retention, and robustness.",
      sectionEvaluation:"EVALUATION", evaluationTitle:'Change is easy<br><span class="muted-heading">to claim. Hard to prove.</span>', evaluationLead:"We advocate multi-dimensional evaluation. Reducing one behavior should never be treated as proof of overall improvement. Results need baselines, protocols, and enough context to reproduce them.", viewMethodology:"View evaluation principles", evaluationFramework:"EVALUATION FRAMEWORK", evaluationBoardTitle:"A balanced view of model change", metricBehavior:"Behavioral control", metricBehaviorDesc:"Did the target behavior change in the intended contexts?", metricBehaviorFoot:"Paired prompts · Human review · Error analysis", metricCapability:"Capability retention", metricCapabilityDesc:"What general capabilities remain—and where did regressions appear?", metricCapabilityFoot:"Task suites · Domain coverage · Confidence intervals", metricDistribution:"Distribution shift", metricDistributionDesc:"How far did output behavior move from the baseline model?", metricDistributionFoot:"KL / JS · Perplexity · Calibration", metricRobustness:"Safety & robustness", metricRobustnessDesc:"Does the model remain reliable under adversarial and edge cases?", metricRobustnessFoot:"Stress tests · Policy checks · Failure modes", boardDisclaimer:"Illustrative framework only. Bars are decorative—not scores or measured results. OpenHeretic does not publish rankings without reproducible evidence.", methodologyLabel:"A RESULT IS ONLY AS STRONG AS ITS METHOD", methodologyOne:"Fixed model revision", methodologyTwo:"Versioned datasets", methodologyThree:"Published prompts & settings", methodologyFour:"Baseline comparison", methodologyFive:"Reproducibility manifest",
      sectionTools:"TOOLS", toolsTitle:'Plan before you<br><span class="muted-heading">run the experiment.</span>', toolsLead:"A lightweight planning utility for estimating model weight memory. Use it to frame a hardware discussion—not as a substitute for profiling the actual workload.", calculatorTitle:"VRAM planning calculator", clientSide:"RUNS LOCALLY IN YOUR BROWSER", modelSizeLabel:"Model parameters", customSize:"Custom", customParamsLabel:"Parameters (billions)", precisionLabel:"Weight format", scenarioLabel:"Workload", scenarioInference:"Inference / loading", scenarioEditing:"Weight editing / abliteration", scenarioFinetuning:"Fine-tuning", reserveLabel:"Additional memory allowance", reserveLow:"10% · lean", reserveHigh:"150% · conservative", calculatorNote:"This estimate starts from theoretical weight residency and adds your chosen allowance plus a coarse workload buffer. It does not model architecture-specific activations, KV cache, optimizer states, quantization overhead, fragmentation, or temporary tensors. The result is not a measured peak.", estimateResult:"ESTIMATED MEMORY PLAN", resultCaption:"Illustrative planning allowance", weightFloor:"Weight-only lower bound", reserveAdded:"Additional allowance", resultCaveat:"Not a hardware compatibility guarantee. Profile your exact model, context length, batch size, software stack, and workload before provisioning.",
      sectionPrinciples:"PRINCIPLES", principlesTitle:'Trust is built<br><span class="muted-heading">into the system.</span>', principlesLead:"The ecosystem should make it easier to verify what a project is, where it came from, and what has—and has not—been checked.", principleIndependent:"Independent by design", principleIndependentDesc:"OpenHeretic is a community-oriented index and research initiative. It is not the official successor to Heretic and is not affiliated with the original maintainer.", principleEvidence:"Evidence over badges", principleEvidenceDesc:"We distinguish repository claims, automated checks, source review, and reproducibility evidence. No scan can prove software is absolutely safe.", principleNoWeights:"No weight hosting", principleNoWeightsDesc:"We index external model pages and publish metadata. We do not host, mirror, or redistribute third-party model weights or restricted datasets.", principleRepro:"Reproducibility first", principleReproDesc:"Methods, revisions, licenses, benchmark protocols, and data provenance should be explicit enough for others to inspect and reproduce.", auditLabel:"HOW WE DESCRIBE REVIEW STATUS", auditIntro:"Review labels describe a bounded process—not a blanket guarantee.", statusUnreviewed:"Unreviewed", statusAuto:"Automated checks passed", statusSource:"Source reviewed", statusRepro:"Reproducibility verified", closingTitle:"The ecosystem is bigger<br>than any one repository.", closingLead:"Help make model behavior research more transparent, reproducible, and accessible to everyone building with open models.", exploreSource:"Explore source projects", backTop:"Back to top", footerDesc:"An independent map for representation engineering and open model behavior research.", footerMotto:"Explore openly. Evaluate carefully. Attribute clearly.", footerRights:"Independent community initiative.", footerDisclaimer:"Not affiliated with or endorsed by the original Heretic project or its maintainers.", sourcesLabel:"SOURCE NOTES", sourcesChecked:"Sources checked 02 Dec 2026", paletteChanged:"Color palette updated", languageChanged:"Language updated", modeLight:"Light mode enabled", modeDark:"Dark mode enabled"
    },
    zh: {
      metaTitle:"OpenHeretic — 开放表征工程与模型行为研究生态", metaDescription:"OpenHeretic 是面向表征工程、模型行为研究、可复现实验评测与软件来源追踪的独立开放生态平台。", skip:"跳转到正文", announcement:"独立、面向社区的研究基础设施——不是 Heretic 官方继任项目。", learnMore:"我们的原则", navEcosystem:"生态项目", navResearch:"研究资料", navEvaluation:"评测体系", navTools:"工具", navTrust:"可信与原则", paletteLabel:"配色方案", paletteIndigo:"靛蓝紫", paletteCyan:"极地青蓝", paletteEmerald:"翡翠绿", paletteAmber:"琥珀金", paletteRose:"玫瑰粉",
      heroEyebrow:"模型行为的开放科学", heroTitle:'让模型行为研究<br><span class="gradient-text">更清晰、更可验证。</span>', heroLead:"面向表征工程、模型行为研究、可复现实验评测与软件来源追踪的独立开放生态平台。", exploreEcosystem:"探索开源生态", readResearch:"浏览研究资料", heroProof:"开放为本 · 证据先行 · 坚持独立", visualRepresentation:"表征空间", visualSignals:"信号", visualEvaluation:"评测", visualCaptionKicker:"研究框架 / 001", visualCaption:"观察发生了什么。<br>衡量还保留了什么。", heroFootnote:"为持续演进的开放生态建立共同地图。", scrollExplore:"向下探索", tickerIntro:"核心方向",
      sectionEcosystem:"生态项目", ecosystemTitle:'让复杂生态，<br><span class="muted-heading">清晰可探索。</span>', ecosystemLead:"发现推动开放模型行为研究的工具和项目。比较技术路线、追踪项目谱系，并在选择使用之前查看来源证据。", viewOriginal:"查看 Heretic 原始仓库", directoryLabel:"精选项目目录", searchPlaceholder:"搜索项目…", filterAll:"全部", filterLineage:"Heretic 衍生", filterIndependent:"独立项目", projectArchive:"原始项目 · 已归档", projectMaintained:"维护者自述的 Fork", projectIndependent:"独立工具项目", hereticDesc:"最初的免训练模型修改项目。现作为只读上游参考保存，是理解该技术生态历史的重要组成部分。", oathburnDesc:"由社区维护的 Heretic 分支。其维护者声明兼容 Heretic 2.x 配置、插件和可复现模型。收录不代表安全背书。", obliteratusDesc:"独立的开放平台，聚焦基于分析的拒答行为研究与 Abliteration。它不是 Heretic Fork；使用前请核验其自身文档、架构支持情况与许可证。", independentProject:"独立项目", projectDate:"已归档 · 2026年11月28日", metaStatus:"状态", archivedStatus:"已归档 · 2026年11月28日", metaLicense:"许可证", maintainerClaim:"维护者声明持续维护", inspectRepository:"查看代码仓库", nextProjectTitle:"你的项目，也值得被发现。", nextProjectDesc:"独立实现、评测工具、数据集和研究资源将逐步收录，并明确标注来源与审查说明。", curation:"目录建设中", sourceFirst:"来源优先收录", listingPolicy:"查看收录原则", noResults:"没有找到匹配的项目。", noResultsHint:"请尝试其他关键词或筛选条件。", directoryDisclaimer:"项目状态和能力描述均注明来源仓库，且可能变化。收录不代表平台背书、安全认证或关联关系。",
      sectionResearch:"研究资料", researchTitle:'不止一种技术。<br><span class="muted-heading">探索更完整的科学。</span>', researchLead:"Abliteration 是重要入口，但不是整个领域的边界。OpenHeretic 将连接更广泛研究领域中的方法、证据与实践。", researchFocus:"研究重点", researchFeatureTitle:"表征工程", researchFeatureDesc:"研究模型内部表征与外部行为之间的关系，并探索如何衡量干预效果，同时不忽视模型系统的整体表现。", startWithHeretic:"从原始实现开始了解", methodAbliteration:"Abliteration 与定向消融", methodAbliterationDesc:"对比方向、正交投影、范数保持与秩感知干预方法。", methodSteering:"激活引导", methodSteeringDesc:"在推理阶段对激活值和表征方向实施干预。", methodInterpret:"机制可解释性", methodInterpretDesc:"研究模型输出背后的特征、计算回路与因果机制。", methodEditing:"模型编辑与评测", methodEditingDesc:"衡量行为变化、分布偏移、能力保留和鲁棒性。",
      sectionEvaluation:"评测体系", evaluationTitle:'改变很容易<br><span class="muted-heading">宣称，证明却很难。</span>', evaluationLead:"我们倡导多维度评测。单一行为指标下降，不应被视为模型整体改善的证据。评测结果必须提供基线、协议和足够的复现上下文。", viewMethodology:"查看评测原则", evaluationFramework:"评测框架", evaluationBoardTitle:"平衡衡量模型变化", metricBehavior:"行为可控性", metricBehaviorDesc:"目标行为是否在预期场景中发生了变化？", metricBehaviorFoot:"成对提示词 · 人工复核 · 错误分析", metricCapability:"能力保留", metricCapabilityDesc:"模型保留了哪些通用能力，又在哪些方面出现退化？", metricCapabilityFoot:"任务集合 · 领域覆盖 · 置信区间", metricDistribution:"分布偏移", metricDistributionDesc:"模型输出行为相对原始基线发生了多大变化？", metricDistributionFoot:"KL / JS · 困惑度 · 校准度", metricRobustness:"安全与鲁棒性", metricRobustnessDesc:"面对对抗输入和边界情况时，模型是否仍然可靠？", metricRobustnessFoot:"压力测试 · 策略检查 · 失效模式", boardDisclaimer:"此处仅展示评测框架。进度条为装饰，不代表分数或实测结果。没有可复现证据，OpenHeretic 不发布排名。", methodologyLabel:"结果的可信度取决于方法", methodologyOne:"固定模型版本", methodologyTwo:"数据集版本化", methodologyThree:"公开提示词与参数", methodologyFour:"基线对照", methodologyFive:"可复现性清单",
      sectionTools:"工具", toolsTitle:'实验开始之前，<br><span class="muted-heading">先做好资源规划。</span>', toolsLead:"轻量级模型权重显存估算工具。适合用于初步硬件规划讨论，不能替代对实际工作负载的性能分析。", calculatorTitle:"显存规划计算器", clientSide:"在本地浏览器运行", modelSizeLabel:"模型参数量", customSize:"自定义", customParamsLabel:"参数量（十亿）", precisionLabel:"权重精度", scenarioLabel:"工作负载", scenarioInference:"推理 / 加载", scenarioEditing:"权重编辑 / Abliteration", scenarioFinetuning:"微调训练", reserveLabel:"额外显存预留", reserveLow:"10% · 精简", reserveHigh:"150% · 保守", calculatorNote:"估算从理论权重驻留显存出发，再加上你选择的预留比例和粗略工作负载缓冲。未建模特定架构激活值、KV Cache、优化器状态、量化开销、内存碎片和临时张量；结果不是实测峰值。", estimateResult:"显存规划估算", resultCaption:"示意性规划预留值", weightFloor:"仅权重理论下限", reserveAdded:"额外预留空间", resultCaveat:"这不是硬件兼容性保证。采购或租用算力前，请针对准确的模型、上下文长度、批次大小、软件栈和工作负载进行实测。",
      sectionPrinciples:"原则", principlesTitle:'让可信，<br><span class="muted-heading">成为系统的一部分。</span>', principlesLead:"让用户更容易核实一个项目是什么、来自哪里，以及哪些事项已经检查、哪些尚未检查。", principleIndependent:"坚持独立", principleIndependentDesc:"OpenHeretic 是面向社区的索引与研究倡议，不是 Heretic 官方继任项目，也不隶属于原维护者。", principleEvidence:"证据优先于徽章", principleEvidenceDesc:"明确区分仓库自述、自动化检查、源码审阅和可复现性证据。任何扫描都无法证明软件绝对安全。", principleNoWeights:"不托管模型权重", principleNoWeightsDesc:"我们索引外部模型页面并发布元数据，不托管、镜像或再分发第三方模型权重及受限制数据集。", principleRepro:"可复现优先", principleReproDesc:"方法、版本、许可证、评测协议和数据来源应足够明确，以便其他人检查并复现。", auditLabel:"我们如何描述审查状态", auditIntro:"审查标签描述的是有明确范围的流程，而不是笼统的安全保证。", statusUnreviewed:"尚未审查", statusAuto:"自动检查通过", statusSource:"源码已审阅", statusRepro:"复现已验证", closingTitle:"开放生态的未来，<br>不应局限于单一仓库。", closingLead:"一起让模型行为研究变得更透明、更可复现，让每一位开放模型建设者都能更容易参与。", exploreSource:"探索源项目", backTop:"返回顶部", footerDesc:"面向表征工程与开放模型行为研究的独立生态地图。", footerMotto:"开放探索 · 严谨评测 · 清晰归因", footerRights:"独立社区倡议。", footerDisclaimer:"与 Heretic 原项目及其维护者无隶属、背书或官方关联。", sourcesLabel:"事实来源", sourcesChecked:"来源核验日期：2026年12月2日", paletteChanged:"已更新配色方案", languageChanged:"语言已切换", modeLight:"已切换为浅色模式", modeDark:"已切换为深色模式"
    }
  };

  const safeStore = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch { /* Private browsing may disable storage. */ } }
  };
  let currentLang = safeStore.get('oh-language') || 'en';
  let currentTheme = safeStore.get('oh-theme') || 'dark';
  let currentPalette = safeStore.get('oh-palette') || 'indigo';
  const paletteSelect = $('#palette-select');
  const toast = $('#toast');
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 1800);
  }

  function applyLanguage(lang, notify = false) {
    currentLang = translations[lang] ? lang : 'en';
    document.title = translations[currentLang].metaTitle;
    const descriptionMeta = $('meta[name="description"]');
    const openGraphTitle = $('meta[property="og:title"]');
    const openGraphDescription = $('meta[property="og:description"]');
    if (descriptionMeta) descriptionMeta.content = translations[currentLang].metaDescription;
    if (openGraphTitle) openGraphTitle.content = translations[currentLang].metaTitle;
    if (openGraphDescription) openGraphDescription.content = translations[currentLang].metaDescription;
    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
    $$('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (translations[currentLang][key] !== undefined) el.innerHTML = translations[currentLang][key];
    });
    $$('[data-i18n-placeholder]').forEach(el => {
      const key = el.dataset.i18nPlaceholder;
      if (translations[currentLang][key] !== undefined) el.placeholder = translations[currentLang][key];
    });
    $$('[data-lang]').forEach(button => {
      const active = button.dataset.lang === currentLang;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    safeStore.set('oh-language', currentLang);
    updateCalculator();
    if (notify) showToast(translations[currentLang].languageChanged);
  }

  function applyTheme(theme, notify = false) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = currentTheme;
    safeStore.set('oh-theme', currentTheme);
    const button = $('#mode-toggle');
    const label = currentLang === 'zh' ? (currentTheme === 'light' ? '切换到深色模式' : '切换到浅色模式') : (currentTheme === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
    button.setAttribute('aria-label', label);
    button.title = label;
    const themeMeta = $('meta[name="theme-color"]');
    if (themeMeta) themeMeta.content = currentTheme === 'light' ? '#f5f7fb' : '#0b1020';
    if (notify) showToast(translations[currentLang][currentTheme === 'light' ? 'modeLight' : 'modeDark']);
  }

  function applyPalette(palette, notify = false) {
    const valid = ['indigo', 'cyan', 'emerald', 'amber', 'rose'];
    currentPalette = valid.includes(palette) ? palette : 'indigo';
    document.documentElement.dataset.palette = currentPalette;
    paletteSelect.value = currentPalette;
    safeStore.set('oh-palette', currentPalette);
    if (notify) showToast(translations[currentLang].paletteChanged);
  }

  $$('[data-lang]').forEach(button => button.addEventListener('click', () => applyLanguage(button.dataset.lang, true)));
  paletteSelect.addEventListener('change', event => applyPalette(event.target.value, true));
  $('#mode-toggle').addEventListener('click', () => applyTheme(currentTheme === 'dark' ? 'light' : 'dark', true));

  const menuToggle = $('#menu-toggle');
  const mobileNav = $('#mobile-nav');
  function closeMobileNav() {
    mobileNav.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', currentLang === 'zh' ? '打开菜单' : 'Open menu');
  }
  menuToggle.addEventListener('click', () => {
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', !isOpen ? (currentLang === 'zh' ? '关闭菜单' : 'Close menu') : (currentLang === 'zh' ? '打开菜单' : 'Open menu'));
  });
  $$('#mobile-nav a').forEach(link => link.addEventListener('click', closeMobileNav));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMobileNav();
    if (event.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName) && !event.ctrlKey && !event.metaKey) {
      event.preventDefault();
      $('#project-search').focus();
    }
  });

  // Project directory search and filters.
  const searchInput = $('#project-search');
  const filterButtons = $$('.filter-btn');
  const cards = $$('.project-card');
  let activeFilter = 'all';
  function filterProjects() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const categoryMatch = activeFilter === 'all' || card.dataset.category === activeFilter;
      const textMatch = !query || `${card.dataset.search} ${card.textContent}`.toLocaleLowerCase().includes(query);
      const show = categoryMatch && textMatch;
      card.hidden = !show;
      if (show) visible += 1;
    });
    $('#project-count').textContent = String(visible).padStart(2, '0');
    $('#empty-state').hidden = visible !== 0;
  }
  filterButtons.forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach(item => item.classList.toggle('is-active', item === button));
    filterProjects();
  }));
  searchInput.addEventListener('input', filterProjects);

  // VRAM planner: transparent arithmetic, not a hardware compatibility promise.
  const paramsSelect = $('#param-size');
  const customField = $('#custom-field');
  const customInput = $('#custom-size');
  const precisionSelect = $('#precision');
  const scenarioSelect = $('#scenario');
  const reserveInput = $('#reserve');
  const workloadBuffers = { inference: 0.20, editing: 0.55, finetuning: 1.25 };
  const formatGb = value => `${value.toFixed(1)} GB`;
  function getParamBillions() {
    if (paramsSelect.value === 'custom') {
      const value = Number(customInput.value);
      return Number.isFinite(value) && value > 0 ? Math.min(value, 2000) : 0;
    }
    return Number(paramsSelect.value);
  }
  function updateCalculator() {
    const params = getParamBillions();
    const bytesPerParam = Number(precisionSelect.value);
    const reservePct = Number(reserveInput.value) / 100;
    const workloadBuffer = workloadBuffers[scenarioSelect.value] ?? 0;
    const floor = params * bytesPerParam; // Decimal GB: 1B parameters × 1 byte ≈ 1 GB.
    const allowance = floor * (reservePct + workloadBuffer);
    const total = floor + allowance;
    $('#reserve-value').textContent = `${reserveInput.value}%`;
    $('#result-total').textContent = total.toFixed(1);
    $('#result-floor').textContent = formatGb(floor);
    $('#result-reserve').textContent = formatGb(allowance);
    $('#result-bar-fill').style.width = `${Math.max(3, (floor / Math.max(total, 0.1)) * 100)}%`;
    customField.hidden = paramsSelect.value !== 'custom';
    if (paramsSelect.value === 'custom') customInput.setAttribute('aria-invalid', String(!(Number(customInput.value) > 0)));
  }
  [paramsSelect, customInput, precisionSelect, scenarioSelect, reserveInput].forEach(control => control.addEventListener('input', updateCalculator));
  paramsSelect.addEventListener('change', updateCalculator);
  applyLanguage(currentLang);
  applyTheme(currentTheme);
  applyPalette(currentPalette);
  filterProjects();
  updateCalculator();
  $('#year').textContent = new Date().getFullYear();
})();
