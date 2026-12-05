/* d139.js — صفر واقف لوحده يتكتب «صفر»، وأي رقم عربي-هندي أقل من ١٨px يترفع لـ١٨، وتوحيد الألوان على نظام التصميم */
(function () {
  var AR = /[\u0660-\u0669]/;
  var ZERO = /(^|[\s،:.·()\[\]|])\u0660(?=$|[\s،:.·()\[\]|])/g;

  var MAP_LIGHT = {
    "rgb(91, 99, 107)": "var(--mu)",
    "rgb(239, 230, 210)": "var(--bg)",
    "rgb(255, 255, 255)": "var(--card)",
    "rgb(34, 34, 34)": "var(--tx)"
  };
  var MAP_DARK = {
    "rgb(200, 16, 46)": "var(--ac)",
    "rgb(255, 255, 255)": "var(--tx)",
    "rgb(91, 99, 107)": "var(--mu)",
    "rgb(31, 35, 40)": "var(--tx)",
    "rgb(246, 241, 231)": "var(--bg)",
    "rgb(217, 119, 6)": "var(--ac2)"
  };

  function fixNode(t) {
    if (!t || t.nodeType !== 3) return;
    var v = t.data;
    if (!v || !AR.test(v)) return;
    var nv = v.replace(ZERO, function (m, a) { return a + "\u0635\u0641\u0631"; });
    if (nv !== v) t.data = nv;
    var p = t.parentElement;
    if (!p || p.hasAttribute("data-bo-fs")) return;
    var fs = parseFloat(getComputedStyle(p).fontSize);
    if (fs < 18) {
      p.setAttribute("data-bo-fs", "1");
      p.style.fontSize = "18px";
    }
  }

  function hideLatin(root) {
    var app = root || document.getElementById("app");
    if (!app) return;
    var sm = app.querySelectorAll("small");
    for (var i = 0; i < sm.length; i++) {
      var e = sm[i];
      if (e.getAttribute("data-bo-en")) continue;
      var t = (e.textContent || "").trim();
      if (!t || t.length > 40) continue;
      if (/[\u0600-\u06FF]/.test(t)) continue;
      if (!/[A-Za-z]{3,}/.test(t)) continue;
      if (t === "Body OS") continue;
      e.setAttribute("data-bo-en", "1");
      e.style.display = "none";
    }
  }

  function fixPalette(root) {
    var app = root || document.getElementById("app");
    if (!app) return;
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    var M = dark ? MAP_DARK : MAP_LIGHT;
    var all = app.querySelectorAll("*");
    for (var i = 0; i < all.length; i++) {
      var e = all[i];
      var cs = getComputedStyle(e);
      var c = cs.color;
      var v = M[c];
      if (v && e.style.color !== v) e.style.color = v;
      if (!dark) {
        var bg = cs.backgroundColor;
        var vb = M[bg];
        if (vb && bg !== "rgba(0, 0, 0, 0)" && e.style.backgroundColor !== vb) e.style.backgroundColor = vb;
      }
    }
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { fixNode(root); return; }
    if (root.nodeType !== 1) return;
    var tag = root.tagName;
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA" || tag === "INPUT") return;
    if (root.hasAttribute && root.hasAttribute("data-bo-fs")) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), list = [], n;
    while ((n = w.nextNode())) list.push(n);
    for (var i = 0; i < list.length; i++) fixNode(list[i]);
  }


  function fixHeads() {
    var app = document.getElementById("app");
    if (!app) return;
    var hs = app.querySelectorAll("h4,h5");
    for (var i = 0; i < hs.length; i++) {
      var e = hs[i];
      if (e.getAttribute("data-bo-hd")) continue;
      if (getComputedStyle(e).color !== "rgb(217, 119, 6)") continue;
      e.setAttribute("data-bo-hd", "1");
      e.style.color = "var(--tx)";
      e.style.fontWeight = "700";
    }
  }

  function pass() {
    hideLatin();
    walk(document.getElementById("app") || document.body);
    fixPalette();
    fixHeads();
  }

  var tmr = null;
  function later() {
    if (tmr) clearTimeout(tmr);
    tmr = setTimeout(function () { tmr = null; fixPalette(); fixHeads(); }, 400);
  }

  window.addEventListener("load", function () {
    pass();
    later();
    var app = document.getElementById("app");
    if (!app) return;
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) {
        var m = ms[i];
        for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
      }
      hideLatin();
    }).observe(app, { childList: true, subtree: true });
    new MutationObserver(function () { later(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    window.addEventListener("hashchange", later);
  });
})();
document.write('<script src="data/tracks438.js"><\/script>');
