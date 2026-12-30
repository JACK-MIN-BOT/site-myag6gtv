/* ============================================================
   KuaiDian Builder — Interactions & Hero Motion
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Bilingual dictionary (EN default / 中文) ---------- */
  const I18N = {
    en: {
      navProducts: 'Products', navSolutions: 'Solutions', navCases: 'Cases', navEcosystem: 'Ecosystem', navAbout: 'About Us', navContact: 'Contact', consultNow: 'Consult Now',
      megaPlatform: 'Data Platform', megaApps: 'Intelligent Applications', megaGeneral: 'General Solutions', megaScenarios: 'Scenario Solutions',
      pStudio: 'Kuaidian Site Studio', pStudioDesc: 'AI-native visual site builder',
      pModel: 'Kuaidian Content LLM', pModelDesc: 'Domain model for content & data structuring',
      pDataOS: 'Data OS', pDataOSDesc: 'Full-lifecycle content & data management',
      pMaster: 'Master Data System', pMasterDesc: 'Enterprise content standards & governance',
      pResource: 'Resource Service System', pResourceDesc: 'Asset catalog & service delivery',
      pMetrics: 'Metrics System', pMetricsDesc: 'Unified KPI framework & measurement',
      pAppBuilder: 'Intelligent App Builder', pAppBuilderDesc: 'Rapid application assembly & extension',
      pSearch: 'AI Search Insight', pSearchDesc: 'Trusted GEO visibility & optimization',
      pMirror: 'AI Mirror', pMirrorDesc: 'Brand data & communication analytics',
      pMeta: 'AI Meta-Site', pMetaDesc: 'AI-ready website transformation',
      pSafety: 'Smart Security Analytics', pSafetyDesc: 'Risk assessment & multi-source data analysis',
      pEmergency: 'Smart Emergency Decision', pEmergencyDesc: 'LLM-driven end-to-end command workflows',
      pAudience: 'Audience Insight System', pAudienceDesc: 'Omnichannel monitoring, alerts & brand risk',
      pPortal: 'Public Service Portal', pPortalDesc: 'Accessible, unified multi-agency service delivery',
      pBrand: 'Brand Growth Console', pBrandDesc: 'Full-domain reputation & AI visibility management',
      cap1Title: 'LLM & Agents', cap1Desc: 'Model integration & agent orchestration',
      cap2Title: 'AI Data Governance', cap2Desc: 'AI-driven end-to-end data quality',
      cap3Title: 'Intelligent Analysis & Decisions', cap3Desc: 'Metrics-led insight and judgment',
      cap4Title: 'Data Elements', cap4Desc: 'High-quality dataset building & operations',
      sGov: 'Government & Public Sector', sGovDesc: 'City operations & public service portals',
      sEmergency: 'Emergency Management', sEmergencyDesc: 'End-to-end command & response systems',
      sSafety: 'Public Safety', sSafetyDesc: 'Multi-source fusion & intelligent analysis',
      sEnterprise: 'Enterprise & Industry Growth', sEnterpriseDesc: 'SOE oversight & AI brand growth',
      heroEyebrow: 'KUAIDIAN BUILDER · ENTERPRISE WEB INTELLIGENCE',
      heroTitle: 'Build Smarter Worlds with <em>Data + AI</em>',
      heroSub: 'A unified platform for rapid site creation, intelligent content operations and enterprise-grade digital experiences.',
      heroCard1Title: 'Explore Products', heroCard1Desc: 'From modular site building to intelligent applications, a complete Data + AI product matrix.',
      heroCard2Title: 'Focus on Scenarios', heroCard2Desc: 'For government, industry and brand growth, solutions shaped around real operational needs.',
      heroCard3Title: 'Partner with Us', heroCard3Desc: 'Collaborate across technology, product and market to build the next generation of web experiences.',
      statementEyebrow: 'WHO WE ARE',
      statementTitle: 'KuaiDian Builder — <em>web infrastructure</em> engineered for the AI era.',
      statementBody: 'We combine visual site building, unified data governance and domain-specific agents in one coherent stack. Teams launch faster, govern content with confidence and turn every digital touchpoint into a source of measurable intelligence.',
      metric1: 'Product modules', metric2: 'Industry scenarios', metric3: 'Core capability layers', metric4: 'Modular architecture',
      prodEyebrow: 'PRODUCT MATRIX', prodTitle: 'From Site Building to <em>Intelligent Decisions</em>',
      prodDesc: 'Explore a connected product family spanning data foundations, AI-native applications and industry-specific intelligence.',
      tabAll: 'All Products', tabPlatform: 'Data Platform', tabApps: 'Intelligent Applications', tabIndustry: 'Industry Apps',
      featuredTag: 'FLAGSHIP PRODUCT',
      spotlightDesc: 'AI-native visual site creation with multi-agent collaboration, conversational editing and multimodal asset governance — from structure to launch in one workspace.',
      viewDetails: 'View Details', sideTag1: 'FOUNDATION', sideDesc1: 'AI-driven full-lifecycle management of content, assets and data.',
      sideTag2: 'EXTENSIBILITY', sideDesc2: 'Compose, extend and deploy data-driven applications without rebuilding the stack.', exploreStack: 'Explore Stack',
      metaPlatform: 'Data Platform', metaApps: 'Intelligent Apps', metaIndustry: 'Industry Apps',
      storyNote: 'Scroll or select a layer to explore how each capability connects to real delivery.',
      storyEyebrow: 'SCENARIO-DRIVEN', storyTitle: 'Focused on Real Scenarios, <em>Delivering Data + AI Value</em>',
      storySub: 'One architecture, adapted to the way public institutions and enterprises actually operate.',
      ch1Title: 'General Solutions', ch1Desc: 'A shared Data + AI foundation that standardizes content, models, workflows and delivery across every digital channel.',
      ch2Title: 'LLM & Agents', ch2Desc: 'Connect domain models and orchestrate agents for drafting, review, publishing and service response.',
      ch3Title: 'AI Data Governance', ch3Desc: 'Automated standards, lineage and quality checks that keep enterprise content trustworthy at scale.',
      ch4Title: 'Intelligent Analysis & Decisions', ch4Desc: 'Unified metrics and real-time signals turn site performance into actionable operational decisions.',
      capEyebrow: 'CAPABILITY ARCHITECTURE', capTitle: 'Four Layers, <em>One Connected Stack</em>',
      capDesc: 'From model access to high-quality data assets, every layer is designed to compose with the others.',
      groupGovEyebrow: 'GOVERNMENT & PUBLIC SECTOR', groupGovTitle: 'Public value, delivered with clarity',
      groupEntEyebrow: 'ENTERPRISE & INDUSTRY INTELLIGENCE', groupEntTitle: 'Scale, governance and growth together',
      sSOE: 'SOE Digital Transformation', sSOEDesc: 'Group-wide oversight & unified reporting',
      sBrand: 'Brand Growth & AI Marketing', sBrandDesc: 'Omnichannel reputation & AI visibility',
      sGlobal: 'Global Digital Presence', sGlobalDesc: 'Multi-region delivery & localization',
      caseEyebrow: 'RECOMMENDED CASE', caseStat1: 'Unified platform', caseStat2: 'Service domains', caseStat3: 'Continuous delivery',
      learnMore: 'Learn More', caseTab1: 'Public Coordination', caseTab2: 'Enterprise Portal', caseTab3: 'City Operations',
      ecoEyebrow: 'ECOSYSTEM', ecoTitle: 'Building Together, <em>Going Further</em>',
      ecoDesc: 'We work with technology providers, delivery partners and market collaborators to expand what intelligent web experiences can achieve.',
      eco1Title: 'Technology Collaboration', eco1Desc: 'Model, cloud and infrastructure integration for flexible deployment.',
      eco2Title: 'Product Co-Creation', eco2Desc: 'Joint industry modules built on shared data and agent standards.',
      eco3Title: 'Market & Delivery', eco3Desc: 'Regional implementation partnerships with enablement and support.',
      becomePartner: 'Become a Partner',
      aboutEyebrow: 'ABOUT KUAIDIAN BUILDER', aboutTitle: 'Engineering the <em>next generation</em> of digital presence',
      aboutBody: 'KuaiDian Builder is a website creation and data intelligence company serving public institutions and enterprises. Our teams bring product design, data engineering and AI research together to make complex digital delivery simple, reliable and adaptable.',
      aboutLink1: 'Company Overview', aboutLink2: 'Qualifications & Recognition', aboutLink3: 'Global Delivery Network', aboutLink4: 'News & Resources', aboutLink5: 'Careers',
      faqEyebrow: 'QUESTIONS', faqTitle: 'Clarity before <em>you build</em>', faqDesc: 'Answers to common questions about deployment, integration and governance.',
      faq1Q: 'Can KuaiDian Builder deploy in a private or isolated environment?',
      faq1A: 'Yes. The platform supports flexible deployment models, including private cloud and isolated environments, so data and content remain under your organization\'s control.',
      faq2Q: 'How does the AI assistant work with existing content standards?',
      faq2A: 'Agents operate within your configured master data, terminology and approval workflows, helping teams draft and structure content without bypassing governance.',
      faq3Q: 'Can we integrate third-party models and enterprise systems?',
      faq3A: 'Model connectors and open service interfaces allow integration with your chosen models, identity providers, analytics tools and line-of-business systems.',
      faq4Q: 'What does a typical engagement start with?',
      faq4A: 'We begin with a discovery session to map your channels, content governance needs and integration constraints, then outline a phased delivery plan.',
      ctaEyebrow: 'START A CONVERSATION', ctaTitle: 'Ready to Build Your Next <em>Intelligent Website?</em>',
      ctaDesc: 'Tell us about your goals and we will outline a practical path from platform architecture to launch.',
      formTitle: 'Project Inquiry', formName: 'Name', formEmail: 'Work Email', formTopic: 'Area of Interest', formMessage: 'Brief', formSubmit: 'Submit Inquiry',
      topic1: 'Site Studio & Site Building', topic2: 'Data Platform & Governance', topic3: 'AI Applications & Agents', topic4: 'Ecosystem Partnership',
      footerTagline: 'Data + AI web infrastructure for organizations building what comes next.', footerResources: 'Resources', footerFAQ: 'FAQ', footerBuilt: 'Designed for the Data + AI era.',
      drawerEyebrow: 'TALK TO OUR TEAM', drawerTitle: 'Let\'s map your build', drawerDesc: 'Share a few details and we will follow up with a tailored outline.',
      successMsg: 'Thank you. Your inquiry has been recorded — our team will be in touch.',
      invalidMsg: 'Please enter your name and a valid work email.'
    },
    zh: {
      navProducts: '产品', navSolutions: '解决方案', navCases: '案例', navEcosystem: '生态合作', navAbout: '关于我们', navContact: '联系我们', consultNow: '立即咨询',
      megaPlatform: '数据平台', megaApps: '智能应用', megaGeneral: '通用解决方案', megaScenarios: '场景解决方案',
      pStudio: '快点建站工作台', pStudioDesc: 'AI 原生可视化建站平台',
      pModel: '快点内容大模型', pModelDesc: '专注内容结构化的垂类大模型',
      pDataOS: '大数据操作系统', pDataOSDesc: 'AI 驱动的内容与数据全生命周期管理',
      pMaster: '主数据管理系统', pMasterDesc: '企业级内容标准与统一管理',
      pResource: '资源服务系统', pResourceDesc: '资产目录与服务化供给',
      pMetrics: '指标管理系统', pMetricsDesc: '统一指标体系构建与管理能力',
      pAppBuilder: '智能应用构建平台', pAppBuilderDesc: '数据智能应用快速构建与扩展',
      pSearch: 'AI 搜索洞察系统', pSearchDesc: '可信 GEO 洞察与优化平台',
      pMirror: 'AI 镜界', pMirrorDesc: '品牌数据洞察与传播效果分析',
      pMeta: 'AI 元站', pMetaDesc: '官网 AI 化改造与资产沉淀',
      pSafety: '智能安全分析系统', pSafetyDesc: '风险研判与多源数据分析',
      pEmergency: '智慧应急决策系统', pEmergencyDesc: '大模型驱动的全流程指挥平台',
      pAudience: '舆情洞察系统', pAudienceDesc: '全媒体监测、预警与品牌风险管理',
      pPortal: '政务服务门户', pPortalDesc: '统一、可达的多部门服务供给',
      pBrand: '品牌增长控制台', pBrandDesc: '全域声誉与 AI 可见度管理',
      cap1Title: '大模型与智能体', cap1Desc: '模型接入与智能体应用构建',
      cap2Title: 'AI 数据治理', cap2Desc: 'AI 驱动的全链路数据治理',
      cap3Title: '智能分析与决策', cap3Desc: '指标驱动的智能分析与研判',
      cap4Title: '数据要素', cap4Desc: '高质量数据集建设与流通运营',
      sGov: '政府与公共事业', sGovDesc: '政务与城市运行、公共服务门户',
      sEmergency: '应急管理', sEmergencyDesc: '软硬一体的全链路应急指挥',
      sSafety: '公共安全', sSafetyDesc: '多源警务数据融合与智能研判',
      sEnterprise: '企业与产业智能', sEnterpriseDesc: '央国企数智化与 AI 品牌增长',
      heroEyebrow: '快点建站 · 企业级 Web 智能基座',
      heroTitle: '用 <em>Data + AI</em> 构建更智能的世界',
      heroSub: '以统一平台承载快速建站、智能内容运营与企业级数字体验，让每一次交付都更从容。',
      heroCard1Title: '探索产品体系', heroCard1Desc: '从模块化建站到智能应用，构建完整的 Data + AI 产品矩阵。',
      heroCard2Title: '聚焦行业场景', heroCard2Desc: '面向政务、产业与品牌增长，提供贴合真实需求的解决方案。',
      heroCard3Title: '携手合作伙伴', heroCard3Desc: '围绕技术、产品与市场协同，探索多元合作机会。',
      statementEyebrow: '关于快点建站',
      statementTitle: '快点建站 —— 为 AI 时代打造的 <em>Web 基础设施</em>。',
      statementBody: '我们将可视化建站、统一数据治理与垂类智能体整合为一套连贯的技术栈。团队可以更快上线、更稳妥地治理内容，并把每一个数字触点转化为可度量的智能资产。',
      metric1: '产品模块', metric2: '行业场景', metric3: '核心能力层级', metric4: '模块化架构',
      prodEyebrow: '产品矩阵', prodTitle: '从快速建站到 <em>智能决策</em>',
      prodDesc: '覆盖数据底座、AI 原生应用与行业智能应用的完整产品家族。',
      tabAll: '全部产品', tabPlatform: '数据平台', tabApps: '智能应用', tabIndustry: '行业应用',
      featuredTag: '旗舰产品',
      spotlightDesc: 'AI 原生可视化建站，支持多智能体协同、对话式编辑与多模态资产治理，在一个工作空间内完成从结构到上线。',
      viewDetails: '查看详情', sideTag1: '底座能力', sideDesc1: 'AI 驱动的内容、资产与数据全生命周期管理。',
      sideTag2: '开放扩展', sideDesc2: '无需重构技术栈，即可编排、扩展与部署数据驱动应用。', exploreStack: '探索技术栈',
      metaPlatform: '数据平台', metaApps: '智能应用', metaIndustry: '行业应用',
      storyNote: '向下滚动或点击能力层级，了解各能力如何连接真实交付。',
      storyEyebrow: '场景驱动', storyTitle: '聚焦真实场景，<em>推动 Data + AI 价值落地</em>',
      storySub: '一套架构，适配政企机构真实的运行方式。',
      ch1Title: '通用解决方案', ch1Desc: '共享的 Data + AI 底座，统一内容、模型、流程与全渠道交付标准。',
      ch2Title: '大模型与智能体', ch2Desc: '接入垂类模型并编排智能体，覆盖起草、审核、发布与服务响应。',
      ch3Title: 'AI 数据治理', ch3Desc: '自动化标准、血缘与质量校验，让企业级内容在规模化下依然可信。',
      ch4Title: '智能分析与决策', ch4Desc: '统一指标与实时信号，将站点表现转化为可执行的运营决策。',
      capEyebrow: '能力架构', capTitle: '四层能力，<em>一套连通技术栈</em>',
      capDesc: '从模型接入到高质量数据资产，每一层都为协同组合而设计。',
      groupGovEyebrow: '政府与公共事业', groupGovTitle: '以清晰的方式交付公共价值',
      groupEntEyebrow: '企业与产业智能', groupEntTitle: '规模化、治理与增长并行',
      sSOE: '央国企数智化', sSOEDesc: '全级次穿透监管与统一报送',
      sBrand: '品牌增长与 AI 营销', sBrandDesc: '全域声誉监测与 AI 可见度',
      sGlobal: '全球化数字阵地', sGlobalDesc: '多区域交付与本地化运营',
      caseEyebrow: '推荐案例', caseStat1: '统一平台', caseStat2: '服务领域', caseStat3: '持续交付',
      learnMore: '了解更多', caseTab1: '公共协同', caseTab2: '企业门户', caseTab3: '城市运行',
      ecoEyebrow: '生态合作', ecoTitle: '携手共建，<em>走得更远</em>',
      ecoDesc: '我们与技术提供方、交付伙伴及市场协作者共同拓展智能 Web 体验的边界。',
      eco1Title: '技术协同', eco1Desc: '模型、云与基础设施集成，支持灵活部署。',
      eco2Title: '产品共创', eco2Desc: '基于统一数据与智能体标准共建行业模块。',
      eco3Title: '市场与交付', eco3Desc: '区域实施伙伴赋能与持续支持。',
      becomePartner: '成为合作伙伴',
      aboutEyebrow: '关于快点建站', aboutTitle: '构建 <em>下一代</em> 数字触点',
      aboutBody: '快点建站是一家面向政企客户的建站与数据智能公司。团队融合产品设计、数据工程与 AI 研究，让复杂的数字化交付变得简单、可靠且可持续演进。',
      aboutLink1: '公司介绍', aboutLink2: '资质荣誉', aboutLink3: '全球网络', aboutLink4: '新闻动态与资源中心', aboutLink5: '加入我们',
      faqEyebrow: '常见问题', faqTitle: '开工之前，<em>先看清关键</em>', faqDesc: '关于部署方式、系统集成与内容治理的常见解答。',
      faq1Q: '快点建站是否支持私有化或隔离环境部署？',
      faq1A: '支持。平台提供灵活部署模式，包括私有云与隔离环境，确保数据与内容始终由您的组织掌控。',
      faq2Q: 'AI 助手如何遵循既有内容标准？',
      faq2A: '智能体在您配置的主数据、术语规范与审批流程内工作，辅助起草与结构化内容，同时不绕过治理规则。',
      faq3Q: '能否接入第三方模型与企业系统？',
      faq3A: '模型连接器与开放服务接口可对接您选定的模型、身份系统、分析工具及业务系统。',
      faq4Q: '一次合作通常从哪里开始？',
      faq4A: '我们先通过调研梳理渠道、内容治理需求与集成约束，再给出分阶段交付方案。',
      ctaEyebrow: '开启对话', ctaTitle: '准备构建下一个 <em>智能官网？</em>',
      ctaDesc: '告诉我们您的目标，我们将给出从平台架构到上线的可行路径。',
      formTitle: '项目咨询', formName: '姓名', formEmail: '工作邮箱', formTopic: '关注领域', formMessage: '需求简述', formSubmit: '提交咨询',
      topic1: '建站工作台', topic2: '数据平台与治理', topic3: 'AI 应用与智能体', topic4: '生态合作',
      footerTagline: '面向未来组织的 Data + AI Web 基础设施。', footerResources: '资源中心', footerFAQ: '常见问题', footerBuilt: '为 Data + AI 时代而设计。',
      drawerEyebrow: '与团队沟通', drawerTitle: '一起规划您的建设路径', drawerDesc: '留下简要信息，我们将提供针对性的方案概览。',
      successMsg: '感谢提交，您的咨询已记录，我们会尽快与您联系。',
      invalidMsg: '请填写姓名与有效的工作邮箱。'
    }
  };

  const CASES = {
    en: [
      { title: 'Unified Digital Portal for Multi-Agency Coordination', desc: 'Fusing multi-source perception with AI agents to build a closed monitoring, early-warning, analysis and command loop — enabling faster, coordinated public service delivery.', stats: ['1', '6', '24/7'], labels: ['Unified platform', 'Service domains', 'Continuous delivery'] },
      { title: 'Enterprise Portal with Unified Content Governance', desc: 'A modular group-wide web architecture connecting brand standards, master data and analytics so every subsidiary publishes with consistency and speed.', stats: ['1', '12', '100%'], labels: ['Shared architecture', 'Brand sites', 'Standards coverage'] },
      { title: 'City Operations Experience & Service Hub', desc: 'A single citizen-facing hub backed by real-time service data, intelligent search and accessible design across devices and languages.', stats: ['1', '24/7', '3'], labels: ['Service hub', 'Availability', 'Access channels'] }
    ],
    zh: [
      { title: '多部门协同统一数字门户', desc: '融合多源感知与 AI 智能体，构建「监测—预警—研判—指挥」闭环，赋能更高效、更协同的公共服务交付。', stats: ['1', '6', '24/7'], labels: ['统一平台', '服务领域', '持续交付'] },
      { title: '统一内容治理的企业级门户', desc: '模块化集团 Web 架构打通品牌标准、主数据分析，让各成员单位以一致且高效的方式发布内容。', stats: ['1', '12', '100%'], labels: ['共享架构', '品牌站点', '标准覆盖'] },
      { title: '城市运行服务体验中枢', desc: '以实时服务数据、智能搜索与无障碍设计支撑的市民服务枢纽，覆盖多终端与多语言场景。', stats: ['1', '24/7', '3'], labels: ['服务枢纽', '持续可用', '接入渠道'] }
    ]
  };

  let currentLang = 'en';
  let activeCase = 0;

  /* ---------- Signature Hero Motion: Three.js Particle Constellation ---------- */
  function initHeroMotion() {
    const hero = document.getElementById('hero');
    const canvas = document.getElementById('heroCanvas');
    if (!hero || !canvas || !window.THREE) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer, scene, camera, group, rafId = null, inView = true;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(hero.clientWidth, hero.clientHeight, false);
    } catch (err) {
      return; // Static hero + scrim remain fully readable
    }

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(58, hero.clientWidth / Math.max(hero.clientHeight, 1), 1, 1600);
    camera.position.z = 460;
    group = new THREE.Group();
    scene.add(group);

    const COUNT = 900;
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const cool = new THREE.Color('#A8CCFF');
    const white = new THREE.Color('#FFFFFF');
    const deep = new THREE.Color('#5E86C8');
    const coral = new THREE.Color('#FF6B61');

    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 1200;
      positions[i3 + 1] = (Math.random() - 0.5) * 680;
      positions[i3 + 2] = (Math.random() - 0.5) * 420;
      const c = Math.random() < 0.07 ? coral : (Math.random() < 0.45 ? white : (Math.random() < 0.6 ? cool : deep));
      colors[i3] = c.r; colors[i3 + 1] = c.g; colors[i3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const pMat = new THREE.PointsMaterial({
      size: 2.6, vertexColors: true, transparent: true, opacity: 0.78,
      sizeAttenuation: true, blending: THREE.AdditiveBlending, depthWrite: false
    });
    group.add(new THREE.Points(pGeo, pMat));

    // Restrained constellation links between nearby points
    const segs = [];
    const maxDistSq = 95 * 95;
    for (let i = 0; i < COUNT && segs.length < 220 * 6; i += 2) {
      for (let j = i + 1; j < COUNT && segs.length < 220 * 6; j += 3) {
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        if (dx * dx + dy * dy + dz * dz < maxDistSq) {
          segs.push(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
                    positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]);
        }
      }
    }
    if (segs.length) {
      const lGeo = new THREE.BufferGeometry();
      lGeo.setAttribute('position', new THREE.Float32BufferAttribute(segs, 3));
      const lMat = new THREE.LineBasicMaterial({ color: '#7FA8E8', transparent: true, opacity: 0.16, depthWrite: false });
      group.add(new THREE.LineSegments(lGeo, lMat));
    }

    function render() {
      renderer.render(scene, camera);
    }
    function loop() {
      rafId = requestAnimationFrame(loop);
      if (!inView || document.hidden) return;
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;
      group.rotation.y += 0.00035;
      group.rotation.x = pointer.y * 0.09;
      group.rotation.z = pointer.x * 0.05;
      camera.position.x = pointer.x * 28;
      camera.position.y = -pointer.y * 18;
      camera.lookAt(0, 0, 0);
      render();
    }

    hero.addEventListener('pointermove', function (e) {
      const r = hero.getBoundingClientRect();
      pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      pointer.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    }, { passive: true });
    hero.addEventListener('pointerleave', function () { pointer.tx = 0; pointer.ty = 0; });

    window.addEventListener('resize', function () {
      const w = hero.clientWidth, h = hero.clientHeight;
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      render();
    }, { passive: true });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) { inView = entries[0].isIntersecting; }, { threshold: 0.02 }).observe(hero);
    }
    document.addEventListener('visibilitychange', render);

    if (reduceMotion) { render(); return; }
    loop();
  }

  /* ---------- Header, scroll progress & active nav ---------- */
  function initScrollUI() {
    const header = document.getElementById('siteHeader');
    const progress = document.getElementById('scrollProgress');
    const navLinks = Array.from(document.querySelectorAll('.main-nav > a[href^="#"], .main-nav .has-mega > a[href^="#"]'));
    const sections = Array.from(document.querySelectorAll('[data-nav-section]'));

    function onScroll() {
      const y = window.scrollY || window.pageYOffset;
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      progress.style.width = Math.min(100, (y / max) * 100) + '%';
      header.classList.toggle('is-scrolled', y > 60);

      let activeId = '';
      for (const s of sections) {
        if (s.getBoundingClientRect().top <= window.innerHeight * 0.36) activeId = s.id;
      }
      navLinks.forEach(function (a) {
        a.style.color = (a.getAttribute('href') === '#' + activeId) ? 'var(--accent)' : '';
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mega menu & mobile menu ---------- */
  function initMenus() {
    const header = document.getElementById('siteHeader');
    const mega = document.getElementById('megaPanel');
    const items = Array.from(document.querySelectorAll('.has-mega'));
    const menuToggle = document.getElementById('menuToggle');
    const mobileNav = document.getElementById('mobileNav');
    let closeTimer = null;

    function openMega(key) {
      clearTimeout(closeTimer);
      mega.classList.add('is-open');
      mega.setAttribute('aria-hidden', 'false');
      items.forEach(function (it) { it.classList.toggle('is-open', it.dataset.mega === key); });
      mega.querySelectorAll('.mega-col').forEach(function (col) {
        col.hidden = col.dataset.megaContent !== key;
      });
    }
    function closeMega() {
      mega.classList.remove('is-open');
      mega.setAttribute('aria-hidden', 'true');
      items.forEach(function (it) { it.classList.remove('is-open'); });
    }

    items.forEach(function (it) {
      it.addEventListener('mouseenter', function () { openMega(it.dataset.mega); });
      it.addEventListener('mouseleave', function () { closeTimer = setTimeout(closeMega, 180); });
      const caret = it.querySelector('.nav-caret');
      caret.addEventListener('click', function (e) {
        e.stopPropagation();
        if (it.classList.contains('is-open')) closeMega(); else openMega(it.dataset.mega);
      });
    });
    mega.addEventListener('mouseenter', function () { clearTimeout(closeTimer); });
    mega.addEventListener('mouseleave', function () { closeTimer = setTimeout(closeMega, 180); });

    function closeMobile() {
      menuToggle.classList.remove('is-open');
      mobileNav.classList.remove('is-open');
      mobileNav.setAttribute('aria-hidden', 'true');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open menu');
      header.classList.remove('is-solid');
    }
    menuToggle.addEventListener('click', function () {
      const open = !mobileNav.classList.contains('is-open');
      menuToggle.classList.toggle('is-open', open);
      mobileNav.classList.toggle('is-open', open);
      mobileNav.setAttribute('aria-hidden', String(!open));
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      header.classList.toggle('is-solid', open);
      if (open) closeMega();
    });
    mobileNav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMobile); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeMega(); closeMobile(); } });
    return { closeMobile: closeMobile };
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Product tabs ---------- */
  function initProductTabs() {
    const tabs = Array.from(document.querySelectorAll('[data-product-tab]'));
    const cards = Array.from(document.querySelectorAll('#productGrid .product-card'));
    function activate(key) {
      tabs.forEach(function (t) {
        const on = t.dataset.productTab === key;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      cards.forEach(function (c) {
        c.classList.toggle('is-hidden', key !== 'all' && c.dataset.category !== key);
      });
    }
    tabs.forEach(function (t) { t.addEventListener('click', function () { activate(t.dataset.productTab); }); });
    document.querySelectorAll('[data-product-jump]').forEach(function (a) {
      a.addEventListener('click', function () { activate(a.dataset.productJump); });
    });
  }

  /* ---------- Animated counters (once) ---------- */
  function initCounters() {
    const nums = Array.from(document.querySelectorAll('[data-count]'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function run(el) {
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      if (reduce) { el.textContent = target + suffix; return; }
      const start = performance.now(), dur = 1300;
      function step(now) {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if (!('IntersectionObserver' in window)) { nums.forEach(run); return; }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.5 });
    nums.forEach(function (n) { io.observe(n); });
  }

  /* ---------- Sticky storytelling chapters (click + scroll + keyboard) ---------- */
  function initStory() {
    const section = document.getElementById('solutions');
    const chapters = Array.from(document.querySelectorAll('.chapter'));
    const bg = document.getElementById('storyBg');
    const frameImg = document.getElementById('storyFrameImg');
    const frameNum = document.getElementById('storyFrameNum');
    const frameKicker = document.getElementById('storyFrameKicker');
    const frameCaption = document.getElementById('storyFrameCaption');
    const progress = document.getElementById('storyProgress');
    if (!section || !chapters.length) return;

    // Preload dedicated scenario imagery so crossfades never flash
    chapters.forEach(function (c) { const im = new Image(); im.src = c.dataset.image; });

    let active = -1;
    let swapTimer = null;
    let manualScrollY = null;
    let scrollTick = false;

    function updateCaption() {
      const ch = chapters[active];
      if (!ch || !frameCaption) return;
      frameCaption.textContent = ch.dataset[currentLang === 'zh' ? 'captionZh' : 'captionEn'] || '';
      if (frameKicker) {
        frameKicker.textContent = (currentLang === 'zh' ? '场景 ' : 'SCENARIO ')
          + String(active + 1).padStart(2, '0') + ' / ' + String(chapters.length).padStart(2, '0');
      }
    }
    window.__renderStory = updateCaption;

    function setActive(idx, fromUser) {
      if (idx < 0 || idx >= chapters.length || idx === active) return;
      const first = active === -1;
      active = idx;
      if (fromUser) manualScrollY = window.scrollY;
      const ch = chapters[idx];
      const img = ch.dataset.image;

      chapters.forEach(function (c, i) {
        const on = i === idx;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-selected', String(on));
        c.tabIndex = on ? 0 : -1;
      });
      if (progress) {
        Array.from(progress.children).forEach(function (bar, i) {
          bar.classList.toggle('is-active', i === idx);
        });
      }
      frameNum.textContent = String(idx + 1).padStart(2, '0');
      if (frameKicker) {
        frameKicker.textContent = 'SCENARIO ' + String(idx + 1).padStart(2, '0') + ' / ' + String(chapters.length).padStart(2, '0');
      }
      updateCaption();
      if (frameImg) {
        const titleEl = ch.querySelector('.chapter__title');
        frameImg.setAttribute('aria-label', (titleEl ? titleEl.textContent : 'Scenario') + ' — ' + (ch.dataset[currentLang === 'zh' ? 'captionZh' : 'captionEn'] || ''));
      }

      // One record = one dedicated image: synchronize the full-bleed backdrop and the single sticky frame
      clearTimeout(swapTimer);
      [bg, frameImg].forEach(function (el) { if (el) el.classList.remove('is-swapping'); });
      if (first) {
        if (bg) bg.style.backgroundImage = 'url("' + img + '")';
        if (frameImg) frameImg.style.backgroundImage = 'url("' + img + '")';
        return;
      }
      [bg, frameImg].forEach(function (el) { if (el) el.classList.add('is-swapping'); });
      swapTimer = setTimeout(function () {
        if (bg) bg.style.backgroundImage = 'url("' + img + '")';
        if (frameImg) frameImg.style.backgroundImage = 'url("' + img + '")';
        [bg, frameImg].forEach(function (el) { if (el) el.classList.remove('is-swapping'); });
      }, 180);
    }

    chapters.forEach(function (ch, idx) {
      ch.addEventListener('click', function () { setActive(idx, true); });
      ch.addEventListener('keydown', function (e) {
        let next = -1;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (idx + 1) % chapters.length;
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (idx - 1 + chapters.length) % chapters.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = chapters.length - 1;
        else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActive(idx, true); return; }
        if (next !== -1) {
          e.preventDefault();
          setActive(next, true);
          chapters[next].focus();
        }
      });
    });

    function onScroll() {
      if (scrollTick) return;
      scrollTick = true;
      requestAnimationFrame(function () {
        scrollTick = false;
        if (manualScrollY !== null) {
          if (Math.abs((window.scrollY || window.pageYOffset) - manualScrollY) < 8) return;
          manualScrollY = null;
        }
        const rect = section.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        const line = window.innerHeight * 0.48;
        let best = 0, bestDist = Infinity;
        chapters.forEach(function (ch, i) {
          const r = ch.getBoundingClientRect();
          const dist = Math.abs(r.top + r.height * 0.5 - line);
          if (dist < bestDist) { bestDist = dist; best = i; }
        });
        setActive(best, false);
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    setActive(0, false);
    onScroll();
  }

  /* ---------- Interactive case selector ---------- */
  function initCases() {
    const thumbs = Array.from(document.querySelectorAll('.case-thumb'));
    const bg = document.getElementById('casesBg');
    const title = document.getElementById('caseTitle');
    const desc = document.getElementById('caseDesc');
    const stats = document.getElementById('caseStats');
    function renderCase(idx) {
      activeCase = idx;
      const data = CASES[currentLang][idx];
      thumbs.forEach(function (t, i) {
        t.classList.toggle('is-active', i === idx);
        t.setAttribute('aria-selected', String(i === idx));
      });
      bg.style.opacity = '0';
      setTimeout(function () { bg.style.backgroundImage = 'url("' + thumbs[idx].dataset.image + '")'; bg.style.opacity = '1'; }, 160);
      title.textContent = data.title;
      desc.textContent = data.desc;
      stats.innerHTML = data.stats.map(function (v, i) {
        return '<div><strong>' + v + '</strong><span>' + data.labels[i] + '</span></div>';
      }).join('');
    }
    thumbs.forEach(function (t) { t.addEventListener('click', function () { renderCase(parseInt(t.dataset.case, 10)); }); });
    window.__renderCase = renderCase;
  }

  /* ---------- FAQ accordion ---------- */
  function initAccordion() {
    document.querySelectorAll('.accordion__trigger').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        document.querySelectorAll('.accordion__trigger').forEach(function (b) {
          b.setAttribute('aria-expanded', 'false');
          b.nextElementSibling.style.maxHeight = '0px';
        });
        if (!expanded) {
          btn.setAttribute('aria-expanded', 'true');
          btn.nextElementSibling.style.maxHeight = btn.nextElementSibling.scrollHeight + 'px';
        }
      });
    });
  }

  /* ---------- Search overlay ---------- */
  function initSearch() {
    const toggle = document.getElementById('searchToggle');
    const overlay = document.getElementById('searchOverlay');
    const input = document.getElementById('searchInput');
    const results = document.getElementById('searchResults');
    const closeBtn = document.getElementById('searchClose');
    const index = [
      { title: 'Kuaidian Site Studio', sub: 'AI-native visual site builder', href: '#products' },
      { title: 'Data OS', sub: 'Full-lifecycle content & data management', href: '#products' },
      { title: 'Kuaidian Content LLM', sub: 'Domain model for content structuring', href: '#products' },
      { title: 'Intelligent App Builder', sub: 'Rapid application assembly', href: '#products' },
      { title: 'AI Search Insight', sub: 'Trusted GEO visibility & optimization', href: '#products' },
      { title: 'AI Mirror', sub: 'Brand data & communication analytics', href: '#products' },
      { title: 'AI Meta-Site', sub: 'AI-ready website transformation', href: '#products' },
      { title: 'LLM & Agents', sub: 'Model integration & agent orchestration', href: '#capabilities' },
      { title: 'AI Data Governance', sub: 'End-to-end data quality', href: '#capabilities' },
      { title: 'Intelligent Analysis & Decisions', sub: 'Metrics-led insight', href: '#capabilities' },
      { title: 'Government & Public Sector', sub: 'City operations & public portals', href: '#capabilities' },
      { title: 'Enterprise & Industry Growth', sub: 'SOE oversight & AI brand growth', href: '#capabilities' },
      { title: 'Recommended Cases', sub: 'Public coordination, enterprise portal, city operations', href: '#cases' },
      { title: 'Ecosystem & Partnerships', sub: 'Technology, product and market collaboration', href: '#ecosystem' },
      { title: 'About KuaiDian Builder', sub: 'Company overview & global delivery network', href: '#about' },
      { title: 'FAQ', sub: 'Deployment, integration and governance', href: '#faq' },
      { title: 'Project Inquiry', sub: 'Start a conversation with our team', href: '#contact' }
    ];
    function render(q) {
      const term = q.trim().toLowerCase();
      const list = term ? index.filter(function (it) {
        return (it.title + ' ' + it.sub).toLowerCase().indexOf(term) !== -1;
      }) : index.slice(0, 7);
      results.innerHTML = list.length ? list.map(function (it) {
        return '<a class="search-result" href="' + it.href + '"><span><strong>' + it.title + '</strong><span>' + it.sub + '</span></span><em>→</em></a>';
      }).join('') : '<p class="search-empty">No matching results. Try another keyword.</p>';
      results.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', close); });
    }
    function open() {
      overlay.classList.add('is-open');
      overlay.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      input.value = ''; render('');
      setTimeout(function () { input.focus(); }, 60);
    }
    function close() {
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
    }
    toggle.addEventListener('click', function () { overlay.classList.contains('is-open') ? close() : open(); });
    closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    input.addEventListener('input', function () { render(input.value); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && overlay.classList.contains('is-open')) close(); });
  }

  /* ---------- Consult drawer & forms ---------- */
  function initForms() {
    const drawer = document.getElementById('consultDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    const closeBtn = document.getElementById('drawerClose');
    const topicSelect = document.getElementById('drTopic');
    let lastFocus = null;

    function openDrawer(topic) {
      lastFocus = document.activeElement;
      if (topic) topicSelect.value = topic;
      drawer.classList.add('is-open'); backdrop.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false'); backdrop.setAttribute('aria-hidden', 'false');
      setTimeout(function () { document.getElementById('drName').focus(); }, 80);
    }
    function closeDrawer() {
      drawer.classList.remove('is-open'); backdrop.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true'); backdrop.setAttribute('aria-hidden', 'true');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    document.querySelectorAll('[data-open-consult]').forEach(function (b) {
      b.addEventListener('click', function () { openDrawer(b.dataset.consultTopic || ''); });
    });
    closeBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer(); });

    function bindForm(form, statusEl) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = form.querySelector('[name="name"]');
        const email = form.querySelector('[name="email"]');
        const valid = name.value.trim().length > 0 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
        name.classList.toggle('is-invalid', !name.value.trim());
        email.classList.toggle('is-invalid', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()));
        statusEl.classList.remove('is-success');
        if (!valid) {
          statusEl.textContent = I18N[currentLang].invalidMsg;
          return;
        }
        statusEl.textContent = I18N[currentLang].successMsg;
        statusEl.classList.add('is-success');
        form.reset();
      });
    }
    bindForm(document.getElementById('inquiryForm'), document.getElementById('formStatus'));
    bindForm(document.getElementById('drawerForm'), document.getElementById('drawerStatus'));
  }

  /* ---------- Floating rail ---------- */
  function initRail() {
    document.getElementById('jumpContact').addEventListener('click', function () {
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
    document.getElementById('backTop').addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Language switcher ---------- */
  function initLanguage() {
    const btn = document.getElementById('langToggle');
    function apply(lang) {
      currentLang = lang;
      document.documentElement.lang = lang;
      const dict = I18N[lang];
      document.querySelectorAll('[data-i18n]').forEach(function (el) {
        const key = el.dataset.i18n;
        if (dict[key] !== undefined) el.textContent = dict[key];
      });
      document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
        const key = el.dataset.i18nHtml;
        if (dict[key] !== undefined) el.innerHTML = dict[key];
      });
      btn.textContent = lang === 'en' ? '中文' : 'EN';
      btn.setAttribute('aria-label', lang === 'en' ? 'Switch to Chinese' : 'Switch to English');
      if (window.__renderCase) window.__renderCase(activeCase);
      if (window.__renderStory) window.__renderStory();
    }
    btn.addEventListener('click', function () { apply(currentLang === 'en' ? 'zh' : 'en'); });
    apply('en');
  }

  /* ---------- Boot ---------- */
  document.getElementById('year').textContent = String(new Date().getFullYear());
  initHeroMotion();
  initScrollUI();
  const menus = initMenus();
  initReveal();
  initProductTabs();
  initCounters();
  initStory();
  initCases();
  initAccordion();
  initSearch();
  initForms();
  initRail();
  initLanguage();
})();
