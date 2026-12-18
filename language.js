// Bilingual portfolio. The English DOM is the source of truth; all text is restored exactly on switching back.
(() => {
  'use strict';
  const zh = {
    "Joseph Tseng": "曾其皓",
    "Experience": "工作经历",
    "Projects": "项目",
    "Education": "教育背景",
    "Contact": "联系方式",
    "BACKEND SOFTWARE ENGINEER": "后端软件工程师",
    "I'm Joseph": "你好，我是",
    "Tseng": "曾其皓",
    "Building reliable backend systems, cloud infrastructure, and intelligent developer tools.": "构建可靠的后端系统、云基础设施和智能开发工具。",
    "Former Amazon SDE with nearly three years of experience in identity and access management. Currently pursuing an M.S. in Computer Science at the University of Washington Bothell.": "曾任亚马逊软件开发工程师，拥有近三年的身份与访问管理开发经验。目前在华盛顿大学博塞尔分校攻读计算机科学硕士学位。",
    "Download résumé": "下载英文简历",
    "View my work": "查看我的项目",
    "Email": "电子邮件",
    "ENGINEERING FOCUS": "技术方向",
    "Systems that work": "面向真实业务的",
    "at real scale": "规模化系统",
    "Backend services": "后端服务",
    "Cloud infrastructure": "云基础设施",
    "Agentic applications": "AI 智能体应用",
    "FastAPI · Claude · Tool calling": "FastAPI · Claude · 工具调用",
    "Seattle area, Washington": "华盛顿州西雅图地区",
    "10K": "1万",
    "Internal users served": "服务的内部用户",
    "104K": "10.4万",
    "IAM roles supported": "支持的 IAM 角色",
    "1d": "1天",
    "to": "至",
    "10m": "10分钟",
    "Account provisioning time": "账户开通耗时",
    "EXPERIENCE": "工作经历",
    "Engineering in production.": "生产环境中的软件工程实践",
    "Building secure, scalable services for real business needs.": "面向实际业务需求，构建安全、可扩展的服务。",
    "Software Development Engineer": "软件开发工程师",
    "Amazon · Information Security, IAM": "亚马逊 · 信息安全与身份访问管理（IAM）",
    "Nov 2021 – Aug 2024": "2021年11月 – 2024年8月",
    "Account discovery API": "账户查询 API",
    "Built a Python serverless API using Elasticsearch and DynamoDB to help 10,000+ internal users retrieve their authorized AWS accounts.": "使用 Python、Elasticsearch 和 DynamoDB 构建无服务器 API，帮助超过 10,000 名内部用户查询已获授权的 AWS 账户。",
    "Multi-party authorization": "多方授权",
    "Developed Java APIs for 104,000+ IAM roles, supporting an automated enforcement system that reduced coverage gaps from over 50% to near zero.": "为超过 104,000 个 IAM 角色开发 Java API，支持自动化权限策略执行系统，将覆盖缺口从超过 50% 降至接近零。",
    "Security": "安全",
    "Account provisioning": "账户开通",
    "Developed backend components and infrastructure that helped reduce AWS account provisioning time from one day to ten minutes.": "开发后端组件和基础设施，帮助将 AWS 账户开通时间从一天缩短至十分钟。",
    "Event-driven services & auditing": "事件驱动服务与审计",
    "Built asynchronous email notifications with Lambda, SQS and SES, plus an API supporting review of over 100,000 emergency-access events.": "使用 Lambda、SQS 和 SES 构建异步电子邮件通知，并开发支持审查超过 100,000 起紧急访问事件的 API。",
    "SELECTED PROJECTS": "精选项目",
    "Building intelligent systems.": "构建智能系统",
    "Applying backend engineering and machine learning to practical problems.": "将后端工程和机器学习应用于实际问题。",
    "GRADUATE MACHINE LEARNING PROJECT · UW BOTHELL": "研究生机器学习项目 · 华盛顿大学博塞尔分校",
    "Predicting Next-Hour PM2.5 Threshold Exceedance": "下一小时 PM2.5 超阈值预测",
    "Comparing Classification Performance and New-Event Detection": "分类性能与新超阈值事件检测的比较",
    "A comparative machine learning study predicting whether PM2.5 exceeds a project-defined threshold of 15 μg/m³ one hour ahead, using current-hour air quality and meteorological data from Beijing's Changping monitoring station.": "利用北京市昌平监测站当前小时的空气质量和气象数据，开展机器学习对比研究，预测下一小时 PM2.5 是否超过项目设定的 15 μg/m³ 阈值。",
    "Six configurations: logistic regression and random forest using PM2.5-only, weather-only, and combined features": "六种模型配置：逻辑回归和随机森林，分别使用仅 PM2.5、仅气象以及组合特征",
    "35,064 hourly observations, yielding 34,071 valid consecutive-hour prediction examples": "35,064 条小时观测记录，筛选出 34,071 个有效连续小时预测样本",
    "Chronological 70/15/15 split, training-only preprocessing, and model selection using validation F1": "按时间顺序进行 70/15/15 划分，仅使用训练集拟合预处理参数，并根据验证集 F1 选择模型",
    "Persistence benchmark, new-event detection, and paired moving-block bootstrap uncertainty analysis": "持续性基线、新超阈值事件检测与配对移动块自助法不确定性分析",
    "Machine Learning": "机器学习",
    "Time Series": "时间序列",
    "HELD-OUT TEST RESULTS": "独立测试集结果",
    "5,111 SAMPLES": "5,111 个样本",
    "F1 Score": "F1 分数",
    "Combined logistic regression": "组合特征逻辑回归",
    "Persistence baseline": "持续性基线",
    "Accuracy:": "准确率：",
    "vs.": "对比",
    "New-Event Detection": "新超阈值事件检测",
    "36 of 241 new upward crossings detected": "成功检测 241 次新超阈值事件中的 36 次",
    "Persistence baseline: 0 of 241 (0%)": "持续性基线：241 次中检测到 0 次（0%）",
    "False alerts · 3.66% false-alert rate among eligible non-crossing hours": "误报次数 · 符合评估条件的非跨越阈值小时中误报率为 3.66%",
    "Test F1 improvement": "测试集 F1 分数提升",
    "Key Research Finding": "核心研究发现",
    "High F1 performance does not necessarily indicate effective early-warning detection. All three 95% bootstrap confidence intervals included zero, leaving the F1 gain statistically inconclusive.": "较高的 F1 分数并不代表有效的早期预警能力。三个 95% 自助法置信区间均包含零，因此 F1 分数的提升仍存在统计不确定性。",
    "UCI Beijing Multi-Site Air Quality Dataset · Changping · 2013–2017": "UCI 北京多站点空气质量数据集 · 昌平站 · 2013–2017",
    "SELECTED PROJECT": "精选项目",
    "Building with agentic AI.": "基于 AI 智能体的开发实践",
    "Applying backend engineering to intelligent incident investigation.": "将后端工程技术应用于智能事件调查。",
    "OCTOBER 2026 · PERSONAL PROJECT": "2026年10月 · 个人项目",
    "AI Incident": "AI 事件",
    "Investigation Agent": "调查智能体",
    "A backend that uses Claude tool calling to gather evidence across logs, metrics, service health, and deployment history, then produce a root-cause investigation.": "基于 Claude 工具调用的后端系统，从日志、指标、服务健康状态和部署历史中收集证据，并生成根因分析报告。",
    "FastAPI backend with Python investigation tools": "使用 FastAPI 构建后端，集成 Python 调查工具",
    "Bounded, multi-round tool-execution loop": "设定执行上限的多轮工具调用循环",
    "Evidence-based analysis using simulated infrastructure data": "利用模拟基础设施数据开展基于证据的分析",
    "Agentic AI": "智能体 AI",
    "View project on GitHub": "在 GitHub 查看项目",
    "INVESTIGATION FLOW": "调查流程",
    "ARCHITECTURE": "系统架构",
    "Incident request": "事件调查请求",
    "FastAPI endpoint": "FastAPI 接口",
    "Claude investigation agent": "Claude 调查智能体",
    "Bounded tool-selection loop": "设有上限的工具选择循环",
    "Log search": "日志查询",
    "Service health": "服务健康状态",
    "Metrics": "监控指标",
    "Deployments": "部署记录",
    "Investigation report": "调查报告",
    "Evidence-based root cause": "基于证据的根因分析",
    "Conceptual flow · Uses simulated infrastructure evidence": "概念流程图 · 使用模拟基础设施数据",
    "In progress": "开发中",
    "More Projects Coming Soon": "更多项目即将上线",
    "I'm continuing to build projects in backend engineering, cloud infrastructure, and agentic AI. Check back for new projects and technical write-ups.": "我正在持续开发后端工程、云基础设施及 AI 智能体相关项目。敬请关注后续的新项目与技术文章。",
    "Follow my GitHub": "关注我的 GitHub",
    "TECHNICAL SKILLS": "技术技能",
    "My engineering toolkit.": "我的技术栈",
    "Languages": "编程语言",
    "Backend & architecture": "后端与系统架构",
    "REST APIs · FastAPI · Serverless · Event-driven systems · Infrastructure as Code": "REST API · FastAPI · 无服务器架构 · 事件驱动系统 · 基础设施即代码",
    "AWS & infrastructure": "AWS 与云基础设施",
    "AI & development": "AI 与软件开发",
    "Claude API · Agentic AI · LLM tool calling · Git · CI/CD": "Claude API · 智能体 AI · 大语言模型工具调用 · Git · CI/CD",
    "EDUCATION & LEARNING": "教育与持续学习",
    "Always learning.": "持续学习",
    "Continuing to deepen my knowledge of computer science and applied AI.": "持续深化计算机科学与人工智能应用方面的知识。",
    "University of Washington Bothell": "华盛顿大学博塞尔分校",
    "M.S. in Computer Science": "计算机科学理学硕士",
    "Sep 2026 – Present": "2026年9月 – 至今",
    "Seattle University": "西雅图大学",
    "B.S. in Computer Science": "计算机科学理学学士",
    "Sep 2016 – Jun 2020": "2016年9月 – 2020年6月",
    "Sep 2026": "2026年9月",
    "Claude Code: A Highly Agentic Coding Assistant": "Claude Code：高度自主的编程助手",
    "Oct 2026": "2026年10月",
    "LET'S CONNECT": "欢迎联系",
    "Let's build": "让我们一起",
    "something meaningful": "创造有意义的技术",
    "I'm interested in backend software engineering, cloud infrastructure, and applied AI opportunities.": "我期待探索后端软件工程、云基础设施及人工智能应用领域的职业机会。",
    "Email me": "发送邮件",
    "Connect on LinkedIn": "通过 LinkedIn 联系",
    "Backend software engineer · Seattle area": "后端软件工程师 · 西雅图地区",
    "Back to top": "返回顶部"
  };
  const ariaZh = {
    "Main navigation": "主导航",
    "Joseph Tseng home": "曾其皓的主页",
    "Toggle navigation": "展开或收起导航",
    "Language preference": "语言选择",
    "Areas of engineering experience": "技术经验领域",
    "Engineering impact at Amazon": "在亚马逊的工程成果",
    "Illustrative project architecture": "项目架构示意图",
    "Held-out machine learning test results": "机器学习独立测试集结果"
  };
  const controls = [...document.querySelectorAll('.language-option')];
  const englishTitle = document.title;
  const description = document.querySelector('meta[name="description"]');
  const englishDescription = description.content;
  const textEntries = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest('script, style, .language-switch')) continue;
    const original = node.nodeValue;
    const key = original.trim();
    if (Object.prototype.hasOwnProperty.call(zh, key)) {
      textEntries.push({node, original, translated:original.replace(key, zh[key])});
    } else if (key === '.' && node.parentElement.classList.contains('accent')) {
      textEntries.push({node, original, translated:original.replace('.', '。')});
    }
  }
  const ariaEntries = [...document.querySelectorAll('[aria-label]')].map(el => ({
    el, original:el.getAttribute('aria-label')
  })).filter(({original}) => Object.prototype.hasOwnProperty.call(ariaZh, original));
  const altEntries = [...document.querySelectorAll('[data-zh-alt]')].map(el => ({el, original:el.getAttribute('alt'), translated:el.getAttribute('data-zh-alt')}));
  const preferenceKey = 'joseph-portfolio-language';
  function setLanguage(language, persist = true) {
    const chinese = language === 'zh-CN';
    document.documentElement.lang = chinese ? 'zh-CN' : 'en';
    document.title = chinese ? '曾其皓 — 后端软件工程师' : englishTitle;
    description.content = chinese
      ? '曾其皓 — 后端软件工程师，拥有亚马逊云基础设施、身份与访问管理、无服务器系统及 AI 智能体开发经验。'
      : englishDescription;
    for (const {node, original, translated} of textEntries) node.nodeValue = chinese ? translated : original;
    for (const {el, original} of ariaEntries) el.setAttribute('aria-label', chinese ? ariaZh[original] : original);
    for (const {el, original, translated} of altEntries) el.setAttribute('alt', chinese ? translated : original);
    for (const button of controls) button.setAttribute('aria-pressed', String(button.dataset.language === language));
    if (persist) {
      try { localStorage.setItem(preferenceKey, language); } catch (_) { /* Storage may be disabled. */ }
    }
  }
  controls.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language)));
  let saved = 'en';
  try { if (localStorage.getItem(preferenceKey) === 'zh-CN') saved = 'zh-CN'; } catch (_) { /* English remains the default. */ }
  setLanguage(saved, false);
})();
