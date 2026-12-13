export const profile = {
  site: "Nangoo",
  email: "wangnn0506@gmail.com",
  handle: "wangnn0506",
  github: "https://github.com/wangnn0506",
};

export const projects = [
  {
    slug: "cuotitong",
    en: {
      name: "Cuotitong",
      category: "Teaching workspace",
      summary: "Split a Word exam into individual questions that high-school maths teachers can review and combine into practice sets.",
      role: "I built the question review flow, practice-set publishing and maths typesetting.",
      features: [
        ["Exam review", "Teachers check the wording, marks and topics against the original Word file before locking the exam."],
        ["Practice sets", "Select approved questions, preview a set and publish it in Chinese or English. Readers keep seeing the published version while a draft is edited."],
        ["Maths typesetting", "Django serves the published pages and loads KaTeX when a question contains a formula."],
      ],
      scope: "The local teaching workspace supports exam review and publishing. Grade imports and class progress reports are still planned.",
    },
    name: "错题通",
    category: "教学工作台",
    role: "试卷的逐题审核、专题发布和公式排版。",
    summary: "把一份 Word 试卷拆成可以逐题核对、整理成专题的题目，供高中数学教师备课和练习使用。",
    stack: ["React", "TypeScript", "Vite", "Django REST Framework", "PostgreSQL", "KaTeX"],
    features: [
      ["试卷审核", "教师上传 Word 试卷，对照原文校正题干、分值和知识点，逐题确认后冻结试卷。"],
      ["练习专题", "从已确认的试卷取题，预览并发布中英文专题。修改草稿时，读者仍可查看上次发布的版本。"],
      ["数学排版", "公开专题由 Django 输出网页，含公式的题干按需加载 KaTeX。"],
    ],
    scope: "目前以本地教师工作台演示。试卷审核与专题发布已接入界面，成绩导入和班级学情仍待接入新版页面。",
  },
  {
    slug: "tutor-map",
    en: {
      name: "Tutor Map",
      category: "Hangzhou tutoring map",
      summary: "Find tutoring jobs from group announcements on a Hangzhou map, then filter by subject and hourly rate.",
      role: "I built the job review, map filtering and publishing flows.",
      features: [
        ["Browse the map", "Pan the map on a phone, select a job, filter the results and copy the listing details."],
        ["Review listings", "Editors check and correct job details before publishing. Reviewed jobs can be published or withdrawn in batches."],
        ["Maps and storage", "SQLite stores listings. The app uses AMap when configured and a schematic Hangzhou map otherwise."],
      ],
      stack: ["React", "TypeScript", "Vite", "Node.js", "SQLite", "AMap JS API"],
      scope: "Public job browsing and reviewed publishing are available. WeChat login and identity verification are planned.",
    },
    source: "https://github.com/wangnn0506/tutor-map1",
    name: "Tutor Map",
    category: "杭州家教地图",
    role: "岗位字段核对、地图筛选和发布流程。",
    summary: "把分散在群公告里的家教岗位放到杭州地图上，让找岗位的人能先看位置，再筛科目和时薪。",
    stack: ["React", "TypeScript", "Vite", "Node.js", "SQLite", "高德地图 JS API"],
    features: [
      ["地图浏览", "在手机上平移地图、点选岗位，按条件筛选并复制岗位详情。"],
      ["公告核对", "运营预览并修正岗位字段，确认后发布，也可以批量发布或下架已核对的岗位。"],
      ["地图与存储", "SQLite 保存岗位。配置高德后可加载在线地图，未配置时可使用杭州示意图。"],
    ],
    scope: "已支持公开岗位浏览和运营核对发布。微信登录与证件审核仍在规划中。",
  },
];
