/* ============================================================
   个人网站 · 交互脚本
   ------------------------------------------------------------
   这个文件负责把 content.js 里的内容显示到页面上，
   以及主题切换、复制、开场白生成这些小功能。
   一般不需要修改；想改内容请去改 content.js。
   ============================================================ */

(function () {
  "use strict";

  var config = window.SITE_CONFIG;

  if (!config) {
    console.error("没有找到 SITE_CONFIG，请检查 assets/content.js。");
    return;
  }

  function $(selector, context) {
    return (context || document).querySelector(selector);
  }

  function $$(selector, context) {
    return Array.prototype.slice.call((context || document).querySelectorAll(selector));
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[character];
    });
  }

  function safeHref(value) {
    var href = String(value || "").trim();
    if (/^https?:\/\//i.test(href) || /^mailto:/i.test(href)) {
      return href;
    }
    return "";
  }

  function safeImageSrc(value) {
    var src = String(value || "").trim();
    if (!src) return "";
    if (/^https?:\/\//i.test(src)) return src;
    if (/^[a-z][a-z0-9+.-]*:/i.test(src)) return "";
    return src;
  }

  function linkAttributes(href) {
    return /^https?:\/\//i.test(href)
      ? ' target="_blank" rel="noopener noreferrer"'
      : "";
  }

  function setText(selector, value) {
    $$(selector).forEach(function (node) {
      node.textContent = value == null ? "" : String(value);
    });
  }

  function asArray(value) {
    return Array.isArray(value) ? value.filter(Boolean) : [];
  }

  var COPY_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<rect x="8" y="8" width="11" height="11" rx="2"></rect>' +
    '<path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path>' +
    "</svg>";

  var OPEN_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M13 5h6v6"></path>' +
    '<path d="M19 5l-8 8"></path>' +
    '<path d="M18.5 14.5V18a1.5 1.5 0 0 1-1.5 1.5H6.5A1.5 1.5 0 0 1 5 18V7.5A1.5 1.5 0 0 1 6.5 6H10"></path>' +
    "</svg>";

  /* 手机/平板才尝试唤起 App，桌面浏览器直接走网页链接 */
  var isMobileDevice =
    typeof navigator !== "undefined" &&
    /Android|iPhone|iPad|iPod|HarmonyOS|Mobile/i.test(navigator.userAgent || "");

  /* 只接受 aaa: 这样的协议头，避免把 javascript: 之类的写进 href */
  function safeAppScheme(value) {
    var scheme = String(value || "").trim();
    if (!/^[a-z][a-z0-9+.-]*:/i.test(scheme)) return "";
    if (/^(javascript|data|vbscript):/i.test(scheme)) return "";
    return scheme;
  }

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ==========================================================
     1. 把文字内容渲染到页面
     ========================================================== */

  document.title =
    config.siteTitle || (config.name ? config.name + " · 个人主页" : "个人主页");

  var metaDescription = $('meta[name="description"]');
  if (metaDescription && config.hero && config.hero.description) {
    metaDescription.setAttribute("content", config.hero.description);
  }

  var ogTitle = $('meta[property="og:title"]');
  if (ogTitle && config.name) ogTitle.setAttribute("content", config.name + " · 个人主页");

  var ogDescription = $('meta[property="og:description"]');
  if (ogDescription && config.hero && config.hero.tagline) {
    ogDescription.setAttribute("content", config.hero.tagline);
  }

  setText("[data-site-name]", config.name);
  setText("[data-handle]", config.handle);
  setText("[data-availability]", config.availability);
  setText("[data-now]", config.now);

  var hero = config.hero || {};
  setText("[data-hero-kicker]", hero.kicker);
  setText("[data-hero-greeting]", hero.greeting);
  setText("[data-hero-tagline]", hero.tagline);
  setText("[data-hero-desc]", hero.description || "");
  setText("[data-hero-primary]", hero.primaryCta);
  setText("[data-hero-secondary]", hero.secondaryCta);

  /* ---------- 头像 ---------- */
  var avatarRoot = $("#avatar");

  function renderAvatarFallback() {
    if (!avatarRoot) return;
    var name = String(config.name || "我").trim();
    var initial = Array.from(name)[0] || "我";
    var wrapper = document.createElement("div");
    wrapper.className = "avatar-fallback";
    wrapper.setAttribute("role", "img");
    wrapper.setAttribute("aria-label", name + " 的头像占位图");

    var orbit = document.createElement("span");
    orbit.className = "avatar-orbit";
    orbit.setAttribute("aria-hidden", "true");

    var initialNode = document.createElement("span");
    initialNode.className = "avatar-initial";
    initialNode.setAttribute("aria-hidden", "true");
    initialNode.textContent = initial;

    var note = document.createElement("span");
    note.className = "avatar-note";
    note.setAttribute("aria-hidden", "true");
    note.textContent = "PHOTO HERE";

    wrapper.appendChild(orbit);
    wrapper.appendChild(initialNode);
    wrapper.appendChild(note);
    avatarRoot.appendChild(wrapper);
  }

  function renderAvatar() {
    if (!avatarRoot) return;
    avatarRoot.innerHTML = "";

    if (config.avatar) {
      var image = document.createElement("img");
      image.src = config.avatar;
      image.alt = (config.name || "我") + " 的头像";
      image.decoding = "async";
      image.addEventListener(
        "error",
        function () {
          image.remove();
          renderAvatarFallback();
        },
        { once: true }
      );
      avatarRoot.appendChild(image);
    } else {
      renderAvatarFallback();
    }
  }

  renderAvatar();

  /* ---------- 滚动字幕 ---------- */
  var marqueeTrack = $("#marquee-track");
  var marqueeItems = asArray(config.marquee);

  if (marqueeTrack) {
    if (marqueeItems.length) {
      var marqueeGroup = document.createElement("div");
      marqueeGroup.className = "marquee-group";
      marqueeGroup.setAttribute("aria-hidden", "true");
      marqueeGroup.innerHTML = marqueeItems
        .map(function (item) {
          return (
            '<span class="marquee-item">' +
            escapeHtml(item) +
            '</span><span class="marquee-sep" aria-hidden="true">✳</span>'
          );
        })
        .join("");
      marqueeTrack.appendChild(marqueeGroup);

      /* 首尾要接得上：按容器宽度算需要几份，位移量取「一份的真实宽度」，
         否则一份比容器窄时，滚到后半段就会露出空白。 */
      var marqueeTimer = null;

      function layoutMarquee() {
        var marqueeBar = marqueeTrack.parentNode;
        if (!marqueeBar) return;

        var groupWidth = marqueeGroup.getBoundingClientRect().width;
        if (!groupWidth) return;

        var barWidth = marqueeBar.clientWidth || window.innerWidth || 0;
        var copies = Math.max(2, Math.ceil(barWidth / groupWidth) + 1);

        while (marqueeTrack.children.length > 1) {
          marqueeTrack.removeChild(marqueeTrack.lastChild);
        }
        for (var i = 1; i < copies; i += 1) {
          marqueeTrack.appendChild(marqueeGroup.cloneNode(true));
        }

        marqueeTrack.style.setProperty("--marquee-shift", groupWidth + "px");
        marqueeTrack.style.animationDuration =
          Math.max(14, Math.round(groupWidth / 30)) + "s";
      }

      layoutMarquee();

      window.addEventListener("resize", function () {
        window.clearTimeout(marqueeTimer);
        marqueeTimer = window.setTimeout(layoutMarquee, 180);
      });

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(layoutMarquee);
      }
    } else {
      var marqueeClip = marqueeTrack.closest(".marquee-clip");
      if (marqueeClip) marqueeClip.hidden = true;
    }
  }

  /* ---------- 关于我 ---------- */
  var about = config.about || {};
  setText("[data-about-eyebrow]", about.eyebrow);
  setText("[data-about-title]", about.title);
  setText("[data-about-heading]", about.heading);
  setText("[data-interests-title]", about.interestsTitle);
  setText("[data-facts-title]", about.factsTitle);

  var aboutParagraphs = $("#about-paragraphs");
  if (aboutParagraphs) {
    aboutParagraphs.innerHTML = asArray(about.paragraphs)
      .map(function (paragraph) {
        return "<p>" + escapeHtml(paragraph) + "</p>";
      })
      .join("");
  }

  var interestList = $("#interest-list");
  if (interestList) {
    interestList.innerHTML = asArray(about.interests)
      .map(function (interest) {
        return '<li class="chip">' + escapeHtml(interest) + "</li>";
      })
      .join("");
  }

  var factList = $("#fact-list");
  if (factList) {
    factList.innerHTML = asArray(about.facts)
      .map(function (fact) {
        return (
          '<div class="fact-row"><dt>' +
          escapeHtml(fact.label) +
          "</dt><dd>" +
          escapeHtml(fact.value) +
          "</dd></div>"
        );
      })
      .join("");
  }

  var nowListData = config.nowList || {};
  setText("[data-now-title]", nowListData.title);

  var nowList = $("#now-list");
  if (nowList) {
    nowList.innerHTML = asArray(nowListData.items)
      .map(function (item) {
        return (
          "<li><span>" +
          escapeHtml(item.label) +
          "</span><p>" +
          escapeHtml(item.value) +
          "</p></li>"
        );
      })
      .join("");
  }

  /* ---------- 最近在做 ---------- */
  var doing = config.doing || {};
  setText("[data-doing-eyebrow]", doing.eyebrow);
  setText("[data-doing-title]", doing.title);
  setText("[data-doing-intro]", doing.intro);

  var projectGrid = $("#project-grid");
  if (projectGrid) {
    projectGrid.classList.add("reveal");
    projectGrid.innerHTML = asArray(doing.items)
      .map(function (item, index) {
        var href = safeHref(item.link);
        var number = item.number || String(index + 1).padStart(2, "0");
        var tags = asArray(item.tags)
          .map(function (tag) {
            return "<li>" + escapeHtml(tag) + "</li>";
          })
          .join("");

        return (
          '<article class="project-card">' +
          '<div class="project-top">' +
          '<span class="project-number" aria-hidden="true">' +
          escapeHtml(number) +
          "</span>" +
          (item.status
            ? '<span class="project-status">' + escapeHtml(item.status) + "</span>"
            : "") +
          "</div>" +
          '<h3 class="project-title">' +
          escapeHtml(item.title) +
          "</h3>" +
          '<p class="project-summary">' +
          escapeHtml(item.summary) +
          "</p>" +
          (tags ? '<ul class="project-tags" aria-label="项目标签">' + tags + "</ul>" : "") +
          (href
            ? '<a class="project-link" href="' +
              escapeHtml(href) +
              '"' +
              linkAttributes(href) +
              '><span>去看看</span><span aria-hidden="true">↗</span></a>'
            : "") +
          "</article>"
        );
      })
      .join("");
  }

  /* ---------- 扩列 ---------- */
  var connect = config.connect || {};
  setText("[data-connect-eyebrow]", connect.eyebrow);
  setText("[data-connect-title]", connect.title);
  setText("[data-connect-heading]", connect.heading);
  setText("[data-connect-intro]", connect.intro);
  setText("[data-topics-title]", connect.topicsTitle);
  setText("[data-notes-title]", connect.notesTitle);
  setText("[data-contact-title]", connect.contactTitle);
  setText("[data-contact-note]", connect.contactNote);

  var connectTopics = $("#connect-topics");
  if (connectTopics) {
    connectTopics.innerHTML = asArray(connect.topics)
      .map(function (topic) {
        return "<li>" + escapeHtml(topic) + "</li>";
      })
      .join("");
  }

  var connectNotes = $("#connect-notes");
  if (connectNotes) {
    connectNotes.innerHTML = asArray(connect.notes)
      .map(function (note) {
        return "<li>" + escapeHtml(note) + "</li>";
      })
      .join("");
  }

  var contacts = asArray(connect.contacts);
  var contactGrid = $("#contact-grid");

  if (contactGrid) {
    contactGrid.classList.add("reveal");
    contactGrid.innerHTML = contacts
      .map(function (contact) {
        var href = safeHref(contact.href);
        var iconSrc = safeImageSrc(contact.icon);
        var typeMarkup = iconSrc
          ? '<img class="contact-logo" src="' +
            escapeHtml(iconSrc) +
            '" alt="" draggable="false" data-fallback="' +
            escapeHtml(contact.type || "") +
            '">'
          : escapeHtml(contact.type || "");
        var valueMarkup = href
          ? '<a class="contact-value" href="' +
            escapeHtml(href) +
            '"' +
            linkAttributes(href) +
            ">" +
            escapeHtml(contact.value) +
            "</a>"
          : '<span class="contact-value">' + escapeHtml(contact.value) + "</span>";

        var appScheme = safeAppScheme(contact.app);
        var actionButton = "";

        if (href) {
          /* 能跳转就渲染成真链接：桌面新标签打开网页，手机由系统唤起 App */
          actionButton =
            '<a class="copy-btn open-btn" href="' +
            escapeHtml(href) +
            '"' +
            linkAttributes(href) +
            (appScheme ? ' data-app="' + escapeHtml(appScheme) + '"' : "") +
            ' aria-label="打开' +
            escapeHtml(contact.label) +
            '">' +
            OPEN_ICON +
            "<span>打开</span></a>";
        } else if (contact.copy) {
          actionButton =
            '<button class="copy-btn" type="button" data-copy="' +
            escapeHtml(contact.value) +
            '" data-copy-label="' +
            escapeHtml(contact.label) +
            '" aria-label="复制' +
            escapeHtml(contact.label) +
            "：" +
            escapeHtml(contact.value) +
            '">' +
            COPY_ICON +
            "<span>复制</span></button>";
        }

        return (
          '<article class="contact-card" data-type="' +
          escapeHtml(contact.type || "") +
          '">' +
          '<div class="contact-head-row">' +
          '<span class="contact-type" aria-hidden="true">' +
          typeMarkup +
          "</span>" +
          '<div class="contact-name"><strong>' +
          escapeHtml(contact.label) +
          "</strong><span>" +
          escapeHtml(contact.hint || "") +
          "</span></div>" +
          "</div>" +
          '<div class="contact-bottom">' +
          valueMarkup +
          actionButton +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  /* ---------- 开场白表单选项 ---------- */
  var opener = config.opener || {};
  setText("[data-opener-title]", opener.title);
  setText("[data-opener-note]", opener.note);

  var openerTopics = $("#opener-topics");
  if (openerTopics) {
    openerTopics.innerHTML = asArray(opener.topics)
      .map(function (topic) {
        return (
          '<label class="topic-toggle">' +
          '<input type="checkbox" name="opener-topic" value="' +
          escapeHtml(topic) +
          '">' +
          "<span>" +
          escapeHtml(topic) +
          "</span></label>"
        );
      })
      .join("");
  }

  /* ---------- 页脚 ---------- */
  var footer = config.footer || {};
  setText("[data-footer-line]", footer.line);
  setText("[data-footer-subline]", footer.subline);
  setText("[data-update]", footer.update);

  var yearNode = $("#year");
  if (yearNode) yearNode.textContent = String(new Date().getFullYear());

  var footerMail = $("#footer-mail");
  if (footerMail) {
    var emailContact = contacts.filter(function (contact) {
      return contact.type === "MAIL" || /^mailto:/i.test(contact.href || "");
    })[0];
    var emailHref = emailContact ? safeHref(emailContact.href) : "";

    if (!emailHref && emailContact && /\S+@\S+\.\S+/.test(emailContact.value || "")) {
      emailHref = "mailto:" + String(emailContact.value).trim();
    }

    if (emailHref) {
      footerMail.href = emailHref;
      if (/^https?:\/\//i.test(emailHref)) {
        footerMail.target = "_blank";
        footerMail.rel = "noopener noreferrer";
      }
    } else {
      footerMail.href = "#contact";
      footerMail.querySelector("span").textContent = "看看联系方式";
    }
  }

  /* ==========================================================
     2. 轻提示与复制
     ========================================================== */

  var toast = $("#toast");
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("show");
    }, 2400);
  }

  async function copyText(text) {
    var value = String(text == null ? "" : text);

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
        return true;
      }
    } catch (error) {
      /* 再试一次传统方式 */
    }

    var textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();

    var succeeded = false;
    try {
      succeeded = document.execCommand("copy");
    } catch (error) {
      succeeded = false;
    }

    textarea.remove();
    return succeeded;
  }

  /* 带 data-app 的按钮：手机先试 App 的 Scheme，1.2 秒内没跳走就回落到网页 */
  document.addEventListener("click", function (event) {
    var link = event.target.closest ? event.target.closest("[data-app]") : null;
    if (!link || !isMobileDevice) return;

    var scheme = safeAppScheme(link.getAttribute("data-app"));
    var fallback = link.getAttribute("href") || "";
    if (!scheme) return;

    event.preventDefault();

    var leftPage = false;
    function markLeft() {
      leftPage = true;
    }
    document.addEventListener("visibilitychange", markLeft);
    window.addEventListener("pagehide", markLeft);

    window.setTimeout(function () {
      document.removeEventListener("visibilitychange", markLeft);
      window.removeEventListener("pagehide", markLeft);
      if (!leftPage && !document.hidden && fallback) {
        window.location.href = fallback;
      }
    }, 1200);

    window.location.href = scheme;
  });

  document.addEventListener("click", async function (event) {
    var button = event.target.closest ? event.target.closest("[data-copy]") : null;
    if (!button) return;

    var value = button.getAttribute("data-copy") || "";
    var label = button.getAttribute("data-copy-label") || "内容";
    var succeeded = await copyText(value);
    showToast(succeeded ? "已复制" + label : "复制没有成功，请手动选择文字复制");
  });

  /* 如果图标路径写错或图片加载失败，就退回显示 type 字母 */
  document.addEventListener(
    "error",
    function (event) {
      var image = event.target;
      if (!image || !image.classList || !image.classList.contains("contact-logo")) return;
      var container = image.parentNode;
      if (!container) return;

      var fallback = document.createElement("span");
      fallback.className = "contact-type-fallback";
      fallback.textContent = image.getAttribute("data-fallback") || "";
      container.replaceChild(fallback, image);
    },
    true
  );

  /* ==========================================================
     3. 主题切换
     ========================================================== */

  var themeToggle = $("#theme-toggle");
  var themeColorMeta = $('meta[name="theme-color"]');

  function applyTheme(theme, persist) {
    var nextTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;

    if (themeToggle) {
      var nextLabel = nextTheme === "dark" ? "切换到浅色模式" : "切换到深色模式";
      themeToggle.setAttribute("aria-label", nextLabel);
      themeToggle.setAttribute("title", nextLabel);
    }

    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", nextTheme === "dark" ? "#10120d" : "#f4f1e7");
    }

    if (persist) {
      try {
        window.localStorage.setItem("site-theme", nextTheme);
      } catch (error) {
        /* 忽略存储失败 */
      }
    }
  }

  if (themeToggle) {
    applyTheme(document.documentElement.dataset.theme || "light", false);

    themeToggle.addEventListener("click", function () {
      var nextTheme =
        document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(nextTheme, true);
      showToast(nextTheme === "dark" ? "已切换到深色模式" : "已切换到浅色模式");
    });
  }

  if (window.matchMedia) {
    var colorSchemeMedia = window.matchMedia("(prefers-color-scheme: dark)");
    var handleSystemThemeChange = function (event) {
      var hasSavedChoice = false;
      var hasQueryChoice = false;

      try {
        hasSavedChoice = Boolean(window.localStorage.getItem("site-theme"));
      } catch (error) {
        hasSavedChoice = false;
      }

      try {
        var queryTheme = new URLSearchParams(window.location.search).get("theme");
        hasQueryChoice = queryTheme === "dark" || queryTheme === "light";
      } catch (error) {
        hasQueryChoice = false;
      }

      if (!hasSavedChoice && !hasQueryChoice) {
        applyTheme(event.matches ? "dark" : "light", false);
      }
    };

    if (colorSchemeMedia.addEventListener) {
      colorSchemeMedia.addEventListener("change", handleSystemThemeChange);
    }
  }

  /* ==========================================================
     4. 移动端导航
     ========================================================== */

  var siteHeader = $("#site-header");
  var menuToggle = $("#menu-toggle");
  var primaryNav = $("#primary-nav");

  function setNavOpen(isOpen) {
    if (!siteHeader || !menuToggle) return;
    siteHeader.classList.toggle("nav-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "关闭导航菜单" : "打开导航菜单");
  }

  if (menuToggle && siteHeader && primaryNav) {
    menuToggle.addEventListener("click", function () {
      setNavOpen(!siteHeader.classList.contains("nav-open"));
    });

    primaryNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setNavOpen(false);
    });

    document.addEventListener("click", function (event) {
      if (!siteHeader.classList.contains("nav-open")) return;
      if (!siteHeader.contains(event.target)) setNavOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && siteHeader.classList.contains("nav-open")) {
        setNavOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900 && siteHeader.classList.contains("nav-open")) {
        setNavOpen(false);
      }
    });
  }

  /* ==========================================================
     5. 滚动进度与导航栏状态
     ========================================================== */

  var progressBar = $("#scroll-progress-bar");
  var scrollTicking = false;

  function updateScrollState() {
    var documentElement = document.documentElement;
    var maxScroll = documentElement.scrollHeight - window.innerHeight;
    var ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;

    if (progressBar) progressBar.style.transform = "scaleX(" + ratio + ")";
    if (siteHeader) siteHeader.classList.toggle("is-scrolled", window.scrollY > 8);

    scrollTicking = false;
  }

  function requestScrollUpdate() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateScrollState);
  }

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate);
  window.addEventListener("load", requestScrollUpdate);
  window.requestAnimationFrame(updateScrollState);

  /* ==========================================================
     6. 滚动出现动画
     ========================================================== */

  var revealNodes = $$(".reveal");

  function showAllReveals() {
    revealNodes.forEach(function (node) {
      node.classList.add("is-visible");
    });
  }

  if (
    prefersReducedMotion ||
    !("IntersectionObserver" in window) ||
    !revealNodes.length
  ) {
    showAllReveals();
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -6% 0px",
        threshold: 0.06,
      }
    );

    revealNodes.forEach(function (node) {
      revealObserver.observe(node);
    });
  }

  /* ==========================================================
     7. 开场白生成器
     ========================================================== */

  var openerForm = $("#opener-form");
  var openerOutput = $("#opener-output");
  var openerText = $("#opener-text");
  var copyOpener = $("#copy-opener");
  var guestNameInput = $("#guest-name");
  var currentOpener = "";

  function formatTopicList(topics) {
    if (topics.length === 1) return topics[0];
    if (topics.length === 2) return topics[0] + "和" + topics[1];
    return topics.slice(0, -1).join("、") + "和" + topics[topics.length - 1];
  }

  function generateOpener(guestName, topics) {
    var list = formatTopicList(topics);
    var templates = [
      "嗨，" +
        config.name +
        "！我是" +
        guestName +
        "，在网站上看到你的主页。我也对" +
        list +
        "感兴趣，想来认识一下，有空一起聊聊呀。",
      "你好呀，" +
        config.name +
        "～我是" +
        guestName +
        "。看到你也喜欢" +
        list +
        "，感觉我们可能会聊得来，所以来打个招呼！",
      config.name +
        "，你好！我是" +
        guestName +
        "。逛到你的小站，发现「" +
        list +
        "」也是我会感兴趣的东西，想和你交个朋友～",
    ];

    return templates[Math.floor(Math.random() * templates.length)];
  }

  if (openerForm && openerOutput && openerText) {
    openerForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var guestName = guestNameInput ? guestNameInput.value.trim() : "";
      if (!guestName) guestName = opener.defaultGuestName || "一个新朋友";
      guestName = guestName.replace(/\s+/g, " ").slice(0, 24);

      var selectedTopics = $$('input[name="opener-topic"]:checked').map(function (input) {
        return input.value;
      });

      if (!selectedTopics.length) {
        selectedTopics = [opener.fallbackTopic || "随便聊聊"];
      }

      var text = generateOpener(guestName, selectedTopics);
      currentOpener = text;

      openerOutput.hidden = false;
      openerText.textContent = text;

      if (copyOpener) copyOpener.focus({ preventScroll: true });
    });
  }

  if (copyOpener) {
    copyOpener.addEventListener("click", async function () {
      if (!currentOpener) return;
      var succeeded = await copyText(currentOpener);
      showToast(succeeded ? "开场白已复制，去打个招呼吧" : "复制没有成功，请手动选择文字复制");
    });
  }
})();

