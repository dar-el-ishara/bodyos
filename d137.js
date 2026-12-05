/* d137.js — شاشة التعريف الأولى + زر «ما هذا التطبيق؟» */
window.APP_INTRO = {
  brand: "Body OS",
  title: "نظام الجسم",
  paragraph: "كتالوج وفيديوهات وتمارين: تبحث عن التمرين، تشاهد الفيديو، وتطبّق.",
  points: [
    "{count} درسًا في اللياقة والأداء، مرتبة في مسارات",
    "فيديوهات وتمارين مشروحة خطوة بخطوة",
    "متابعة يومية للحمل والتقدم"
  ],
  cta: "ابدأ"
};

(function () {
  var KEY = "bo_intro_seen_v1";
  var ICONS = [
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H19v16H6.5A2.5 2.5 0 0 1 4 17.5z"/><path d="M8.5 4v16"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M10.2 8.6l5.6 3.4-5.6 3.4z"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4v16h16"/><path d="M8.5 16.5v-4.5"/><path d="M13 16.5V8.5"/><path d="M17.5 16.5v-2.5"/></svg>'
  ];

  function arNum(n) {
    return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".charAt(+d); });
  }

  function lessonCount() {
    try {
      if (window.LS && typeof window.LS === "object") return Object.keys(window.LS).length;
      if (window.LESSONS && window.LESSONS.length) return window.LESSONS.length;
    } catch (e) {}
    return 0;
  }

  function fillPoints() {
    var I = window.APP_INTRO || {};
    var n = lessonCount();
    return (I.points || []).map(function (t) {
      if (t.indexOf("{count}") < 0) return t;
      if (n > 0) return t.replace("{count}", arNum(n));
      return t.replace("{count} ", "").replace("درسًا", "دروس");
    });
  }

  function injectCss() {
    if (document.getElementById("boIntroCss")) return;
    var s = document.createElement("style");
    s.id = "boIntroCss";
    s.textContent = [
      ".bo-intro{position:fixed;inset:0;z-index:200;background:var(--bg,#f6f1e7);display:flex;align-items:center;justify-content:center;padding:24px 20px;overflow:auto}",
      ".bo-intro-in{width:100%;max-width:420px;margin:auto}",
      ".bo-intro-brand{font-size:14px;line-height:1.4;color:var(--mu,#8a8375);margin:0 0 4px}",
      ".bo-intro h2{margin:0 0 12px;font-size:30px;line-height:1.3;font-weight:800;color:#c8102e}",
      ".bo-intro p{margin:0 0 18px;font-size:16px;line-height:1.85;color:var(--tx,#221f1a)}",
      ".bo-intro ul{list-style:none;margin:0 0 22px;padding:0}",
      ".bo-intro li{display:flex;gap:10px;align-items:flex-start;padding:13px 0;border-top:1px solid var(--bd,#e6ddca);font-size:15px;line-height:1.7;color:var(--tx,#221f1a)}",
      ".bo-intro li:last-child{border-bottom:1px solid var(--bd,#e6ddca)}",
      ".bo-intro li svg{width:22px;height:22px;flex:none;margin-top:3px;color:#c8102e}",
      ".bo-intro button{width:100%;min-height:52px;border:0;border-radius:14px;background:#c8102e;color:#fff;font-family:inherit;font-size:18px;font-weight:700;cursor:pointer}",
      "#boIntroBtn{margin-top:12px}"
    ].join("");
    document.head.appendChild(s);
  }

  function build() {
    injectCss();
    var old = document.getElementById("boIntro");
    if (old) old.remove();
    var I = window.APP_INTRO || {};
    var box = document.createElement("div");
    box.id = "boIntro";
    box.className = "bo-intro";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.innerHTML =
      '<div class="bo-intro-in">' +
      '<div class="bo-intro-brand">' + (I.brand || "") + "</div>" +
      "<h2>" + (I.title || "") + "</h2>" +
      "<p>" + (I.paragraph || "") + "</p>" +
      "<ul>" + fillPoints().map(function (t, i) {
        return "<li>" + (ICONS[i] || ICONS[0]) + "<span>" + t + "</span></li>";
      }).join("") + "</ul>" +
      '<button type="button" id="boIntroGo">' + (I.cta || "ابدأ") + "</button>" +
      "</div>";
    document.body.appendChild(box);
    document.getElementById("boIntroGo").addEventListener("click", function () {
      try { localStorage.setItem(KEY, "1"); } catch (e) {}
      box.remove();
      if (!location.hash || location.hash === "#" || location.hash === "#/") return;
      location.hash = "#/";
    });
  }

  window.boShowIntro = build;

  function addSettingsBtn() {
    if (!/^#\/settings/.test(location.hash)) return;
    if (document.getElementById("boIntroBtn")) return;
    var app = document.getElementById("app");
    if (!app) return;
    var hs = app.querySelectorAll("h3");
    for (var i = 0; i < hs.length; i++) {
      if (hs[i].textContent.indexOf("Body OS") >= 0) {
        var b = document.createElement("button");
        b.type = "button";
        b.id = "boIntroBtn";
        b.className = "btn ghost";
        b.textContent = "ما هذا التطبيق؟";
        b.addEventListener("click", build);
        hs[i].parentNode.appendChild(b);
        return;
      }
    }
  }

  function watch() {
    var app = document.getElementById("app");
    if (!app) return;
    new MutationObserver(function () { addSettingsBtn(); }).observe(app, { childList: true, subtree: true });
    addSettingsBtn();
  }

  function firstRun() {
    var seen = null;
    try { seen = localStorage.getItem(KEY); } catch (e) {}
    if (!seen) build();
  }

  window.addEventListener("load", function () {
    watch();
    addSettingsBtn();
    setTimeout(firstRun, 60);
  });
})();

document.write('<script src="d138.js"><\/script>');
