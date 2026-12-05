/* d141.js — إزالة الوضع الليلي نهائيًا: التطبيق فاتح بس */
(function () {
  function strip() {
    try {
      var d = document.documentElement;
      if (d.getAttribute("data-theme") !== "light") d.setAttribute("data-theme", "light");
      var st = document.getElementById("bo-dark-tokens");
      if (st && st.parentNode) st.parentNode.removeChild(st);
      var sel = document.getElementById("th");
      if (sel) {
        var lab = sel.closest("label") || sel.parentNode;
        if (lab && lab.parentNode) lab.parentNode.removeChild(lab);
      }
      var all = document.querySelectorAll('[data-bo-dark-toggle]');
      for (var i = 0; i < all.length; i++) if (all[i].parentNode) all[i].parentNode.removeChild(all[i]);
    } catch (e) {}
  }
  strip();
  window.addEventListener("load", strip);
  window.addEventListener("hashchange", strip);
  setTimeout(strip, 400);
  setTimeout(strip, 1500);
  try {
    new MutationObserver(strip).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  } catch (e) {}
  var mo = new MutationObserver(function () { strip(); });
  window.addEventListener("load", function () {
    var app = document.getElementById("app");
    if (app) mo.observe(app, { childList: true, subtree: true });
  });
})();
document.write('<script src="d142.js"><\/script>');
