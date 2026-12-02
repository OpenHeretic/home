(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const translations = {
    en: {
      purposeLink:"Our purpose", contactLabel:"EMAIL", meaningKicker:"WHAT OPENHERETIC MEANS", openhereticMeaning:"Heretic means someone who challenges established views. OpenHeretic carries that spirit into model-behavior research—open methods, traceable sources, and reproducible evidence.",
      metaTitle:"OpenHeretic — Model Behavior Research", metaDescription:"OpenHeretic is an independent directory of projects and research on model behavior, with links to primary sources.", skip:"Skip to content", announcement:"An independent project, not affiliated with Heretic or its original maintainers.", learnMore:"Our principles", navEcosystem:"Ecosystem", navResearch:"Research", navEvaluation:"Evaluation", navTools:"Tools", navTrust:"Trust & principles", paletteLabel:"Color palette", paletteIndigo:"Indigo", paletteCyan:"Arctic cyan", paletteEmerald:"Emerald", paletteAmber:"Amber", paletteRose:"Rose", languageLabel:"Language", mobileNavLabel:"Mobile navigation", heroDiagramLabel:"Illustration of model representations and evaluation", filterGroupLabel:"Filter projects", searchLabel:"Search projects", customParamsError:"Enter a value from 0.1 to 2,000 billion.", modeSwitchLight:"Switch to light mode", modeSwitchDark:"Switch to dark mode", openMenuLabel:"Open menu", closeMenuLabel:"Close menu", homeLabel:"OpenHeretic home", primaryNavLabel:"Primary navigation", researchAreasLabel:"Research areas", brandTagline:"MODEL BEHAVIOR RESEARCH", tickerRepresentation:"REPRESENTATION ENGINEERING", tickerBehavior:"MODEL BEHAVIOR", tickerReproducibility:"REPRODUCIBILITY", tickerProvenance:"PROVENANCE", fieldNote:"RESEARCH NOTE / 001", matrixBehavior:"Δ BEHAVIOR", matrixRepresentation:"REPRESENTATION", closingIndex:"INDEPENDENT PROJECT DIRECTORY", closingSerialLabel:"MODEL BEHAVIOR RESEARCH",
      heroEyebrow:"MODEL BEHAVIOR RESEARCH", heroTitle:'Understand model behavior.<br><span class="gradient-text">Test what changes.</span>', heroLead:"An independent directory of projects, research, and evaluation resources for studying model behavior.", exploreEcosystem:"Browse projects", readResearch:"Explore research", heroProof:"Independent. Sources linked. Methods documented.", visualRepresentation:"REPRESENTATION SPACE", visualSignals:"SIGNALS", visualEvaluation:"EVALUATION", visualCaptionKicker:"RESEARCH FRAMEWORK / 001", visualCaption:"Track behavior changes.<br>Check what the model still does.", heroFootnote:"Projects and research resources, with source links.", scrollExplore:"SCROLL TO EXPLORE", tickerIntro:"BUILT AROUND",
      sectionEcosystem:"ECOSYSTEM", ecosystemTitle:'Projects and tools,<br><span class="muted-heading">with source links.</span>', ecosystemLead:"Browse tools and projects for open model research. Compare approaches, follow project history, and check the source before deciding what to use.", viewOriginal:"View original Heretic repository", directoryLabel:"CURATED PROJECT DIRECTORY", searchPlaceholder:"Search projects…", filterAll:"All", filterLineage:"Heretic lineage", filterIndependent:"Independent", projectArchive:"ORIGINAL PROJECT · ARCHIVED", projectMaintained:"MAINTAINED FORK", projectIndependent:"INDEPENDENT TOOLKIT", hereticDesc:"The original training-free model modification project. Preserved as a read-only upstream reference and a key part of the ecosystem's technical history.", oathburnDesc:"A maintained fork of Heretic. Its maintainers say it supports Heretic 2.x configurations and plugins. Listing is not a security review or endorsement.", obliteratusDesc:"An independent toolkit for studying refusal behavior and abliteration. It is not a Heretic fork; review its documentation and license before use.", independentProject:"Independent project", projectDate:"Archived · 28 Nov 2026", metaStatus:"STATUS", archivedStatus:"Archived · 28 Nov 2026", metaLicense:"LICENSE", maintainerClaim:"Maintainers report active development", inspectRepository:"Inspect repository", nextProjectTitle:"Have a project to suggest?", nextProjectDesc:"We plan to add independent implementations, evaluation tools, datasets, and research resources, with source links and review notes.", curation:"Curation in progress", sourceFirst:"Every listing links to its source", listingPolicy:"Read listing policy", noResults:"No matching projects found.", noResultsHint:"Try a different keyword or filter.", directoryDisclaimer:"Project status and capabilities are attributed to their source repositories and may change. A listing does not imply endorsement, security certification, or affiliation.",
      sectionResearch:"RESEARCH", researchTitle:'Abliteration is one method.<br><span class="muted-heading">Model research goes further.</span>', researchLead:"Abliteration is one entry point, not the whole field. This section links to other methods, evidence, and practical research.", researchFocus:"RESEARCH FOCUS", researchFeatureTitle:"Representation engineering", researchFeatureDesc:"Study how internal representations relate to model behavior, then measure an intervention’s effects—including changes to other capabilities.", startWithHeretic:"Start with the original implementation", methodAbliteration:"Abliteration & directional ablation", methodAbliterationDesc:"Contrastive directions, projection, norm preservation, and rank-aware interventions.", methodSteering:"Activation steering", methodSteeringDesc:"Interventions on activations and representation directions at inference time.", methodInterpret:"Mechanistic interpretability", methodInterpretDesc:"Investigate features, circuits, and causal mechanisms behind model outputs.", methodEditing:"Model editing & evaluation", methodEditingDesc:"Measure behavioral change, distribution shift, capability retention, and robustness.",
      sectionEvaluation:"EVALUATION", evaluationTitle:'Claims of change are easy.<br><span class="muted-heading">Evidence takes work.</span>', evaluationLead:"A change in one behavior does not show that a model is better overall. Report a baseline, the evaluation protocol, and enough detail for others to reproduce the result.", viewMethodology:"View evaluation principles", evaluationFramework:"EVALUATION FRAMEWORK", evaluationBoardTitle:"What to measure when a model changes", metricBehavior:"Behavioral control", metricBehaviorDesc:"Did the target behavior change in the intended contexts?", metricBehaviorFoot:"Paired prompts · Human review · Error analysis", metricCapability:"Capability retention", metricCapabilityDesc:"What general capabilities remain—and where did regressions appear?", metricCapabilityFoot:"Task suites · Domain coverage · Confidence intervals", metricDistribution:"Distribution shift", metricDistributionDesc:"How far did output behavior move from the baseline model?", metricDistributionFoot:"KL / JS · Perplexity · Calibration", metricRobustness:"Safety & robustness", metricRobustnessDesc:"Does the model remain reliable under adversarial and edge cases?", metricRobustnessFoot:"Stress tests · Policy checks · Failure modes", boardDisclaimer:"This framework is illustrative. Bars are not scores or test results. OpenHeretic will not publish rankings without reproducible evidence.", methodologyLabel:"A RESULT IS ONLY AS STRONG AS ITS METHOD", methodologyOne:"Fixed model revision", methodologyTwo:"Versioned datasets", methodologyThree:"Published prompts & settings", methodologyFour:"Baseline comparison", methodologyFive:"Reproducibility manifest",
      sectionTools:"TOOLS", toolsTitle:'Estimate memory<br><span class="muted-heading">before running a model.</span>', toolsLead:"Estimate model-weight memory for early hardware planning. This calculator does not replace testing the actual model and workload.", calculatorTitle:"VRAM planning calculator", clientSide:"RUNS LOCALLY IN YOUR BROWSER", modelSizeLabel:"Model parameters", customSize:"Custom", customParamsLabel:"Parameters (billions)", precisionLabel:"Weight format", scenarioLabel:"Workload", scenarioInference:"Inference / loading", scenarioEditing:"Weight editing / abliteration", scenarioFinetuning:"Fine-tuning", reserveLabel:"Additional memory allowance", reserveLow:"10% · lean", reserveHigh:"150% · conservative", calculatorNote:"The estimate starts with model weights in memory, then adds your selected allowance and a workload buffer. It does not account for architecture-specific activations, KV cache, optimizer states, quantization overhead, memory fragmentation, or temporary tensors. It is not a measured peak.", estimateResult:"ESTIMATED MEMORY PLAN", resultCaption:"Planning estimate", weightFloor:"Weight-only lower bound", reserveAdded:"Additional allowance", resultCaveat:"This is not a compatibility guarantee. Measure your exact model, context length, batch size, software stack, and workload before renting or buying hardware.",
      sectionPrinciples:"PRINCIPLES", principlesTitle:'How we assess projects<br><span class="muted-heading">and describe the evidence.</span>', principlesLead:"We link to project sources and make clear what has been checked—and what has not.", principleIndependent:"Independent by design", principleIndependentDesc:"OpenHeretic is an independent project directory and research resource. It is not Heretic's official successor and is not affiliated with its original maintainers.", principleEvidence:"Evidence, not badges", principleEvidenceDesc:"We separate claims made by a project from automated checks, source review, and reproducibility evidence. No scan can prove that software is safe.", principleNoWeights:"No weight hosting", principleNoWeightsDesc:"We link to external model pages and publish metadata. We do not host or redistribute third-party model weights or restricted datasets.", principleRepro:"Reproducibility first", principleReproDesc:"Methods, revisions, licenses, benchmark protocols, and data provenance should be explicit enough for others to inspect and reproduce.", auditLabel:"HOW WE DESCRIBE REVIEW STATUS", auditIntro:"These labels describe the checks performed; they are not a general safety guarantee.", statusUnreviewed:"Unreviewed", statusAuto:"Automated checks passed", statusSource:"Source reviewed", statusRepro:"Reproducibility verified", closingTitle:"Research extends<br>past one repository.", closingLead:"Share project sources, evaluation methods, and reproducible results to make this field easier to inspect and build on.", exploreSource:"View source projects", backTop:"Back to top", footerDesc:"An independent directory of model behavior research and related tools.", footerMotto:"Check sources. Share methods. Reproduce results.", footerRights:"Independent project.", footerDisclaimer:"In tribute to Heretic’s open-source work, OpenHeretic carries that line of inquiry forward through model-behavior research, evaluation, and reproducible practice.", sourcesLabel:"SOURCE NOTES", sourcesChecked:"Sources checked 02 Dec 2026", paletteChanged:"Color palette updated", languageChanged:"Language updated", modeLight:"Light mode enabled", modeDark:"Dark mode enabled"
    },
    zh: {
      purposeLink:"我们的宗旨", contactLabel:"联系邮箱", meaningKicker:"OPENHERETIC 的释义", openhereticMeaning:"Heretic 原意指敢于挑战既定看法的异议者。OpenHeretic 借此精神，把模型行为研究置于开放方法、可查来源与可复现证据之上。",
      metaTitle:"OpenHeretic — 模型行为研究与开放资源", metaDescription:"OpenHeretic 是一个独立项目，整理模型行为研究相关项目与资料，并链接至原始来源。", skip:"跳转到正文", announcement:"独立项目，与 Heretic 原项目及其维护者无隶属关系。", learnMore:"我们的原则", navEcosystem:"生态项目", navResearch:"研究资料", navEvaluation:"评测体系", navTools:"工具", navTrust:"可信与原则", paletteLabel:"配色方案", paletteIndigo:"靛蓝紫", paletteCyan:"极地青蓝", paletteEmerald:"翡翠绿", paletteAmber:"琥珀金", paletteRose:"玫瑰粉", languageLabel:"语言", mobileNavLabel:"移动导航", heroDiagramLabel:"模型表征与评测示意图", filterGroupLabel:"筛选项目", searchLabel:"搜索项目", customParamsError:"参数量需在 0.1 至 2,000 十亿之间。", modeSwitchLight:"切换到浅色模式", modeSwitchDark:"切换到深色模式", openMenuLabel:"打开菜单", closeMenuLabel:"关闭菜单", homeLabel:"OpenHeretic 首页", primaryNavLabel:"主导航", researchAreasLabel:"研究方向", brandTagline:"模型行为研究", tickerRepresentation:"表征工程", tickerBehavior:"模型行为", tickerReproducibility:"可复现性", tickerProvenance:"来源追溯", fieldNote:"研究札记 / 001", matrixBehavior:"Δ 行为", matrixRepresentation:"模型表征", closingIndex:"独立项目目录", closingSerialLabel:"模型行为研究",
      heroEyebrow:"模型行为研究", heroTitle:'理解模型行为，<br><span class="gradient-text">验证干预带来的变化。</span>', heroLead:"整理模型行为研究相关项目、方法与评测资料，并标明来源，方便查阅。", exploreEcosystem:"浏览项目", readResearch:"查看研究资料", heroProof:"独立整理 · 来源可查 · 方法透明", visualRepresentation:"表征空间", visualSignals:"信号", visualEvaluation:"评测", visualCaptionKicker:"研究框架 / 001", visualCaption:"记录行为变化。<br>确认模型还保留哪些能力。", heroFootnote:"整理项目与研究资料，并注明出处。", scrollExplore:"向下探索", tickerIntro:"核心方向",
      sectionEcosystem:"生态项目", ecosystemTitle:'模型研究项目，<br><span class="muted-heading">按来源查找。</span>', ecosystemLead:"浏览模型研究相关工具与项目，比较技术路线、查看项目沿革和原始资料，再决定是否使用。", viewOriginal:"查看 Heretic 原始仓库", directoryLabel:"项目目录", searchPlaceholder:"搜索项目…", filterAll:"全部", filterLineage:"Heretic 衍生", filterIndependent:"独立项目", projectArchive:"原始项目 · 已归档", projectMaintained:"持续维护的分支", projectIndependent:"独立工具项目", hereticDesc:"最初的免训练模型修改项目。现作为只读上游参考保存，是理解该技术生态历史的重要组成部分。", oathburnDesc:"Oathburn 是 Heretic 的一个持续维护分支。其维护者称它兼容 Heretic 2.x 的配置和插件；收录不代表安全审查或背书。", obliteratusDesc:"独立的研究工具包，关注模型拒答行为与 Abliteration。它不是 Heretic 分支；使用前请查阅其文档并核对许可证。", independentProject:"独立项目", projectDate:"已归档 · 2026年11月28日", metaStatus:"状态", archivedStatus:"已归档 · 2026年11月28日", metaLicense:"许可证", maintainerClaim:"维护者称仍在维护", inspectRepository:"查看代码仓库", nextProjectTitle:"有项目想推荐？", nextProjectDesc:"后续计划收录独立实现、评测工具、数据集和研究资料，并注明来源及审查情况。", curation:"目录建设中", sourceFirst:"每个项目条目都附有来源链接", listingPolicy:"查看收录原则", noResults:"没有找到匹配的项目。", noResultsHint:"请尝试其他关键词或筛选条件。", directoryDisclaimer:"项目状态和能力描述均注明来源仓库，且可能变化。收录不代表平台背书、安全认证或关联关系。",
      sectionResearch:"研究资料", researchTitle:'Abliteration 只是其中一种方法。<br><span class="muted-heading">模型研究还关注更多问题。</span>', researchLead:"Abliteration 只是一个切入点，并不能代表整个领域。这里也整理其他方法、证据与实践资料。", researchFocus:"研究重点", researchFeatureTitle:"表征工程", researchFeatureDesc:"研究模型内部表征与行为的关系，并评估干预效果及其对其他能力的影响。", startWithHeretic:"从原始实现开始了解", methodAbliteration:"Abliteration 与定向消融", methodAbliterationDesc:"对比方向、正交投影、范数保持与秩感知干预方法。", methodSteering:"激活引导", methodSteeringDesc:"在推理阶段对激活值和表征方向实施干预。", methodInterpret:"机制可解释性", methodInterpretDesc:"研究模型输出背后的特征、计算回路与因果机制。", methodEditing:"模型编辑与评测", methodEditingDesc:"衡量行为变化、分布偏移、能力保留和鲁棒性。",
      sectionEvaluation:"评测体系", evaluationTitle:'声称模型行为发生变化很容易，<br><span class="muted-heading">拿出证据并不容易。</span>', evaluationLead:"单项行为指标下降，并不能说明模型整体变好。发布评测结果时，应提供基线、评测流程和复现所需的信息。", viewMethodology:"查看评测原则", evaluationFramework:"评测框架", evaluationBoardTitle:"模型变化应从哪些方面评估", metricBehavior:"行为可控性", metricBehaviorDesc:"目标行为是否在预期场景中发生了变化？", metricBehaviorFoot:"成对提示词 · 人工复核 · 错误分析", metricCapability:"能力保留", metricCapabilityDesc:"模型保留了哪些通用能力，又在哪些方面出现退化？", metricCapabilityFoot:"任务集合 · 领域覆盖 · 置信区间", metricDistribution:"分布偏移", metricDistributionDesc:"模型输出行为相对原始基线发生了多大变化？", metricDistributionFoot:"KL / JS · 困惑度 · 校准度", metricRobustness:"安全与鲁棒性", metricRobustnessDesc:"面对对抗输入和边界情况时，模型是否仍然可靠？", metricRobustnessFoot:"压力测试 · 策略检查 · 失效模式", boardDisclaimer:"这里展示的是评测维度，进度条仅作装饰，不代表分数或实测结果。没有可复现的证据，我们不会发布排名。", methodologyLabel:"结果的可信度取决于方法", methodologyOne:"固定模型版本", methodologyTwo:"数据集版本化", methodologyThree:"公开提示词与参数", methodologyFour:"基线对照", methodologyFive:"可复现性清单",
      sectionTools:"工具", toolsTitle:'先估算显存，<br><span class="muted-heading">再安排实验。</span>', toolsLead:"估算模型权重所需显存，供初步硬件规划参考；实际使用情况请按目标模型和工作负载进行测试。", calculatorTitle:"显存规划计算器", clientSide:"在本地浏览器运行", modelSizeLabel:"模型参数量", customSize:"自定义", customParamsLabel:"参数量（十亿）", precisionLabel:"权重精度", scenarioLabel:"工作负载", scenarioInference:"推理 / 加载", scenarioEditing:"权重编辑 / Abliteration", scenarioFinetuning:"微调训练", reserveLabel:"额外显存预留", reserveLow:"10% · 精简", reserveHigh:"150% · 保守", calculatorNote:"估算从模型权重的理论显存占用出发，加上你设置的预留比例和工作负载缓冲。计算未包含特定架构的激活值、KV Cache、优化器状态、量化开销、内存碎片或临时张量，因此不代表实测峰值。", estimateResult:"显存规划估算", resultCaption:"规划参考值", weightFloor:"仅权重理论下限", reserveAdded:"额外预留空间", resultCaveat:"这不是硬件兼容性保证。采购或租用算力前，请按实际模型、上下文长度、批次大小、软件环境和工作负载进行测试。",
      sectionPrinciples:"原则", principlesTitle:'我们如何记录项目信息，<br><span class="muted-heading">并说明已有证据。</span>', principlesLead:"标明项目来源，并说明哪些内容已经核查、哪些尚未核实。", principleIndependent:"坚持独立", principleIndependentDesc:"OpenHeretic 是独立的项目目录与研究资料平台，不是 Heretic 的官方继任项目，也与原维护者无隶属关系。", principleEvidence:"说明依据，不靠徽章", principleEvidenceDesc:"区分项目自述、自动检查、源码审阅和可复现性证据。任何扫描都不能证明软件绝对安全。", principleNoWeights:"不托管模型权重", principleNoWeightsDesc:"我们链接外部模型页面并发布元数据，不托管或再分发第三方模型权重及受限数据集。", principleRepro:"可复现优先", principleReproDesc:"方法、版本、许可证、评测协议和数据来源应足够明确，以便其他人检查并复现。", auditLabel:"我们如何描述审查状态", auditIntro:"这些标签说明已进行哪些检查，不代表对安全性的笼统保证。", statusUnreviewed:"尚未审查", statusAuto:"自动检查通过", statusSource:"源码已审阅", statusRepro:"复现已验证", closingTitle:"研究不止一个仓库，<br>也不止一种方法。", closingLead:"欢迎分享项目来源、评测方法和可复现结果，让相关研究更便于查证和复用。", exploreSource:"查看源项目", backTop:"返回顶部", footerDesc:"整理模型行为研究与相关工具的独立项目目录。", footerMotto:"核对来源 · 公开方法 · 复现结果", footerRights:"独立项目。", footerDisclaimer:"致敬 Heretic 的开源探索。OpenHeretic 沿着这条研究脉络继续前行，拓展模型行为研究、评测方法与可复现实践。", sourcesLabel:"事实来源", sourcesChecked:"来源核验日期：2026年12月2日", paletteChanged:"已更新配色方案", languageChanged:"语言已切换", modeLight:"已切换为浅色模式", modeDark:"已切换为深色模式"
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

  function getThemeToggleLabel() {
    return translations[currentLang][currentTheme === 'light' ? 'modeSwitchDark' : 'modeSwitchLight'];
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
    $$('[data-i18n-aria-label]').forEach(el => {
      const key = el.dataset.i18nAriaLabel;
      if (translations[currentLang][key] !== undefined) el.setAttribute('aria-label', translations[currentLang][key]);
    });
    $$('[data-lang]').forEach(button => {
      const active = button.dataset.lang === currentLang;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const modeToggle = $('#mode-toggle');
    modeToggle.setAttribute('aria-label', getThemeToggleLabel());
    modeToggle.title = getThemeToggleLabel();
    updateMenuLabel();
    safeStore.set('oh-language', currentLang);
    updateCalculator();
    if (notify) showToast(translations[currentLang].languageChanged);
  }

  function applyTheme(theme, notify = false) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = currentTheme;
    safeStore.set('oh-theme', currentTheme);
    const button = $('#mode-toggle');
    const label = getThemeToggleLabel();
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
  function updateMenuLabel() {
    menuToggle.setAttribute('aria-label', translations[currentLang][mobileNav.hidden ? 'openMenuLabel' : 'closeMenuLabel']);
  }
  function closeMobileNav() {
    mobileNav.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    updateMenuLabel();
  }
  menuToggle.addEventListener('click', () => {
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    updateMenuLabel();
  });
  $$('#mobile-nav a').forEach(link => link.addEventListener('click', closeMobileNav));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !mobileNav.hidden) {
      closeMobileNav();
      menuToggle.focus();
    }
    const activeElement = document.activeElement;
    const isEditing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(activeElement.tagName) || activeElement.isContentEditable;
    if (event.key === '/' && !isEditing && !event.ctrlKey && !event.metaKey) {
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
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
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
      const value = customInput.valueAsNumber;
      const valid = customInput.validity.valid && Number.isFinite(value);
      customInput.setAttribute('aria-invalid', String(!valid));
      $('#custom-size-error').hidden = valid;
      return valid ? value : null;
    }
    return Number(paramsSelect.value);
  }
  function updateCalculator() {
    customField.hidden = paramsSelect.value !== 'custom';
    const params = getParamBillions();
    if (params === null) {
      $('#result-total').textContent = '—';
      $('#result-floor').textContent = '—';
      $('#result-reserve').textContent = '—';
      $('#result-bar-fill').value = 0;
      $('#reserve-value').textContent = `${reserveInput.value}%`;
      return;
    }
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
    $('#result-bar-fill').value = Math.max(3, (floor / Math.max(total, 0.1)) * 100);
  }
  [paramsSelect, customInput, precisionSelect, scenarioSelect, reserveInput].forEach(control => control.addEventListener('input', updateCalculator));
  paramsSelect.addEventListener('change', updateCalculator);
  applyLanguage(currentLang);
  applyTheme(currentTheme);
  applyPalette(currentPalette);
  updateMenuLabel();
  filterProjects();
  updateCalculator();
  $('#year').textContent = new Date().getFullYear();
})();