/* ============================================================
   背景音乐
   ============================================================ */
(function () {
  "use strict";

  var config = window.SITE_CONFIG || {};
  var music = config.music || {};
  var btn = document.getElementById("music-toggle");
  var audio = document.getElementById("bgm");

  if (!btn || !audio) return;

  if (!music.src) {
    btn.hidden = true;
    return;
  }

  var STORE_KEY = "site-music";
  var saved = null;
  try {
    saved = window.localStorage.getItem(STORE_KEY);
  } catch (e) {
    saved = null;
  }

  audio.src = music.src;
  audio.loop = music.loop !== false;
  audio.volume =
    typeof music.volume === "number" ? Math.min(1, Math.max(0, music.volume)) : 0.35;

  function setUI(on) {
    btn.classList.toggle("is-playing", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    btn.setAttribute("aria-label", on ? "暂停背景音乐" : "播放背景音乐");
    btn.title = on ? "暂停背景音乐" : "播放背景音乐";
  }

  function remember(on) {
    try {
      window.localStorage.setItem(STORE_KEY, on ? "on" : "off");
    } catch (e) {}
  }

  setUI(false);

  /* 音频加载失败（文件没上传 / 路径写错）就把按钮藏掉，别让用户点了没反应 */
  audio.addEventListener("error", function () {
    btn.hidden = true;
  });

  var handled = false;

  function start() {
    if (handled) return;
    handled = true;
    var played = audio.play();
    if (played && played.then) {
      played
        .then(function () {
          setUI(true);
          remember(true);
        })
        .catch(function () {
          setUI(false);
        });
    }
  }

  btn.addEventListener("click", function () {
    handled = true;
    if (audio.paused) {
      var played = audio.play();
      if (played && played.then) {
        played
          .then(function () {
            setUI(true);
            remember(true);
          })
          .catch(function () {
            setUI(false);
          });
      }
    } else {
      audio.pause();
      setUI(false);
      remember(false);
    }
  });

  audio.addEventListener("play", function () {
    setUI(true);
  });

  audio.addEventListener("pause", function () {
    setUI(false);
  });

  /* 上次主动关掉过，就不再自动响 */
  var shouldAutoStart =
    music.startOnFirstInteraction !== false && saved !== "off";

  if (shouldAutoStart) {
    ["pointerdown", "keydown", "touchstart"].forEach(function (type) {
      window.addEventListener(type, start, { once: true, passive: true });
    });
  }
})();
