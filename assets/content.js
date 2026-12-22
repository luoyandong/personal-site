window.SITE_CONFIG = {
  /* ---------- 基本信息 ---------- */
  /* 浏览器标签页上的名字；想改标题只改这一行 */
  siteTitle: "炎冬地带",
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
      { label: "MBTI", value: "ISFJ-T" },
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
    /* href = 网页地址（手机上装了这个 App，系统会自动唤起它，本身就是跳转）
       app  = App 的 URL Scheme，只有唤起不靠谱的平台才需要（目前只有 QQ）
       copy = true 表示这条暂时还只能复制（拿不到可跳转的主页链接时） */
    contacts: [
      {
        type: "X",
        label: "X",
        icon: "assets/icons/x.svg",
        value: "luoyandong120",
        hint: "神秘软件",
        href: "https://x.com/luoyandong120",
        copy: false,
      },
      {
        type: "QQ",
        label: "QQ",
        icon: "assets/icons/qq.svg",
        value: "3032786737",
        hint: "从哪知道我的",
        href: "https://wpa.qq.com/msgrd?v=3&uin=3032786737&site=qq&menu=yes",
        app: "mqqapi://card/show_pslcard?src_type=internal&version=1&uin=3032786737&card_type=person&source=qrcode",
        copy: false,
      },
      {
        type: "douyin",
        label: "抖音",
        icon: "assets/icons/dy.svg",
        value: "21121089959",
        hint: "日常在线",
        href: "https://www.douyin.com/user/MS4wLjABAAAANFjAfLEF_hb2Qb5Ea_ZEw3Ubhu6HDkixfHyxzIL5_ntWd2Q2R9zMh4deQnOy7-GM",
        app: "snssdk1128://user/profile/MS4wLjABAAAANFjAfLEF_hb2Qb5Ea_ZEw3Ubhu6HDkixfHyxzIL5_ntWd2Q2R9zMh4deQnOy7-GM",
        copy: false,
      },
      {
        type: "RED",
        label: "小红书",
        icon: "assets/icons/xiaohongshu.svg",
        value: "2890003023",
        hint: "日常碎片和乱七八糟的收藏",
        href: "https://www.xiaohongshu.com/user/profile/6203602c0000000010006fe0",
        app: "xhsdiscover://user/6203602c0000000010006fe0",
        copy: false,
      },
      {
        type: "BILI",
        label: "Bilibili",
        icon: "assets/icons/bilibili.svg",
        value: "喵喵叫的孤冬面",
        hint: "佛系更新",
        href: "https://space.bilibili.com/1711140929",
        app: "bilibili://space/1711140929",
        copy: false,
      },
      {
        type: "tk",
        label: "tikTok",
        icon: "assets/icons/tk.svg",
        value: "luoyandong0",
        hint: "随缘更新",
        href: "https://www.tiktok.com/@luoyandong0",
        copy: false,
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

  /* ---------- 背景音乐 ---------- */
  music: {
    /* 把音乐文件放到 assets/music/bgm.mp3（mp3/m4a/ogg 都行，改这里的后缀即可）。
       文件不存在时，右下角的音乐按钮会自动隐藏，不会出现点不动的按钮。 */
    src: "assets/music/bgm.mp3",
    volume: 0.35,
    loop: true,
    /* 浏览器禁止无交互自动播放：默认在你第一次点击 / 按键后自动开始。
       不想自动开始就改成 false，只保留右下角按钮手动播放。 */
    startOnFirstInteraction: true,
  },

  /* ---------- 页脚 ---------- */
  footer: {
    line: "谢谢你路过这里。",
    subline: "本站由 洛炎冬闲暇时 手搓",
    update: "2026.12",
  },
};
