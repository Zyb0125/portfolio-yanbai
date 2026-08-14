export const siteContent = {
  name: '张岩柏',
  nameEn: 'Design works',
  roles: ['UI 设计师', 'UX 设计师', '视觉设计师'],
  tagline: '以视觉叙事连接品牌与科技',
  heroSubtitle:
    'UI · UX · AI — 在复杂系统中构建清晰、克制、有温度的设计体验',

  about: {
    intro:
      '我是张岩柏，深耕UI/UX与品牌视觉设计，聚焦航天科技、企业SaaS、AI工具类产品。',
    experience:
      '拥有10余年设计复合从业经历，深耕UI/UX产品设计领域；早期曾参与五星酒店现场深化落地，依次转型UI设计师、物联网UI设计管理，2019年至今任职微纳星空负责航天产品全链路UI/UX设计。熟练驾驭绘图、交互、三维渲染全类设计软件，独立完成B端测控系统、数据大屏、组件库搭建工作；持有中级设计师证书，累计拿下十余项硬件外观专利，兼具工程落地思维与数字化产品设计能力。',
    location: '18510160125',
    email: '360674897@qq.com',
    stats: [
      { value: '10+', label: '设计从业经验' },
      { value: '30+', label: '落地项目' },
      { value: '20+', label: '设计专利' },
      { value: '3', label: '深耕领域' },
    ],
  },

  projects: [
    {
      id: 'satellite-ui',
      title: '卫星测试控制系统',
      category: 'B 端 · 航天科技',
      description: '任务规划、轨道设计、指令管理全流程界面重构，深色科技风信息可视化。',
      image:
        '/images/ck-wireframe.png',
      video:
        '/video/satellite-demo.mp4',
      year: '2025',
      images: [
        '/images/detail-01.png',
        '/images/detail-02.png',
        '/images/detail-03.png',
        '/images/detail-04.png'
      ]
    },
    {
      id: 'ai-tool',
      title: '地面站管理控制系统',
      category: 'B端系统 · 后台设计',
      description: '生成式 AI 工具的交互与视觉系统设计，平衡效率感与创作仪式感。',
      image:
        '/images/dmzqt-wireframe.png',
      video:
        '/video/dmzqt-demo.mp4',
      year: '2024',
      images: [
        '/images/ai-01.png',
        '/images/ai-02.png',
        '/images/ai-03.png'
      ]
    },
    {
      id: 'brand-system',
      title: '地面站控制系统',
      category: 'B端系统 · 后台设计',
      description: '从 Logo 到延展应用的全链路品牌视觉规范，建立统一的品牌语言。',
      image:
        '/images/dm-wireframe.png',
      video:
        '/video/dm-demo.mp4',
      year: '2024',images: [
        '/images/brand-01.png',
        '/images/brand-02.png',
        '/images/brand-03.png',
        '/images/brand-04.png',
        '/images/brand-05.png',
        '/images/brand-06.png',
        '/images/brand-07.png',
        '/images/brand-08.png',
        '/images/brand-09.png',
        '/images/brand-10.png'
      ]
    },
    {
      id: 'dashboard',
      title: '无人机检测系统',
      category: 'B端系统 · 后台设计',
      description: '基于业务目标梳理用户使用流程，重构信息布局，优化信息层级、色彩体系与动效规范，兼顾专业场景可读性与视觉表现力。',
      image:
        '/images/wr-wireframe.png',
      video:
        '/video/wr-demo.mp4',
      year: '2023',
      images: [
        '/images/dashboard-01.png',
        '/images/dashboard-02.png',
        '/images/dashboard-03.png'
      ]
    },
    {
      id: 'iot-system',
      title: '指令生成系统',
      category: 'B端系统 · 后台设计',
      description: '设备连接、数据采集与远程控制的一体化管控界面设计。',
      image:
        '/images/zl-wireframe.png',
      video:
        '/video/zl-demo.mp4',
      year: '2023',images: [
        '/images/iot-system-01.png',
        '/images/iot-system-02.png',
        '/images/iot-system-03.png'
      ]
    },
    {
      id: 'component-lib',
      title: '大屏项目',
      category: '数据可视化 · 大屏组件库',
      description: '搭建可视化大屏组件化设计体系，规范数据看板、三维展示、实时监控等场景设计语言。沉淀可复用可视化组件，统一视觉标准。',
      image:
        '/images/qtt-wireframe.png',
      video:
        '/video/dp-demo.mp4',
      year: '2022',
      images: [
        '/images/component-lib-01.png',
        '/images/component-lib-02.png',
        '/images/component-lib-03.png',
        '/images/component-lib-04.png',
        '/images/component-lib-05.png',
        '/images/component-lib-06.png'
      ]
    },
  ],

  strengths: [
    {
      id: 'visual',
      title: '视觉系统设计',
      description:
        '建立一致的设计语言与组件规范，在复杂界面中保持高级、克制的视觉质感。',
      icon: '/images/visual-icon.png'
    },
    {
      id: 'ai',
      title: 'AI 产品界面',
      description:
        '理解 AI 工作流与生成式交互，设计直观、高效、有科技感的 AI 工具体验。',
       icon: '/images/m-icon.png'
    },
    {
      id: 'brand',
      title: '品牌视觉全案',
      description:
        '从策略到落地的品牌视觉构建，Logo、色彩、字体与延展应用的系统化设计。',
      icon: '/images/p-icon.png'
    },
    {
      id: 'ux',
      title: '复杂系统 UX',
      description:
        '深耕 B 端与航天科技场景，擅长信息架构梳理与多模块协同的界面设计。',
      icon: '/images/f-icon.png'
    },
    {
      id: 'motion',
      title: '动效与微交互',
      description:
        '用细腻的动效强化品牌气质与操作反馈，提升产品的精致感与专业度。',
      icon: '/images/jiao-icon.png'
    },
    {
      id: 'collab',
      title: '跨团队协作',
      description:
        '与产品、研发紧密配合，推动设计规范落地，保障从概念到交付的品质一致。',
       icon: '/images/t-icon.png'
    },
  ],

  contact: {
    headline: '一起创造',
    headlineAccent: '有意义的设计',
    description:
      '如果你正在寻找一位兼具视觉审美、AI 产品经验与品牌思维的设计师，欢迎联系我。',
    email: 'yanbaiz04@gmail.com',
    social: [
      { label: 'Behance', href: 'https://behance.net' },
      { label: 'Dribbble', href: 'https://dribbble.com' },
      { label: 'LinkedIn', href: 'https://linkedin.com' },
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
