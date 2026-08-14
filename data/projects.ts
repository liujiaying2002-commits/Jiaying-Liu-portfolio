export type ProjectCategory =
  | "视频与叙事"
  | "社会传播与运营"
  | "数字人文与Web"
  | "研究与3D建模";

export const PROJECT_CATEGORIES = [
  "全部",
  "视频与叙事",
  "社会传播与运营",
  "数字人文与Web",
  "研究与3D建模",
] as const;

export type ProjectCategoryFilter = (typeof PROJECT_CATEGORIES)[number];

export interface ProjectLink {
  label: string;
  url: string;
  type: "video" | "article" | "web" | "paper" | "external";
}

export interface TimelineImage {
  src: string;
  /** cover 裁切填充（默认）；contain 完整显示不裁切 */
  fit?: "cover" | "contain";
  width?: number;
  height?: number;
}

export interface TimelineItem {
  date: string;
  title: string;
  description: string;
  /** 阶段配图（置于 public/ 下） */
  images?: (string | TimelineImage)[];
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  titleEn: string;
  category: ProjectCategory;
  role: string;
  summary: string;
  highlights: string[];
  story: string;
  responsibilities: string[];
  timeline: TimelineItem[];
  metrics: ProjectMetric[];
  links: ProjectLink[];
  tags: string[];
  coverGradient: string;
  /** 项目封面图（置于 public/ 下），优先于 coverGradient 显示 */
  coverImage?: string;
  /** 项目背景与个人职责之间的配图（如海报） */
  introImage?: TimelineImage;
  videoEmbed?: string;
  webPreview?: string;
  images: string[];
  /** 个人职责与时间线之间的配图（单张） */
  sectionImage?: TimelineImage;
  /** 个人职责与时间线之间的配图（多张） */
  sectionImages?: (string | TimelineImage)[];
}

