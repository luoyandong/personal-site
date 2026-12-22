背景音乐放置说明
================

把音乐文件放在这个目录下，文件名用 bgm.mp3（或自己改 assets/content.js 里 music.src 的路径）。

推荐做法
--------
1. 用 128kbps 左右的 mp3，1~3 分钟、体积 1~3MB 最舒服，太大会拖慢首屏。
2. 想要无缝循环，建议选本身是循环结构、结尾自然的曲子，audio 标签已设 loop。
3. GitHub 单文件上限 100MB，但网页音乐别超过 5MB。

想换音量
--------
assets/content.js 里：
  music: {
    src: "assets/music/bgm.mp3",
    volume: 0.35,                  // 0~1，默认 0.35
    loop: true,
    startOnFirstInteraction: true,  // 第一次点击/按键后自动播放
  }

不想自动播放
------------
把 startOnFirstInteraction 改成 false，就只有右下角按钮点击才响。

文件不存在会怎样
----------------
右下角的音乐按钮会自动隐藏，不会出现点了没反应的按钮。
