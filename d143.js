/* d143.js — الهيدر: المكبّر في أول خانة البحث من اليمين، وزرار الرجوع يرجّع للرئيسية جو التطبيق وميتشالش من الرئيسية */
(function () {
  var st = document.createElement("style");
  st.id = "bo-hdr-fix";
  st.textContent = ".top form.gs button{order:-1}" +
    ".top form.gs{flex-direction:row}" +
    ".top form.gs input{padding-right:6px}";
  (document.head || document.documentElement).appendChild(st);

  function hideBack() {
    var b = document.querySelector('.top button.hb[data-bo-back]');
    if (!b) return;
    var h = location.hash || "#/";
    b.style.display = (h === "#/" || h === "#") ? "none" : "";
  }

  function fixBack() {
    var b = document.querySelector(".top button.hb");
    if (!b || b.getAttribute("data-bo-back")) { hideBack(); return; }
    var nb = b.cloneNode(true);
    nb.setAttribute("data-bo-back", "1");
    nb.setAttribute("aria-label", "رجوع للرئيسية");
    nb.setAttribute("title", "رجوع للرئيسية");
    b.parentNode.replaceChild(nb, b);
    nb.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var h = location.hash || "#/";
      if (h === "#/" || h === "#") return;
      location.hash = "#/";
    }, true);
    hideBack();
  }

  window.addEventListener("load", fixBack);
  window.addEventListener("hashchange", fixBack);
  setTimeout(fixBack, 300);
  setTimeout(fixBack, 1200);
})();
