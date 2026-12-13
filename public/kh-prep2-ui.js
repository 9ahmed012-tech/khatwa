/* خطوة — شاشة مراجعات الصف الثاني الإعدادي.
   قسم مستقل تمامًا: بيبني شاشته لوحده ومش بيلمس مسارات بكالوريا ولا الراوتر بتاعها. */
(function () {
  var D = window.KH_PREP2;
  if (!D || !D.units || !D.units.length) return;

  var CSS = [
    "#p2Screen{position:fixed;inset:0;z-index:99990;background:#faf9f7;color:#1f2430;",
    "overflow-y:auto;-webkit-overflow-scrolling:touch;display:none;direction:rtl;",
    "font-family:inherit;padding-bottom:40px}",
    "#p2Screen.p2-open{display:block}",
    "body.p2-lock{overflow:hidden}",
    "#p2Screen .p2-top{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:10px;",
    "padding:12px 14px;background:#fff;border-bottom:1px solid #e8e4dc}",
    "#p2Screen .p2-top h2{font-size:16px;margin:0;font-weight:700;flex:1}",
    "#p2Screen .p2-x{border:0;background:#f1eee7;border-radius:10px;width:34px;height:34px;",
    "font-size:18px;line-height:1;cursor:pointer;color:#1f2430}",
    "#p2Screen .p2-back{border:0;background:none;color:#5a4a8a;font:inherit;font-weight:700;cursor:pointer;padding:0}",
    "#p2Screen .p2-wrap{max-width:760px;margin:0 auto;padding:14px}",
    "#p2Screen .p2-card{background:#fff;border:1px solid #e8e4dc;border-radius:16px;padding:14px;margin-bottom:12px}",
    "#p2Screen .p2-card h3{margin:0 0 6px;font-size:15px}",
    "#p2Screen .p2-meta{font-size:12px;color:#6b7280}",
    "#p2Screen .p2-badge{display:inline-block;background:#efeaf9;color:#5a4a8a;border-radius:999px;",
    "padding:2px 10px;font-size:11px;font-weight:700;margin-inline-start:6px}",
    "#p2Screen .p2-btn{display:block;width:100%;text-align:center;border:0;border-radius:12px;",
    "background:#5a4a8a;color:#fff;font:inherit;font-weight:700;padding:12px;cursor:pointer;margin-top:10px}",
    "#p2Screen h4{margin:18px 0 8px;font-size:15px;color:#5a4a8a}",
    "#p2Screen p{margin:0 0 10px;line-height:1.85;font-size:14px}",
    "#p2Screen .p2-src{font-size:11px;color:#6b7280;background:#f6f4ef;border-radius:10px;padding:8px 10px;margin-top:10px}",
    "#p2Screen .p2-q{border-top:1px solid #efebe3;padding-top:12px;margin-top:12px}",
    "#p2Screen .p2-q:first-child{border-top:0;padding-top:0;margin-top:0}",
    "#p2Screen .p2-qt{font-weight:700;font-size:14px;margin-bottom:8px;line-height:1.7}",
    "#p2Screen .p2-o{display:block;width:100%;text-align:right;background:#fff;border:1px solid #ddd8cd;",
    "border-radius:10px;padding:10px 12px;margin-bottom:7px;font:inherit;font-size:13px;cursor:pointer;color:#1f2430}",
    "#p2Screen .p2-o.p2-mth{font-family:'Noto Sans Math','Cambria Math','Segoe UI Symbol','DejaVu Sans',sans-serif;",
    "font-size:16.5px;letter-spacing:.4px;font-weight:600;padding:12px}",
    "#p2Screen .p2-m{unicode-bidi:isolate-override;direction:ltr;display:inline-block;max-width:100%}",
    "#p2Screen .p2-rad{border-top:1.6px solid currentColor;padding:0 2px 0 1px;margin-left:1px;",
    "display:inline-block;line-height:1.3;vertical-align:-.08em}",
    "#p2Screen .p2-o.p2-ok{background:#e9f7ee;border-color:#34a853;font-weight:700}",
    "#p2Screen .p2-o.p2-no{background:#fdecec;border-color:#d93025}",
    "#p2Screen .p2-why{font-size:12px;background:#f6f4ef;border-radius:10px;padding:8px 10px;margin-top:4px;line-height:1.7}",
    "#p2Screen .p2-stgs{display:grid;grid-template-columns:repeat(auto-fit,minmax(132px,1fr));gap:10px;margin:0 0 14px}",
    "@media(min-width:761px){#p2Screen .p2-stgs{grid-template-columns:repeat(3,minmax(0,1fr))}}",
    "#p2Screen .p2-cnum{font-size:12px;color:#6b7280;font-weight:700;margin-bottom:6px}",
    "#p2Screen .p2-navrow{display:flex;justify-content:space-between;gap:8px;margin-top:12px}",
    "#p2Screen .p2-navrow .p2-btn{flex:1;margin-top:0}",
    "#p2Screen .p2-done{text-align:center}#p2Screen .p2-done .p2-btn{width:100%;margin-top:9px}",
    "#p2Screen .p2-menu-btn{display:block;width:100%;text-align:right;border:0;background:linear-gradient(145deg,#7956bd,#4d2e89);color:#fff;border-radius:14px;padding:12px 14px;margin:0 0 9px;font:inherit;font-weight:800;font-size:15px;cursor:pointer}",
    "#p2Screen .p2-menu-btn small{display:block;font-weight:500;font-size:12px;opacity:.92;margin-top:3px}",
    "#p2Screen .p2-sec{margin:0 0 12px}#p2Screen .p2-sec h3{margin:0 0 6px;font-size:16px}#p2Screen .p2-sec p:last-child{margin-bottom:0}",
    "#p2Screen .p2-stg{display:flex;flex-direction:column;align-items:flex-start;gap:3px;background:#faf9f7;border:1px solid #e8e4dc;border-radius:12px;padding:12px 14px;font-size:13px;min-width:0}",
    "#p2Screen .p2-badge{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:#efe8fb;color:#4d2e89;font-weight:800;font-size:13px;margin-bottom:2px}",
    "#p2Screen .p2-stg b{font-size:14px;line-height:1.5;white-space:normal}",
    "#p2Screen .p2-stg-sub{color:#6b7280;font-size:12px;line-height:1.5}",
    "#p2Screen .p2-stg.ok{background:#e9f7ee;border-color:#9fd4b0}",
    "#p2Screen .p2-stg.lock{opacity:.55;background:#f4f2ee}",
    "#p2Screen .p2-qtop{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#6b7280;margin-bottom:6px}",
    "#p2Screen .p2-link{border:0;background:#efeaf9;color:#5a4a8a;border-radius:999px;padding:5px 10px;font:inherit;font-size:11.5px;font-weight:700;cursor:pointer}",
    "#p2Screen .p2-stg span{color:#6b7280;font-size:12px}",
    "#p2Screen .p2-bar{height:6px;background:#e4def2;border-radius:6px;margin-bottom:10px;overflow:hidden}",
    "#p2Screen .p2-bar span{display:block;height:100%;background:linear-gradient(90deg,#7c5cd6,#a58be8);transition:width .3s}",
    "#p2Screen .khs-panel{min-height:0}",
    "#p2Screen.p2-wide .p2-wrap{max-width:1040px}",
    "#p2Screen .lesson-main{padding:20px}",
    "#p2Screen .page-hero .container>p{max-width:640px}",
    "#p2Screen .lesson-side .muted{font-size:12px;margin:0 0 4px}",
    "#p2Screen .p2-btn2{background:#f1eee7;color:#5a4a8a}",
    "#p2Screen .p2-sum{text-align:center}",
    "#p2Screen .p2-big{font-size:44px;font-weight:800;color:#5a4a8a;line-height:1.2}",
    "#p2Screen .p2-stars{font-size:28px;min-height:36px}",
    "#p2Screen .p2-wr{text-align:right;border-top:1px solid #efebe3;margin-top:10px;padding-top:10px}",
    "#p2Screen .p2-score{position:sticky;bottom:0;background:#1f2430;color:#fff;border-radius:12px;",
    "padding:8px 12px;font-size:13px;text-align:center;margin-top:14px}"
  ].join("");

  var st = document.createElement("style");
  st.textContent = CSS;
  document.head.appendChild(st);

  var scr = document.createElement("div");
  scr.id = "p2Screen";
  scr.setAttribute("dir", "rtl");
  scr.innerHTML = '<div class="p2-top"><button class="p2-x" aria-label="إغلاق">×</button>'
    + '<h2 id="p2Title">مراجعات تانية إعدادي</h2><button class="p2-back" id="p2Back" style="display:none">رجوع</button></div>'
    + '<div class="p2-wrap" id="p2Body"></div>';
  document.body.appendChild(scr);

  var body = scr.querySelector("#p2Body");
  var titleEl = scr.querySelector("#p2Title");
  var backEl = scr.querySelector("#p2Back");

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function fmt(s) {
    return mathify(esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"));
  }

  /* الرياضيات على الموبايل:
     1) كل تعبير رياضي بيتقفل في بلوك من الشمال لليمين مع تعطيل ترتيب الاتجاه
        (isolate-override) عشان الحروف والأرقام والرموز تترتب زي ما هي مكتوبة،
        سواء التعبير فيه أرقام بس أو حروف عربية زي 9أ²ب.
     2) خط فوق العدد اللي تحت الجذر عشان العلامة تبان جذر بجد.
     3) الفاصلة العشرية العربية (٫) بتختفي في الخط الصغير، فبنستخدم نقطة عادية. */
  var DIG = /[\u0660-\u06690-9]/;
  var OPS = /[\u221A\u221B\u2212=\u00D7\u00F7\u2260\u2264\u2265\u221E\/+-]/;
  var BRK = /[()\[\]]/;
  var EDGE = /^[(\[]+$|^[)\]]+$/;

  function arCount(t) { var m = t.match(/[\u0621-\u064A]/g); return m ? m.length : 0; }

  function mathTok(t) {
    if (!t) return false;
    if (/^<\/?(strong|span|b|i)[^>]*>$/i.test(t)) return false;   /* وسوم HTML مش جزء من التعبير */
    if (/[\u060C\u061B\u061F]/.test(t)) return false;            /* ، ؛ ؟ فاصل كلام */
    if (DIG.test(t)) return true;                                  /* فيه رقم = تعبير */
    if (arCount(t) > 1) return false;                              /* كلمة عربية (نسبي) مش تعبير */
    return OPS.test(t) || BRK.test(t);
  }

  /* الوسوم (زي <strong>) بتتفصل الأول وبتتحسب لوحدها: لو دخلت جوه معالجة
     التعبير كانت بتطلع نص ظاهر للطالب زي «strong>» بدل ما تبقى عريضة. */
  function mathify(html) {
    return String(html).split(/(<[^>]+>)/).map(function (part) {
      return /^<[^>]+>$/.test(part) ? part : mathifyText(part);
    }).join("");
  }
  function mathifyText(text) {
    var s = String(text).replace(/\u066B/g, ".");
    s = s.replace(/[^\s<]+(?:[ \u00A0][^\s<]+)*/g, function (block) {
      var toks = block.split(/[ \u00A0]/).reduce(function (a, t) {
        /* "و" الجمع بتفضل بره التعبير عشان ترتيب القراءة العربي يفضل صح */
        if (t.length > 1 && t.charAt(0) === "\u0648" && mathTok(t.slice(1))) { a.push("\u0648"); a.push(t.slice(1)); }
        else a.push(t);
        return a;
      }, []), out = "", i = 0;
      while (i < toks.length) {
        if (!mathTok(toks[i])) { out += toks[i] + " "; i++; continue; }
        var j = i, arr = [];
        while (j < toks.length && mathTok(toks[j])) { arr.push(toks[j]); j++; }
        var tail = "";
        while (arr.length > 1 && EDGE.test(arr[arr.length - 1])) { tail = arr.pop() + tail; }
        var txt = arr.join(" ");
        if (DIG.test(txt) && OPS.test(txt)) out += '<span class="p2-m">' + txt + "</span>" + tail + " ";
        else out += txt + tail + " ";
        i = j;
      }
      return out.replace(/ $/, "");
    });
    s = s.replace(/([\u221A\u221B])\(([^)]{1,16})\)/g, function (m, r, inner) {
      return r + '<span class="p2-rad">(' + inner + ")</span>";
    });
    s = s.replace(/([\u221A\u221B])(?!amp;)([\u0660-\u0669A-Za-z0-9\u2070-\u2079.\/]+)/g, function (m, r, inner) {
      return r + '<span class="p2-rad">' + inner + "</span>";
    });
    return s;
  }

  function hashRoute() {
    var hs = (location.hash || "").replace(/^#/, "");
    if (!hs) return null;
    if (hs.indexOf("prep2") === 0) { var p = hs.split("/"); return { subject: p[1] || "", unit: p[2] || "" }; }
    /* روابط قديمة على شكل #p2-social-1 لازم تفضل شغالة */
    if (/^p2-[a-z]+-\d+$/.test(hs)) { for (var i = 0; i < D.units.length; i++) if (D.units[i].id === hs) return { subject: D.units[i].subject, unit: hs }; }
    return null;
  }
  function open(route) {
    scr.classList.add("p2-open");
    document.body.classList.add("p2-lock");
    var r = route || hashRoute();
    /* الطالب يختار مادته الأول. لينك مباشر لمادة + وحدة يفضل شغال زي ما هو */
    if (r && r.subject && r.unit && unitsOf(r.subject).length) renderSubject(r.subject, r.unit);
    else renderSubjects();
  }
  function close() {
    scr.classList.remove("p2-open");
    document.body.classList.remove("p2-lock");
    if (window.KH_FLUSH_UPDATE) window.KH_FLUSH_UPDATE();
  }

  /* ===== مواد تانية إعدادي (نفس شكل كروت بكالوريا) ===== */
  var SUBJECTS = [
    { id: "social", name: "الدراسات الاجتماعية", icon: "globe", desc: "قارات العالم وحضاراتها ونظمها البيئية، ومعادنها وطاقتها." },
    { id: "math", name: "الرياضيات", icon: "target", desc: "الأعداد والعمليات عليها، والجبر." },
    { id: "arabic", name: "اللغة العربية", icon: "openbook", desc: "نصوص القراءة والاستماع، والنحو والإملاء، والتعبير الكتابي." },
    { id: "science", name: "العلوم", icon: "bolt", desc: "مفاهيم علمية وشروحات وأنشطة للمراجعة." }
  ];
  function subjIcon(s) {
    try { if (window.khIcon) return window.khIcon(s.icon, 26); } catch (e) {}
    return '<span style="font-size:20px">•</span>';
  }
  function unitsOf(sid) { return D.units.filter(function (u) { return u.subject === sid; }); }
  function subjOf(sid) { for (var i = 0; i < SUBJECTS.length; i++) if (SUBJECTS[i].id === sid) return SUBJECTS[i]; return null; }
  function unitDone(u) {
    var st = stagesOf(u), P = getP(u.id), k;
    if (!st.length) return false;
    for (k = 0; k < st.length; k++) if (!passedStage(P, k, st[k])) return false;
    return true;
  }
  function subjPct(sid) {
    var us = unitsOf(sid), done = 0;
    us.forEach(function (u) { if (unitDone(u)) done++; });
    return us.length ? Math.round(100 * done / us.length) : 0;
  }
  function shortTitle(t) { return String(t).replace(/^الوحدة [^:]*:\s*/, ""); }

  /* صفحة المواد: كروت زي كروت بكالوريا بالظبط */
  function renderSubjects() {
    if (window.KH_FLUSH_UPDATE) window.KH_FLUSH_UPDATE();
    scr.classList.remove("p2-wide");
    titleEl.textContent = "مراجعات " + D.meta.grade;
    backEl.style.display = "none";
    var cards = SUBJECTS.map(function (s) {
      var us = unitsOf(s.id), qn = 0;
      us.forEach(function (u) { qn += u.quiz.length; });
      var ready = us.length > 0;
      var meta = ready ? ((us.length === 1 ? "وحدة واحدة" : us.length + " وحدات") + " · " + qn + " سؤال") : "قريبًا";
      return '<div class="kh-card kh-tile" data-p2subject="' + s.id + '" role="button" tabindex="0"'
        + (ready ? "" : ' aria-disabled="true" style="opacity:.6;cursor:default"') + ">"
        + '<div class="kh-ico">' + subjIcon(s) + "</div><h3>" + esc(s.name) + "</h3>"
        + '<small class="muted">' + esc(meta) + "</small>"
        + (ready ? '<small class="muted" style="display:block;margin-top:6px;color:#6240a5;font-weight:700">' + subjPct(s.id) + "% خلصت</small>" : "")
        + "</div>";
    }).join("");
    body.innerHTML = '<section class="page-hero compact-hero" style="padding-bottom:4px"><div class="container">'
      + '<span class="eyebrow">رحلتك التعليمية</span>'
      + "<h1>مواد " + esc(D.meta.grade) + "</h1>"
      + "<p>" + esc(D.meta.note) + "</p></div></section>"
      + '<section class="section" style="padding-top:8px"><div class="container">'
      + '<div class="filter-row"><h2>مواد ' + esc(D.meta.grade) + "</h2></div>"
      + '<div class="kh-grid">' + cards + "</div></div></section>";
    body.querySelectorAll("[data-p2subject]").forEach(function (c) {
      var sid = c.getAttribute("data-p2subject");
      if (!unitsOf(sid).length) return;
      c.addEventListener("click", function () { renderSubject(sid); });
      c.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); renderSubject(sid); } });
    });
    scr.scrollTop = 0;
  }

  /* صفحة المادة: زي صفحة مادة بكالوريا (قائمة وحدات + محتوى الوحدة) */
  function renderSubject(sid, unitId) {
    var s = subjOf(sid), us = unitsOf(sid);
    if (!s || !us.length) return renderSubjects();
    if (window.KH_FLUSH_UPDATE) window.KH_FLUSH_UPDATE();
    scr.classList.add("p2-wide");
    titleEl.textContent = s.name;
    backEl.style.display = "inline";
    backEl.onclick = renderSubjects;
    var pct = subjPct(sid);
    var nav = us.map(function (u, i) {
      var ok = unitDone(u);
      return '<button type="button" class="lesson-nav-item' + (ok ? " done" : "") + '" data-unit="' + u.id + '">'
        + '<span class="lesson-index">' + (i + 1) + "</span>"
        + "<span><strong>" + esc(shortTitle(u.title)) + "</strong>"
        + "<small>" + u.quiz.length + " سؤال" + (ok ? " · خلصتها" : "") + "</small></span></button>";
    }).join("");
    body.innerHTML = '<section class="page-hero compact-hero"><div class="container">'
      + '<p class="breadcrumb"><a href="#" id="p2Crumb">مراجعات ' + esc(D.meta.grade) + "</a> <span>/</span> <span>" + esc(s.name) + "</span></p>"
      + '<span class="eyebrow">' + esc(D.meta.grade) + " · " + esc(D.meta.term) + "</span>"
      + "<h1>" + esc(s.name) + "</h1><p>" + esc(s.desc) + "</p>"
      + '<div class="lesson-progress"><div class="progress-row"><span>تقدمك في المادة</span><strong>' + pct + "%</strong></div>"
      + '<div class="progress-track"><span style="width:' + pct + '%"></span></div></div>'
      + "</div></section>"
      + '<section class="section" style="padding-top:6px"><div class="container lesson-layout">'
      + '<aside class="lesson-side"><h2>وحدات المادة</h2><p class="muted">اختار وحدة وابدأ من الملخص.</p>'
      + '<div class="lesson-nav">' + nav + "</div></aside>"
      + '<article class="lesson-main" id="p2Main"></article>'
      + "</div></section>";
    var crumb = body.querySelector("#p2Crumb");
    if (crumb) crumb.addEventListener("click", function (e) { e.preventDefault(); renderSubjects(); });
    body.querySelectorAll("[data-unit]").forEach(function (b) {
      b.addEventListener("click", function () { renderUnit(b.getAttribute("data-unit")); });
    });
    renderUnit(unitId || us[0].id);
    scr.scrollTop = 0;
  }

  /* الوحدات اللي ليها فيديو ملخص على الموقع، والرقم ده يتغيّر لما الفيديو نفسه يتغيّر
     (الفيديوهات متخزنة في كاش الساعة، فالرقم بيكسر الكاش القديم). */
  /* الوحدات اللي ليها فيديو ملخص، والرقم ده بيتغيّر لما الفيديو نفسه يتغيّر
     (الفيديوهات متخزنة في كاش الساعة، فالرقم بيكسر الكاش القديم).
     الفيديوهات نفسها مستضافة على مشروع Firebase منفصل (khatwa-prep2-videos)
     عشان نقل الفيديوهات ماياكلش حد الباقة المجانية بتاع الموقع. */
  var VIDS = "https://khatwa-prep2-videos.web.app/v/";
  /* النسخة اللي مع الموقع نفسه، بتتحمّل أوفلاين مع مواد الصف */
  var VIDLOCAL = { "p2-social-1": 1 };
  var VID = {
    "p2-arabic-1": "57bb7bc6",
    "p2-arabic-2": "0b09e1c0",
    "p2-arabic-3": "e2f3f1d7",
    "p2-english-1": "a8293b5c",
    "p2-english-2": "e914ab92",
    "p2-english-3": "d5b512bb",
    "p2-english-4": "6c3acc11",
    "p2-english-5": "01dd8115",
    "p2-english-6": "d8db1c4e",
    "p2-english-review-1": "20522edc",
    "p2-english-review-2": "569dfc7a",
    "p2-islamic-1": "90b970f5",
    "p2-islamic-2": "233c8384",
    "p2-islamic-3": "3590c1da",
    "p2-islamic-review-1": "6ec8101d",
    "p2-islamic-review-2": "82f2f8f8",
    "p2-islamic-review-3": "a81ece86",
    "p2-math-1": "1a86b82f",
    "p2-math-2": "9c93f5d0",
    "p2-math-3": "8790b8c6",
    "p2-math-4": "61a45dfd",
    "p2-science-1": "e5c686ac",
    "p2-science-2": "94eea667",
    "p2-science-3": "28a55957",
    "p2-science-4": "8b4afa58",
    "p2-social-1": "f8be1ea8",
    "p2-social-2": "a623872b",
    "p2-social-3": "4f11e906",
    "p2-social-4": "5cfae8f2",
    "p2-story-1": "78471d88",
    "p2-story-2": "82e4993e",
    "p2-story-3": "5302286e",
    "p2-story-4": "c267a1cd",
    "p2-story-5": "6034806a",
    "p2-story-6": "00c79fd0"
  };
  function vidSrc(id) {
    return (VIDLOCAL[id] ? "sumvid/" + id + ".mp4" : VIDS + id + ".mp4") + "?v=" + VID[id];
  }

  function renderUnit(id) {
    var u = null;
    D.units.forEach(function (x) { if (x.id === id) u = x; });
    if (!u) return renderSubjects();
    if (window.KH_FLUSH_UPDATE) window.KH_FLUSH_UPDATE();
    var sb = subjOf(u.subject);
    titleEl.textContent = sb ? sb.name : u.title;
    backEl.style.display = "inline";
    var h = '<h2 style="margin:0 0 4px;font-size:19px">' + esc(u.title) + "</h2>"
      + '<div class="p2-meta" style="margin-bottom:10px">' + esc(u.subjectName)
      + " · " + esc(D.meta.grade) + " · " + esc(D.meta.term) + "</div>";
    if (u.summary) {
      h += '<div class="p2-card" style="background:#faf7ff"><h3 style="margin:0 0 6px">هدف الوحدة</h3>'
        + '<p style="margin:0 0 8px">' + esc(u.summary) + "</p>"
        + ((u.lessons && u.lessons.length) ? '<ul style="margin:0;padding-inline-start:18px;font-size:13px;line-height:1.9">' + u.lessons.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" : "")
        + "</div>";
    }
    /* كل عنوان مع الفقرات اللي تحته في كارت لوحده، بدل عمود طويل */
    var secs = [], curSec = null;
    u.body.forEach(function (b) {
      if (b.t === "h") { curSec = { h: b.x, ps: [] }; secs.push(curSec); }
      else { if (!curSec) { curSec = { h: "", ps: [] }; secs.push(curSec); } curSec.ps.push(b.x); }
    });
    var sharhHTML = secs.map(function (sc2) {
      return '<div class="p2-card p2-sec">' + (sc2.h ? "<h3>" + fmt(sc2.h) + "</h3>" : "")
        + sc2.ps.map(function (x) { return "<p>" + fmt(x) + "</p>"; }).join("") + "</div>";
    }).join("") + '<div class="p2-src">المصدر: ' + esc(u.source) + "</div>";

    var vidHTML = VID[u.id]
      ? '<div class="p2-card" id="p2VidBox"><h3>فيديو الملخص</h3>'
        + '<p class="p2-meta" style="margin:0 0 10px">ملخص الوحدة كله في فيديو واحد، من إعداد خطوة.</p>'
        + '<button type="button" class="p2-btn" id="p2VidBtn" style="margin-top:0">شغّل فيديو الملخص</button></div>'
      : "";

    var stCount = stagesOf(u).length;
    h += '<div class="p2-card" id="p2Menu">'
      + '<h3 style="margin:0 0 4px">' + esc(shortTitle(u.title)) + "</h3>"
      + '<p class="p2-meta" style="margin:0 0 12px">اختار تبدأ بإيه. المحتوى من كتاب الوزارة زي ما هو.</p>'
      + '<button type="button" class="p2-menu-btn" data-p2m="sharh">✍️ شرح (كتابة)<small>الدرس مكتوب خطوة بخطوة</small></button>'
      + (VID[u.id] ? '<button type="button" class="p2-menu-btn" data-p2m="vid">▶️ فيديو الملخص<small>ملخص الوحدة في فيديو واحد، من إعداد خطوة</small></button>' : "")
      + '<button type="button" class="p2-menu-btn" data-p2m="quiz">✔️ اختبار<small>اختبر نفسك — ' + u.quiz.length + " سؤال</small></button>"
      + '<button type="button" class="p2-menu-btn" data-p2m="stages">⭐ التقييمات<small>' + stCount + " مراحل · البوابة " + Math.round(PASS * 100) + "%</small></button>"
      + "</div>"
      + '<div id="p2Body" hidden></div>'
      + '<div id="p2Quiz" hidden></div>';

    var main = scr.querySelector("#p2Main");
    if (main) main.innerHTML = h; else body.innerHTML = h;
    var root = main || body;

    var bodyBox = root.querySelector("#p2Body"), quizBox = root.querySelector("#p2Quiz");
    function wireVid() {
      var vb = bodyBox.querySelector("#p2VidBtn");
      if (!vb) return;
      vb.addEventListener("click", function () {
        var box = bodyBox.querySelector("#p2VidBox");
        box.innerHTML = '<video id="p2Vid" controls playsinline preload="auto" '
          + 'style="width:100%;max-width:640px;border-radius:14px;background:#000;display:block;margin:0 auto" '
          + 'src="' + vidSrc(u.id) + '"></video>'
          + '<p class="p2-meta" style="text-align:center;margin:8px 0 0">من إعداد خطوة</p>';
        var v = box.querySelector("#p2Vid");
        if (window.khSeekable) window.khSeekable(v);
        try { v.play(); } catch (e) {}
        box.scrollIntoView({ block: "center" });
      });
    }
    /* عارض الشرح: كارت واحد في المرة + عدّاد + التالي/السابق + شاشة خلصت */
    var cardIdx = 0;
    function nextUnitOf(u) {
      var us = unitsOf(u.subject);
      for (var i = 0; i < us.length; i++) if (us[i].id === u.id) return us[i + 1] || null;
      return null;
    }
    function renderCardView() {
      var total = secs.length || 1;
      if (cardIdx >= total) {
        var nx = nextUnitOf(u);
        bodyBox.innerHTML = '<div class="p2-card p2-done"><svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#d99b21" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="display:block;margin:0 auto 2px" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/></svg>'
          + '<h3 style="margin:6px 0 4px">مبروك، خلصت الشرح</h3>'
          + '<p class="p2-meta" style="margin:0 0 10px">' + esc(shortTitle(u.title)) + "</p>"
          + '<button type="button" class="p2-btn" id="p2GoQuiz">اختبر نفسك</button>'
          + (nx ? '<button type="button" class="p2-btn p2-btn2" id="p2GoNext">الوحدة التالية</button>' : "")
          + '<button type="button" class="p2-btn p2-btn2" id="p2GoAgain">مراجعة تاني</button>'
          + '<button type="button" class="p2-btn p2-btn2" id="p2GoAch">صورة إنجاز</button></div>';
        var gq = bodyBox.querySelector("#p2GoQuiz"); if (gq) gq.onclick = function () { showPanel("quiz"); };
        var gn = bodyBox.querySelector("#p2GoNext"); if (gn) gn.onclick = function () { renderUnit(nx.id); };
        var ga = bodyBox.querySelector("#p2GoAgain"); if (ga) ga.onclick = function () { cardIdx = 0; renderCardView(); };
        var gach = bodyBox.querySelector("#p2GoAch"); if (gach) gach.onclick = function () { if (window.khAchOpen) window.khAchOpen(shortTitle(u.title), "قرأت " + total + " كروت · الشرح كامل"); };
        bodyBox.scrollIntoView({ block: "start" });
        return;
      }
      var sc3 = secs[cardIdx];
      bodyBox.innerHTML = '<div class="p2-card p2-sec"><div class="p2-cnum">' + (cardIdx + 1) + " من " + total + "</div>"
        + (sc3.h ? "<h3>" + fmt(sc3.h) + "</h3>" : "")
        + sc3.ps.map(function (x) { return "<p>" + fmt(x) + "</p>"; }).join("") + "</div>"
        + '<div class="p2-navrow">'
        + '<button type="button" class="p2-btn p2-btn2" id="p2Prev"' + (cardIdx === 0 ? " disabled" : "") + ">السابق</button>"
        + '<button type="button" class="p2-btn" id="p2Next">' + (cardIdx === total - 1 ? "خلصت الشرح" : "التالي") + "</button></div>";
      var pv = bodyBox.querySelector("#p2Prev"), nx2 = bodyBox.querySelector("#p2Next");
      if (pv) pv.onclick = function () { if (cardIdx > 0) { cardIdx--; renderCardView(); } };
      if (nx2) nx2.onclick = function () { cardIdx++; renderCardView(); };
      bodyBox.scrollIntoView({ block: "start" });
    }
    function showPanel(which) {
      if (which === "sharh") { cardIdx = 0; bodyBox.hidden = false; quizBox.hidden = true; renderCardView(); }
      else if (which === "vid") { bodyBox.innerHTML = vidHTML; bodyBox.hidden = false; quizBox.hidden = true; wireVid(); bodyBox.scrollIntoView({ block: "start" }); }
      else { quizBox.hidden = false; bodyBox.hidden = true; renderStages(u, quizBox); quizBox.scrollIntoView({ block: "start" }); }
    }
    root.querySelectorAll("[data-p2m]").forEach(function (b) {
      b.addEventListener("click", function () { showPanel(b.getAttribute("data-p2m")); });
    });
    renderStages(u, quizBox);
    scr.querySelectorAll(".lesson-nav-item").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-unit") === id);
    });
    scr.scrollTop = 0;
  }

  /* ===== المراحل: 10 أسئلة في المرحلة، وآخر مرحلة بتاخد الباقي ===== */
  var PK = "kh-p2-prog-v1";
  var PASS = 0.8;          /* بوابة النجاح في المرحلة — غيّر الرقم هنا وبس */
  var PER_STAGE = 10;

  function loadAll() { try { return JSON.parse(localStorage.getItem(PK) || "{}") || {}; } catch (e) { return {}; } }
  function saveAll(o) { try { localStorage.setItem(PK, JSON.stringify(o)); } catch (e) {} }
  function getP(uid) { var a = loadAll(); return a[uid] || { done: {}, cur: null, seed: {} }; }
  function setP(uid, p) { var a = loadAll(); a[uid] = p; saveAll(a); }
  function stagesOf(u) {
    var n = u.quiz.length, out = [], i = 0;
    while (i < n) {
      var left = n - i;
      var take = (left > PER_STAGE && left - PER_STAGE < 4) ? left : Math.min(PER_STAGE, left); // باقي أقل من 4 بيتضم لآخر مرحلة
      out.push([i, i + take]);
      i += take;
    }
    return out;
  }
  function sizeOf(r) { return r[1] - r[0]; }
  function scoreOf(P, k) { var d = P.done && P.done[k]; return d && typeof d.score === "number" ? d.score : null; }
  function passedStage(P, k, r) { var sc = scoreOf(P, k); return sc !== null && sc / sizeOf(r) >= PASS; }
  function unlocked(P, st, k) { return k === 0 || passedStage(P, k - 1, st[k - 1]); }
  function needOf(r) { return Math.ceil(PASS * sizeOf(r) - 1e-9); }

  function progBar(stages, doneMap, curIdx) {
    var h = '<div class="khs-prog" aria-hidden="true">';
    stages.forEach(function (_, k) { h += '<i class="' + (doneMap[k] ? "p" : (k === curIdx ? "c" : "")) + '"></i>'; });
    return h + "</div>";
  }

  /* خلط ثابت: نفس البذرة بتدي نفس الترتيب كل مرة، عشان الطالب ما يتلخبطش لو رجع */
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffled(n, seed) {
    var a = [], r = rng(seed), i, j, tmp;
    for (i = 0; i < n; i++) a.push(i);
    for (i = n - 1; i > 0; i--) { j = Math.floor(r() * (i + 1)); tmp = a[i]; a[i] = a[j]; a[j] = tmp; }
    return a;
  }

  /* كل مرحلة مربوطة بالجزء اللي يخصها من ملخص الوحدة (بنقفّل عند العناوين) */
  function bodySlices(u, n) {
    var b = u.body || [], out = [], starts = [], k, i, d, p, found;
    if (!b.length) { for (k = 0; k < n; k++) out.push([0, 0]); return out; }
    for (k = 0; k < n; k++) {
      var target = Math.floor(k * b.length / n);
      var st = target;
      found = -1;
      for (d = 0; d < b.length && found < 0; d++) {
        var cand = [target - d, target + d];
        for (i = 0; i < cand.length; i++) {
          p = cand[i];
          if (p > 0 && p < b.length && b[p] && b[p].t === "h") { found = p; break; }
        }
      }
      if (found >= 0) st = found;
      starts.push(st);
    }
    starts[0] = 0;
    for (k = 1; k < n; k++) if (starts[k] <= starts[k - 1]) starts[k] = starts[k - 1] + 1;
    for (k = 0; k < n; k++) out.push([starts[k], (k + 1 < n ? Math.max(starts[k + 1], starts[k]) : b.length)]);
    return out;
  }

  function renderStages(u, host) {
    var st = stagesOf(u), P = getP(u.id), k, doneCount = 0, nextIdx = -1;
    for (k = 0; k < st.length; k++) {
      if (passedStage(P, k, st[k])) doneCount++;
      else if (nextIdx === -1) nextIdx = k;
    }
    var h = progBar(st, P.done, nextIdx) + '<div class="p2-meta" style="margin-bottom:8px">' + doneCount + " من " + st.length + " مراحل خلصت · البوابة " + Math.round(PASS * 100) + "%</div>";
    h += '<div class="p2-stgs">';
    st.forEach(function (r, k2) {
      var size = sizeOf(r), ok = passedStage(P, k2, r), lock = !unlocked(P, st, k2), note = "", sc = scoreOf(P, k2);
      if (ok) note = " · نتيجتك " + sc + "/" + size;
      else if (lock) note = " · مقفولة";
      else if (sc !== null) note = " · جبت " + sc + "/" + size + " ومحتاج " + needOf(r);
      else if (P.cur && P.cur.stage === k2) note = " · كمّل من مكانك";
      var sub = lock ? "🔒 مقفولة" : (size + " أسئلة");
      if (note && note.indexOf("مقفولة") === -1) sub += note;
      h += '<div class="p2-stg' + (ok ? " ok" : "") + (lock ? " lock" : "") + '">'
        + '<span class="p2-badge">' + (k2 + 1) + '</span>'
        + "<b>المرحلة " + (k2 + 1) + " من " + st.length + "</b>"
        + '<span class="p2-stg-sub">' + sub + "</span></div>";
    });
    h += '</div>';
    var label;
    if (nextIdx === -1) label = "ابدأ من أول مرحلة تاني";
    else if (P.cur && P.cur.stage === nextIdx) label = "كمّل المرحلة " + (nextIdx + 1);
    else if (scoreOf(P, nextIdx) !== null) label = "أعد المرحلة " + (nextIdx + 1);
    else label = (doneCount ? "المرحلة " + (nextIdx + 1) : "ابدأ المرحلة 1");
    h += '<button class="p2-btn" id="p2Go">' + label + "</button>";
    host.innerHTML = h;
    host.querySelector("#p2Go").addEventListener("click", function () {
      if (nextIdx === -1) { var a = loadAll(); delete a[u.id]; saveAll(a); renderStages(u, host); return; }
      runStage(u, nextIdx);
    });
  }

  function runStage(u, k) {
    var st = stagesOf(u), r = st[k], qs = u.quiz.slice(r[0], r[1]), P = getP(u.id);
    if (!P.seed) P.seed = {};
    if (P.seed[k] === undefined || P.seed[k] === null) P.seed[k] = (Math.floor(Math.random() * 1e9) + k * 7919) | 0;
    var seed = P.seed[k];
    var order = shuffled(qs.length, seed);
    var optOrder = qs.map(function (q, i) { return shuffled(q.options.length, (seed + i * 1013 + 7) | 0); });
    var cur = (P.cur && P.cur.stage === k) ? P.cur : { stage: k, qi: 0, ans: [], read: false };
    if (!cur.ans) cur.ans = [];
    titleEl.textContent = "المرحلة " + (k + 1) + " من " + st.length;
    backEl.style.display = "inline";
    backEl.onclick = function () { renderUnit(u.id); };
    function persist() { P.cur = cur; setP(u.id, P); }

    function readScreen() {
      var sl = bodySlices(u, st.length)[k] || [0, (u.body || []).length];
      var h = progBar(st, P.done, k)
        + '<div class="p2-meta" style="margin-bottom:8px">المرحلة ' + (k + 1) + " من " + st.length + " · اقرا الأول</div>"
        + '<div class="khs-panel p2-card"><h3>اقرا الجزء ده من الملخص الأول</h3>';
      for (var i = sl[0]; i < sl[1]; i++) {
        var b = (u.body || [])[i];
        if (!b) continue;
        h += (b.t === "h" ? "<h4>" + fmt(b.x) + "</h4>" : "<p>" + fmt(b.x) + "</p>");
      }
      h += "</div>"
        + '<button class="p2-btn" id="p2Start">يلا نحل أسئلة المرحلة</button>'
        + '<button class="p2-btn p2-btn2" id="p2BackUnit">رجوع للوحدة</button>';
      body.innerHTML = h;
      body.querySelector("#p2Start").addEventListener("click", function () { cur.read = true; persist(); showQ(); });
      body.querySelector("#p2BackUnit").addEventListener("click", function () { renderUnit(u.id); });
      scr.scrollTop = 0;
    }

    function showQ() {
      if (cur.qi >= qs.length) return summary();
      var qi = order[cur.qi], q = qs[qi], answered = cur.ans[qi] !== undefined, sel = cur.ans[qi];
      var h = progBar(st, P.done, k)
        + '<div class="p2-qtop"><span>سؤال ' + (cur.qi + 1) + " من " + qs.length + "</span>"
        + '<button class="p2-link" id="p2Sum">الجزء ده من الملخص</button></div>'
        + '<div class="p2-bar"><span style="width:' + Math.round((cur.qi + (answered ? 1 : 0)) / qs.length * 100) + '%"></span></div>'
        + '<div class="khs-panel p2-card"><div class="p2-qt">' + fmt(q.q) + "</div>";
      optOrder[qi].forEach(function (oi) {
        var o = q.options[oi], cls = "p2-o";
        if (answered) { if (oi === q.answer) cls += " p2-ok"; else if (oi === sel) cls += " p2-no"; }
        var isMath = !/[\u0621-\u064A]/.test(String(o));
        if (isMath) cls += " p2-mth";
        h += '<button class="' + cls + '" data-o="' + oi + '"' + (isMath ? ' dir="ltr" style="text-align:right"' : "") + (answered ? " disabled" : "") + ">" + fmt(o) + "</button>";
      });
      if (answered) h += '<div class="p2-why"><strong>' + (sel === q.answer ? "صح ✔" : "غلط ✘") + "</strong> " + fmt(q.why || "") + "</div>";
      h += "</div>";
      if (answered) h += '<button class="p2-btn" id="p2Next">' + (cur.qi === qs.length - 1 ? "شوف الخلاصة" : "السؤال الجاي ←") + "</button>";
      body.innerHTML = h;
      body.querySelector("#p2Sum").addEventListener("click", readScreen);
      body.querySelectorAll(".p2-o").forEach(function (b) {
        b.addEventListener("click", function () {
          if (cur.ans[qi] !== undefined) return;
          cur.ans[qi] = +b.getAttribute("data-o");
          persist();
          showQ();
          var nb = body.querySelector("#p2Next"); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: "nearest", behavior: "smooth" });
        });
      });
      var nx = body.querySelector("#p2Next");
      if (nx) nx.addEventListener("click", function () { cur.qi++; persist(); showQ(); scr.scrollTop = 0; });
      scr.scrollTop = 0;
    }

    function summary() {
      var score = 0, wrong = [];
      qs.forEach(function (q, i) { if (cur.ans[i] === q.answer) score++; else wrong.push(i); });
      var pass = score / qs.length >= PASS, last = k === st.length - 1, need = needOf(r);
      P.done[k] = { score: score };
      if (pass && P.seed) delete P.seed[k];
      P.cur = null;
      setP(u.id, P);
      var stars = score === qs.length ? "⭐⭐⭐" : (pass ? "⭐⭐" : "");
      var h = progBar(st, P.done, -1) + '<div class="khs-panel p2-card p2-sum"><div class="p2-big">' + score + " من " + qs.length + "</div>"
        + '<div class="p2-stars">' + stars + "</div><p>"
        + (score === qs.length ? "ممتاز! كل إجاباتك صح." : pass ? "برافو، عدّيت المرحلة. راجع الغلطات تحت." : "محتاج " + need + " صح من " + qs.length + " عشان تعدّي. راجع الغلطات وأعد المرحلة.")
        + "</p>";
      if (wrong.length) {
        h += '<h4 style="margin-top:6px">راجع غلطاتك</h4>';
        wrong.forEach(function (i) {
          var q = qs[i];
          h += '<div class="p2-wr"><div class="p2-qt">' + fmt(q.q) + '</div><div class="p2-why"><strong>الصح:</strong> ' + fmt(q.options[q.answer]) + "<br>" + fmt(q.why || "") + "</div></div>";
        });
      }
      h += "</div>";
      if (pass && !last) h += '<button class="p2-btn" id="p2Nxt">المرحلة التالية ←</button>';
      h += '<button class="p2-btn' + (pass ? " p2-btn2" : "") + '" id="p2Redo">أعد المرحلة</button>'
        + '<button class="p2-btn p2-btn2" id="p2Unit">رجوع للوحدة</button>';
      body.innerHTML = h;
      var $ = function (s2) { return body.querySelector(s2); };
      if (pass && window.khCelebrate) {
        window.khCelebrate(last ? "برافو! خلّصت الوحدة" : (score === qs.length ? "ممتاز!" : "برافو!"));
        setTimeout(function () { var l = document.querySelector(".khp-layer"); if (l) l.remove(); }, 2200);
      }
      if ($("#p2Nxt")) $("#p2Nxt").addEventListener("click", function () { runStage(u, k + 1); });
      $("#p2Redo").addEventListener("click", function () {
        delete P.done[k];
        P.cur = null;
        setP(u.id, P);
        runStage(u, k);
      });
      $("#p2Unit").addEventListener("click", function () { renderUnit(u.id); });
      scr.scrollTop = 0;
    }

    if (cur.read === false || (cur.read === undefined && !cur.ans.length && !cur.qi)) readScreen();
    else showQ();
  }

  scr.querySelector(".p2-x").addEventListener("click", function () {
    /* × لازم يقفل ويرجّع الطالب للصفحة اللي كان عليها.
       الاستثناء الوحيد: لو الطالب مالوش سنة متسجلة، نعرض اختيار السنة. */
    var y = "";
    try { y = localStorage.getItem("khatwa-year") || ""; } catch (e) {}
    if (!y && window.KH_YEAR && window.KH_YEAR.show) { window.KH_YEAR.show(); return; }
    close();
    try { if (/^#(prep2|p2-)/.test(location.hash || "")) history.replaceState(null, "", location.pathname + location.search + "#home"); } catch (e) {}
  });
  backEl.onclick = renderSubjects;

  // زرار في القائمة الرئيسية — إضافة بس، من غير أي تعديل على روابط موجودة
  function addNav() {
    var nav = document.querySelector(".main-nav");
    if (!nav || nav.querySelector("[data-p2nav]")) return;
    var a = document.createElement("a");
    a.href = "#prep2";
    a.textContent = "تانية إعدادي";
    a.setAttribute("data-p2nav", "1");
    a.addEventListener("click", function (e) { e.preventDefault(); open(); });
    var last = nav.querySelector('a[href="#reviews"]') || nav.lastElementChild;
    if (last && last.nextSibling) nav.insertBefore(a, last.nextSibling); else nav.appendChild(a);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addNav);
  else addNav();

  // كارت في الصفحة الرئيسية (ظاهر على الموبايل)
  function addHomeCard() {
    var home = document.getElementById("view-home");
    if (!home || home.querySelector("[data-p2home]")) return;
    var strip = home.querySelector(".trust-strip");
    var sec = document.createElement("section");
    sec.className = "section";
    sec.setAttribute("data-p2home", "1");
    sec.innerHTML = '<div class="container"><div class="cta-panel" style="align-items:center"><div><span class="eyebrow eyebrow-light">جديد</span><h2>مراجعات تانية إعدادي</h2><p>أسئلة بالشرح وملخصات مبنية على كتب ونماذج وزارة التربية والتعليم.</p></div><button type="button" class="btn btn-white btn-large" data-p2open>افتح المراجعات <span>←</span></button></div></div>';
    sec.querySelector("[data-p2open]").addEventListener("click", open);
    if (strip && strip.parentNode) strip.parentNode.insertBefore(sec, strip.nextSibling); else home.appendChild(sec);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addHomeCard);
  else addHomeCard();
  /* السنة هي اللي تحكم: كارت ولينك تانية إعدادي يظهروا لإعدادي بس */
  function yearIsPrep2() { try { return (localStorage.getItem("khatwa-year") || "") === "prep2"; } catch (e) { return false; } }
  function syncYearUI() {
    var ok = yearIsPrep2();
    var els = document.querySelectorAll("[data-p2nav],[data-p2home]");
    for (var i = 0; i < els.length; i++) els[i].style.display = ok ? "" : "none";
  }
  window.KH_PREP2_SYNC = syncYearUI;
  syncYearUI();
  window.addEventListener("kh-year-change", syncYearUI);
  window.KH_PREP2_OPEN = open;
  window.KH_PREP2_GO = function (subject, unit) { open({ subject: subject || "", unit: unit || "" }); };
  if (hashRoute()) setTimeout(function () { open(); }, 120);
  window.KH_PREP2_CLOSE = close;
  (function () {
    var o = window.KH_PREP2_OPEN, c = window.KH_PREP2_CLOSE;
    window.KH_PREP2_OPEN = function () { syncYearUI(); return o.apply(this, arguments); };
    window.KH_PREP2_CLOSE = function () { syncYearUI(); return c.apply(this, arguments); };
  })();
})();
