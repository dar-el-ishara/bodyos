/* d139.js — صفر واقف لوحده يتكتب «صفر»، وأي رقم عربي-هندي أقل من ١٨px يترفع لـ١٨ */
(function () {
  var AR = /[\u0660-\u0669]/;
  var ZERO = /(^|[\s،:.·()\[\]|])\u0660(?=$|[\s،:.·()\[\]|])/g;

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

  window.addEventListener("load", function () {
    hideLatin();
    walk(document.getElementById("app") || document.body);
    var app = document.getElementById("app");
    if (!app) return;
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) {
        var m = ms[i];
        for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
        hideLatin();
      }
    }).observe(app, { childList: true, subtree: true });
  });
})();
