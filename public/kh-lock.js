/* قفل قسم البرمجة — الموقع على منهج الوزارة بس */
(function () {
  var BLOCK = { html: 1, js: 1, python: 1, css: 1 };
  var NOTE = "قسم البرمجة متوقف حاليًا. الموقع على منهج الوزارة.";

  function hideLinks() {
    var sel = '[data-view="programming"], a[href="#programming"], a[href="#track/html"], a[href="#track/js"], a[href="#track/python"], a[href="#track/css"], [data-kh-noprog]';
    try { document.querySelectorAll(sel).forEach(function (el) { el.style.display = "none"; el.setAttribute("aria-hidden", "true"); }); } catch (e) {}
  }

  function strip() {
    var T = window.KH_TRACKS;
    if (T) { for (var k in BLOCK) { if (T[k]) { try { delete T[k]; } catch (e) { T[k] = undefined; } } } }
    var G = window.KH_GROUPS;
    if (G && G.prog) { try { delete G.prog; } catch (e) { G.prog = null; } }
    var V = window.KH_VIDEOS;
    if (V) { for (var k2 in BLOCK) { if (V[k2]) { try { delete V[k2]; } catch (e) {} } } }
    window.KH_LANG_OPTIONS = [];
    hideLinks();
  }

  function blocked(h) {
    h = String(h || "");
    if (h === "#programming") return true;
    var m = h.match(/^#(?:track|lesson|exam|subject|unit)\/([a-z]+)/i);
    return !!(m && BLOCK[m[1].toLowerCase()]);
  }

  function toast(msg) {
    try {
      if (window.khToast) return window.khToast(msg);
      var d = document.createElement("div");
      d.textContent = msg;
      d.style.cssText = "position:fixed;inset-inline:16px;bottom:24px;z-index:100002;background:#3d2a73;color:#fff;padding:12px 16px;border-radius:14px;font:600 14px system-ui,sans-serif;text-align:center;box-shadow:0 10px 30px #0003";
      document.body.appendChild(d);
      setTimeout(function () { d.remove(); }, 3200);
    } catch (e) {}
  }

  function guard() {
    if (!blocked(location.hash)) return;
    try { history.replaceState(null, "", location.pathname + "#curriculum"); } catch (e) { try { location.hash = "#curriculum"; } catch (e2) {} }
    try { if (window.navigateKhatwa) window.navigateKhatwa("curriculum"); } catch (e) {}
    toast(NOTE);
  }

  // الموقع عربي بس: نشيل مبدّل اللغة (AR/EN/FR) من كل مكان
  try {
    var st = document.createElement("style");
    st.textContent = ".kh-lg{display:none!important}";
    document.head.appendChild(st);
  } catch (e) {}
  try { if (window.setKhLang) window.setKhLang("ar"); else { try { localStorage.setItem("kh-lang", "ar"); } catch (e2) {} } } catch (e) {}

  strip();
  document.addEventListener("DOMContentLoaded", function () { strip(); setTimeout(guard, 60); });
  window.addEventListener("load", function () { strip(); setTimeout(guard, 60); });
  window.addEventListener("hashchange", function () { setTimeout(guard, 30); });
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    if (blocked(a.getAttribute("href"))) { e.preventDefault(); e.stopPropagation(); guard(); }
  }, true);
  window.KH_PROG_LOCKED = true;
})();
