export const siteContent = {
  name: '张岩柏',
  nameEn: 'UI/UX Design works',
  roles: ['UI 设计师', 'UX 设计师', '视觉设计师'],
  tagline: '以视觉叙事连接品牌与科技',
  heroSubtitle:
    '    UI · UX · AI — 在复杂系统中构建清晰、克制、有温度的设计体验',

  about: {
    intro:
      '我是张岩柏，深耕UI/UX与品牌视觉设计，聚焦航天科技、企业SaaS、AI工具类产品。',
    experience:
      '拥有15年设计复合从业经历，深耕UI/UX产品设计领域；早期曾参与五星酒店现场深化落地，依次转型UI设计师、物联网UI设计管理，2019年至今任职微纳星空负责航天产品全链路UI/UX设计。熟练驾驭绘图、交互、三维渲染全类设计软件，独立完成B端测控系统、数据大屏、组件库搭建工作；持有设计中级职称，累计拿下10+项硬件外观专利，兼具工程落地思维与数字化产品设计能力。',
    location: '18510160125',
    email: 'zhang-yanbai@outlook.com',
    stats: [
      { value: '15年', label: '设计从业经验' },
      { value: '30+', label: '落地项目' },
      { value: '10+', label: '设计专利' },
      { value: '3', label: '深耕领域' },
    ],
  },

  projects: [
    {
      id: 'satellite-ui',
      title: '卫星自动化测试控制系统',
      category: 'B 端 · 航天测控',
      description:
        '卫星地面测试与在轨管理的统一平台。搭建卫星自动化测试、遥控遥测、参数管理、地面站控制全流程界面体系，把多型号卫星的专业操作链路收敛为一套可判读的操作界面。',
      details:
        '设计要点：① 以「测试任务编排 → 指令序列 → 遥测判读」为主链路重构信息架构，解决原系统操作层级过深的问题；② 栅格化设计统一表格与表单的视觉密度，在一屏内承载多目标多星对比；③ 遥测数据以颜色分级（正常/告警/超限）实时呈现，支持运维人员快速判读异常；④ 输出完整图标体系与动效规范，让操作反馈在毫秒级可感知。',
      image: '/images/satellite-demo.png',
      video: '/video/satellite-demo.mp4',
      year: '2020-2026',
      images: [
        '/images/detail-01.png',
        '/images/detail-02.png',
        '/images/detail-03.png',
        '/images/detail-04.png',
        '/images/detail-05.png',
        '/images/detail-06.png',
        '/images/detail-07.png',
        '/images/detail-08.png',
        '/images/detail-09.png',
      ],
      tags: ['信息架构', '栅格化设计', '图标体系', '遥测可视化', '动效规范'],
    },
    {
      id: 'ground-station',
      title: '地面站数据控制系统',
      category: 'B 端 · 航天测控',
      description:
        '面向卫星地面站的数据接收、指令发送与设备状态监测系统。围绕运维人员的实时监控场景重构操作链路，让多台设备、多路遥测在同屏内可定位、可判读。',
      details:
        '设计要点：① 以「设备列表 → 实时遥测 → 异常告警」组织页面层级，让运维人员在 3步内完成一次故障定位；② 卫星、设备、链路的实时状态用统一色彩语义贯穿全站，降低跨页面的认知切换；③ 关键操作路径做实时监测与告警透传，异常状态一眼可辨；④ 配合三维场景图辅助理解设备间的空间关系。',
      image: '/images/dmzqt-demo.png',
      video: '/video/dmzqt-demo.mp4',
      year: '2020-2026',
      images: ['/images/ai-01.png', '/images/ai-02.png', '/images/ai-03.png'],
      tags: ['实时监控', '设备检测', '告警设计'],
    },
    {
      id: 'station-management',
      title: '地面站任务管理系统',
      category: 'B 端 · 航天测控',
      description:
        '卫星任务、设备与测控计划的统一管理平台。以任务管理为主线，串联 2.5D 任务规划视图与设备调度列表，实现从任务下发到设备执行的全流程可视化管理。',
      details:
        '设计要点：① 以「任务 → 设备 → 计划」三层模型组织信息，2.5D 视图负责空间关系，列表负责精确数据，双视图同屏联动避免来回切换；② 任务管理与设备调度共用同一套表格与状态标签，保证跨模块的一致性；③ 设备状态用高识别度图标与三维渲染双通道表达，兼顾精确判读与视觉表现力。',
      image: '/images/dm-demo.png',
      video: '/video/dmzqt-demo.mp4',
      year: '2020-2026',
      images: [
        '/images/brand-01.png',
        '/images/brand-02.png',
        '/images/brand-03.png',
        '/images/brand-04.png',
        '/images/brand-05.png',
        '/images/brand-06.png',
        '/images/brand-07.png',
        '/images/brand-08.png',
        '/images/brand-09.png',
        '/images/brand-10.png',
      ],
      tags: ['任务管理', '2.5D 规划', '设备调度'],
    },
    {
      id: 'dashboard',
      title: '无人机检测系统',
      category: 'B 端 · 工业监测',
      description:
        '无人机设备状态实时监测与异常告警平台。基于业务目标梳理用户操作流程，重构信息布局，优化信息层级、色彩体系与动效规范，兼顾专业场景的可读性与视觉表现力。',
      details:
        '设计要点：① 以「设备概览 → 指标详情 → 告警处置」重构操作链路，把高频监控场景的重复操作前置；② 深色底+ 高饱和状态色的色彩体系，让告警在暗环境中也能被第一时间捕捉；③ 环形仪表与频谱图表按专业判读习惯定制，非标准图形不予使用。',
      image: '/images/wr-demo.png',
      video: '/video/wr-demo.mp4',
      year: '2020',
      images: [
        '/images/dashboard-01.png',
        '/images/dashboard-02.png',
        '/images/dashboard-03.png',
      ],
      tags: ['实时监测', '频谱分析', '告警体系'],
    },
    {
      id: 'iot-system',
      title: '指令生成系统',
      category: 'B 端 · 卫星测控',
      description:
        '卫星遥控指令的生成、编排与下发系统。提供设备连接、数据采集与远程控制的一体化管控界面，支持多星多任务的指令序列编辑与校验。',
      details:
        '设计要点：① 指令列表采用栅格化设计，将序列号、指令名称、参数与校验结果同屏并列，编辑时无需横向滚动；② 指令合法性校验结果即时反馈，把错误拦截在生成阶段而非下发阶段；③ 支持曲线缩放查看参数细节，避免为看一个数值切换页面。',
      image: '/images/zl-demo.png',
      video: '/video/zl-demo.mp4',
      year: '2025',
      images: [
        '/images/iot-system-01.png',
        '/images/iot-system-02.png',
        '/images/iot-system-03.png',
      ],
      tags: ['指令编排', '栅格化设计', '参数校验'],
    },
    {
      id: 'component-lib',
      title: '跨空数据可视化大屏',
      category: '数据可视化 · 大屏组件库',
      description:
        '搭建可视化大屏的组件化设计体系，规范数据看板、三维展示、实时监控等场景的设计语言，沉淀可复用组件，统一多型号产品的视觉标准。',
      details:
        '设计要点：① 组件库覆盖环形仪表、进度条、状态指示灯、遥测曲线、告警列表等高频模块，新页面直接调用而非重画；② 同一套色彩语义贯穿后台系统与数据大屏双端，让不同产品的状态判读方式保持一致；③ 三维场景与粒子特效服务于空间关系表达，而非纯视觉装饰。',
      image: '/images/dp-demo.png',
      video: '/video/dp-demo.mp4',
      year: '2020-2026',
      images: [
        '/images/component-lib-01.png',
        '/images/component-lib-02.png',
        '/images/component-lib-03.png',
        '/images/component-lib-04.png',
        '/images/component-lib-05.png',
        '/images/component-lib-06.png',
      ],
      tags: ['组件库', '设计规范', '三维渲染'],
    },
  ],

  strengths: [
    {
      id: 'system',
      title: '设计系统与规范',
      description:
        '搭建航天业务组件库与 B 端设计规范，覆盖后台系统与数据大屏双端并跨项目复用，让不同型号产品的视觉体系统一。',
      icon: '/images/visual-icon.png',
    },
    {
      id: 'ux',
      title: '复杂系统 UX',
      description:
        '深耕 B 端与航天卫星遥测遥控场景，擅长信息架构梳理、多模块协同与专业数据的可视化表达。',
      icon: '/images/f-icon.png',
    },
    {
      id: 'viz',
      title: '数据可视化',
      description:
        '把姿态、四元数、动量轮、电源、热控等航天级专业指标，转译成可读、可判读的界面语言。',
      icon: '/images/jiao-icon.png',
    },
    {
      id: 'motion',
      title: '动效与微交互',
      description:
        '以克制的动效明确反馈操作是否生效，让用户快速识别可点击元素、理解操作结果并建立界面视觉秩序。',
      icon: '/images/m-icon.png',
    },
    {
      id: 'ai',
      title: 'AI 辅助设计',
      description:
        '以 Cursor、即梦等工具辅助方案推演、交互思路发散与素材生成，并用 AI 辅助产出前端页面，打通设计到实现的最后一公里。',
      icon: '/images/t-icon.png',
    },
    {
      id: 'collab',
      title: '跨团队协作',
      description:
        '与产品、研发紧密配合，推动设计规范落地，保障从概念到交付的品质一致，并沉淀可复用的业务组件。',
      icon: '/images/p-icon.png',
    },
  ],

  contact: {
    headline: '一起创造',
    headlineAccent: '有意义的设计',
    description:
      '如果你正在寻找一位能把复杂专业系统设计清楚、又懂工程落地的 UX 设计师，欢迎带着具体项目来聊。',
    email: 'zhang-yanbai@outlook.com',
    social: [
      { label: 'Email', href: 'mailto:zhang-yanbai@outlook.com' },
      { label: 'Phone', href: 'tel:18510160125' },
      { label: '作品集', href: 'https://portfolio-yanbai.pages.dev/' },
    ],
  },

  nav: [
    { label: '关于', href: '#about' },
    { label: '作品', href: '#projects' },
    { label: '优势', href: '#strengths' },
    { label: '联系', href: '#contact' },
  ],

  heroVideo:
    'https://cdn.coverr.co/videos/coverr-digital-lines-and-particles-9765/1080p.mp4',
}
