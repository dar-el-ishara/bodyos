/* d138.js — عزل الأرقام المركّبة في سياق RTL (خطة ١٠-٥-١٠، نطاق ٩٥-١٠٠٪، تاريخ ١٩٧٩/١٩٨٠، زمن ١٧:٣٠) */
(function () {
  var LRI = "\u2066", PDI = "\u2069";
  var AR = "\u0660-\u0669";
  var RE = new RegExp("(?:[" + AR + "]|[0-9])+(?:\\s*[-\u2013\u2014/:\u00d7x]\\s*(?:[" + AR + "]|[0-9])+)+", "g");
  window.BO_BIDI_FIXED = 0;

  function wrap(m) { return LRI + m + PDI; }

  function fixNode(t) {
    var v = t.data;
    if (!v || v.indexOf(LRI) >= 0) return;
    RE.lastIndex = 0;
    if (!RE.test(v)) return;
    RE.lastIndex = 0;
    var nv = v.replace(RE, wrap);
    if (nv !== v) { t.data = nv; window.BO_BIDI_FIXED++; }
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { fixNode(root); return; }
    if (root.nodeType !== 1) return;
    var tag = root.tagName;
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA" || tag === "INPUT" || tag === "CODE") return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var list = [], n;
    while ((n = w.nextNode())) list.push(n);
    for (var i = 0; i < list.length; i++) fixNode(list[i]);
  }

  var pending = null;
  function schedule() {
    if (pending) return;
    pending = requestAnimationFrame(function () { pending = null; walk(document.getElementById("app") || document.body); });
  }

  window.addEventListener("load", function () {
    walk(document.body);
    var app = document.getElementById("app");
    if (app) {
      new MutationObserver(function (ms) {
        for (var i = 0; i < ms.length; i++) {
          var m = ms[i];
          if (m.type === "characterData") { if (m.target && m.target.data && m.target.data.indexOf(LRI) < 0) { fixNode(m.target); } continue; }
          for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
        }
        schedule();
      }).observe(app, { childList: true, subtree: true, characterData: true });
    }
    schedule();
  });
})();
