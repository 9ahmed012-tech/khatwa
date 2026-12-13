/* خطوة: التنزيل للأوفلاين — الطالب يختار الصف والمواد والفيديوهات، والحجم بيظهر قبل التنزيل.
   الكارت بيظهر في فوتر الموقع، وجوه شاشة تانية إعدادي، وفي الصفحة الرئيسية لو فيه نسخة أحدث. */
(function () {
  if (!("serviceWorker" in navigator) || !("caches" in window)) return;
  var st = { urls: [], gz: 0, raw: 0, have: 0, total: 0, bytes: 0, busy: false, failed: 0, build: "", cached: "", date: 0, wasUpdate: false, groups: {}, pendingKeys: [], grade: "bac", confirmKey: null };
  try { st.cached = localStorage.getItem("kh-off-build") || ""; } catch (e) {}
  try { st.date = parseInt(localStorage.getItem("kh-off-date") || "0", 10) || 0; } catch (e) {}
  try { st.grade = localStorage.getItem("kh-off-grade") || "bac"; } catch (e) {}

  var SUBJ = {
    bac: [["bac:hist", "التاريخ"], ["bac:arabic", "اللغة العربية"], ["bac:english", "الإنجليزية"], ["bac:fin", "المالية"], ["bac:progai", "البرمجة"]],
    prep2: [["prep2:social", "الدراسات الاجتماعية"], ["prep2:math", "الرياضيات"], ["prep2:arabic", "اللغة العربية"], ["prep2:science", "العلوم"]]
  };
  var VIDKEY = { "bac:hist": "vid:hist", "bac:arabic": "vid:arabic", "bac:english": "vid:english", "bac:fin": "vid:fin", "bac:progai": "vid:progai", "prep2:social": "vid:prep2" };

  function el(tag, cls) { var d = document.createElement(tag); if (cls) d.className = cls; return d; }
  function mb(n) { var v = n / 1048576; return (v > 0 && v < 0.1 ? v.toFixed(2) : v.toFixed(1)).replace(".", ","); }
  function szText(n) { if (!n) return "0"; return n < 1048576 ? Math.round(n / 1024) + " كيلو" : mb(n) + " ميجا"; }
  function dateText(ts) {
    if (!ts) return "";
    var d = new Date(ts);
    var mo = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
    return d.getDate() + " " + mo[d.getMonth()] + " " + d.getFullYear();
  }
  function toast(msg) {
    var d = el("div", "khOffToast");
    d.textContent = msg;
    document.body.appendChild(d);
    setTimeout(function () { if (d.parentNode) d.remove(); }, 6000);
  }
  function installed() { try { return JSON.parse(localStorage.getItem("kh-off-groups") || "{}") || {}; } catch (e) { return {}; } }
  function saveInstalled(o) { try { localStorage.setItem("kh-off-groups", JSON.stringify(o)); } catch (e) {} }
  function sizeOf(k) { var g = st.groups[k]; return g ? g.gz : 0; }
  function rawOf(k) { var g = st.groups[k]; return g ? g.raw : 0; }

  function style() {
    if (document.getElementById("khOffCss")) return;
    var s = el("style"); s.id = "khOffCss";
    s.textContent = [
      ".khOffCard{margin:18px auto 10px;max-width:520px;padding:14px 16px;border:1px solid #e6dff5;border-radius:16px;background:#faf8ff;text-align:center;font-family:inherit;direction:rtl;box-sizing:border-box}",
      ".khOffCard .t{font-size:14.5px;font-weight:800;color:#4d2e89;margin-bottom:6px}",
      ".khOffCard .s{font-size:12.5px;line-height:1.9;color:#5c5670;margin-bottom:10px}",
      ".khOffCard .s b{color:#3f2a6b}",
      ".khOffCard button{font:inherit;font-size:14px;font-weight:800;border:0;border-radius:12px;padding:10px 18px;background:#6240a5;color:#fff;cursor:pointer}",
      ".khOffCard .ok{color:#28775d;font-size:14px;font-weight:800}",
      ".khOffCard .lnk{display:inline-block;margin-top:8px;font-size:12.5px;color:#6240a5;font-weight:700;text-decoration:underline;cursor:pointer}",
      ".khOffCard .bar{height:7px;border-radius:99px;background:#e9e2f7;overflow:hidden;margin:4px 0 8px}",
      ".khOffCard .bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#7956bd,#4d2e89);transition:width .25s}",
      ".khOffCard .er{color:#b3261e;font-size:12.5px;font-weight:700;margin-bottom:8px}",
      ".khOffCard .big{width:100%;padding:14px;font-size:15px;border-radius:14px}",
      ".khOffCard.khOffHome{margin:16px auto 4px;max-width:720px}",
      ".khOffCard.khOffPage{max-width:560px;margin:0 auto}",
      ".khOffBar{display:flex;align-items:center;justify-content:center;gap:10px;background:#fff6e0;border-bottom:1px solid #f0e2bf;padding:9px 12px;font-family:inherit;font-size:12.5px;color:#6b5313;direction:rtl}",
      ".khOffBar button{font:inherit;font-size:12.5px;font-weight:800;border:0;border-radius:999px;padding:6px 14px;background:#6240a5;color:#fff;cursor:pointer}",
      ".khOffToast{position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:9999;background:#28775d;color:#fff;font-family:inherit;font-size:13.5px;font-weight:800;padding:10px 18px;border-radius:999px;box-shadow:0 6px 20px rgba(0,0,0,.18);direction:rtl}",
      ".khOffCard .khG{display:flex;gap:8px;justify-content:center;margin:6px 0 10px}",
      ".khOffCard .khG button{background:#fff;color:#4d2e89;border:1.5px solid #ddd2f2;font-size:13px;padding:8px 14px;border-radius:999px}",
      ".khOffCard .khG button.on{background:#6240a5;color:#fff;border-color:#6240a5}",
      ".khOffCard .khL{display:flex;flex-direction:column;gap:6px;margin-bottom:10px}",
      ".khOffCard .khR{display:flex;align-items:center;gap:8px;background:#fff;border:1px solid #ece5f8;border-radius:12px;padding:8px 10px;text-align:start}",
      ".khOffCard .khR .n{flex:1;font-size:13px;font-weight:700;color:#3f2a6b}",
      ".khOffCard .khR .z{font-size:11.5px;color:#7a7390;white-space:nowrap}",
      ".khOffCard .khR button{padding:6px 12px;font-size:12.5px;border-radius:10px}",
      ".khOffCard .khR.done .z{color:#28775d;font-weight:800}",
      ".khOffCard .khR.v{background:#fbf9ff;border-style:dashed}",
      ".khOffCard .khR.v .n{font-weight:600;color:#5c5670}",
      ".khOffCard .khAll{width:100%;padding:12px;font-size:14px;border-radius:12px}",
      ".khOffCard .khNote{font-size:11.5px;color:#7a7390;margin-top:8px}"
    ].join("\n");
    document.head.appendChild(s);
  }

  function chooser() {
    var h = '';
    var inst = installed();
    if (st.date) h += '<div class="ok">✓ متنزّل على الجهاز ده · آخر تحديث: ' + dateText(st.date) + '</div>';
    h += '<div class="s" style="margin-top:6px">اختار اللي تحبه. ملفات الموقع الأساسية بتتنزّل مع أي مادة تلقائي.</div>';
    h += '<div class="khG"><button class="khOffGrade' + (st.grade === "bac" ? " on" : "") + '" data-g="bac">تانية بكالوريا</button><button class="khOffGrade' + (st.grade === "prep2" ? " on" : "") + '" data-g="prep2">تانية إعدادي</button></div>';
    h += '<div class="khL">';
    var subs = SUBJ[st.grade] || SUBJ.bac, total = 0;
    for (var i = 0; i < subs.length; i++) {
      var k = subs[i][0], nm = subs[i][1];
      if (!st.groups[k]) continue;
      total += sizeOf(k);
      var isIn = inst[k] === st.build;
      h += '<div class="khR' + (isIn ? " done" : "") + '"><span class="n">' + nm + '</span><span class="z">' + szText(sizeOf(k)) + (isIn ? ' · ✓' : '') + '</span>' +
        (isIn ? '' : '<button class="khOffGrp" data-k="' + k + '">نزّل</button>') + '</div>';
      var vk = VIDKEY[k];
      if (vk && st.groups[vk]) {
        var vIn = inst[vk] === st.build;
        if (st.confirmKey === vk) {
          h += '<div class="khR v"><span class="n">الفيديوهات هتنزّل ' + szText(sizeOf(vk)) + ' من باقة النت</span>' +
            '<button class="khOffYes" data-k="' + vk + '">أيوة نزّل</button><button class="khOffNo">إلغاء</button></div>';
        } else {
          h += '<div class="khR v' + (vIn ? " done" : "") + '"><span class="n">+ فيديوهات ' + nm + '</span><span class="z">' + szText(sizeOf(vk)) + (vIn ? ' · ✓' : '') + '</span>' +
            (vIn ? '' : '<button class="khOffGrp" data-k="' + vk + '">نزّل</button>') + '</div>';
        }
      }
    }
    h += '</div>';
    h += '<button class="khOffGoAll khAll">نزّل كل مواد الصف (' + szText(total) + ')</button>';
    h += '<div class="khNote">الحجم ده نت. المساحة على الموبايل أكبر شوية (حوالي 3.7 ضعف).</div>';
    return h;
  }

  function renderAll() {
    var cards = document.querySelectorAll(".khOffCard");
    if (!cards.length) return;
    var done = st.total > 0 && st.have === st.total;
    var stale = !!(st.cached && st.build && st.cached !== st.build);
    var pct = st.total ? Math.round((st.have / st.total) * 100) : 0;
    var inst = installed();
    var hasInst = false;
    for (var k in inst) if (inst[k]) hasInst = true;
    var title = stale ? "فيه نسخة أحدث من الموقع" : "استخدم الموقع من غير نت";
    var h = '<div class="t">' + title + '</div>';
    if (st.busy) {
      h += '<div class="bar"><i style="width:' + pct + '%"></i></div><div class="s">' + (st.wasUpdate ? "بيحدّث النسخة… " : "بينزّل… ") + '<b>' + pct + '%</b> (' + st.have + ' من ' + st.total + ')</div>';
    } else if (st.failed) {
      h += '<div class="er">التنزيل وقف، والنسخة القديمة زي ما هي. جرّب تاني.</div><button class="khOffRetry">جرّب تاني</button>';
    } else if (stale) {
      h += '<div class="s">نزّلها عشان تشوف آخر حاجة. النسخة القديمة شغالة زي ما هي لحد ما تخلّص.</div><button class="khOffUpdate big">نزّل النسخة الجديدة</button>';
    } else if (done && !hasInst) {
      h += chooser();
    } else {
      h += chooser();
    }
    for (var i = 0; i < cards.length; i++) { if (cards[i].innerHTML !== h) cards[i].innerHTML = h; }
  }

  function post(msg) {
    return navigator.serviceWorker.ready.then(function (reg) {
      var sw = reg.active || navigator.serviceWorker.controller;
      if (!sw) return false;
      sw.postMessage(msg); return true;
    }).catch(function () { return false; });
  }

  function startGroups(keys) {
    if (st.busy) return;
    var g = st.groups || {}, inst = installed(), want = {};
    (keys && keys.length ? keys : ["all"]).forEach(function (k) { want[k] = 1; });
    /* الهيكل دايمًا مع أي حاجة بتتنزّل، وإلا الموقع مش هيفتح أوفلاين */
    if (!want.all) want.shell = 1;
    var sameBuild = true, anyInst = false;
    Object.keys(inst).forEach(function (k) { anyInst = true; if (inst[k] !== st.build) sameBuild = false; });
    /* لو فيه نشر جديد: بنعيد تنزيل كل اللي كان متنزل مع الجديد، عشان ما يبقاش فيه خلطة نسختين */
    if (!sameBuild) Object.keys(inst).forEach(function (k) { if (g[k]) want[k] = 1; });
    var urls = [], seen = {}, keepMap = {};
    Object.keys(want).forEach(function (k) {
      var grp = g[k];
      if (!grp) return;
      (grp.urls || []).forEach(function (u) { if (!seen[u]) { seen[u] = 1; urls.push(u); keepMap[u] = 1; } });
    });
    /* الملفات اللي نزّلها قبل كده بتفضل في الكاش: بنبعت للـ service worker إنه ما يمسحهاش */
    Object.keys(inst).forEach(function (k) {
      var grp = g[k];
      if (grp) (grp.urls || []).forEach(function (u) { keepMap[u] = 1; });
    });
    if (!urls.length) return;
    st.busy = true; st.failed = 0; st.have = 0; st.total = urls.length;
    st.wasUpdate = anyInst || !!st.cached; st.pendingKeys = Object.keys(want);
    renderAll();
    post({ type: "KH_OFF_PREFETCH", urls: urls, keep: Object.keys(keepMap), build: st.build });
  }

  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.classList) return;
    if (t.classList.contains("khOffGoAll")) {
      e.preventDefault();
      var subs = SUBJ[st.grade] || SUBJ.bac, keys = [];
      for (var i = 0; i < subs.length; i++) if (st.groups[subs[i][0]]) keys.push(subs[i][0]);
      startGroups(keys);
    } else if (t.classList.contains("khOffGrp")) {
      e.preventDefault();
      var kk = t.getAttribute("data-k");
      if (kk && kk.indexOf("vid:") === 0) { st.confirmKey = kk; renderAll(); return; }
      startGroups([kk]);
    } else if (t.classList.contains("khOffYes")) {
      e.preventDefault();
      var yk = t.getAttribute("data-k");
      st.confirmKey = null; startGroups([yk]);
    } else if (t.classList.contains("khOffNo")) {
      e.preventDefault(); st.confirmKey = null; renderAll();
    } else if (t.classList.contains("khOffGrade")) {
      e.preventDefault();
      st.grade = t.getAttribute("data-g") || "bac";
      try { localStorage.setItem("kh-off-grade", st.grade); } catch (err) {}
      renderAll();
    } else if (t.classList.contains("khOffRetry")) {
      e.preventDefault(); startGroups(st.pendingKeys && st.pendingKeys.length ? st.pendingKeys : ["all"]);
    } else if (t.classList.contains("khOffUpdate")) {
      e.preventDefault();
      var inst = installed(), keys = Object.keys(inst);
      startGroups(keys.length ? keys : ["all"]);
    } else if (t.classList.contains("khOffAgain")) {
      e.preventDefault(); startGroups(["all"]);
    }
  });

  function makeCard(id) {
    var c = el("div", "khOffCard");
    if (id) c.id = id;
    return c;
  }

  function mountFooter() {
    if (document.getElementById("khOffCard")) return true;
    var foot = document.querySelector("footer") || document.querySelector("#footer");
    if (!foot) return false;
    var card = makeCard("khOffCard");
    var anchor = document.querySelector(".kh-fcontact");
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(card, anchor.nextSibling);
    else foot.appendChild(card);
    return true;
  }

  function mountP2() {
    var scr = document.getElementById("p2Screen");
    if (!scr || !scr.classList.contains("p2-open")) return false;
    var main = scr.querySelector("#p2Body") || scr.querySelector("#p2Main");
    if (!main) return false;
    if (main.querySelector(".khOffCard")) return true;
    main.appendChild(makeCard("khOffCardP2"));
    return true;
  }

  function mountHome() {
    var hv = document.getElementById("view-home");
    var bar = document.getElementById("khOffBar");
    var stale = !!(st.cached && st.build && st.cached !== st.build);
    if (!stale) { if (bar) bar.remove(); return false; }
    if (!hv) return false;
    if (!bar) {
      bar = el("div", "khOffBar");
      bar.id = "khOffBar";
      bar.innerHTML = '<span>فيه نسخة أحدث من الموقع</span><button type="button">نزّلها</button>';
      bar.querySelector("button").addEventListener("click", function () {
        if (window.navigateKhatwa) window.navigateKhatwa("download");
        else location.hash = "#download";
      });
      var anchor = hv.querySelector(".hero") || hv.firstElementChild;
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(bar, anchor);
      else hv.insertBefore(bar, hv.firstChild);
    }
    return false;
  }

  function mountDl() {
    var host = document.getElementById("khDlPage");
    if (!host) return false;
    if (host.querySelector(".khOffCard")) return true;
    var c = makeCard("khOffDl"); c.className = "khOffCard khOffPage";
    host.appendChild(c);
    return true;
  }

  function mountAll() { var a = mountFooter(); var b = mountP2(); var d = mountDl(); mountHome(); if (a || b || d) renderAll(); }

  navigator.serviceWorker.addEventListener("message", function (e) {
    var d = e.data || {};
    if (d.type === "KH_OFF_STATUS") {
      st.have = d.have || 0; st.total = d.total || st.total; st.bytes = d.bytes || 0; st.busy = false;
      renderAll();
    } else if (d.type === "KH_OFF_PROGRESS") {
      st.have = d.done || 0; st.total = d.total || st.total; st.bytes = d.bytes || 0;
      renderAll();
    } else if (d.type === "KH_OFF_DONE") {
      st.busy = false; st.total = d.total || st.total; st.bytes = d.bytes || 0;
      if (d.ok) {
        st.failed = 0; st.have = d.total || st.total; st.cached = st.build; st.date = Date.now();
        try { localStorage.setItem("kh-off-build", st.build); localStorage.setItem("kh-off-date", String(st.date)); } catch (e) {}
        var inst = installed(); (st.pendingKeys || []).forEach(function (k) { inst[k] = st.build; }); saveInstalled(inst);
        toast(st.wasUpdate ? "✓ تم تحديث نسخة الموقع" : "✓ النسخة الأوفلاين جاهزة");
      } else {
        st.failed = (d.failed || []).length; st.have = 0;
      }
      renderAll();
    }
  });

  function boot() {
    style();
    fetch("/offline-manifest.json", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (m) {
        if (!m || !m.urls || !m.urls.length) return;
        st.urls = m.urls.map(function (x) { return x.u; });
        st.gz = m.gz_total || 0; st.raw = m.raw_total || 0; st.total = st.urls.length; st.build = m.build || "";
        st.groups = m.groups || {};
        if (!st.groups.all) st.groups.all = { n: st.urls.length, gz: st.gz, raw: st.raw, urls: st.urls };
        window.khOffline = { groups: function () { return st.groups; }, installed: installed, download: startGroups, state: function () { return st; } };
        mountAll();
        setInterval(mountAll, 1200); // الشاشات بتتبني من جديد، فبنرجع الكارت لوحده
        status();
        var scr = document.getElementById("p2Screen");
        if (scr && window.MutationObserver) {
          new MutationObserver(function () { if (mountP2()) renderAll(); }).observe(scr, { childList: true, subtree: true });
        }
      })
      .catch(function () {});
  }
  function status() { return post({ type: "KH_OFF_STATUS", urls: st.urls }); }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
