/* d138.js — عزل الأكواد المركّبة في سياق RTL: خطط ٤-٣-٣، نتائج ٢-١، تواريخ ونطاقات بشرطة أو نقطة، ونسب لاتينية ٪٨٣ */
(function () {
  var AR = "\u0660-\u0669";
  var NUM = "(?:[" + AR + "]|[0-9])";
  var RES = [
    new RegExp(NUM + "+(?:\\s*-\\s*" + NUM + "+)+", "g"),          // خطط ونتائج ونطاقات: ٤-٣-٣، ٢-١، ٩٥-١٠٠
    new RegExp(NUM + "+(?:[.\\u060C](?:" + NUM + "+))+", "g"),      // تواريخ بنقطة: ٢٠٢٦.١٢.٠٥
    new RegExp("\\u066A\\s*[0-9]+(?:[.,][0-9]+)?", "g")        // نسبة لاتينية: ٪83
  ];

  window.BO_BIDI_FIXED = 0;

  function matchAt(v) {
    var hits = [], i, m;
    for (i = 0; i < RES.length; i++) {
      RES[i].lastIndex = 0;
      while ((m = RES[i].exec(v))) hits.push({ s: m.index, e: m.index + m[0].length, t: m[0] });
    }
    hits.sort(function (a, b) { return a.s - b.s; });
    var out = [], last = -1;
    for (i = 0; i < hits.length; i++) { if (hits[i].s >= last) { out.push(hits[i]); last = hits[i].e; } }
    return out;
  }

  function fixText(t) {
    if (!t || t.nodeType !== 3) return;
    var p = t.parentNode;
    if (!p || (p.getAttribute && p.getAttribute("data-bo-num"))) return;
    var v = t.data;
    if (!v || v.length < 3) return;
    var hits = matchAt(v);
    if (!hits.length) return;
    var frag = document.createDocumentFragment(), last = 0, i, h, sp;
    for (i = 0; i < hits.length; i++) {
      h = hits[i];
      if (h.s > last) frag.appendChild(document.createTextNode(v.slice(last, h.s)));
      sp = document.createElement("span");
      sp.setAttribute("data-bo-num", "1");
      sp.setAttribute("dir", "ltr");
      sp.style.direction = "ltr";
      sp.style.unicodeBidi = "isolate-override";
      if ((h.t.match(/-/g) || []).length >= 2) { sp.style.fontSize = "22px"; sp.style.fontWeight = "700"; }
      sp.textContent = h.t;
      frag.appendChild(sp);
      last = h.e;
    }
    if (last < v.length) frag.appendChild(document.createTextNode(v.slice(last)));
    p.replaceChild(frag, t);
    window.BO_BIDI_FIXED++;
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { fixText(root); return; }
    if (root.nodeType !== 1) return;
    var tag = root.tagName;
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA" || tag === "INPUT" || tag === "CODE") return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), list = [], n;
    while ((n = w.nextNode())) list.push(n);
    for (var i = 0; i < list.length; i++) fixText(list[i]);
  }

  window.addEventListener("load", function () {
    walk(document.getElementById("app") || document.body);
    var app = document.getElementById("app");
    if (!app) return;
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) {
        var m = ms[i];
        if (m.type === "characterData") { fixText(m.target); continue; }
        for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
      }
    }).observe(app, { childList: true, subtree: true, characterData: true });
  });
})();

document.write('<script src="data/tracks437.js"><\/script>');

document.write('<script src="d139.js"><\/script>');
