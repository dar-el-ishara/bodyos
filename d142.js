/* d142.js — أيقونة الإعدادات: ترس بدل شكل الشمس (الشمس كانت بتتلخبط مع زرار الوضع الليلي) */
(function () {
  var GEAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1.08-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1.08 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>';
  function fix() {
    var a = document.querySelector(".top a.gear");
    if (!a || a.getAttribute("data-bo-gear")) return;
    a.setAttribute("data-bo-gear", "1");
    a.setAttribute("aria-label", "الإعدادات");
    a.setAttribute("title", "الإعدادات");
    var ico = a.querySelector(".ico");
    if (ico) ico.innerHTML = GEAR; else a.innerHTML = '<span class="ico">' + GEAR + "</span>";
  }
  fix();
  window.addEventListener("load", fix);
  window.addEventListener("hashchange", fix);
  setTimeout(fix, 300);
  setTimeout(fix, 1200);
  try {
    new MutationObserver(fix).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
})();
document.write('<script src="d143.js"><\/script>');
