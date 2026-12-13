/* أدوات الحساب: إحصائيات وتقدم وإعدادات — كل حاجة معزولة في try/catch عشان لو حصل خطأ ميكسرش الصفحة */
(function () {
  var ORDER = ["progai", "fin", "hist", "arabic", "english", "html", "css", "js", "python"];
  function load(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var num = function (n) { return String(n); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  function stats() {
    var T = window.KH_TRACKS || {};
    var done = load("khatwa-track-done", {}) || {};
    var ans = load("khatwa-q-done", {}) || {};
    var exd = load("khatwa-exam-done", {}) || {};
    var mis = load("khatwa-mistakes", []) || [];
    var xp = +load("khatwa-xp", 0) || 0;
    var streak = (load("khatwa-streak", {}) || {}).n || 0;
    var rows = [], totL = 0, totD = 0;
    ORDER.forEach(function (id) {
      var t = T[id]; if (!t || !t.lessons) return;
      var n = t.lessons.length;
      var d = (done[id] || []).filter(function (i) { return i >= 0 && i < n; }).length;
      var q = 0, pre = id + ":";
      Object.keys(ans).forEach(function (k) { if (k.indexOf(pre) === 0) q++; });
      totL += n; totD += d;
      rows.push({ id: id, title: t.title || id, n: n, d: d, q: q });
    });
    return { rows: rows, totL: totL, totD: totD, xp: xp, level: Math.floor(xp / 100) + 1, streak: streak, questions: Object.keys(ans).length, exams: Object.keys(exd).length, mistakes: mis.length };
  }

  function bar(pct) {
    var p = Math.max(0, Math.min(100, Math.round(pct)));
    return '<div style="height:8px;border-radius:6px;background:#eee7fb;overflow:hidden"><i style="display:block;height:100%;width:' + p + '%;background:linear-gradient(90deg,#8e63d6,#5a3399);border-radius:6px"></i></div>';
  }

  function card(icon, val, label) {
    return '<div style="flex:1 1 44%;min-width:130px;background:#fff;border:1px solid #ece7f7;border-radius:16px;padding:12px 14px;text-align:center">' +
      '<div style="font-size:18px;font-weight:800;color:#5a3399">' + val + '</div>' +
      '<div style="font-size:12px;color:#6b6480;margin-top:2px">' + label + '</div></div>';
  }

  function progressHTML() {
    var s = stats();
    var pct = s.totL ? (100 * s.totD / s.totL) : 0;
    var prog = s.rows.map(function (r) {
      var p = r.n ? (100 * r.d / r.n) : 0;
      return '<div style="margin:10px 0"><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:5px"><b style="font-weight:700">' + esc(r.title) + '</b><span style="color:#6b6480">' + num(r.d) + ' من ' + num(r.n) + ' درس · ' + num(r.q) + ' سؤال</span></div>' + bar(p) + '</div>';
    }).join("");
    return '<div class="kh-card" id="khAccStats" style="margin-bottom:14px">' +
      '<h3 style="margin:0 0 10px;font-size:17px">تقدمي</h3>' +
      '<div style="display:flex;flex-wrap:wrap;gap:10px">' +
      card("star", num(s.xp), "نقطة") + card("trophy", num(s.level), "المستوى") +
      card("flame", num(s.streak), "يوم متتالي") + card("check", num(s.questions), "سؤال محلول") +
      '</div>' +
      '<p style="margin:10px 0 0;font-size:12.5px;color:#6b6480">خلصت ' + num(s.totD) + ' من ' + num(s.totL) + ' درس (' + num(Math.round(pct)) + '%) · ' + num(s.exams) + ' امتحان · ' + num(s.mistakes) + ' في كراسة الأخطاء</p>' +
      '</div>' +
      '<div class="kh-card" id="khAccProg" style="margin-bottom:14px">' +
      '<h3 style="margin:0 0 6px;font-size:17px">تقدمك في المواد</h3>' + prog +
      '</div>';
  }
  window.khProgressHTML = progressHTML;

  function build() {
    var fs = load("khatwa-fontsize", 1) || 1;
    var lang = window.khLang || "ar";
    var fsBtn = function (v, label) {
      var on = Math.abs(fs - v) < 0.01;
      return '<button type="button" data-fs="' + v + '" style="flex:1;padding:9px 0;border-radius:12px;border:1px solid ' + (on ? "#8e63d6" : "#e3dcf3") + ';background:' + (on ? "#f0eafb" : "#fff") + ';font-weight:700;color:#4a3b6b">' + label + '</button>';
    };
    var langBtn = function (v, label) {
      var on = lang === v;
      return '<button type="button" data-lang="' + v + '" style="flex:1;padding:9px 0;border-radius:12px;border:1px solid ' + (on ? "#8e63d6" : "#e3dcf3") + ';background:' + (on ? "#f0eafb" : "#fff") + ';font-weight:700;color:#4a3b6b">' + label + '</button>';
    };
    return '<section class="section" id="khAccTools"><div class="container" style="max-width:640px">' +
      '<div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap">' +
      '<button type="button" data-go="info" class="btn btn-primary btn-small" style="flex:1 1 30%">معلوماتي</button>' +
      '<button type="button" data-go="contact" class="btn btn-light btn-small" style="flex:1 1 30%">تواصل مع المطور</button>' +
      '</div>' +

      '<div class="kh-card" style="margin-bottom:14px">' +
      '<h3 style="margin:0 0 10px;font-size:17px">الإعدادات</h3>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px"><span style="font-size:14px">الوضع الليلي</span><button type="button" id="khAccDark" class="btn btn-light btn-small">تبديل</button></div>' +
      '<div style="margin-bottom:6px;font-size:14px">اللغة</div><div style="display:flex;gap:8px;margin-bottom:12px">' + langBtn("ar", "عربي") + langBtn("en", "English") + langBtn("fr", "Français") + '</div>' +
      '<div style="margin-bottom:6px;font-size:14px">حجم الخط</div><div style="display:flex;gap:8px">' + fsBtn(1, "عادي") + fsBtn(1.08, "كبير") + fsBtn(1.16, "أكبر") + '</div>' +
      '</div>' +
      '<div class="kh-card" id="khAccContact">' +
      '<h3 style="margin:0 0 4px;font-size:17px">تواصل معنا</h3>' +
      '<p style="margin:0 0 10px;font-size:12.5px;color:#6b6480">عندك سؤال أو مشكلة في درس؟ تواصل معنا على واتساب أو ابعت إيميل.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px">' +
      '<a class="btn btn-small" href="mailto:9ahmed012@gmail.com" target="_blank" rel="noopener" style="flex:1 1 44%;background:#25d366;color:#fff;font-weight:800">البريد الإلكتروني</a>' +
      '<a class="btn btn-light btn-small" href="mailto:9ahmed012@gmail.com" style="flex:1 1 44%">الإيميل</a>' +
      '</div>' +
      '</div></div></section>';

  }

  function applyFont(v) {
    try {
      save("khatwa-fontsize", v);
      var m = document.getElementById("appMain");
      if (m) m.style.zoom = v === 1 ? "" : String(v);
    } catch (e) {}
  }

  function mount() {
    try {
      var host = document.querySelector("#view-account .container.kh-acc");
      if (!host) return;
      var old = document.getElementById("khAccTools");
      if (old) old.remove();
      var sec = document.createElement("div");
      sec.innerHTML = build();
      var node = sec.firstChild;
      host.parentNode.insertBefore(node, host.nextSibling);
      node.querySelectorAll("[data-go]").forEach(function (b) {
        b.onclick = function () {
          var map = { info: "#khMember", contact: "#khAccContact" };
          var el = null;
          if (b.dataset.go === "info") {
            var m = document.getElementById("khMember");
            el = (m && m.offsetParent !== null) ? m : document.getElementById("khGuest");
          } else { el = document.querySelector(map[b.dataset.go]); }
          if (el && el.scrollIntoView) el.scrollIntoView({ block: "start", behavior: "smooth" });
        };
      });
      var dark = node.querySelector("#khAccDark");
      if (dark) dark.onclick = function () { var t = document.getElementById("themeToggle"); if (t) t.click(); };
      node.querySelectorAll("[data-lang]").forEach(function (b) {
        b.onclick = function () { try { window.setKhLang && window.setKhLang(b.dataset.lang); } catch (e) {} setTimeout(mount, 120); };
      });
      node.querySelectorAll("[data-fs]").forEach(function (b) {
        b.onclick = function () { applyFont(parseFloat(b.dataset.fs)); setTimeout(mount, 60); };
      });
      applyFont(load("khatwa-fontsize", 1) || 1);
    } catch (e) {}
  }

  function setViewFlag() {
    try {
      var v = document.querySelector(".spa-view:not([hidden])");
      document.documentElement.classList.toggle("kh-acc-view", !!v && v.id === "view-account");
    } catch (e) {}
  }

  document.addEventListener("DOMContentLoaded", function () {
    setTimeout(mount, 400);
    setViewFlag();
    setInterval(setViewFlag, 700);
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('[data-view="account"],a[href="#account"]');
      if (a) setTimeout(mount, 350);
    }, true);
    window.addEventListener("hashchange", function () { if (location.hash === "#account") setTimeout(mount, 300); });
  });
})();
