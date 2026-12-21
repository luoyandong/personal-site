window.SITE_CONFIG = {
  /* ---------- 基本信息 ---------- */
  name: "洛炎冬",
  handle: "",
  avatar: "assets/avatar.png",
  availability: "正在扩列中",
  now: "期末复习中",

  /* ---------- 首页 ---------- */
  hero: {
    kicker: "HELLO, NEW FRIEND",
    greeting: "你好，我是",
    tagline: "很高兴，在这个世界遇见你。",
    description:
      "这里是我的小小自留地：放一些正在做的事、最近着迷的东西，还有我的联系方式。如果你也觉得我们可能聊得来，欢迎来打个招呼。",
    primaryCta: "来认识一下",
    secondaryCta: "在干嘛",
  },

  /* 滚动字幕，想放几个词都可以 */
  marquee: ["交个朋友", "分享美食", "聊聊日常", "一起打游戏", "向往的生活", "孤独的洛炎冬"],

  /* ---------- 关于我 ---------- */
  about: {
    eyebrow: "ABOUT ME",
    title: "关于我，\n不止一句自我介绍。",
    heading: "不急着定义自己，先把日子过得有意思。",
    paragraphs: [
      "我是「洛炎冬」，一个对很多事都有一点好奇的人。平时喜欢把想法记下来，也喜欢做一些没什么用但很好玩的小东西。这个网站就是其中之一。",
      "我理想中的扩列，不是加个好友就躺在列表里，而是能偶尔分享一首歌、一部电影，或者一起把某个突然冒出来的点子做出来。",
    ],
    factsTitle: "快速档案",
    facts: [
      { label: "坐标", value: "广西南宁" },
      { label: "身份", value: "大学生" },
      { label: "MBTI", value: "XXXX" },
      { label: "状态", value: "开放扩列中" },
    ],
    interestsTitle: "我的关键词",
    interests: ["音乐", "电影", "游戏", "美食", "摄影", "maimai"],
  },

  nowList: {
    title: "此刻",
    items: [
      { label: "正在做", value: "把这个个人网站从草稿变成成品" },
      { label: "正在听", value: "炎冬的电台" },
      { label: "正在期待", value: "认识一些新朋友" },
    ],
  },

  /* ---------- 最近在做 ---------- */
  doing: {
    eyebrow: "IN MOTION",
    title: "最近在做",
    intro: "一些正在进行的项目、爱好和还没填完的坑。",
    items: [
      {
        number: "01",
        title: "这个个人网站",
        summary:
          "从零开始搭的线上自留地，用来记录自己、认识新朋友。会继续往里面加一点新东西。",
        tags: ["HTML", "CSS", "JavaScript"],
        status: "进行中",
        link: "",
      },
      {
        number: "02",
        title: "一份不断更新的美食分享",
        summary:
          "把最近制作的美食都收进去。如果你也有喜欢的美食，非常欢迎来传授于我。",
        tags: ["美食", "烹饪"],
        status: "持续更新",
        link: "",
      },
      {
        number: "03",
        title: "一个还没想好的新坑",
        summary:
          "想学一点新东西，也想做点好玩的。具体做什么还在想，欢迎你来给点建议。",
        tags: ["好奇", "进行中"],
        status: "构思中",
        link: "",
      },
    ],
  },

  /* ---------- 扩列 ---------- */
  connect: {
    eyebrow: "SAY HI",
    title: "来，扩，我",
    heading: "能聊得来，比什么标签都重要。",
    intro:
      "如果你也对下面这些事感兴趣，或者只是单纯想认识一个新朋友，都可以来找我。不用想一个完美的开场白，一句「嗨」就很好。",
    topicsTitle: "如果你也喜欢",
    topics: ["音乐", "电影", "游戏", "好吃的饭", "随手拍照", "技术折腾", "深夜闲聊"],
    notesTitle: "关于我的一点补充",
    notes: [
      "看到消息会回，但可能不是秒回，请多给我一点时间。",
      "比起长期躺列，更喜欢偶尔分享一点日常。",
      "不聊不舒服的话题，互相尊重是前提。",
    ],
    contactTitle: "找到我的方式",
    contactNote: "点一下就能复制。加好友时备注「扩列」，我会更快通过。",
    /* 每条联系方式的 icon 是图标路径，留空或删除 icon 就会显示 type 的字母 */
    contacts: [
      {
        type: "WX",
        label: "微信",
        icon: "assets/icons/wechat.svg",
        value: "前面的区域以后再来探索吧",
        hint: "添加时备注「扩列」",
        href: "",
        copy: true,
      },
      {
        type: "QQ",
        label: "QQ",
        icon: "assets/icons/qq.svg",
        value: "3032786737",
        hint: "从哪知道我的",
        href: "",
        copy: true,
      },
      {
        type: "MAIL",
        label: "邮箱",
        icon: "assets/icons/mail.svg",
        value: "3032786737@qq.com",
        hint: "国内很少用邮箱吧，哈哈哈哈",
        href: "mailto:3032786737@qq.com",
        copy: true,
      },
      {
        type: "RED",
        label: "小红书",
        icon: "assets/icons/xiaohongshu.svg",
        value: "2890003023",
        hint: "日常碎片和乱七八糟的收藏",
        href: "",
        copy: true,
      },
      {
        type: "BILI",
        label: "Bilibili",
        icon: "assets/icons/bilibili.svg",
        value: "喵喵叫的孤冬面",
        hint: "佛系更新",
        href: "",
        copy: true,
      },
      {
        type: "GH",
        label: "GitHub",
        icon: "assets/icons/github.svg",
        value: "前面的区域以后再来探索吧",
        hint: "啥也没有",
        href: "",
        copy: true,
      },
    ],
  },

  /* ---------- 开场白生成器 ---------- */
  opener: {
    title: "不知道怎么开口？我帮你写一句。",
    note: "填个称呼、选几个话题，获得一段可以直接复制的开场白。",
    defaultGuestName: "一个新朋友",
    topics: ["音乐", "电影", "游戏", "摄影", "美食", "舞萌"],
    fallbackTopic: "随便聊聊",
  },

  /* ---------- 页脚 ---------- */
  footer: {
    line: "谢谢你路过这里。",
    subline: "本站由 HTML / CSS / JavaScript 手搓，没有使用建站模板。",
    update: "2026.12",
  },
};
