/* d140.js — باليت الوضع الغامق من نفس توكنز النظام (كريمي/كربوني/أحمر/برتقالي) */
(function () {
  var css = [
    'html[data-theme=dark]{--bg:#1f2328;--card:#262b31;--card2:#2e343b;--tx:#f6f1e7;--mu:#c9c2b4;--bd:#3d434b;--w:#2e343b;--ac:#ef4a5e;--ac2:#f2a43a;--bad:#f0716f;--ok:#e08a4a}',
    'html[data-theme=dark] body{background:#1f2328!important;color:#f6f1e7!important}',
    'html[data-theme=dark] main{background:transparent!important}',
    'html[data-theme=dark] .card,html[data-theme=dark] .tile,html[data-theme=dark] .hero,html[data-theme=dark] .refs li,html[data-theme=dark] .box{background:#262b31!important;border-color:#3d434b!important}',
    'html[data-theme=dark] .top{background:#171a1e!important}',
    'html[data-theme=dark] nav.tab{background:#171a1e!important;border-color:#3d434b!important}',
    'html[data-theme=dark] h2{color:#ef4a5e!important}',
    'html[data-theme=dark] h4{color:#f6f1e7!important}',
    'html[data-theme=dark] h3,html[data-theme=dark] .tile b,html[data-theme=dark] .lesson h3{color:#f6f1e7!important}',
    'html[data-theme=dark] .tile span,html[data-theme=dark] small,html[data-theme=dark] .mu{color:#c9c2b4!important}',
    'html[data-theme=dark] .chip,html[data-theme=dark] .streak,html[data-theme=dark] .top .gs button{background:#2e343b!important;color:#f6f1e7!important;border-color:#3d434b!important}',
    'html[data-theme=dark] .top .gs input{background:#262b31!important;color:#f6f1e7!important;border-color:#3d434b!important}',
    'html[data-theme=dark] .refs li{border-right-color:#f2a43a!important}'
  ].join("\n");
  var st = document.createElement("style");
  st.id = "bo-dark-tokens";
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
})();