export const projects: Project[] = [
  {
    id: "dancing-on-the-margins",
    title: "边缘之舞",
    titleEn: "Dancing on the Margins",
    category: "视频与叙事",
    role: "发起人 · 导演 · 非线性剪辑与音效设计",
    summary:
      "倾听多伦多街头舞者与无家可归者声音的纪录短片与系列访谈，以身体语言与口述历史重构城市边缘的叙事空间。",
    highlights: [
      "独立全流程品控：从选题、采访、拍摄到剪辑与混音",
      "深度人文共情采访，建立信任关系获取真实口述",
      "非线性叙事结构，交织舞蹈影像与城市声景",
    ],
    story:
      "在多伦多多元却疏离的街头，舞者与无家可归者共享着被忽视的公共空间。本项目以纪录短片与系列访谈的形式，将身体语言作为「另一种语言」，倾听那些被主流叙事边缘化的声音。我作为发起人与导演，独立完成从前期调研、深度访谈到非线性剪辑与音效设计的全流程，试图在影像与声音之间建立一种共情的桥梁。",
    responsibilities: [
      "独立策划并发起项目，确定人文纪录方向与叙事框架",
      "Conduct 深度访谈与现场拍摄，建立受访者信任关系",
      "非线性剪辑与多轨音效设计，构建沉浸式观看体验",
      "统筹发布与社群传播策略",
    ],
    timeline: [
      {
        date: "2023.01",
        title: "选题与前期调研",
        description: "走访多伦多街头文化社群，确定纪录对象与叙事角度",
        images: [
          "/projects/dancing-on-the-margins/01-research-1.png",
          "/projects/dancing-on-the-margins/01-research-2.png",
        ],
      },
      {
        date: "2023.02 — 03",
        title: "深度采访与拍摄",
        description: "完成 6 组人物访谈与街头舞蹈纪录拍摄",
        images: [
          "/projects/dancing-on-the-margins/02-shooting-1.png",
          "/projects/dancing-on-the-margins/02-shooting-2.png",
          "/projects/dancing-on-the-margins/02-shooting-3.png",
          "/projects/dancing-on-the-margins/02-shooting-4.png",
          "/projects/dancing-on-the-margins/02-shooting-5.png",
          "/projects/dancing-on-the-margins/02-shooting-6.png",
        ],
      },
      {
        date: "2023.03 — 06",
        title: "后期制作、发布与传播",
        description: "非线性剪辑、调色、音效设计与混音，并于 Bilibili 与微信公众号同步上线",
        images: [
          {
            src: "/projects/dancing-on-the-margins/03-post-1.png",
            fit: "contain",
          },
          "/projects/dancing-on-the-margins/03-post-2.png",
        ],
      },
    ],
    metrics: [
      { label: "访谈对象", value: "6+" },
      { label: "独立制作周期", value: "3 个月" },
      { label: "全流程角色", value: "4 项" },
    ],
    links: [
      {
        label: "【因社街头采访】你敢信？我们从多伦多流浪汉手里赚了一块巧克力！",
        url: "https://b23.tv/OUwtSA8",
        type: "video",
      },
      {
        label: "微信公众号文章",
        url: "https://mp.weixin.qq.com/s/uosy4Qs-FAgOfWuzzd2kCg",
        type: "article",
      },
    ],
    tags: ["纪录片", "非线性剪辑", "口述历史", "城市人文"],
    coverGradient: "from-blue-500/20 via-sky-500/10 to-zinc-900",
    coverImage: "/projects/dancing-on-the-margins/cover.png",
    images: [],
  },
  {
    id: "brain-in-a-vat",
    title: "缸中之脑",
    titleEn: "Brain in a Vat",
    category: "视频与叙事",
    role: "宣发负责人 · 原声配乐制作",
    summary:
      "探讨技术逃避主义、数字孤岛与心理健康的微电影，以科幻隐喻审视当代青年的精神困境。",
    highlights: [
      "入围亚洲国际青年电影节最佳短片",
      "使用 Logic Pro 独立编曲制作完整 soundtrack",
      "负责多渠道宣发与电影节投稿策略",
    ],
    story:
      "在算法与屏幕构筑的数字孤岛中，我们如何辨认真实与幻觉的边界？《缸中之脑》以哲学思想实验为叙事内核，将技术逃避主义与心理健康议题编织为一部视觉诗性的微电影。我负责原声配乐的独立制作与全渠道宣发，用 Logic Pro 构建从 ambient 到 tension 的完整声景，并策划电影节投稿与社交媒体传播节奏。",
    responsibilities: [
      "使用 Logic Pro 独立完成全片原声配乐与音效设计",
      "制定并执行多渠道宣发计划（社交媒体、电影节、校园放映）",
      "撰写宣发文案与视觉物料，协调发布节奏",
      "管理电影节投稿流程与媒体联络",
    ],
    timeline: [
      {
        date: "2022.10",
        title: "配乐创作",
        description: "Logic Pro 完成 8 首原声曲目与音效设计",
      },
      {
        date: "2023.03 — 04",
        title: "宣发策划",
        description: "制定社交媒体与电影节双线传播策略",
      },
      {
        date: "2023.06 — 07",
        title: "电影节投稿",
        description: "提交亚洲国际青年电影节等 3 个电影节",
      },
      {
        date: "2023.09",
        title: "入围公布",
        description: "入围亚洲国际青年电影节最佳短片单元",
      },
    ],
    metrics: [
      { label: "原声曲目", value: "8 首" },
      { label: "电影节投稿", value: "3+" },
      { label: "最佳短片", value: "入围" },
    ],
    links: [
      {
        label: "Bilibili 预告：【UTRMB】2022-2023年度微电影《缸中之脑》",
        url: "https://b23.tv/QYQsoiS",
        type: "video",
      },
      {
        label: "入围公布",
        url: "https://mp.weixin.qq.com/s/2TCoUGMGsF0KNb02Y39PXw",
        type: "article",
      },
    ],
    tags: ["微电影", "Logic Pro", "原声配乐", "电影节"],
    coverGradient: "from-violet-500/20 via-blue-500/10 to-zinc-900",
    coverImage: "/projects/brain-in-a-vat/cover.png",
    introImage: {
      src: "/projects/brain-in-a-vat/cover.png",
      fit: "contain",
      width: 731,
      height: 1024,
    },
    videoEmbed: "https://www.bilibili.com",
    images: [],
  },
  {
    id: "guardians-of-the-sea",
    title: "守护海洋之声",
    titleEn: "Guardians of the Sea",
    category: "社会传播与运营",
    role: "视频剪辑与内容策划实习生 · China Daily 新媒体部",
    summary:
      "聚焦中华白海豚保护与港珠澳大桥生态平衡的短视频专题，以数据驱动内容策略优化传播效果。",
    highlights: [
      "基于数据指标的内容策略调整，提升完播率与互动率",
      "爆款视频剪辑与算法平衡能力",
      "将生态议题转化为大众可感知的视觉叙事",
    ],
    story:
      "中华白海豚是珠江口生态系统的旗舰物种，港珠澳大桥的建设与运营对其栖息地产生深远影响。在中国日报新媒体部实习期间，我参与「守护海洋之声」短视频专题的内容策划与剪辑制作，将复杂的生态议题拆解为 60 秒内的强叙事短视频，并根据平台数据反馈持续优化标题、封面与节奏结构。",
    responsibilities: [
      "参与短视频选题策划与脚本撰写",
      "独立完成视频剪辑、字幕包装与封面设计",
      "分析平台数据指标，提出内容策略优化建议",
      "协调采访素材与视觉素材的整合运用",
    ],
    timeline: [
      {
        date: "2023.07",
        title: "入职与培训",
        description: "熟悉 China Daily 新媒体工作流程与内容标准",
      },
      {
        date: "2023.08",
        title: "专题启动",
        description: "参与「守护海洋之声」系列选题策划",
      },
      {
        date: "2023.09",
        title: "内容产出",
        description: "完成 8 条短视频剪辑与发布",
      },
      {
        date: "2023.10",
        title: "数据优化",
        description: "基于完播率数据调整内容策略，单条播放突破 50 万",
      },
    ],
    metrics: [
      { label: "短视频产出", value: "8 条" },
      { label: "单条最高播放", value: "50 万+" },
      { label: "完播率提升", value: "35%" },
    ],
    links: [],
    tags: ["短视频", "数据运营", "生态传播", "China Daily"],
    coverGradient: "from-cyan-500/20 via-teal-500/10 to-zinc-900",
    coverImage: "/projects/guardians-of-the-sea/cover.png",
    introImage: {
      src: "/projects/guardians-of-the-sea/cover.png",
      fit: "contain",
      width: 986,
      height: 550,
    },
    images: [],
    sectionImage: {
      src: "/projects/guardians-of-the-sea/materials-folder.png",
      fit: "contain",
      width: 1024,
      height: 581,
    },
  },
  {
    id: "truth-for-grey-generation",
    title: "银发辟谣",
    titleEn: "Truth for the Grey Generation",
    category: "社会传播与运营",
    role: "新媒体运营实习生 / 编剧 · 新华网 / 中国互联网联合辟谣平台",
    summary:
      "针对老年群体反诈骗、反谣言的系列科普视频与叙事策划，将复杂辟谣数据转化为人性化的微故事。",
    highlights: [
      "将复杂的辟谣数据转化为人性化的微故事",
      "守护易受害群体，提升老年用户媒介素养",
      "系列化内容策划与脚本撰写",
    ],
    story:
      "在信息过载的时代，老年群体成为谣言与诈骗的高危受害者。在中国互联网联合辟谣平台实习期间，我参与「银发辟谣」系列的内容策划与脚本撰写，将枯燥的辟谣数据与案例转化为 elderly-friendly 的叙事微故事，以子女视角、邻里视角等贴近生活的场景降低认知门槛，守护易受害群体的信息安全。",
    responsibilities: [
      "撰写系列科普视频脚本，确保语言通俗易懂",
      "将辟谣数据库中的案例转化为叙事化内容",
      "参与新媒体运营，管理发布节奏与互动回复",
      "分析受众反馈，优化内容方向与表达策略",
    ],
    timeline: [
      {
        date: "2022.06",
        title: "平台入职",
        description: "熟悉辟谣平台工作流程与内容审核标准",
      },
      {
        date: "2022.07",
        title: "系列策划",
        description: "确定「银发辟谣」系列主题与叙事框架",
      },
      {
        date: "2022.08",
        title: "脚本产出",
        description: "完成 12 集系列脚本撰写",
      },
      {
        date: "2022.09",
        title: "发布与反馈",
        description: "系列上线，累计覆盖老年用户 100 万+",
      },
    ],
    metrics: [
      { label: "系列集数", value: "12 集" },
      { label: "覆盖用户", value: "100 万+" },
      { label: "脚本撰写", value: "12 篇" },
    ],
    links: [],
    tags: ["辟谣科普", "老年关怀", "脚本撰写", "新华网"],
    coverGradient: "from-sky-500/20 via-blue-500/10 to-zinc-900",
    coverImage: "/projects/truth-for-grey-generation/cover.png",
    images: [],
  },
  {
    id: "convergent-journalism",
    title: "融媒体新闻学术研究",
    titleEn: "Convergent Journalism in the Digital Age",
    category: "研究与3D建模",
    role: "学术研究员 · 独立作者（JHU 教授指导）",
    summary:
      "关于现代媒体饱和度与受众情感卷入度的定量与定性研究，探索数字时代新闻消费的行为模式。",
    highlights: [
      "论文公开发表于国际学术会议论文集",
      "Advances in Social Science, Education and Humanities Research",
      "定量与定性混合研究方法",
    ],
    story:
      "在媒体饱和的数字时代，受众如何在信息洪流中建立情感连接？本研究在 JHU 教授指导下，采用定量问卷与深度访谈相结合的混合方法，分析融媒体环境下新闻消费行为与情感卷入度的关联机制，为理解当代新闻生态提供实证支撑。",
    responsibilities: [
      "独立设计研究框架与问卷量表",
      "Conduct 定量数据收集与 SPSS 统计分析",
      "完成深度访谈与质性编码分析",
      "撰写学术论文并完成国际会议投稿",
    ],
    timeline: [
      {
        date: "2020.04",
        title: "文献综述",
        description: "梳理融媒体与情感卷入度相关研究",
      },
      {
        date: "2020.05",
        title: "研究设计",
        description: "确定混合研究方法与研究假设",
      },
      {
        date: "2020.06",
        title: "数据收集",
        description: "完成 200+ 问卷与 15 组深度访谈",
      },
      {
        date: "2020.09",
        title: "论文发表",
        description:
          "该文被2020年第二届文学、艺术与人类发展国际会议（ICLAHD 2020）录用，发表于《Advances in Social Science, Education and Humanities Research》（ISSN: 2352-5398），并提交至 CPCI 及 CNKI 索引",
      },
    ],
    metrics: [
      { label: "问卷样本", value: "200+" },
      { label: "深度访谈", value: "15 组" },
      { label: "国际发表", value: "1 篇" },
    ],
    links: [
      {
        label: "论文发表链接",
        url: "https://www.atlantis-press.com/proceedings/iclahd-20/125949440",
        type: "paper",
      },
    ],
    tags: ["学术研究", "融媒体", "定量分析", "JHU"],
    coverGradient: "from-indigo-500/20 via-purple-500/10 to-zinc-900",
    coverImage: "/projects/convergent-journalism/cover.png",
    images: [],
  },
  {
    id: "dream-of-red-chamber",
    title: "红楼梦数字人文交互展",
    titleEn: "Dream of Red Chamber Digital Exhibition",
    category: "数字人文与Web",
    role: "数字展策展人 · Web 开发者",
    summary:
      "利用 Omeka 和 Twine 构建的双语《红楼梦》数字人文展览网站，结合 GIS 地图、手稿档案与分支剧情交互叙事。",
    highlights: [
      "结合 GIS 地理信息地图展示小说空间叙事",
      "手稿档案数字化与 Omeka 元数据管理",
      "Twine 分支剧情交互叙事引擎",
    ],
    story:
      "《红楼梦》不仅是一部文学巨著，更是一座可漫游的清式空间。本项目以数字人文方法重构这部经典，利用 Omeka 搭建手稿档案与藏品管理系统，Twine 构建分支剧情交互叙事，并整合 GIS 地图呈现小说中的地理空间脉络，为读者提供沉浸式的双语数字展览体验。",
    responsibilities: [
      "担任数字展策展人，规划展览结构与叙事逻辑",
      "使用 Omeka 搭建藏品管理与展示系统",
      "Twine 交互叙事设计与分支剧情编写",
      "GIS 地图整合与 Web 前端开发",
    ],
    timeline: [
      {
        date: "2025.02",
        title: "策展规划",
        description: "确定展览主题、章节结构与交互逻辑",
      },
      {
        date: "2025.03",
        title: "Omeka 搭建 + Twine 叙事",
        description:
          "完成手稿档案数字化与元数据录入，构建 5 条分支剧情线与 20+ 交互节点",
      },
      {
        date: "2025.04 — 05",
        title: "上线发布",
        description: "双语网站上线，整合 GIS 地图模块",
      },
    ],
    metrics: [
      { label: "交互节点", value: "20+" },
      { label: "分支剧情", value: "5 条" },
      { label: "数字化藏品", value: "30+" },
    ],
    links: [
      {
        label: "展览网站",
        url: "https://dhminor.library.utoronto.ca/exhibits/show/dreamoftheredchamber",
        type: "web",
      },
    ],
    tags: ["数字人文", "Omeka", "Twine", "GIS"],
    coverGradient: "from-rose-500/20 via-red-500/10 to-zinc-900",
    coverImage: "/projects/dream-of-red-chamber/cover.png",
    webPreview:
      "https://dhminor.library.utoronto.ca/exhibits/show/dreamoftheredchamber",
    images: [],
    sectionImages: [
      {
        src: "/projects/dream-of-red-chamber/exhibit-material-world.png",
        fit: "contain",
        width: 896,
        height: 508,
      },
      {
        src: "/projects/dream-of-red-chamber/exhibit-omeka-item.png",
        fit: "contain",
        width: 952,
        height: 536,
      },
      {
        src: "/projects/dream-of-red-chamber/exhibit-gis-map.png",
        fit: "contain",
        width: 952,
        height: 536,
      },
    ],
  },
  {
    id: "edwardian-toronto",
    title: "爱德华时代建筑重构",
    titleEn: "Reconstructing Edwardian Toronto",
    category: "研究与3D建模",
    role: "3D 设计师与建筑研究员 · 多伦多大学 ARC180",
    summary:
      "对历史爱德华时代公寓建筑进行 1:1 参数化数字重构，将建筑遗产保护与空间叙事相结合。",
    highlights: [
      "基于 Rhino 与 Grasshopper 参数化建模",
      "1:1 比例精确数字重构历史建筑",
      "建筑遗产保护与空间叙事相结合",
    ],
    story:
      "多伦多爱德华时代建筑承载着城市移民史与社区记忆，却面临城市更新中的拆除风险。在 ARC180 课程中，我作为 3D 设计师与建筑研究员，选取一栋典型爱德华时代公寓进行 1:1 参数化数字重构，利用 Rhino 与 Grasshopper 建立可参数调节的 BIM 模型，并撰写空间叙事报告，为建筑遗产的数字化保护提供方法论参考。",
    responsibilities: [
      "历史建筑实地测绘与档案研究",
      "Rhino 精确建模与 Grasshopper 参数化组件开发",
      "1:1 比例数字重构与材质还原",
      "撰写建筑空间叙事与遗产保护研究报告",
    ],
    timeline: [
      {
        date: "2025.09",
        title: "实地调研",
        description: "完成目标建筑测绘与历史档案收集",
      },
      {
        date: "2025.10 — 11",
        title: "Rhino 建模",
        description: "建立精确 1:1 三维模型",
      },
      {
        date: "2025.11 — 12",
        title: "Grasshopper 参数化",
        description: "开发立面与结构参数化组件",
      },
      {
        date: "2026.01",
        title: "成果展示",
        description: "完成渲染图与研究报告提交",
      },
    ],
    metrics: [
      { label: "建模精度", value: "1:1" },
      { label: "参数组件", value: "12+" },
      { label: "渲染视角", value: "8 组" },
    ],
    links: [],
    tags: ["Rhino", "Grasshopper", "参数化建模", "建筑遗产"],
    coverGradient: "from-slate-500/20 via-zinc-500/10 to-zinc-900",
    coverImage: "/projects/edwardian-toronto/cover.png",
    images: [],
    sectionImages: [
      {
        src: "/projects/edwardian-toronto/google-street-view.png",
        fit: "contain",
        width: 1024,
        height: 659,
      },
      {
        src: "/projects/edwardian-toronto/rhino-grasshopper.png",
        fit: "contain",
        width: 1024,
        height: 612,
      },
    ],
  },
];

export function getProjectsByCategory(
  category: ProjectCategoryFilter
): Project[] {
  if (category === "全部") return projects;
  return projects.filter((p) => p.category === category);
}
