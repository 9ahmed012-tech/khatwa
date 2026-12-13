function arQ(n){if(n===1)return 'سؤال واحد';if(n===2)return 'سؤالين';if(n<=10)return n+' أسئلة';return n+' سؤالًا';}
window.khIcon=function(n,s){s=s||26;var P={
openbook:'<path d="M12 6.5C10.5 5 8.5 4.3 5.5 4.3c-.8 0-1.5.1-2 .3v13.2c.5-.2 1.2-.3 2-.3 3 0 5 .7 6.5 2.2"/><path d="M12 6.5c1.5-1.5 3.5-2.2 6.5-2.2.8 0 1.5.1 2 .3v13.2c-.5-.2-1.2-.3-2-.3-3 0-5 .7-6.5 2.2"/><path d="M12 6.5v13.2"/><path d="M6.5 8.5h3M6.5 11.5h3M14.5 8.5h3M14.5 11.5h3"/>',
play:'<path d="M8 5v14l11-7z"/>',
file:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h5"/>',
home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M9 7h6"/>',
code:'<path d="M8 7l-5 5 5 5"/><path d="M16 7l5 5-5 5"/><path d="M14 4l-4 16"/>',
chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/>',
plan:'<rect x="4" y="4" width="16" height="17" rx="2"/><path d="M9 2.5v3M15 2.5v3"/><path d="M8 12l2 2 4-4"/><path d="M8 17.5h8"/>',
trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4"/><path d="M12 13v4M8 20h8M10 17h4"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3.5 3.5 3.5 14.5 0 18-3.5-3.5-3.5-14.5 0-18z"/>',
bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
note:'<path d="M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6z"/><path d="M9 3v18M12 8h4M12 12h4"/>',
hour:'<path d="M6 3h12M6 21h12"/><path d="M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/>',
star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
check:'<path d="M5 12l5 5 9-10"/>',
moon:'<path d="M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
flame:'<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>'};
return '<svg class="khi" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-0.2em;flex-shrink:0">'+(P[n]||'')+'</svg>';};
window.khToast=function(m){var d=document.createElement("div");d.className="kh-toast";d.textContent=m;
 if(document.documentElement.classList.contains("kh-quiz")){
  var nx=[].slice.call(document.querySelectorAll("button")).filter(function(b){return /التالي|شوف النتيجة/.test(b.textContent)&&b.offsetParent})[0];
  var host=nx&&nx.parentElement;
  if(host&&host.parentElement){d.style.cssText="position:static;margin:12px auto 0;max-width:94%;background:#2e1e4f;color:#fff;padding:10px 16px;border-radius:12px;font-size:14px;text-align:center;box-shadow:0 6px 18px #0003";host.parentElement.insertBefore(d,host);setTimeout(function(){d.remove()},3200);return}
 }
 d.style.cssText="position:fixed;left:50%;transform:translateX(-50%);bottom:92px;max-width:90%;background:#2e1e4f;color:#fff;padding:12px 18px;border-radius:14px;z-index:999;font-size:14px;text-align:center;box-shadow:0 8px 24px #0004";document.body.appendChild(d);setTimeout(function(){d.remove()},3200);};
document.addEventListener("DOMContentLoaded", function () {
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const bold = s => esc(s).replace(/\*\*\*/g, " \u2016 ").replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch { return d; } };
  const save = (k, v) => { localStorage.setItem(k, JSON.stringify(v)); };
  const T = window.KH_TRACKS || {};
  // خلط ترتيب الاختيارات مرة واحدة عند التحميل (الصح مش دايمًا الأول)
  (function () {
    const sh = q => { if (!q || !q.options || q.__sh) return; const ix = q.options.map((_, k) => k).sort(() => Math.random() - .5); q.options = ix.map(k => q.options[k]); q.answer = ix.indexOf(q.answer); q.__sh = 1; };
    Object.values(T).forEach(t => { t.lessons.forEach(l => (l.quiz || []).forEach(sh)); (t.exams || []).forEach(e => (e.quiz || []).forEach(sh)); });
  })();
  const main = $("#appMain");
  if (!main) return;

  // ---------- styles ----------
  const st = document.createElement("style");
  st.textContent = `
  .kh-progwrap{display:block}.kh-gsec{margin-bottom:28px}.kh-ghead{margin:0 0 14px;padding-bottom:8px;border-bottom:1px solid var(--border)}.kh-ghead h2{margin:0 0 4px;font-size:20px}.kh-ghead p{margin:0;font-size:13px}
  .kh-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px}
  .kh-grid:has(.kh-tile){grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}@media(min-width:760px){.kh-grid:has(.kh-tile){grid-template-columns:repeat(3,minmax(0,1fr))}}
  .kh-tile{cursor:pointer;text-align:center;padding:16px 10px 14px;display:flex;flex-direction:column;align-items:center;gap:6px;transition:transform .15s,box-shadow .15s}.kh-tile:active{transform:scale(.97)}.kh-tile h3{margin:2px 0 0;font-size:15px;line-height:1.35}.kh-tile .kh-ico{width:46px;height:46px;font-size:18px}.kh-tile small{font-size:11.5px}.kh-tile .kh-bar{width:100%;margin:2px 0}.kh-pill{display:inline-block;margin-top:2px;padding:6px 14px;border-radius:999px;background:#6240a5;color:#fff;font-size:12.5px;font-weight:800}.kh-gsec{margin-bottom:6px}.kh-ghead p{display:none}
  .kh-card{background:#fff;border:1px solid var(--border);border-radius:19px;padding:20px;box-shadow:0 8px 30px #2e1e4f08}
  .kh-card h3{margin:6px 0}.kh-ico{display:grid;place-items:center;width:54px;height:54px;border-radius:15px;background:#f0eafb;color:#6944a9;font-weight:800;font-size:20px}
  .kh-bar{height:8px;border-radius:8px;background:#ece7f4;overflow:hidden;margin:10px 0}.kh-bar span{display:block;height:100%;background:var(--primary)}
  .kh-lay{display:grid;grid-template-columns:.7fr 1.3fr;gap:22px;align-items:start}
  .kh-side{display:grid;gap:8px}
  .kh-li{display:flex;gap:10px;align-items:center;text-align:right;background:#faf9fd;border:1px solid var(--border);border-radius:12px;padding:10px 12px;cursor:pointer;font:inherit;color:inherit}
  .kh-li.lock{opacity:.6}.kh-li.lock b{background:#eee;color:#777}.lesson-nav-item.locked{opacity:.6}.lesson-nav-item.locked .lesson-index{background:#eee;color:#777}.khi{display:inline-block}
  .kh-gg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.kh-gc{padding:14px 6px;border-radius:12px;border:1px solid var(--border);background:#f0eafb;font:inherit;cursor:pointer;direction:ltr;font-weight:700}.kh-gc.sel{background:#ffe9a8}.kh-gc.ok{background:#e1f4eb;border-color:#258263}.kh-game{background:#faf9fd;border:1px dashed var(--border);border-radius:14px;padding:12px;margin-top:10px}
  .kh-soonl{display:grid;gap:12px;margin-bottom:16px}.kh-soonc{display:flex;gap:14px;align-items:center}.kh-soont{background:#fff3d9;color:#8a6212;border-radius:99px;padding:2px 10px;font-size:11px;font-weight:700}
  .kh-li.on{border-color:var(--primary);background:#f0eafb}.kh-li b{display:grid;place-items:center;width:26px;height:26px;border-radius:8px;background:#fff;color:var(--primary);font-size:12px}
  .kh-li.done b{background:#e1f4eb;color:#258263}
  @media(max-width:760px){.page-hero{padding-block:20px 16px!important}.page-hero h1{font-size:23px!important;margin:6px 0!important;line-height:1.35}.page-hero p{font-size:13px!important;line-height:1.6!important;margin:4px 0!important}.page-hero .eyebrow{font-size:12px}.page-hero .breadcrumb{margin:0 0 4px}
  .section{padding-block:20px!important}.filter-row h2,.kh-ghead h2{font-size:18px!important}
  #khTrack[data-scr=list] .kh-side{grid-template-columns:1fr 1fr!important;gap:8px!important;max-width:none!important}#khTrack[data-scr=list] .kh-side>h3,#khTrack[data-scr=list] .kh-side>a{grid-column:1/-1}
  #khTrack[data-scr=list] .kh-li{flex-direction:column;text-align:center;padding:10px 8px;gap:6px;min-height:96px;justify-content:center;align-items:center}
  #khTrack[data-scr=list] .kh-li span{font-size:12.5px;line-height:1.45;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}}
  .kh-main{background:#fff;border:1px solid var(--border);border-radius:21px;padding:26px;box-shadow:0 8px 30px #2e1e4f08}
  .kh-code{width:100%;min-height:210px;direction:ltr;text-align:left;font-family:Consolas,monospace;font-size:13px;line-height:1.6;border:1px solid var(--border);border-radius:12px;padding:12px;background:#1f1b2e;color:#f4f0ff;resize:vertical;box-sizing:border-box}
  .kh-prev{width:100%;height:220px;border:1px solid var(--border);border-radius:12px;background:#fff;margin-top:10px}
  .kh-out{direction:ltr;text-align:left;background:#12101c;color:#9ff0c0;border-radius:12px;padding:10px 12px;font-family:Consolas,monospace;font-size:12px;min-height:40px;white-space:pre-wrap;margin-top:8px}
  .kh-row{display:flex;flex-wrap:wrap;gap:10px;margin:12px 0}
  .kh-opt{display:block;width:100%;text-align:start;margin:6px 0;padding:10px 12px;border-radius:10px;border:1px solid var(--border);background:#faf9fd;cursor:pointer;font:inherit;color:inherit}
  .kh-opt.ok{background:#e1f4eb;border-color:#258263}.kh-opt.bad{background:#fde8e8;border-color:#c0392b}
  .kh-why{font-size:13px;margin-top:6px;color:var(--muted)}
  .kh-flash{min-height:170px;display:grid;place-items:center;text-align:center;border-radius:19px;background:#f0eafb;cursor:pointer;padding:20px;font-size:28px;font-weight:800;color:#6944a9;user-select:none}
  .kh-flash small{display:block;font-size:14px;font-weight:400;color:#555;margin-top:8px}
  .kh-badge{display:inline-flex;gap:6px;align-items:center;padding:7px 12px;border-radius:999px;background:#fff3d9;color:#8a6212;font-weight:700;font-size:13px;margin:4px}
  .kh-badge.off{background:#eee;color:#999;filter:grayscale(1)}
  .kh-in{width:100%;padding:10px 12px;border:1px solid var(--border);border-radius:10px;font:inherit;box-sizing:border-box}
  .kh-dots{display:flex;flex-wrap:wrap;gap:4px;margin:8px 0 6px}.kh-dot{width:10px;height:10px;border-radius:50%;background:#e4dcf2;display:inline-block}.kh-dot.d{background:#6240a5}.kh-dot.n{background:#fff;border:2px solid #6240a5;width:10px;height:10px;box-sizing:border-box}.kh-dot.l{background:#e4dcf2}
  .kh-prow{display:block;text-decoration:none;color:inherit;padding:12px 0;border-top:1px solid var(--border)}.kh-prow:first-of-type{border-top:0}.kh-prow b{display:flex;justify-content:space-between;gap:8px}
  .kh-resume{display:flex;align-items:center;justify-content:space-between;gap:10px;background:#6240a5;color:#fff;border-radius:18px;padding:14px 16px;margin-bottom:16px;text-decoration:none;cursor:pointer;border:0;width:100%;font:inherit;text-align:right}.kh-resume small{color:#e6dcf7;display:block}
  .kh-step{display:flex;gap:8px;align-items:center;margin:6px 0}
  .kh-xp{white-space:nowrap;flex-shrink:0;display:inline-flex;gap:6px;align-items:center;font-weight:800;color:var(--primary);background:#f0eafb;border-radius:999px;padding:6px 12px;font-size:13px;cursor:pointer}
  .kh-main code{direction:ltr;unicode-bidi:isolate;display:inline-block;white-space:pre-wrap}
  @media(max-width:800px){.kh-lay{grid-template-columns:1fr}}
  html.dark .kh-code,html.dark .kh-out,html.dark .kh-prev{filter:invert(1) hue-rotate(180deg)}
  `;
  document.head.appendChild(st);

  // ---------- state helpers (all khatwa-* so they sync to the account) ----------
  const addXP = n => { const x = load("khatwa-xp", 0) + n; save("khatwa-xp", x); renderXP(); };
  const level = () => Math.floor(load("khatwa-xp", 0) / 100) + 1;
  const done = () => load("khatwa-track-done", {});
  const answered = () => load("khatwa-q-done", {});
  const mistakes = () => load("khatwa-mistakes", []);
  // تسجيل التقدم تلقائيًا: أي إشارة حقيقية إن الدرس اتقرا/اتحل بتتحسب لوحدها، من غير ما الطالب يفتكر يضغط زرار
  const markSeen = (id, k) => {
    if (!id || k == null || k < 0) return false;
    const d = done(); d[id] = d[id] || [];
    if (d[id].indexOf(k) !== -1) return false;
    d[id].push(k); save("khatwa-track-done", d);
    return true;
  };
  const clearSeen = () => { if (window.__khSeenIv) { clearInterval(window.__khSeenIv); window.__khSeenIv = null; } };

  // ---------- nav ----------
  const nav = $(".main-nav");
  const mk = (id, label) => { const a = document.createElement("a"); a.href = "#" + id; a.dataset.view = id; a.textContent = label; return a; };
  if (nav) { nav.appendChild(mk("library", "المكتبة")); nav.appendChild(mk("goals", "أهدافي")); nav.appendChild(mk("me", "إنجازاتي")); }
  const xpChip = document.createElement("span");
  xpChip.className = "kh-xp"; xpChip.title = "نقاطك ومستواك"; xpChip.addEventListener("click", () => window.navigateKhatwa("me"));
  const hdr = $(".nav-actions") || $("header");
  function renderXP() { xpChip.innerHTML = window.khIcon("star", 16) + " " + load("khatwa-xp", 0); }
  renderXP();
  const tgl = $("#themeToggle");
  if (tgl && tgl.parentNode) tgl.parentNode.insertBefore(xpChip, tgl);

  // ---------- views ----------
  const mkView = (id, html) => { const d = document.createElement("div"); d.className = "spa-view"; d.id = "view-" + id; d.hidden = true; d.innerHTML = html; main.appendChild(d); return d; };
  const hero = (e, h, p) => `<section class="page-hero compact-hero"><div class="container"><span class="eyebrow">${e}</span><h1>${h}</h1><p>${p}</p></div></section>`;
  mkView("track", `<div id="khTrack"></div>`);
  mkView("library", hero("كتب رسمية", "المكتبة الرسمية.", "كتب الوزارة بتتعرض من موقع الوزارة نفسه.") + `<section class="section"><div class="container" id="khLib"></div></section>`);
  mkView("goals", hero("المستقبل بيتبني بخطوات", "أهدافي <span>وخطتي.</span>", "حدد هدف، قسّمه لخطوات، وتابع تقدمك. وتعلّم الإنجليزي بالكروت.") + `<section class="section"><div class="container" id="khGoals"></div></section>`);
  mkView("soon", hero("بنجهّز لك أكتر", "المميزات <span>القادمة.</span>", "دي حاجات بنشتغل عليها. هتتفتح تدريجيًا وإنت بتتعلم.") + `<section class="section"><div class="container"><div class="kh-soonl" id="khSoon"></div><div class="kh-row"><a class="btn btn-primary" href="#home" data-view="home">رجوع للرئيسية</a></div></div></section>`);
  mkView("me", hero("رحلتك", "إنجازاتي <span>ونقاطي.</span>", "نقاطك ومستواك وأوسمتك وتحدي النهاردة وكراسة أخطائك.") + `<section class="section"><div class="container" id="khMe"></div></section>`);

  // ---------- router wrapper ----------
  mkView("reviews", hero("مراجعات مجانية", "المراجعات المجانية.", "مراجعات لمدرّسين معروفين على يوتيوب، من قنواتهم الرسمية. اختار المادة، وشوف المراجعة هنا من غير ما تسيب الموقع.") + `<section class="section"><div class="container"><div id="khReviews"></div></div></section>`);
  if (window.khRenderReviews) window.khRenderReviews();

  const mine = ["track", "goals", "me", "soon", "library", "reviews"];
  const orig = window.navigateKhatwa;
  window.navigateKhatwa = function (v, id) {
    if (mine.includes(v)) {
      $$(".spa-view").forEach(x => x.hidden = x.id !== "view-" + v);
      $$(".main-nav a").forEach(a => a.classList.toggle("active", a.dataset.view === (v === "track" ? "programming" : v)));
      document.title = ({ track: "مسارات البرمجة", goals: "أهدافي", me: "إنجازاتي", soon: "المميزات القادمة", library: "المكتبة" }[v]) + " | خطوة";
      if (v === "track") renderTrack(id);
      if (v === "goals") renderGoals();
      if (v === "me") renderMe();
      if (v === "soon") renderSoon();
      if (v === "library" && window.khRenderLibrary) window.khRenderLibrary($("#khLib"));
      window.scrollTo({ top: 0, behavior: "smooth" });
      history.replaceState(null, "", "#" + (v === "track" && id ? "track/" + id : v));
    } else {
      mine.forEach(m => { const e = $("#view-" + m); if (e) e.hidden = true; });
      orig.apply(this, arguments);
      if (v === "programming") { window.__khProgSub = false; renderProgramming(); }
    }
  };

  // ---------- programming landing ----------
  function dotsFor(id) {
    const t = T[id], d = done()[id] || [], exd = load("khatwa-exam-done", {})[id] || {};
    let nextSet = false;
    const ds = t.lessons.map((l, k) => { const dn = d.includes(k); let c = dn ? "d" : (!nextSet ? "n" : "l"); if (!dn && !nextSet) nextSet = true; return `<i class="kh-dot ${c}" title="${esc(l.title)}"></i>`; }).join("");
    const ex = (t.exams || []).filter(e => exd[e.id]).length;
    return `<div class="kh-dots" dir="ltr">${ds}</div><small class="muted">${d.length}/${t.lessons.length} درس · ${ex}/${(t.exams || []).length} امتحان</small>`;
  }
  function trackPct(id) { const t = T[id]; const d = done()[id] || []; const exd = load("khatwa-exam-done", {})[id] || {}; const total = t.lessons.length + ((t.exams || []).length); const dn2 = d.length + (t.exams || []).filter(e => exd[e.id]).length; return total ? Math.min(100, Math.round(100 * dn2 / total)) : 0; }
  function renderProgramming() {
    const grid = $("#view-programming .course-grid, #view-programming .kh-progwrap");
    if (!grid) return;
    grid.className = "kh-progwrap";
    const card = id => { const t = T[id]; const p = trackPct(id); return `<div class="kh-card kh-tile" data-view="track" data-subject="${id}" role="button" tabindex="0"><div class="kh-ico">${esc(t.icon)}</div><h3>${esc(t.title)}</h3><small class="muted">${t.lessons.length === 1 ? "درس واحد" : t.lessons.length + " دروس"}${(t.exams || []).length ? " · " + (t.exams || []).length + " امتحانات" : ""}</small><div class="kh-bar"><span style="width:${p}%"></span></div><span class="kh-pill">${p ? "كمّل ‹ " + p + "%" : "ابدأ ‹"}</span></div>`; };
    const ids = Object.keys(T);
    const G = window.KH_GROUPS || {};
    const isM = id => (T[id].group || "prog") === "ministry";
    const sec = (key, list) => list.length ? `<section class="kh-gsec"><div class="kh-ghead"><h2>${esc((G[key] || {}).title || key)}</h2><p class="muted">${esc((G[key] || {}).note || "")}</p></div><div class="kh-grid">${list.map(card).join("")}</div></section>` : "";
    const big = (ic, tt, sub, attrs) => `<div class="kh-card kh-tile" ${attrs} role="button" tabindex="0" style="min-height:150px"><div class="kh-ico">${ic}</div><h3>${tt}</h3><small class="muted">${sub}</small></div>`;
    if (window.__khProgSub) {
      grid.innerHTML = `<button class="ksm-back" id="khProgBack" style="margin:0 0 12px;background:var(--primary-light);color:var(--primary);border:0;border-radius:999px;padding:7px 14px;font:inherit;font-weight:700;cursor:pointer">→ رجوع</button>` + sec("prog", ids.filter(id => !isM(id)));
      const bk = $("#khProgBack"); if (bk) bk.onclick = () => { if (window.khNavBack && window.khNavBack("prog")) return; window.__khProgSub = false; renderProgramming(); window.scrollTo({ top: 0 }); };
      return;
    }
    const pg = T.progai;
    grid.innerHTML = `<section class="kh-gsec"><div class="kh-grid">${pg ? big("🏛️", "برمجة الوزارة", "منهج الوزارة · " + pg.lessons.length + " درس", `data-view="track" data-subject="progai"`) : ""}${big("💻", "تعلّم البرمجة", "HTML · CSS · JavaScript · Python", `id="khProgLearn"`)}</div></section>`;
    const lb = $("#khProgLearn"); if (lb) { const go = () => { if (window.khNavLayer) window.khNavLayer(() => { window.__khProgSub = false; renderProgramming(); }, "prog"); window.__khProgSub = true; renderProgramming(); window.scrollTo({ top: 0 }); }; lb.onclick = go; lb.onkeydown = e => { if (e.key === "Enter") go(); }; }
  }
  renderProgramming();
  // ---------- المناهج: مواد الثانية بكالوريا فقط (مسارات الوزارة) ----------
  function renderCurriculum() {
    const g = $("#subjectGrid"); if (!g) return;
    g.className = "kh-grid"; g.style.display = "grid";
    const ids = Object.keys(T).filter(id => (T[id].group || "prog") === "ministry");
    g.innerHTML = ids.map(id => { const t = T[id], p = trackPct(id); return `<div class="kh-card kh-tile" data-kc data-view="track" data-subject="${id}" role="button" tabindex="0"><div class="kh-ico">${esc(t.icon)}</div><h3>${esc(t.title)}</h3><small class="muted">${t.lessons.length} درسًا · ${(t.exams || []).length} امتحانات</small><div class="kh-bar"><span style="width:${p}%"></span></div><span class="kh-pill">${p ? "كمّل ‹ " + p + "%" : "ابدأ ‹"}</span></div>`; }).join("");
    const si = $("#subjectSearch"), nm = $("#noSubjects");
    if (si && !si.__kc) { si.__kc = 1; si.addEventListener("input", () => { const q = si.value.trim().toLocaleLowerCase("ar"); let v = 0; $$("[data-kc]").forEach(c => { const ok = c.textContent.toLocaleLowerCase("ar").includes(q); c.hidden = !ok; if (ok) v++; }); if (nm) nm.classList.toggle("visible", v === 0); }); }
  }
  renderCurriculum();


  // ---------- الزبدة (ملخص + اختبر نفسك) ----------
  function openRecap(id, lessonIdxs, poolIdxs, titleOverride) {
    const t = T[id];
    const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const pool = [];
    poolIdxs.forEach(k => { const l = t.lessons[k]; l.quiz.forEach((x, qi) => pool.push({ q: x.q, options: x.options, answer: x.answer, why: x.why, key: id + ":" + k + ":" + qi })); });
    const nbq = mistakes().filter(m => m.track === t.title && m.opts).map(m => ({ q: m.q, options: m.opts, answer: m.ans, why: m.why, nb: true, key: m.key }));
    const old = document.getElementById("khRecap"); if (old) old.remove();
    const ov = document.createElement("div"); ov.id = "khRecap"; ov.setAttribute("data-kh-nox", "");
    ov.style.cssText = "position:fixed;inset:0;z-index:99995;background:rgba(30,16,60,.55);display:flex;align-items:flex-end;justify-content:center";
    const multi = lessonIdxs.length > 1;
    const sections = lessonIdxs.map(k => { const l = t.lessons[k]; const fig = (l.body || []).find(b => b.t === "svg");
      return (multi ? `<h3 style="margin:16px 0 4px;color:#5b4a91">${esc(l.title)}</h3>` : "") + `<h3 style="margin:10px 0 6px">أهم النقط</h3><ul style="padding-inline-start:20px;line-height:1.95;margin:0 0 6px">${(l.recap || []).map(x => "<li>" + bold(x) + "</li>").join("")}</ul>` + (fig ? '<figure style="margin:14px 0;padding:12px 10px 6px;background:#faf8ff;border:1px solid #e6e0f5;border-radius:16px"><div dir="auto" style="font-size:13px;font-weight:700;color:#5b4a91;margin-bottom:6px;text-align:start">' + esc(fig.hd || "الرسمة") + "</div>" + fig.x + "</figure>" : ""); }).join("");
    const title = titleOverride || (multi ? t.title : t.lessons[lessonIdxs[0]].title);
    const draw = () => {
      const seen = new Set(), all = shuffle(nbq).concat(shuffle(pool)).filter(x => { if (seen.has(x.q)) return false; seen.add(x.q); return true; });
      const qs = all.slice(0, Math.min(multi ? 15 : 12, all.length));
      const qh = qs.map((x, k) => { const idx = shuffle(x.options.map((o, j) => j)); return `<div class="kh-q" data-k="${k}"><p dir="auto"><b>${k + 1}. ${esc(x.q)}</b>${x.nb ? ' <small style="color:#b07b12">(من كراسة الأخطاء)</small>' : ""}</p>${idx.map(j => `<button dir="auto" class="kh-opt" data-j="${j}">${esc(x.options[j])}</button>`).join("")}<div class="kh-why" dir="auto"></div></div>`; }).join("");
      ov.innerHTML = `<div style="background:#fff;width:100%;max-width:720px;max-height:92vh;overflow:auto;border-radius:22px 22px 0 0;padding:18px 16px 28px;box-sizing:border-box"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:6px"><h2 style="margin:0;font-size:20px">الزبدة</h2><button type="button" class="btn btn-small btn-light" id="khRcX">إغلاق ✕</button></div><p class="muted" style="margin:0 0 10px">${esc(title)}</p>${sections}
      <h3 style="margin:14px 0 4px">اختبر نفسك</h3><p class="muted" style="margin:0 0 8px">${qs.length} سؤال بترتيب عشوائي من أسئلة ${multi ? "الوحدة" : "دروس الوحدة"}${nbq.length ? " ومن كراسة أخطائك" : ""}. كل مرة بيتغير الترتيب.</p>${qh}<div id="khRcRes" class="kh-why" style="margin:10px 0"></div><button type="button" class="btn btn-primary" id="khRcAgain">جولة جديدة</button></div>`;
      let right = 0, n = 0;
      $$(".kh-q", ov).forEach(box => {
        const x = qs[+box.dataset.k];
        $$(".kh-opt", box).forEach(b => b.onclick = () => {
          const j = +b.dataset.j; $$(".kh-opt", box).forEach(o => o.disabled = true);
          $$(".kh-opt", box).find(o => +o.dataset.j === x.answer).classList.add("ok");
          const w = $(".kh-why", box); n++;
          if (j === x.answer) { right++; w.textContent = "✓ صح! " + x.why; if (x.nb) save("khatwa-mistakes", mistakes().filter(z => z.key !== x.key)); }
          else { b.classList.add("bad"); if (window.KHExplain) KHExplain.fb(w, { track: id, q: x.q, chosen: x.options[j], right: x.options[x.answer], why: x.why, lesson: +(x.key.split(":")[1]) }); else w.textContent = "✗ غلط. " + x.why; const m = mistakes(); if (!m.find(z => z.key === x.key)) { const kk = x.key.split(":"); m.push({ key: x.key, track: t.title, lesson: (t.lessons[+kk[1]] || {}).title || "", q: x.q, yours: x.options[j], right: x.options[x.answer], why: x.why, opts: x.options, ans: x.answer }); save("khatwa-mistakes", m); } }
          if (n === qs.length) $("#khRcRes", ov).innerHTML = "<b>نتيجتك: " + right + " من " + qs.length + " (" + Math.round(100 * right / qs.length) + "%)</b>";
        });
      });
      $("#khRcX", ov).onclick = () => ov.remove();
      $("#khRcAgain", ov).onclick = () => { draw(); ov.firstChild.scrollTop = 0; };
    };
    draw(); document.body.appendChild(ov);
    ov.addEventListener("click", e => { if (e.target === ov) ov.remove(); });
  }
  const unitOf = l => { const m = /(\d+)-\d+/.exec(l.title) || /[\u00b7]\s*(\d+)\.\d+/.exec(l.title); return m ? m[1] : "0"; };
  function openRecapPicker() {
    const old = document.getElementById("khRecapPick"); if (old) old.remove();
    const ids = Object.keys(T).filter(id => T[id].group === "ministry");
    const ov = document.createElement("div"); ov.id = "khRecapPick"; ov.setAttribute("data-kh-nox", "");
    ov.style.cssText = "position:fixed;inset:0;z-index:99994;background:rgba(30,16,60,.55);display:flex;align-items:flex-end;justify-content:center";
    const box = h => `<div style="background:#fff;width:100%;max-width:720px;max-height:92vh;overflow:auto;border-radius:22px 22px 0 0;padding:18px 16px 28px;box-sizing:border-box">${h}</div>`;
    const showTracks = () => {
      ov.innerHTML = box(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><h2 style="margin:0;font-size:20px">⚡ الزبدة</h2><button type="button" class="btn btn-small btn-light" id="khRpX">إغلاق ✕</button></div><p class="muted">اختار المادة، وبعدها الوحدة أو الدرس، وشوف ملخصه واختبر نفسك على طول من غير ما تدخل الدرس.</p>` + ids.map(id => `<button type="button" class="btn btn-light" data-t="${id}" style="display:block;width:100%;text-align:right;margin:8px 0;padding:14px">${esc(T[id].icon)} ${esc(T[id].title)}</button>`).join(""));
      $("#khRpX", ov).onclick = () => ov.remove();
      $$("[data-t]", ov).forEach(b => b.onclick = () => showUnits(b.dataset.t));
    };
    const showUnits = id => {
      const t = T[id], units = {};
      t.lessons.forEach((l, k) => { (units[unitOf(l)] = units[unitOf(l)] || []).push(k); });
      const uTitle = u => { const e = (t.exams || []).find(x => x.unit && x.covers.every(c => units[u].includes(c))); return e ? e.title.replace(/^امتحان الوحدة\s*[—-]\s*/, "") : ""; };
      ov.innerHTML = box(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><button type="button" class="btn btn-small btn-light" id="khRpB">→ رجوع</button><button type="button" class="btn btn-small btn-light" id="khRpX">إغلاق ✕</button></div><h2 style="margin:0 0 6px;font-size:19px">${esc(t.title)}</h2>` + Object.keys(units).map(u => `<div style="border:1px solid #e6e0f5;border-radius:16px;padding:12px;margin:10px 0"><b>وحدة ${u}${uTitle(u) ? ": " + esc(uTitle(u)) : ""}</b><div style="margin:8px 0"><button type="button" class="btn btn-small btn-primary" data-u="${u}">⚡ زبدة الوحدة كلها</button></div>` + units[u].map(k => `<button type="button" class="btn btn-small btn-light" data-l="${k}" style="display:block;width:100%;text-align:right;margin:5px 0">${esc(t.lessons[k].title)}</button>`).join("") + "</div>").join(""));
      $("#khRpX", ov).onclick = () => ov.remove(); $("#khRpB", ov).onclick = showTracks;
      $$("[data-u]", ov).forEach(b => b.onclick = () => { const ix = units[b.dataset.u]; ov.remove(); openRecap(id, ix, ix, t.title + " — وحدة " + b.dataset.u); });
      $$("[data-l]", ov).forEach(b => b.onclick = () => { const k = +b.dataset.l; ov.remove(); openRecap(id, [k], units[unitOf(t.lessons[k])]); });
    };
    showTracks(); document.body.appendChild(ov);
    ov.addEventListener("click", e => { if (e.target === ov) ov.remove(); });
  }
  window.khOpenRecapPicker = openRecapPicker;
  const addEntries = () => {
    window.khOpenRecap = openRecapPicker;

  };
  addEntries(); [300, 1200, 3000].forEach(ms => setTimeout(addEntries, ms));
  document.addEventListener("click", () => setTimeout(addEntries, 50), true);

  // ---------- track player ----------
  let cur = { id: "html", i: 0 };
  function renderTrack(id, i) {
    renderTrack0(id, i);
    if (id && T[id] && i !== undefined) { const k = (cur && cur.id === id) ? cur.i : i; const l = T[id].lessons[k]; if (l) save("khatwa-last", { id, i: k, title: l.title, at: Date.now() }); }
    khShape(i === undefined ? "list" : "lesson");
    if (window.khNavScreen && id && T[id]) window.khNavScreen(id, i === undefined ? "list" : "lesson");
    khProgTabs(id);
  }
  // ---------- برمجة: شرح | مراجعة ----------
  window.khRenderTrack = (id, i) => renderTrack(id, i);
  function khProgTabs(id) {
    const PG = ["progai", "html", "css", "js", "python"];
    const host = $("#khTrack"); if (!host || PG.indexOf(id) < 0) return;
    const old = $("#khPgTabs"); if (old) old.remove();
    const bar = document.createElement("div"); bar.id = "khPgTabs"; bar.setAttribute("data-kh-nox", "");
    bar.style.cssText = "display:flex;gap:8px;max-width:560px;margin:12px auto 0;padding:0 14px";
    const mk = (txt, on) => { const b = document.createElement("button"); b.type = "button"; b.textContent = txt; b.style.cssText = "flex:1;border:0;border-radius:999px;padding:11px 8px;font:inherit;font-weight:800;cursor:pointer;" + (on ? "background:var(--primary);color:#fff" : "background:var(--primary-light);color:var(--primary)"); return b; };
    const a = mk("شرح", true), r = mk("مراجعة", false);
    r.onclick = () => khOpenReview(id);
    bar.appendChild(a); bar.appendChild(r); host.insertBefore(bar, host.firstChild);
  }
  // ---------- رسومات المراجعة لمسارات الكود ----------
  function khRevSvg(id, k) {
    const P = "#6240a5", LP = "#efe8fb", G = "#d7b978";
    const e = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const R = (x, y, w, h, t, o) => { o = o || {}; return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx == null ? 10 : o.rx}" fill="${o.f || LP}" stroke="${o.s || P}" stroke-width="${o.sw || 1.6}"${o.d ? ' stroke-dasharray="4 3"' : ""}/>` + (t ? T(x + w / 2, y + h / 2 + 5, t, o) : ""); };
    const T = (x, y, t, o) => { o = o || {}; return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${o.fs || 13}" font-weight="${o.fw || 700}" fill="${o.c || P}"${o.ltr ? ' direction="ltr"' : ""} font-family="inherit">${e(t)}</text>`; };
    const A = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${P}" stroke-width="2" marker-end="url(#ah)"/>`;
    const L = { ltr: 1 };
    const F = {
      "html0": () => R(120, 6, 80, 26, "<html>", L) + A(140, 32, 85, 50) + A(180, 32, 235, 50) + R(45, 50, 80, 26, "<head>", L) + R(195, 50, 80, 26, "<body>", L) + A(85, 76, 85, 96) + A(215, 76, 180, 96) + A(255, 76, 270, 96) + R(50, 96, 70, 26, "<title>", L) + R(145, 96, 60, 26, "<h1>", L) + R(235, 96, 60, 26, "<p>", L) + T(160, 138, "الصفحة شجرة: كل وسم جوه وسم", { fs: 12, fw: 600, c: "#6b6480" }),
      "html1": () => T(160, 36, "<h1> عنوان كبير", { fs: 26, ltr: 0 }) + T(160, 66, "<h3> عنوان متوسط", { fs: 18 }) + T(160, 90, "<h6> أصغر عنوان", { fs: 13 }) + T(160, 118, "كل ما الرقم يكبر العنوان يصغر", { fs: 12, fw: 600, c: "#6b6480" }),
      "html2": () => R(15, 15, 110, 34, '<a href="...">', L) + A(125, 32, 190, 32) + R(190, 15, 115, 34, "صفحة تانية") + R(15, 75, 110, 34, '<img src="...">', L) + A(125, 92, 190, 92) + R(190, 75, 115, 34, "صورة بتظهر", { f: "#fff6df", s: G }),
      "html3": () => [0, 1, 2].map(i => [0, 1].map(j => R(15 + i * 52, 15 + j * 32, 50, 30, j ? "2" : "خانة", { rx: 4, fs: 12 })).join("")).join("") + T(90, 100, "<table>", { ltr: 1 }) + R(190, 12, 115, 26, "اسمك", { f: "#fff", rx: 6, fw: 400 }) + R(190, 46, 115, 26, "ايميلك", { f: "#fff", rx: 6, fw: 400 }) + R(215, 82, 65, 26, "إرسال", { f: P, c: "#fff", rx: 13 }).replace(`fill="${P}">إرسال`, `fill="#fff">إرسال`) + T(250, 124, "<form>", { ltr: 1 }),
      "html4": () => R(20, 8, 280, 24, "<header>", L) + R(20, 38, 60, 62, "<nav>", L) + R(86, 38, 140, 62, "<main>", L) + R(232, 38, 68, 62, "<aside>", L) + R(20, 106, 280, 24, "<footer>", L),
      "html5": () => R(70, 6, 180, 126, "", { rx: 14, f: "#fff" }) + `<circle cx="160" cy="40" r="22" fill="${LP}" stroke="${P}" stroke-width="1.6"/>` + T(160, 45, "صورتك", { fs: 11 }) + T(160, 82, "اسمك <h1>", { fs: 14 }) + T(160, 102, "نبذة عنك <p>", { fs: 12, fw: 500 }) + T(160, 122, "هواياتك <ul>", { fs: 12, fw: 500 }),
      "css0": () => ["#d93636", "#2e7d32", "#1e5fbf", "#d7b978"].map((c, i) => `<rect x="${20 + i * 72}" y="14" width="60" height="50" rx="10" fill="${c}"/>`).join("") + R(20, 76, 130, 40, "color: لون الكلام", L).replace(/>color/, ">color") + R(170, 76, 130, 40, "background: الخلفية", { f: "#fff6df", s: G }),
      "css1": () => T(80, 40, "font-size", { fs: 22 }) + T(80, 78, "font-weight", { fs: 16, fw: 900 }) + T(80, 108, "font-weight", { fs: 16, fw: 300 }) + R(170, 20, 130, 26, "text-align: center", L) + R(170, 54, 130, 26, "line-height", L) + R(170, 88, 130, 26, "font-family", L),
      "css2": () => R(30, 4, 260, 130, "", { f: "#fff6df", s: G, d: 1 }) + T(160, 20, "margin: برا الصندوق", { fs: 11, c: "#8a6d1f" }) + R(55, 28, 210, 98, "", { f: "#e4d9f7" }) + T(160, 44, "border: الإطار", { fs: 11 }) + R(75, 50, 170, 70, "", { f: "#f6f1ff", d: 1 }) + T(160, 66, "padding: مسافة جوه", { fs: 11 }) + R(110, 76, 100, 36, "المحتوى", { f: "#fff" }),
      "css3": () => R(10, 6, 300, 60, "", { f: "#fff", d: 1 }) + [0, 1, 2].map(i => R(22 + i * 70, 16, 60, 40, String(i + 1), { f: P, c: "#fff" }).replace(/fill="#6240a5">(\d)/, 'fill="#fff">$1')).join("") + T(160, 82, "display: flex ← بيرصهم جنب بعض", { fs: 12, fw: 600 }) + T(160, 104, "justify-content و align-items", { fs: 12, fw: 600, c: "#6b6480" }) + T(160, 124, "بيحدّدوا التوزيع والمحاذاة", { fs: 12, fw: 600, c: "#6b6480" }),
      "css4": () => R(20, 10, 70, 116, "", { rx: 12, f: "#fff" }) + [0, 1, 2].map(i => R(28, 20 + i * 34, 54, 26, "", { rx: 4 })).join("") + T(55, 138, "موبايل", { fs: 11 }) + R(120, 24, 180, 88, "", { rx: 8, f: "#fff" }) + [0, 1, 2].map(i => R(128 + i * 56, 34, 50, 68, "", { rx: 4 })).join("") + T(210, 128, "شاشة كبيرة", { fs: 11 }) + T(160, 8, "@media بتغيّر الترتيب", { fs: 11, c: "#6b6480" }),
      "js0": () => R(40, 20, 100, 60, "", { f: "#fff" }) + T(90, 56, "30", { fs: 22 }) + T(90, 100, "العلبة: age", { fs: 12 }) + A(150, 50, 190, 50) + R(190, 30, 110, 40, "let age = 30;", L) + T(160, 124, "المتغير علبة ليها اسم وجواها قيمة", { fs: 12, fw: 600, c: "#6b6480" }),
      "cond": () => `<polygon points="160,6 225,45 160,84 95,45" fill="${LP}" stroke="${P}" stroke-width="1.6"/>` + T(160, 50, "الشرط صح؟", { fs: 12 }) + A(95, 45, 50, 45) + A(225, 45, 270, 45) + T(72, 36, "لا", { fs: 12 }) + T(248, 36, "أيوه", { fs: 12 }) + R(5, 62, 90, 32, "else", L) + R(225, 62, 90, 32, "if", L) + T(160, 120, "ينفّذ جزء واحد بس حسب الشرط", { fs: 12, fw: 600, c: "#6b6480" }),
      "loop": () => R(100, 30, 120, 40, "نفّذ الكود", L) + `<path d="M220 50 C270 50 270 100 160 100 C50 100 50 50 100 50" fill="none" stroke="${P}" stroke-width="2" marker-end="url(#ah)"/>` + T(160, 94, "كرّر لحد ما الشرط يخلص", { fs: 11, c: "#6b6480" }) + T(160, 130, "حلقة = نفس الشغل أكتر من مرة", { fs: 12, fw: 600, c: "#6b6480" }),
      "func": () => R(10, 40, 70, 40, "مدخلات", { f: "#fff6df", s: G }) + A(80, 60, 115, 60) + R(115, 28, 90, 64, "الدالة", { f: P, c: "#fff" }).replace(/fill="#6240a5">الدالة/, 'fill="#fff">الدالة') + A(205, 60, 240, 60) + R(240, 40, 70, 40, "ناتج", { f: "#fff6df", s: G }) + T(160, 118, "دالة = كود متسمّي تشغّله وقت ما تحتاج", { fs: 12, fw: 600, c: "#6b6480" }),
      "list": () => [0, 1, 2, 3].map(i => R(28 + i * 66, 34, 58, 40, ["موز", "تفاح", "برتقال", "عنب"][i], { rx: 6, fs: 12 }) + T(57 + i * 66, 92, String(i), { fs: 13, c: "#8a6d1f" })).join("") + T(160, 118, "كل عنصر ليه رقم مكان بيبدأ من صفر", { fs: 12, fw: 600, c: "#6b6480" }),
      "dom": () => R(10, 40, 80, 40, "زرار", L) + A(90, 60, 120, 60) + R(120, 40, 80, 40, "حدث click", { f: "#fff6df", s: G }) + A(200, 60, 230, 60) + R(230, 30, 80, 60, "الصفحة بتتغيّر", L) + T(160, 120, "الحدث بيشغّل كود بيغيّر الصفحة", { fs: 12, fw: 600, c: "#6b6480" }),
      "print": () => R(15, 35, 150, 40, 'print("أهلا")', L) + A(165, 55, 195, 55) + R(195, 25, 110, 60, "أهلا", { f: "#1e1636", c: "#fff" }).replace(/fill="#6240a5">أهلا/, 'fill="#fff">أهلا') + T(160, 118, "print بتطبع على الشاشة", { fs: 12, fw: 600, c: "#6b6480" })
    };
    const map = { html: ["html0", "html1", "html2", "html3", "html4", "html5"], css: ["css0", "css1", "css2", "css3", "css4"], js: ["js0", "cond", "loop", "func", "list", "dom"], python: ["print", "cond", "loop", "func", "list"] };
    const key = (map[id] || [])[k]; if (!key || !F[key]) return "";
    return `<svg viewBox="0 0 320 142" width="100%" style="max-width:360px;display:block;margin:8px auto;background:#faf8ff;border:1px solid #e6e0f5;border-radius:14px" role="img" aria-label="رسم توضيحي"><defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${P}"/></marker></defs>${F[key]()}</svg>`;
  }
  window.khRevSvg = khRevSvg;
  function khOpenReview(id) {
    const t = T[id]; const old = document.getElementById("khRev"); if (old) old.remove();
    const ov = document.createElement("div"); ov.id = "khRev"; ov.setAttribute("data-kh-nox", "");
    ov.style.cssText = "position:fixed;inset:0;z-index:99995;background:rgba(30,16,60,.55);display:flex;align-items:flex-end;justify-content:center";
    const items = t.lessons.map((l, k) => {
      const pts = id === "progai" ? (l.recap || []) : (l.points || []);
      const head = id === "progai" ? "" : `<p style="margin:0 0 6px;color:#4b4466">${esc(l.summary || "")}</p>`;
      const code = id === "progai" || !l.example ? "" : `<p style="margin:8px 0 0;font-size:13.5px;background:#faf8ff;border:1px solid #e6e0f5;border-radius:12px;padding:8px 10px" dir="auto"><b>مثال:</b> ${esc(l.example)}</p>`;
      const bf = id === "progai" ? (l.body || []).find(b => b.t === "svg") : null;
      const fig = id === "progai" ? (bf ? '<div dir="auto" style="margin:8px 0">' + (bf.hd ? "<b style=\"display:block;color:#5b4a91;font-size:13px\">" + esc(bf.hd) + "</b>" : "") + bf.x + "</div>" : "") : khRevSvg(id, k);
      return `<details style="border:1px solid #e6e0f5;border-radius:14px;padding:10px 12px;margin:0 0 10px;background:#fff"><summary dir="rtl" style="cursor:pointer;font-weight:800;color:#5b4a91;line-height:1.7">${k + 1}. ${esc(l.title)}</summary><div style="margin-top:8px;line-height:1.9">${head}${fig}<ul dir="rtl" style="padding-inline-start:20px;margin:6px 0;text-align:right">${pts.map(x => "<li>" + (typeof bold === "function" ? bold(x) : esc(x)) + "</li>").join("")}</ul>${code}</div></details>`;
    }).join("");
    ov.innerHTML = `<div style="background:#fff;width:100%;max-width:720px;max-height:92vh;overflow:auto;border-radius:22px 22px 0 0;padding:18px 16px 28px;box-sizing:border-box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><h2 style="margin:0;font-size:20px">🔁 مراجعة: ${esc(t.title)}</h2><button type="button" id="khRevX" style="border:0;background:#f1edfa;border-radius:50%;width:36px;height:36px;font-size:18px;cursor:pointer">×</button></div><p style="margin:0 0 12px;color:#6b6480;font-size:13.5px">ملخص سريع لكل درس لو انت عارفه وعايز تفتكره بس. دوس على الدرس يفتح.</p>${items}</div>`;
    document.body.appendChild(ov);
    const close = () => ov.remove(); $("#khRevX", ov).onclick = close; ov.addEventListener("click", e => { if (e.target === ov) close(); });
  }
  function renderTrack0(id, i) {
    if (id && T[id]) cur = { id, i: i || 0 };
    const t = T[cur.id]; const isCode = t.lang !== "none"; let dn = done()[cur.id] || [];
    const lk = k => false; /* كل الدروس مفتوحة */
    if (lk(cur.i) && window.__khDeep !== cur.id + ":" + cur.i) { let ff = 0; while (ff < t.lessons.length - 1 && dn.includes(ff)) ff++; cur.i = ff; }
    const L = t.lessons[cur.i];
    const examSt = () => load("khatwa-exam-done", {})[cur.id] || {};
    const examBtnsAfter = k => (t.exams || []).filter(e => e.after === k + 1).map(e => { const d2 = !!examSt()[e.id], lock = false; return `<button class="kh-li ${cur.ex === e.id ? "on" : ""} ${d2 ? "done" : ""} ${lock ? "lock" : ""}" data-exam="${e.id}"><b>${lock ? window.khIcon("lock", 14) : d2 ? window.khIcon("check", 14) : "★"}</b>${'<span dir="auto">'+esc(e.title)+'</span>'}</button>`; }).join("");
    const sideBtns = () => t.lessons.map((l, k) => `<button class="kh-li ${!cur.ex && k === cur.i ? "on" : ""} ${dn.includes(k) ? "done" : ""} ${lk(k) ? "lock" : ""}" data-go="${k}"><b>${lk(k) ? window.khIcon("lock", 14) : dn.includes(k) ? window.khIcon("check", 14) : k + 1}</b>${'<span dir="auto">'+esc(l.title)+'</span>'}${window.KH_VIDEOS && window.KH_VIDEOS[cur.id] && window.KH_VIDEOS[cur.id][k] ? '<span class="khv-tag" title="فيه فيديو شرح" aria-label="فيه فيديو شرح" style="margin-inline-start:auto;font-size:15px">🎬</span>' : ""}</button>` + examBtnsAfter(k)).join("");
    const q = L.quiz.map((x, k) => `<div class="kh-q" data-k="${k}"><p dir="auto"><b>${k + 1}. ${esc(x.q)}</b></p>${x.options.map((o, j) => `<button dir="auto" class="kh-opt" data-j="${j}">${esc(o)}</button>`).join("")}<div class="kh-why" dir="auto"></div></div>`).join("");
    $("#khTrack").innerHTML = hero(esc(t.grade), esc(t.title), esc(t.intro)) + `<section class="section"><div class="container kh-lay"><aside class="kh-side"><h3>دروس المسار</h3><div id="khBtns" style="display:contents">${sideBtns()}</div><a class="btn btn-light" data-view="programming" href="#programming">كل المسارات</a></aside>
    <article class="kh-main">${(cur.id === "progai" || (T[cur.id] && T[cur.id].group === "ministry" && cur.id !== "english")) && window.khLang && window.khLang !== "ar" ? `<div id="khArOnly" data-kh-nox style="background:#fff3d9;border:1px solid #e8d5a3;border-radius:16px;padding:16px 18px;margin-bottom:14px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between"><span style="font-size:15px;line-height:1.8;color:#6b4e12">${window.khLang === "fr" ? "Ce parcours est disponible en arabe uniquement. Change la langue du site pour le lire." : "This track is available in Arabic only. Switch the site language to read it."}</span><button type="button" class="btn btn-primary" id="khArOnlyBtn" data-kh-nox>${window.khLang === "fr" ? "Passer à l'arabe" : "Switch to Arabic"}</button></div>` : ""}<h2 dir="auto">${esc(L.title)}</h2><p dir="auto">${esc(L.summary)}</p>${L.body ? L.body.map(b => b.t === "svg" ? '<figure style="margin:20px 0;padding:14px 12px 8px;background:#faf8ff;border:1px solid #e6e0f5;border-radius:16px"><div dir="auto" style="font-size:13px;font-weight:700;color:#5b4a91;margin-bottom:6px;text-align:start">' + esc(b.hd || "في نظرة") + '</div>' + b.x + (b.cap ? '<figcaption dir="auto" style="font-size:12.5px;color:#6b6480;text-align:center;margin-top:4px;line-height:1.7">' + esc(b.cap) + "</figcaption>" : "") + "</figure>" : b.t === "h" ? '<h3 dir="auto">' + esc(b.x) + "</h3>" : b.t === "note" ? '<div class="lesson-example" dir="auto">' + bold(b.x) + "</div>" : '<p dir="auto">' + bold(b.x) + "</p>").join("") : `<ul>${L.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul><div class="lesson-example"><b>مثال:</b> <code>${esc(L.example)}</code></div>`}
    ${isCode ? `<h3>جرّب الكود بنفسك</h3><p class="muted">${esc(L.task)}</p><textarea class="kh-code" id="khCode" spellcheck="false">${esc(L.code)}</textarea>
    <div class="kh-row"><button class="btn btn-primary" id="khRun">▶ شغّل الكود</button><button class="btn btn-light" id="khReset">رجّع الكود الأصلي</button><button class="btn btn-light" id="khAsk">اسأل الذكاء الاصطناعي عن الدرس</button></div>
    ${t.lang === "html" ? `<iframe class="kh-prev" id="khPrev" sandbox="allow-scripts" title="معاينة"></iframe><div class="kh-out" id="khOut">النتيجة وكل console.log هتظهر هنا</div>` : `<div class="kh-out" id="khOut">دوس شغّل. أول مرة بتتحمل بيئة بايثون (ممكن تاخد ثواني).</div>`}` : `<div class="kh-row"><button class="btn btn-light" id="khAsk">اسأل الذكاء الاصطناعي عن الدرس</button></div>`}
    <div class="quiz-box" style="margin-top:20px"><h3>اختبر نفسك</h3><p class="muted">اختبار سريع على الدرس. لو جبت 60% أو أكتر الدرس بيتسجل إنك خلصته.</p>${q}<div id="khRes" class="kh-why" style="margin-top:12px"></div></div>
    <div class="kh-row"><button class="btn btn-light" id="khPrevL" ${cur.i === 0 ? "disabled" : ""}>→ السابق</button><button class="btn btn-light" id="khNextL" ${cur.i === t.lessons.length - 1 || lk(cur.i + 1) ? "disabled" : ""}>التالي ←</button></div></article></div></section>`;
    const bindSide = () => { $$("[data-go]", $("#khBtns")).forEach(b => b.onclick = () => { const k = +b.dataset.go; if (lk(k)) { window.khToast("الدرس مش مفتوح دلوقتي."); return; } window.khPick = cur.id + ":" + k; renderTrack(cur.id, k); }); $$("[data-exam]", $("#khBtns")).forEach(b => b.onclick = () => { const e2 = (t.exams || []).find(e => e.id === b.dataset.exam); renderExam(cur.id, b.dataset.exam); }); };
    bindSide();
    // الدرس بيتحسب مقروء بعد 90 ثانية قراءة فعلية والصفحة ظاهرة، من غير أي زرار
    clearSeen();
    (() => {
      const myId = cur.id, myK = cur.i;
      if ((done()[myId] || []).indexOf(myK) !== -1) return;
      let acc = 0;
      window.__khSeenIv = setInterval(() => {
        if (document.hidden) return;
        acc += 5;
        if (acc < 90) return;
        clearSeen();
        if (markSeen(myId, myK) && cur.id === myId && cur.i === myK) {
          dn = done()[myId] || [];
          const hb = $("#khBtns"); if (hb) { hb.innerHTML = sideBtns(); bindSide(); }
        }
      }, 5000);
    })();
    if (isCode) {
      const VC = window.KH_VIDEOS && window.KH_VIDEOS[cur.id] && window.KH_VIDEOS[cur.id][cur.i];
      if (VC && window.khVidOk(VC)) {
        const vw = document.createElement("div"); vw.className = "kh-vidwrap"; vw.dir = "rtl"; vw.style.cssText = "margin:0 0 18px;padding:14px;border:1px solid #e5def5;border-radius:16px;background:#faf8ff";
        const vl = [VC].concat((VC.alts || []).filter(window.khVidOk)).slice(0, 3), slot = document.createElement("div");
        const fmt = n => n ? " · " + Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0") : "";
        const showV = k => { slot.innerHTML = ""; slot.appendChild(window.khVidBlock(vl[k], "🎬 فيديو الدرس", "الشرح بصوت وصورة")); $$(".khv-opt", vw).forEach((b, j) => { b.style.background = j === k ? "#6a45b8" : "#fff"; b.style.color = j === k ? "#fff" : "#3d2a73"; }); };
        if (vl.length > 1) {
          const hd = document.createElement("div"); hd.innerHTML = `<h3 style="margin:0 0 8px">🎬 اختار المدرّس</h3><div class="khv-opts" style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px"></div>`;
          vl.forEach((o, k) => { const b = document.createElement("button"); b.type = "button"; b.className = "khv-opt"; b.style.cssText = "text-align:start;padding:10px 14px;border:2px solid #6a45b8;border-radius:12px;cursor:pointer;font:inherit;font-size:14px;line-height:1.5"; b.dir = "auto"; b.textContent = (k + 1) + ". " + o.channel + fmt(o.dur); b.onclick = () => showV(k); $(".khv-opts", hd).appendChild(b); });
          vw.appendChild(hd);
        }
        vw.appendChild(slot); showV(0);
        const h3c = $$(".kh-main h3").find(h => /جرّب الكود/.test(h.textContent));
        if (h3c) h3c.parentNode.insertBefore(vw, h3c);
      }
    }
    const rcBtn = $("#khRecapBtn");
    if (rcBtn) rcBtn.onclick = () => {
      const unitOf0 = l => { const m = /(\d+)-\d+/.exec(l.title) || /[\u00b7]\s*(\d+)\.\d+/.exec(l.title); return m ? m[1] : "0"; };
      const u0 = unitOf0(L), dnow = done()[cur.id] || [];
      openRecap(cur.id, [cur.i], t.lessons.map((l, k) => k).filter(k => unitOf0(t.lessons[k]) === u0 && (k === cur.i || dnow.includes(k))));
    };
    const aoBtn = $("#khArOnlyBtn");
    if (aoBtn) aoBtn.onclick = () => { if (window.setKhLang) window.setKhLang("ar"); renderTrack(cur.id, cur.i); };
    $("#khPrevL").onclick = () => renderTrack(cur.id, cur.i - 1);
    $("#khNextL").onclick = () => renderTrack(cur.id, cur.i + 1);
    window.__khNav = { id: cur.id, i: cur.i, n: t.lessons.length, locked: k => lk(k), title: (t.lessons[cur.i] || {}).title || "" };
    if (isCode) { $("#khReset").onclick = () => { $("#khCode").value = L.code; }; $("#khRun").onclick = () => runCode(t.lang); }
    $("#khAsk").onclick = () => askAI("اشرح لي درس \"" + L.title + "\" في " + t.title + " بطريقة بسيطة مع مثال.");
    const res = {};
    const W = (((window.KH_WRITTEN || {})[cur.id]) || [])[cur.i] || [];
    const rbox = () => $("#khRes");
    const passLesson = (html) => {
      const d = done(); d[cur.id] = d[cur.id] || [];
      if (!d[cur.id].includes(cur.i)) { d[cur.id].push(cur.i); save("khatwa-track-done", d); addXP(W.length ? 30 : 20); }
      dn = d[cur.id]; $("#khBtns").innerHTML = sideBtns(); bindSide();
      const nx = $("#khNextL"); if (nx && cur.i < t.lessons.length - 1) nx.disabled = false;
      const allDone = (done()[cur.id] || []).length >= t.lessons.length;
      rbox().innerHTML = html + "<br><b>" + (allDone ? "خلّصت المسار!" : "اتسجل إنك خلصت الدرس.") + "</b>";
    };
    const failView = (html) => {
      rbox().innerHTML = html + '<div style="margin:8px 0">لازم تراجع الدرس الأول. زرار المحاولة التانية هيفتح بعد <b id="khCd">20</b> ثانية.</div><button class="btn btn-small btn-light" id="khReview">ارجع للشرح</button> <button class="btn btn-small btn-primary" id="khRetry" disabled>حاول تاني</button>';
      $("#khReview").onclick = () => $(".kh-main").scrollIntoView({ behavior: "smooth" });
      let c = 20; const iv = setInterval(() => { c--; const e = $("#khCd"); if (!e) { clearInterval(iv); return; } e.textContent = c; if (c <= 0) { clearInterval(iv); $("#khRetry").disabled = false; e.parentNode.textContent = "تقدر تحاول دلوقتي."; } }, 1000);
      $("#khRetry").onclick = () => renderTrack(cur.id, cur.i);
    };
    const aiGrade = async (answers) => {
      const norm = t => String(t).toLowerCase().replace(/[\u064B-\u0652\u0640]/g, "").replace(/[إأآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
      return answers.map((ans, i) => {
        const key = W[i].key, A = norm(ans);
        const kws = Array.from(new Set(norm(key).split(/[^a-z0-9\u0621-\u064A<>\/]+/).filter(x => x.length >= 3)));
        const hit = kws.filter(k => A.indexOf(k.slice(0, Math.max(3, k.length - 1))) !== -1).length;
        const ratio = kws.length ? hit / kws.length : 1;
        const score = Math.min(100, Math.round(ratio * 130));
        return { score, feedback: score >= 60 ? "إجابة كويسة. النقاط المطلوبة كانت: " + key : "راجع النقاط المطلوبة: " + key };
      });
    };
    const gameHTML = () => {
      const pairs = [["<h1>", "عنوان"], ["<p>", "فقرة"], ["<a>", "رابط"]];
      const cards = []; pairs.forEach((p, i) => { cards.push([i, p[0]]); cards.push([i, p[1]]); });
      cards.sort(() => Math.random() - .5);
      return '<div class="kh-game"><b>لعبة سريعة وإنت مستني: وصّل كل وسم بمعناه</b><div class="kh-gg">' + cards.map(c => '<button class="kh-gc" data-p="' + c[0] + '"><span>' + esc(c[1]) + '</span></button>').join("") + '</div><div class="kh-why" id="khGm"></div><div class="kh-why" id="khTip">' + esc(window.KH_TIPS[Math.floor(Math.random() * window.KH_TIPS.length)]) + '</div></div>';
    };
    const bindGame = () => {
      let open = null, found = 0;
      $$(".kh-gc", rbox()).forEach(b => b.onclick = () => {
        if (b.classList.contains("ok") || b === open) return;
        b.classList.add("sel");
        if (!open) { open = b; return; }
        if (open.dataset.p === b.dataset.p) { open.classList.add("ok"); b.classList.add("ok"); found++; if (found === 3) $("#khGm").textContent = "برافو! كملت اللعبة."; }
        const o = open; open = null; setTimeout(() => { o.classList.remove("sel"); b.classList.remove("sel"); }, 400);
      });
    };
    const writtenView = (pct) => {
      rbox().innerHTML = '<b>اختيار من متعدد: ' + pct + '% ✓</b><p>دلوقتي أسئلة مكتوبة. اكتب بأسلوبك (مش لازم تكون مثالي). هيتصحح تلقائيًا على جهازك بالنقاط المطلوبة.</p>' + W.map((w, i) => '<p><b>سؤال ' + (i + 1) + ': ' + esc(w.q) + '</b></p><textarea class="kh-in kh-wa" data-i="' + i + '" rows="3" placeholder="اكتب إجابتك هنا"></textarea>').join("") + '<div class="kh-row"><button class="btn btn-primary" id="khSend">ابعت للتصحيح</button></div><div id="khWait"></div>';
      $("#khSend").onclick = async () => {
        const answers = $$(".kh-wa", rbox()).map(x => x.value.trim());
        if (answers.some(x => x.length < 8)) { window.khToast("اكتب إجابة لكل سؤال (كام كلمة على الأقل)"); return; }
        $("#khSend").disabled = true;
        $("#khWait").innerHTML = '<p class="muted">جاري التصحيح:</p>' + gameHTML();
        bindGame();
        try {
          const rs = await aiGrade(answers);
          const avg = Math.round(rs.reduce((a, b) => a + b.score, 0) / rs.length);
          const det = rs.map((x, i) => '<p><b>سؤال ' + (i + 1) + ': ' + x.score + '%</b><br>' + esc(x.feedback) + '</p>').join("");
          if (avg >= 60) passLesson("<b>نتيجة المكتوب: " + avg + "%. نجحت!</b>" + det);
          else failView("<b>نتيجة المكتوب: " + avg + "%. محتاج 60% على الأقل.</b>" + det);
        } catch (e) {
          $("#khWait").innerHTML = '<p>التصحيح التلقائي مش شغال دلوقتي (حاول تاني). إجاباتك لسه قدامك. جرّب تبعتها تاني بعد شوية.</p>';
          $("#khSend").disabled = false;
        }
      };
    };
    const checkDone = () => {
      const n = L.quiz.length; if (Object.keys(res).length < n) return;
      const right = Object.values(res).filter(Boolean).length, pct = Math.round(100 * right / n);
      if (pct < 60) { failView("<b>نتيجة الاختيار من متعدد " + pct + "%. محتاج 60% على الأقل.</b>"); return; }
      if (!W.length) { passLesson("<b>نتيجتك " + pct + "%. نجحت!</b>"); return; }
      writtenView(pct);
    };
    $$(".kh-q", $("#khTrack")).forEach(box => {
      const x = L.quiz[+box.dataset.k], key = cur.id + ":" + cur.i + ":" + box.dataset.k;
      $$(".kh-opt", box).forEach(b => b.onclick = () => {
        const j = +b.dataset.j; $$(".kh-opt", box).forEach(o => o.disabled = true);
        $$(".kh-opt", box)[x.answer].classList.add("ok");
        const w = $(".kh-why", box); res[box.dataset.k] = (j === x.answer); setTimeout(checkDone, 0);
        if (j === x.answer) { markSeen(cur.id, cur.i); w.textContent = "✓ صح! " + x.why; const a = answered(); if (!a[key]) { a[key] = 1; save("khatwa-q-done", a); addXP(10); } }
        else { b.classList.add("bad"); if (window.KHExplain) KHExplain.fb(w, { track: cur.id, q: x.q, chosen: x.options[j], right: x.options[x.answer], why: x.why, lesson: cur.i }); else w.textContent = "✗ غلط. " + x.why; const m = mistakes(); if (!m.find(z => z.key === key)) { m.push({ key, track: t.title, lesson: L.title, q: x.q, yours: x.options[j], right: x.options[x.answer], why: x.why, opts: x.options, ans: x.answer }); save("khatwa-mistakes", m); } }
      });
    });
    if (t.lang === "html") runCode("html");
  }
  function renderExam(id, exId) { renderExam0(id, exId); khShape("exam"); if (window.khNavScreen && id) window.khNavScreen(id, "exam"); }
  function renderExam0(id, exId) {
    clearSeen();
    const t = T[id], ex = (t.exams || []).find(e => e.id === exId); if (!ex) return;
    cur = { id, i: 0, ex: exId };
    const dn = done()[id] || [];
    const exAll = () => load("khatwa-exam-done", {})[id] || {};
    const exUnlocked = e => e.covers.every(k => dn.includes(k));
    const nb = ex.unit ? (mistakes() || []).filter(m => m.track === t.title).slice(-8) : [];
    const qs = ex.quiz.map(q => ({ q: q.q, options: q.options, answer: q.answer, why: q.why }))
      .concat(nb.map(m => m.opts ? { q: m.q, options: m.opts, answer: m.ans, why: m.why, nb: true, nbref: m } : { q: m.q, options: [m.right, m.yours], answer: 0, why: m.why, nb: true, nbref: m }));
    const sideBtns = () => t.lessons.map((l, k) => `<button class="kh-li ${dn.includes(k) ? "done" : ""}" data-go="${k}"><b>${dn.includes(k) ? window.khIcon("check", 14) : k + 1}</b>${'<span dir="auto">'+esc(l.title)+'</span>'}</button>`).join("") + (t.exams || []).map(e => { const d2 = !!exAll()[e.id], lock = !exUnlocked(e); return `<button class="kh-li ${cur.ex === e.id ? "on" : ""} ${d2 ? "done" : ""} ${lock ? "lock" : ""}" data-exam="${e.id}"><b>${lock ? window.khIcon("lock", 14) : d2 ? window.khIcon("check", 14) : "★"}</b>${'<span dir="auto">'+esc(e.title)+'</span>'}</button>`; }).join("");
    const qhtml = qs.map((x, k) => `<div class="kh-q" data-k="${k}"><p dir="auto"><b>${k + 1}. ${esc(x.q)}</b>${x.nb ? ' <small style="color:#b07b12">(من كراسة الأخطاء)</small>' : ""}</p>${x.options.map((o, j) => `<button dir="auto" class="kh-opt" data-j="${j}">${esc(o)}</button>`).join("")}<div class="kh-why" dir="auto"></div></div>`).join("");
    $("#khTrack").innerHTML = hero(esc(t.grade), esc(t.title), esc(t.intro)) + `<section class="section"><div class="container kh-lay"><aside class="kh-side"><h3>دروس المسار</h3><div id="khBtns" style="display:contents">${sideBtns()}</div><a class="btn btn-light" data-view="programming" href="#programming">كل المسارات</a></aside>
    <article class="kh-main"><h2>${esc(ex.title)}</h2><p>${ex.unit ? "امتحان شامل على الوحدة كلها" : "امتحان سريع على الدرسين"}: ${arQ(qs.length)}. النجاح 60%.</p>${ex.unit && nb.length ? `<p class="muted">فيه ${arQ(nb.length)} من كراسة الأخطاء — لو جاوبتهم صح هيتشالوا منها.</p>` : ""}<div class="quiz-box">${qhtml}<div id="khRes" class="kh-why" style="margin-top:12px"></div></div></article></div></section>`;
    const bindSide2 = () => { $$("[data-go]", $("#khBtns")).forEach(b => b.onclick = () => renderTrack(cur.id, +b.dataset.go)); $$("[data-exam]", $("#khBtns")).forEach(b => b.onclick = () => { const e2 = (t.exams || []).find(e => e.id === b.dataset.exam); if (e2 && !exUnlocked(e2)) { window.khToast("خلّص دروس الامتحان الأول"); return; } renderExam(cur.id, b.dataset.exam); }); };
    bindSide2();
    const res = {};
    const finish = () => {
      const right = Object.values(res).filter(Boolean).length, pct = Math.round(100 * right / qs.length);
      const st = load("khatwa-exam-done", {}); st[id] = st[id] || {}; st[id][exId] = { pct, right, total: qs.length, t: Date.now() }; save("khatwa-exam-done", st);
      let comp = 0;
      if (ex.unit) { let ms = mistakes(); qs.forEach((q, k) => { if (q.nb && res[k] && q.nbref) { ms = ms.filter(z => z.key !== q.nbref.key); comp++; } }); save("khatwa-mistakes", ms); }
      if (pct >= 60) addXP(40);
      if (pct >= 60) { /* النجاح في الامتحان يعلّم دروسه المغطاة كمكتملة */
        const d = done(); d[id] = d[id] || []; let added = false;
        (ex.covers || []).forEach(k => { if (!d[id].includes(k)) { d[id].push(k); added = true; } if (!dn.includes(k)) dn.push(k); });
        if (added) save("khatwa-track-done", d);
      }
      const wrongList = qs.map((q, k) => res[k] ? null : `<p>سؤال ${k + 1}: <b>الإجابة الصح: ${esc(q.options[q.answer])}</b><br><span class="muted">${esc(q.why)}</span></p>`).join("");
      $("#khRes").innerHTML = `<b style="font-size:18px">درجتك: ${right} من ${qs.length} (${pct}%)</b><p>${pct >= 60 ? "نجحت ✓ والنتيجة اتسجلت في تقدمك." : "محتاج 60% على الأقل. راجع الشرح وجرّب تاني."}</p>` + (ex.unit && comp ? `<p>اتعوضت ${comp} سؤال من كراسة الأخطاء واتشالوا منها ✓</p>` : "") + (wrongList ? "<h4>اللي غلط:</h4>" + wrongList : "");
      $("#khBtns").innerHTML = sideBtns(); bindSide2();
    };
    $$(".kh-q", $("#khTrack")).forEach(box => {
      const x = qs[+box.dataset.k];
      $$(".kh-opt", box).forEach(b => b.onclick = () => {
        const j = +b.dataset.j; $$(".kh-opt", box).forEach(o => o.disabled = true);
        $$(".kh-opt", box)[x.answer].classList.add("ok");
        const w = $(".kh-why", box); res[box.dataset.k] = (j === x.answer);
        if (j === x.answer) w.textContent = "✓ صح! " + x.why; else { b.classList.add("bad"); if (window.KHExplain) KHExplain.fb(w, { track: id, q: x.q, chosen: x.options[j], right: x.options[x.answer], why: x.why }); else w.textContent = "✗ غلط. " + x.why; try { const mk = "ex:" + id + ":" + exId + ":" + box.dataset.k; const ms = load("khatwa-mistakes", []); if (!ms.find(z => z.key === mk)) { ms.push({ key: mk, track: t.title, lesson: "", q: x.q, yours: x.options[j], right: x.options[x.answer], why: x.why, opts: x.options, ans: x.answer }); save("khatwa-mistakes", ms); } } catch (e) { } }
        if (Object.keys(res).length === qs.length) setTimeout(finish, 300);
      });
    });
  }

  // ---------- شاشات الدرس: قايمة، أجزاء بشاشات، فرحة ----------
  (function () { const st = document.createElement("style"); st.textContent = `
  .kh-hide{display:none!important}
  #khTrack[data-scr=list] .kh-lay{display:block}#khTrack[data-scr=list] .kh-side{max-width:640px;margin:0 auto}
  #khTrack[data-scr=lesson] .kh-lay,#khTrack[data-scr=exam] .kh-lay{display:block;max-width:680px;margin:0 auto}
  #khTrack[data-scr=lesson] .section,#khTrack[data-scr=exam] .section{padding-top:14px}
  .khs-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}
  .khs-top button{font:inherit;font-size:14px;border:1px solid var(--border);background:#faf9fd;border-radius:12px;padding:8px 12px;cursor:pointer;color:var(--primary);font-weight:700}
  .khs-top span{font-size:13px;color:#6b6480;flex:1;text-align:end;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .khs-prog{display:flex;gap:4px;margin:6px 0 4px}.khs-prog i{flex:1;height:7px;border-radius:6px;background:#e4def2;transition:background .3s}
  .khs-prog i.p{background:#2fae7b}.khs-prog i.c{background:linear-gradient(90deg,#7c5cd6,#a58be8)}
  .khs-lbl{font-size:13px;color:#6b6480;margin-bottom:12px}
  .khs-panel{min-height:46vh;animation:khsIn .35s ease}.khs-panel[hidden]{display:none}
  @keyframes khsIn{from{opacity:0;transform:translateX(-18px)}to{opacity:1;transform:none}}
  .khs-foot{display:flex;gap:10px;justify-content:space-between;margin-top:18px;position:sticky;bottom:10px}
  .khs-foot .btn{flex:1}.khs-foot .btn[disabled]{opacity:.45}
  .khs-act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
  .khs-rc{background:#fffaf0;border:1px solid #f0dfb8;border-radius:16px;padding:14px 16px;margin-top:6px}
  .khs-small{display:block;font-size:12.5px;color:#7a7390;margin-top:6px}
  .khs-card{margin-top:12px;padding:14px;border:1px dashed #cfc3ee;border-radius:14px;text-align:center}
  .khp-layer{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:99999}
  .khp-petal{position:absolute;top:-30px;width:14px;height:18px;border-radius:100% 0 100% 0;opacity:.95;animation:khpFall linear forwards}
  @keyframes khpFall{0%{transform:translate3d(0,0,0) rotate(0)}50%{transform:translate3d(var(--dx),55vh,0) rotate(200deg)}100%{transform:translate3d(calc(var(--dx)*-.6),112vh,0) rotate(420deg);opacity:.7}}
  .khp-badge{position:absolute;top:36%;left:50%;transform:translate(-50%,-50%) scale(.4);background:#fff;border:2px solid #f5a3c4;color:#c2417a;font-weight:800;font-size:24px;padding:12px 26px;border-radius:30px;box-shadow:0 10px 40px #c2417a33;animation:khpPop 2.6s ease forwards}
  @keyframes khpPop{0%{opacity:0;transform:translate(-50%,-50%) scale(.4)}18%{opacity:1;transform:translate(-50%,-50%) scale(1.08)}30%{transform:translate(-50%,-50%) scale(1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-70%) scale(1)}}
  @media(prefers-reduced-motion:reduce){.khp-petal{animation-duration:1ms!important}.khs-panel{animation:none}}`; document.head.appendChild(st); })();
  function khCelebrate(msg) {
    const old = document.querySelector(".khp-layer"); if (old) old.remove();
    const L = document.createElement("div"); L.className = "khp-layer"; L.setAttribute("data-kh-nox", "");
    const cols = ["#f7a8c8", "#f48fb1", "#ffc1d9", "#ffd6e6", "#e57fae", "#ffe08a", "#c9b3f5"];
    for (let k = 0; k < 42; k++) { const p = document.createElement("span"); p.className = "khp-petal"; p.style.cssText = "left:" + (Math.random() * 100) + "%;background:" + cols[k % cols.length] + ";--dx:" + Math.round(Math.random() * 120 - 60) + "px;animation-duration:" + (2.4 + Math.random() * 2) + "s;animation-delay:" + (Math.random() * .9) + "s;width:" + (10 + Math.random() * 10) + "px;height:" + (13 + Math.random() * 10) + "px"; L.appendChild(p); }
    const b = document.createElement("div"); b.className = "khp-badge"; b.textContent = msg || "برافو!"; L.appendChild(b);
    document.body.appendChild(L); setTimeout(() => L.remove(), 5200);
  }
  window.khCelebrate = khCelebrate;
  function khShape(kind) {
    const root = $("#khTrack"); if (!root) return; root.dataset.scr = kind;
    const t = T[cur.id], lay = $(".kh-lay", root), side = $(".kh-side", lay), main = $(".kh-main", lay), heroEl = $(".page-hero", root);
    const unitOf0 = l => { const m = /(\d+)-\d+/.exec(l.title) || /[\u00b7]\s*(\d+)\.\d+/.exec(l.title); return m ? m[1] : "0"; };
    window.scrollTo({ top: 0 });
    if (kind === "list") {
      main.classList.add("kh-hide"); heroEl.classList.remove("kh-hide"); side.classList.remove("kh-hide");
      return;
    }
    side.classList.add("kh-hide"); heroEl.classList.add("kh-hide");
    const dnNow = () => done()[cur.id] || [];
    const ex = kind === "exam" ? (t.exams || []).find(e => e.id === cur.ex) : null;
    const L = t.lessons[cur.i];
    const kids = Array.from(main.children);
    const box = kids.find(k => k.classList.contains("quiz-box"));
    const navRow = kids.find(k => k.querySelector && k.querySelector("#khPrevL"));
    const arOnly = kids.find(k => k.id === "khArOnly");
    const rcBtn = $("#khRecapBtn", main);
    const qEls = $$(".kh-q", box), res = $("#khRes", box);
    const panels = [];
    const mk = (nodes, tag) => { const d = document.createElement("div"); d.className = "khs-panel"; d.hidden = true; nodes.forEach(n => d.appendChild(n)); panels.push(d); d.dataset.k = tag || ""; return d; };
    let intro = [];
    if (kind === "lesson") {
      const body = kids.filter(k => k !== box && k !== navRow && k !== arOnly && k !== rcBtn);
      let groups = [], g = [];
      body.forEach(n => { if (n.tagName === "H3" && g.length && g.some(x => x.tagName !== "H2" && x.tagName !== "P" || x.tagName === "P" && false)) { groups.push(g); g = []; } else if (n.tagName === "H3" && g.length && groups.length === 0 && g.length > 2) { groups.push(g); g = []; } g.push(n); });
      if (g.length) groups.push(g);
      const out = [];
      groups.forEach(gr => { if (gr.length <= 3) { out.push(gr); return; } let c = []; gr.forEach((n, j) => { c.push(n); if (c.length >= 2 && n.tagName !== "H3" && j < gr.length - 1) { out.push(c); c = []; } }); if (c.length) out.push(c); });
      out.forEach(gr => mk(gr, "c"));
      if (L && L.recap && t.group === "ministry") {
        const rc = document.createElement("div"); rc.className = "khs-rc"; rc.innerHTML = `<h3 style="margin:0 0 8px">⚡ الزبدة</h3><ul style="padding-inline-start:20px;line-height:1.95;margin:0">${L.recap.map(x => "<li dir='auto'>" + bold(x) + "</li>").join("")}</ul><span class="khs-small">ملخص ومراجعة الدروس</span>`;
        if (rcBtn) { rcBtn.style.margin = "12px 0 0"; rcBtn.textContent = "⚡ راجع بأسئلة سريعة"; rc.appendChild(rcBtn); }
        mk([rc], "r");
      }
      const VE = window.KH_VIDEOS && window.KH_VIDEOS[cur.id] && window.KH_VIDEOS[cur.id][cur.i];
      if (VE && window.khVidOk(VE)) {
        const vw = document.createElement("div"); vw.className = "khs-rc"; vw.dir = "rtl";
        const vl = [VE].concat((VE.alts || []).filter(window.khVidOk)).slice(0, 3), slot = document.createElement("div");
        const fmt = n => n ? " · " + Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0") : "";
        const showV = k => { slot.innerHTML = ""; slot.appendChild(window.khVidBlock(vl[k], "🎬 فيديو الدرس", "الشرح بصوت وصورة")); $$(".khv-opt", vw).forEach((b, j) => { b.style.background = j === k ? "#6a45b8" : "#fff"; b.style.color = j === k ? "#fff" : "#3d2a73"; }); };
        if (vl.length > 1) {
          const hd = document.createElement("div"); hd.innerHTML = `<h3 style="margin:0 0 8px">🎬 اختار المدرّس</h3><div class="khv-opts" style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px"></div>`;
          vl.forEach((o, k) => { const b = document.createElement("button"); b.type = "button"; b.className = "khv-opt"; b.style.cssText = "text-align:start;padding:10px 14px;border:2px solid #6a45b8;border-radius:12px;cursor:pointer;font:inherit;font-size:14px;line-height:1.5"; b.dir = "auto"; b.textContent = (k + 1) + ". " + o.channel + fmt(o.dur); b.onclick = () => showV(k); $(".khv-opts", hd).appendChild(b); });
          vw.appendChild(hd);
        }
        vw.appendChild(slot); showV(0);
        mk([vw], "v");
      }
      intro = [$("h3", box), $("p", box)].filter(Boolean);
    } else {
      intro = kids.filter(k => k !== box && k !== arOnly);
    }
    qEls.forEach((q, k) => mk(k === 0 ? intro.concat([q]) : [q], "q"));
    const resPanel = mk([res], "res"); const act = document.createElement("div"); act.className = "khs-act"; resPanel.appendChild(act);
    // شاشة «مبروك خلصت» بعد آخر كارت شرح
    if (kind === "lesson") {
      let lastC = -1;
      panels.forEach((p, k) => { if (p.dataset.k === "c" || p.dataset.k === "r") lastC = k; });
      if (lastC >= 0) {
        const dp = document.createElement("div"); dp.className = "khs-panel"; dp.hidden = true; dp.dataset.k = "done";
        dp.innerHTML = '<div class="khs-rc" style="text-align:center;padding:22px 16px"><svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#d99b21" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="display:block;margin:0 auto 2px" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/></svg><h3 style="margin:8px 0 4px">مبروك، خلصت الشرح</h3><p style="margin:0 0 14px;color:#6b6480;font-size:14px">اختار خطوتك الجاية</p><div class="khs-doneb" style="display:flex;flex-direction:column;gap:9px"></div></div>';
        panels.splice(lastC + 1, 0, dp);
        const db = dp.querySelector(".khs-doneb");
        const mk3 = (txt, cls, fn) => { const b = document.createElement("button"); b.type = "button"; b.className = "btn " + cls; b.textContent = txt; b.onclick = fn; db.appendChild(b); };
        mk3("اختبر نفسك", "btn-primary", () => { const qi = panels.findIndex(p => p.dataset.k === "q"); show(qi >= 0 ? qi : panels.indexOf(dp)); });
        if (cur.i + 1 < t.lessons.length) mk3("الوحدة التالية", "btn-light", () => renderTrack(cur.id, cur.i + 1));
        mk3("صورة إنجاز", "btn-light", () => window.khAchOpen(L.title, "قرأت " + panels.filter(p => p.dataset.k === "c" || p.dataset.k === "r").length + " كروت · الشرح كامل"));
        mk3("مراجعة تاني", "btn-light", () => show(0));
      }
    }
    [box, navRow].forEach(n => n && n.classList.add("kh-hide"));
    // العلوي
    const wrap = document.createElement("div");
    const top = document.createElement("div"); top.className = "khs-top";
    top.innerHTML = `<button type="button" id="khsBack">← قايمة الدروس</button><span dir="auto">${esc(kind === "exam" ? ex.title : L.title)}</span>`;
    const prog = document.createElement("div"); prog.className = "khs-prog"; panels.forEach(() => prog.appendChild(document.createElement("i")));
    const lbl = document.createElement("div"); lbl.className = "khs-lbl";
    const foot = document.createElement("div"); foot.className = "khs-foot";
    foot.innerHTML = `<button type="button" class="btn btn-light" id="khsPrev">→ السابق</button><button type="button" class="btn btn-primary" id="khsNext">التالي ←</button>`;
    wrap.append(top, prog, lbl); panels.forEach(p => wrap.appendChild(p)); wrap.appendChild(foot); main.appendChild(wrap);
    let at = 0, celebrated = false;
    const isResult = () => panels[at] === resPanel;
    const answered = p => { const q = $(".kh-q", p); return !q || !!q.querySelector(".kh-opt:disabled"); };
    const show = n => {
      at = Math.max(0, Math.min(panels.length - 1, n));
      panels.forEach((p, k) => { p.hidden = k !== at; });
      $$("i", prog).forEach((e, k) => { e.className = k < at ? "p" : k === at ? "c" : ""; });
      const nm = panels[at].dataset.k; lbl.textContent = nm === "res" ? "النتيجة" : nm === "q" ? "سؤال " + (qEls.indexOf($(".kh-q", panels[at])) + 1) + " من " + qEls.length : nm === "r" ? "الزبدة: ملخص ومراجعة الدروس" : nm === "v" ? "فيديو الدرس" : nm === "done" ? "مبروك، خلصت الشرح" : "جزء " + (at + 1) + " من " + panels.filter(p => p.dataset.k === "c").length;
      $("#khsPrev").disabled = at === 0; const nx = $("#khsNext"); nx.classList.toggle("kh-hide", isResult() || panels[at].dataset.k === "done");
      nx.disabled = !answered(panels[at]);
      nx.textContent = panels[at + 1] === resPanel ? "شوف النتيجة ←" : "التالي ←";
      window.scrollTo({ top: Math.max(0, wrap.getBoundingClientRect().top + window.scrollY - 130), behavior: "smooth" });
      if (isResult()) check();
    };
    $("#khsPrev").onclick = () => show(at - 1);
    $("#khsNext").onclick = () => show(at + 1);
    wrap.addEventListener("click", () => setTimeout(() => { const nx = $("#khsNext"); if (nx) nx.disabled = !answered(panels[at]); }, 30));
    $("#khsBack").onclick = () => renderTrack(cur.id);
    const mkBtn = (txt, cls, fn) => { const b = document.createElement("button"); b.type = "button"; b.className = "btn " + cls; b.textContent = txt; b.onclick = fn; act.appendChild(b); };
    const nextLessonAfter = k => k < t.lessons.length ? k : -1;
    const check = () => {
      const tx = res.textContent || "";
      const rv = $("#khReview", res); if (rv) rv.onclick = () => show(0);
      if (act.dataset.done) return;
      const lessonPass = kind === "lesson" && /اتفتح|خلّصت المسار/.test(tx), examPass = kind === "exam" && /نجحت ✓/.test(tx), examFail = kind === "exam" && /محتاج 60% على الأقل/.test(tx);
      if (lessonPass) {
        act.dataset.done = 1; celebrated = true; khCelebrate("برافو! الدرس خلص");
        const nk = cur.i + 1, exNext = (t.exams || []).find(e => e.after === cur.i + 1 && e.covers.every(z => dnNow().includes(z)));
        if (exNext) mkBtn("ابدأ " + exNext.title + " ←", "btn-primary", () => renderExam(cur.id, exNext.id));
        if (nk < t.lessons.length) mkBtn("الدرس الجاي ←", exNext ? "btn-light" : "btn-primary", () => renderTrack(cur.id, nk));
        mkBtn("قايمة الدروس", "btn-light", () => renderTrack(cur.id));
      } else if (examPass) {
        act.dataset.done = 1; khCelebrate(ex.unit ? "برافو! خلّصت الوحدة" : "برافو! نجحت");
        const _mm = ((res.textContent || "").match(/(\d+)\s*\/\s*(\d+)/) || []);
        const _pc = _mm[2] ? Math.round(100 * (+_mm[1]) / (+_mm[2])) : (((res.textContent || "").match(/(\d+)\s*%/) || [])[1] || "");
        const scTxt = _mm[2] ? (_mm[1] + " من " + _mm[2] + " · " + _pc + "%") : (_pc ? _pc + "%" : "");
        window.__khLastDone = { title: ex.title, score: scTxt };
        mkBtn("صورة إنجاز", "btn-light", () => window.khAchOpen(ex.title, scTxt));
        const nk = Math.max.apply(null, ex.covers) + 1;
        if (nk < t.lessons.length) mkBtn(ex.unit ? "ابدأ مرحلة جديدة ←" : "كمّل للدرس الجاي ←", "btn-primary", () => renderTrack(cur.id, nk));
        else mkBtn("خلّصت المسار! كل المسارات", "btn-primary", () => window.navigateKhatwa("programming"));
        mkBtn("قايمة الدروس", "btn-light", () => renderTrack(cur.id));
      } else if (examFail) {
        act.dataset.done = 1;
        mkBtn("حاول تاني", "btn-primary", () => renderExam(cur.id, cur.ex));
        mkBtn("راجع الدروس", "btn-light", () => renderTrack(cur.id));
      }
    };
    new MutationObserver(() => { if (isResult()) check(); else if (/اتفتح|خلّصت المسار|نجحت ✓|محتاج 60%/.test(res.textContent || "")) { /* ينتظر وصول الطالب لشاشة النتيجة */ } }).observe(res, { childList: true, subtree: true, characterData: true });
    show(0);
    if (kind === "lesson" && window.khPick === cur.id + ":" + cur.i) {
      window.khPick = null;
      const vIdx = panels.findIndex(p => p.dataset.k === "v"), qIdx = panels.findIndex(p => p.dataset.k === "q");
      const ch = document.createElement("div"); ch.className = "khs-rc khs-choice"; ch.style.cssText = "margin-top:14px;padding:18px";
      ch.innerHTML = `<h3 dir="auto" style="margin:0 0 4px"></h3><p style="margin:0 0 14px;color:#6b6480;font-size:14px">اختار تبدأ إزاي:</p><div class="khc-btns" style="display:flex;flex-direction:column;gap:10px"></div><button type="button" class="btn btn-light khc-back" style="margin-top:14px">← قايمة الدروس</button>`;
      $("h3", ch).textContent = L.title;
      const cb = $(".khc-btns", ch);
      if (window.__khSec) {
        const _sec = window.__khSec; window.__khSec = null;
        const _map = { explain: "فيديو", summary: "فيديو الملخص", quiz: "اختبار", notes: "ملزمة الدرس" };
        const _want = _map[_sec] || "";
        setTimeout(() => { const _bt = Array.from(cb.querySelectorAll("button")).find(b => b.textContent.trim().indexOf(_want) === 0); if (_bt) _bt.click(); }, 350);
      }
      const pick = (txt, sub, fn, ic) => { const b = document.createElement("button"); b.type = "button"; b.className = "btn btn-primary"; b.style.cssText = "text-align:start;justify-content:flex-start;padding:14px 16px;line-height:1.6"; b.innerHTML = `<b></b><br><span style="font-weight:400;font-size:13px;opacity:.9"></span>`; $("b", b).textContent = txt; $("span", b).textContent = sub; if (ic && window.khIcon) { const sv = document.createElement("i"); sv.style.cssText = "display:inline-flex;vertical-align:-3px;margin-inline-end:6px;font-style:normal"; sv.innerHTML = window.khIcon(ic, 18); $("b", b).prepend(sv); } b.onclick = () => { ch.remove(); wrap.hidden = false; fn(); }; cb.appendChild(b); };
      pick("شرح (كتابة)", "الدرس مكتوب خطوة بخطوة، وبعده الزبدة والأسئلة", () => show(0), "openbook");
      if (vIdx >= 0) pick("فيديو", "شرح بالفيديو من يوتيوب لصاحب القناة", () => show(vIdx), "play");
      if (vIdx < 0) { const soon = document.createElement("div"); soon.className = "kh-soonvid"; soon.style.cssText = "text-align:start;padding:14px 16px;line-height:1.6;border:1px dashed #b9a7e0;border-radius:14px;background:#f7f3ff;color:#4a3b6b"; soon.innerHTML = "<b><span style=\"display:inline-flex;vertical-align:-3px;margin-inline-end:6px\">" + (window.khIcon ? window.khIcon("play", 18) : "") + "</span>فيديوهات</b><br><span style=\"font-size:13px;color:#6b6480\">قريبًا</span>"; cb.appendChild(soon); }
      if (qIdx >= 0) pick("اختبار", "ادخل على أسئلة الدرس على طول", () => show(qIdx), "check");
      const svT = (L && L.title) || "", svM = svT.match(/(\d+)\s*-\s*(\d+)/) || svT.match(/Unit\s*(\d+)[^\d]+(\d+)\.(\d+)/), svCode = svM ? cur.id + "-" + (svM[3] ? svM[2] : svM[1]) + "-" + (svM[3] || svM[2]) : (["html","css","js","python"].indexOf(cur.id) > -1 ? cur.id + "-" + cur.i : "");
      if (svCode && (window.KH_SUMVID || []).indexOf(svCode) > -1) {
        const vb = document.createElement("button"); vb.type = "button"; vb.className = "btn btn-primary"; vb.style.cssText = "text-align:start;justify-content:flex-start;padding:14px 16px;line-height:1.6"; vb.innerHTML = `<b><span style="display:inline-flex;vertical-align:-3px;margin-inline-end:6px">${window.khIcon("play",18)}</span>فيديو الملخص</b><br><span style="font-weight:400;font-size:13px;opacity:.9">فيديو قصير من إعداد خطوة يلخّص الدرس</span>`;
        vb.onclick = () => { ch.style.display = "none"; const vs = document.createElement("div"); vs.className = "khs-rc"; vs.style.cssText = "margin-top:14px;padding:14px;text-align:center"; vs.innerHTML = `<h3 style="margin:0 0 10px">▶️ فيديو الملخص</h3><video controls playsinline preload="auto" style="width:100%;max-width:560px;border-radius:12px;background:#000" src="sumvid/${svCode}.mp4?v=20261207b"></video><p style="font-size:12px;color:#777;margin:8px 0 0">من إعداد خطوة</p>`; const bk2 = document.createElement("button"); bk2.type = "button"; bk2.className = "btn btn-light"; bk2.style.marginTop = "12px"; bk2.textContent = "← رجوع"; bk2.onclick = () => { vs.remove(); ch.style.display = ""; }; vs.appendChild(bk2); if (window.khLessonNav) vs.appendChild(window.khLessonNav()); main.appendChild(vs); if (window.khSeekable) window.khSeekable(vs.querySelector("video")); window.scrollTo(0, 0); };
        cb.appendChild(vb);
      }
      if (window.khNote && (t.group === "ministry" || ["hist"].includes(cur.id))) {
        const nb = document.createElement("button"); nb.type = "button"; nb.className = "btn btn-primary"; nb.style.cssText = "text-align:start;justify-content:flex-start;padding:14px 16px;line-height:1.6"; nb.innerHTML = `<b><span style="display:inline-flex;vertical-align:-3px;margin-inline-end:6px">${window.khIcon("file",18)}</span>ملزمة الدرس</b><br><span style="font-weight:400;font-size:13px;opacity:.9">ملخص ومراجعة، وتقدر تحمّلها PDF</span>`;
        nb.onclick = () => {
          markSeen(cur.id, cur.i);
          ch.style.display = "none";
          const ns = document.createElement("div"); ns.className = "khs-rc"; ns.style.cssText = "margin-top:14px;padding:18px";
          const st = document.createElement("style"); st.textContent = window.khNoteCss; ns.appendChild(st);
          const bx = document.createElement("div"); bx.innerHTML = window.khNote(L); ns.appendChild(bx);
          const dl = document.createElement("a"); dl.className = "btn btn-primary"; dl.href = "notes/" + cur.id + "-" + cur.i + ".pdf"; dl.target = "_blank"; dl.rel = "noopener"; dl.setAttribute("download", ""); dl.textContent = "⬇ تحميل الملزمة PDF"; dl.style.cssText = "display:inline-block;margin:14px 8px 0 0"; ns.appendChild(dl);
          const bk = document.createElement("button"); bk.type = "button"; bk.className = "btn btn-light"; bk.style.marginTop = "14px"; bk.textContent = "← رجوع"; bk.onclick = () => { ns.remove(); ch.style.display = ""; }; ns.appendChild(bk);
          main.appendChild(ns); window.scrollTo(0, 0);
        };
        cb.appendChild(nb);
      }
      const VE2 = window.KH_VIDEOS && window.KH_VIDEOS[cur.id] && window.KH_VIDEOS[cur.id][cur.i]; const SOL = VE2 && VE2.sol && window.khVidOk(VE2.sol) ? VE2.sol : null;
      const asBtn = document.createElement("button"); asBtn.type = "button"; asBtn.className = "btn btn-primary"; asBtn.style.cssText = "text-align:start;justify-content:flex-start;padding:14px 16px;line-height:1.6"; asBtn.innerHTML = `<b><span style="display:inline-flex;vertical-align:-3px;margin-inline-end:6px">${window.khIcon("star",18)}</span>التقييمات</b><br><span style="font-weight:400;font-size:13px;opacity:.9">شرح التقييمات بالفيديو، أو حلها بنفسك</span>`;
      asBtn.onclick = () => {
        ch.style.display = "none";
        const as = document.createElement("div"); as.className = "khs-rc khs-choice"; as.style.cssText = "margin-top:14px;padding:18px";
        as.innerHTML = `<h3 dir="auto" style="margin:0 0 4px"></h3><p style="margin:0 0 14px;color:#6b6480;font-size:14px">التقييمات: اختار:</p><div class="khc-btns" style="display:flex;flex-direction:column;gap:10px"></div><p dir="auto" style="margin:14px 0 0;font-size:13px;line-height:1.8;color:#6b6480">الأسئلة اللي هنا من عندنا على نفس فكرة الدرس، وهي مش التقييمات الرسمية.</p><button type="button" class="btn btn-light khc-back2" style="margin-top:14px">← رجوع</button>`;
        $("h3", as).textContent = L.title;
        const ab = $(".khc-btns", as);
        const ap = (txt, sub, fn) => { const b = document.createElement("button"); b.type = "button"; b.className = "btn btn-primary"; b.style.cssText = "text-align:start;justify-content:flex-start;padding:14px 16px;line-height:1.6"; b.innerHTML = `<b></b><br><span style="font-weight:400;font-size:13px;opacity:.9"></span>`; $("b", b).textContent = txt; $("span", b).textContent = sub; b.onclick = fn; ab.appendChild(b); };
        if (SOL) ap("شرح التقييمات", "فيديو بيحل تقييم الدرس خطوة بخطوة", () => {
          as.style.display = "none";
          const vs = document.createElement("div"); vs.className = "khs-rc"; vs.dir = "rtl"; vs.style.cssText = "margin-top:14px;padding:18px";
          vs.appendChild(window.khVidBlock(SOL, "🎞️ شرح التقييمات (فيديو)", "حل أسئلة كتاب التقييمات، وده مش شرح للدرس"));
          const bk = document.createElement("button"); bk.type = "button"; bk.className = "btn btn-light"; bk.style.marginTop = "14px"; bk.textContent = "← رجوع";
          bk.onclick = () => { vs.remove(); as.style.display = ""; }; vs.appendChild(bk); main.appendChild(vs);
        });
        if (qIdx >= 0) ap("✍️ حل التقييمات", "أسئلة بنفس فكرة التقييم، وانت اللي بتحلها", () => { as.remove(); ch.remove(); wrap.hidden = false; show(qIdx); });
        const soon = document.createElement("div"); soon.style.cssText = "padding:12px 14px;border:2px dashed #b9a8e0;border-radius:12px;line-height:1.7;opacity:.85"; soon.innerHTML = `<b><span style="display:inline-flex;vertical-align:-3px;margin-inline-end:6px">${window.khIcon("file",18)}</span>التقييمات الرسمية</b> <span style="display:inline-block;background:#fff3cd;color:#6b4e12;border-radius:8px;padding:1px 8px;font-size:12px;margin-inline-start:6px">قريبًا · جاري التجهيز</span><br><span style="font-size:13px;color:#6b6480">لسه مش جاهزة هنا. لحد ما تتجهز، حمّلها من <a target="_blank" rel="noopener noreferrer" href="https://studentbooks.moe.gov.eg/Performance_Assessments/">المكتبة الإلكترونية الرسمية للوزارة</a>.</span>`; ab.appendChild(soon);
        $(".khc-back2", as).onclick = () => { as.remove(); ch.style.display = ""; };
        main.appendChild(as);
      };
      cb.appendChild(asBtn);
      $(".khc-back", ch).onclick = () => renderTrack(cur.id);
      wrap.hidden = true; main.appendChild(ch);
    }
  }

  window.khVidOk = o => !!o && /^[A-Za-z0-9_-]{11}$/.test(o.id);
  window.khLessonNav = function () {
    const st = window.__khNav;
    const row = document.createElement("div");
    row.className = "kh-row";
    row.style.cssText = "margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;justify-content:center";
    if (!st) return row;
    const mk = (txt, fn, dis) => { const b = document.createElement("button"); b.type = "button"; b.className = "btn btn-light"; b.textContent = txt; b.disabled = !!dis; b.onclick = fn; return b; };
    row.appendChild(mk("☰ قائمة الدروس", () => renderTrack(st.id)));
    row.appendChild(mk("→ الدرس السابق", () => renderTrack(st.id, st.i - 1), st.i <= 0));
    row.appendChild(mk("الدرس التالي ←", () => renderTrack(st.id, st.i + 1), st.i >= st.n - 1 || st.locked(st.i + 1)));
    const bq = mk("اختبر نفسك ✎", () => {
      const goQuiz = () => {
        const q = [...document.querySelectorAll("button")].filter(x => x.offsetParent && /^\s*اختبار/.test(x.textContent || ""))[0];
        if (q) { q.click(); return true; }
        return false;
      };
      renderTrack(st.id);
      let n = 0;
      const iv = setInterval(() => {
        n++;
        const card = [...document.querySelectorAll("button,a,div")].filter(e => e.offsetParent && e.textContent && e.textContent.indexOf(st.title) > -1 && e.textContent.length < 160)[0];
        if (card) {
          clearInterval(iv);
          card.click();
          let m = 0;
          const iv2 = setInterval(() => { m++; if (goQuiz() || m > 25) clearInterval(iv2); }, 150);
        } else if (n > 25) clearInterval(iv);
      }, 150);
    });
    bq.className = "btn btn-primary";
    row.appendChild(bq);
    return row;
  };
  window.khVidBlock = function (VD, h, d) {
    const sec = document.createElement("div");
    sec.innerHTML = `<h3 style="margin:0 0 8px">${h}</h3><div class="khv-box" style="position:relative;aspect-ratio:16/9;background:#1d1535;border-radius:14px;overflow:hidden"><button type="button" class="khv-play" data-kh-nox aria-label="تشغيل الفيديو" style="all:unset;cursor:pointer;position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:url(https://i.ytimg.com/vi/${VD.id}/hqdefault.jpg) center/cover"><span style="width:64px;height:64px;border-radius:50%;background:rgba(0,0,0,.65);color:#fff;font-size:28px;display:flex;align-items:center;justify-content:center">▶</span></button></div><p dir="auto" style="margin:10px 0 2px;font-size:14px;line-height:1.8">${d}: <b class="khv-ch"></b> على يوتيوب. الفيديو بيتشغّل من يوتيوب نفسه وكل الحقوق لصاحب القناة.</p><p class="khv-note" dir="auto" style="margin:2px 0 4px;font-size:13px;color:#6b4e12;display:none"></p><a class="khv-yt" target="_blank" rel="noopener noreferrer" style="font-size:13px" href="https://www.youtube.com/watch?v=${VD.id}">افتح على يوتيوب</a>`;
    sec.querySelector(".khv-ch").textContent = VD.channel;
    if (VD.note) { const nn = sec.querySelector(".khv-note"); nn.textContent = VD.note; nn.style.display = "block"; }
    sec.querySelector(".khv-play").onclick = () => { const f = document.createElement("iframe"); f.src = "https://www.youtube-nocookie.com/embed/" + VD.id + "?rel=0&autoplay=1"; f.title = h; f.allow = "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"; f.allowFullscreen = true; f.referrerPolicy = "strict-origin-when-cross-origin"; f.style.cssText = "position:absolute;inset:0;width:100%;height:100%;border:0"; const bx = sec.querySelector(".khv-box"); bx.innerHTML = ""; bx.appendChild(f); };
    if (window.khLessonNav) sec.appendChild(window.khLessonNav());
    return sec;
  };

  // ---------- سياق المساعد (RAG من دروس الموقع) ----------
  window.khCtx = function (q) {
    const strip = s => String(s || "").replace(/\*\*/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    const norm = s => String(s).toLowerCase().replace(/[\u064B-\u0652\u0640]/g, "").replace(/[إأآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
    const text = l => strip([l.title, l.summary].concat((l.body || []).filter(b => b.t !== "svg").map(b => b.x)).concat(l.points || []).join(" "));
    const recap = l => (l.recap || []).map(strip).join(" · ");
    let out = "", used = {};
    const inLesson = $("#khTrack") && $("#khTrack").dataset.scr === "lesson" && T[cur.id] && T[cur.id].lessons[cur.i];
    if (inLesson) { const l = T[cur.id].lessons[cur.i]; used[cur.id + ":" + cur.i] = 1; out += "[الدرس الحالي للطالب: " + l.title + " — مادة " + T[cur.id].title + "]\n" + text(l).slice(0, 3200) + "\nالزبدة: " + recap(l).slice(0, 700) + "\n\n"; }
    try {
      const where = [];
      if ($("#khRev")) where.push("الطالب فاتح قسم المراجعة (ملخصات)");
      const ifr = $$(".khv-box iframe").find(f => f.offsetParent); if (ifr && inLesson) where.push("الطالب بيتفرج على فيديو الدرس (المساعد مش شايف محتوى الفيديو نفسه، اعتمد على نص الدرس)");
      const cd = $("#khCode"); if (cd && cd.offsetParent && cd.value) where.push("الكود اللي مكتوب في محرر الطالب دلوقتي:\n" + cd.value.slice(0, 900) + (inLesson && T[cur.id].lessons[cur.i].task ? "\nمهمة الدرس: " + T[cur.id].lessons[cur.i].task : ""));
      const qq = $$("#khTrack .kh-q").find(x => x.offsetParent); if (qq && inLesson) where.push("سؤال الاختبار اللي قدام الطالب: " + strip(qq.querySelector("p").textContent));
      if (where.length) out += "[وضع الطالب الحالي]\n" + where.join("\n") + "\n\n";
    } catch (_) {}
    const qt = Array.from(new Set(norm(q).split(/[^a-z0-9\u0621-\u064A]+/).filter(x => x.length >= 3))).map(w => w.length > 4 ? w.slice(0, w.length - 1) : w);
    const sc = [];
    Object.keys(T).forEach(id => { if ((T[id].group || "prog") !== "ministry" && id !== cur.id) return; T[id].lessons.forEach((l, k) => { if (used[id + ":" + k]) return; const hay = norm(text(l) + " " + recap(l)); let s = 0; qt.forEach(w => { const n = hay.split(w).length - 1; s += Math.min(n, 5); if (norm(l.title).includes(w)) s += 4; }); if (s > 3) sc.push({ s, id, k, l }); }); });
    sc.sort((a, b) => b.s - a.s).slice(0, 2).forEach(x => { out += "[درس ذو صلة: " + x.l.title + " — مادة " + T[x.id].title + "]\n" + text(x.l).slice(0, 1100) + "\nالزبدة: " + recap(x.l).slice(0, 500) + "\n\n"; });
    return out.slice(0, 5900);
  };
  function runCode(lang) {
    const code = $("#khCode").value, out = $("#khOut");
    if (lang === "html") {
      out.textContent = "";
      const bridge = "<script>(function(){var o=console.log;console.log=function(){var a=[].slice.call(arguments).join(' ');parent.postMessage({kh:a},'*');};window.onerror=function(m){parent.postMessage({kh:'خطأ: '+m},'*')}})();<\/script>";
      $("#khPrev").srcdoc = '<meta charset="utf-8"><body dir="rtl">' + bridge + code;
      return;
    }
    out.textContent = "جاري التشغيل...";
    const go = async () => {
      if (!window.__py) {
        await new Promise((res, rej) => { const s = document.createElement("script"); s.src = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js"; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
        window.__py = await loadPyodide();
      }
      let buf = ""; window.__py.setStdout({ batched: s => buf += s + "\n" }); window.__py.setStderr({ batched: s => buf += s + "\n" });
      try { await window.__py.runPythonAsync(code); } catch (e) { buf += "خطأ: " + String(e.message || e).split("\n").slice(-2).join("\n"); }
      out.textContent = buf || "(مفيش مخرجات)";
    };
    go().catch(() => { out.textContent = "تعذّر تحميل بيئة بايثون. تأكد من الإنترنت وجرّب تاني."; });
  }
  window.addEventListener("message", e => { if (e.data && typeof e.data.kh === "string") { const o = $("#khOut"); if (o) o.textContent += (o.textContent ? "\n" : "") + e.data.kh; } });

  // ---------- AI helper (also fixes the dead "ask assistant" link) ----------
  function askAI(text) {
    (window.khOpenAI ? window.khOpenAI() : window.navigateKhatwa("ai-assistant"));
    setTimeout(() => { const i = $("#chatInput"), f = $("#chatForm"); if (!i || !f) return; i.value = text; if (f.requestSubmit) f.requestSubmit(); else f.dispatchEvent(new Event("submit", { cancelable: true })); }, 250);
  }
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href="ai-assistant.html"],a[href$="/ai-assistant.html"]');
    if (!a) return;
    e.preventDefault(); e.stopPropagation();
    const h = $("#lessonMain h2,#lessonMain h3"), s = $("#subjectTitle");
    askAI("اشرح لي درس \"" + (h ? h.textContent : "") + "\" في مادة " + (s ? s.textContent : "") + " بطريقة بسيطة وبالمصري.");
  }, true);
  // add "explain with AI" next to subject lessons
  new MutationObserver(() => {
    const act = $("#lessonMain .lesson-actions");
    if (act && !$(".kh-ai-x", act)) { const b = document.createElement("button"); b.className = "btn btn-outline kh-ai-x"; b.type = "button"; b.textContent = "✦ اسأل المساعد"; b.onclick = () => { const h = $("#lessonMain h2,#lessonMain h3"), s = $("#subjectTitle"); askAI("اشرح لي درس \"" + (h ? h.textContent : "") + "\" في مادة " + (s ? s.textContent : "") + " بطريقة بسيطة مع مثال، وبعدين اسألني سؤالين."); }; act.appendChild(b); }
  }).observe($("#view-subject") || main, { childList: true, subtree: true });

  // ---------- goals ----------
  function renderGoals() {
    const goals = load("khatwa-goals", []), box = $("#khGoals");
    const flash = load("khatwa-flash", {});
    const V = window.KH_VOCAB_EN, knownN = V.filter(v => flash[v[0]] === 1).length;
    box.innerHTML = (window.khProgressHTML ? window.khProgressHTML() : "") + `<div class="kh-card"><h3>أهدافي</h3>${goals.length ? goals.map((g, gi) => { const dn = g.steps.filter(s => s.d).length, p = Math.round(100 * dn / (g.steps.length || 1)); return `<div class="kh-card" style="margin:12px 0"><b>${esc(g.title)}</b> <button class="btn btn-small btn-light" data-delg="${gi}">حذف</button><div class="kh-bar"><span style="width:${p}%"></span></div>${g.steps.map((s, si) => `<label class="kh-step"><input type="checkbox" data-g="${gi}" data-s="${si}" ${s.d ? "checked" : ""}> ${esc(s.t)}</label>`).join("")}<div class="kh-row"><input class="kh-in" style="flex:1" placeholder="ضيف خطوة" data-addstep="${gi}"></div></div>`; }).join("") : `<p class="muted">لسه ماحطيتش هدف. اختار من الجاهز أو اكتب هدفك.</p>`}
    <h4>أهداف جاهزة</h4><div class="kh-row">${window.KH_GOAL_TEMPLATES.map((g, i) => `<button class="btn btn-light" data-tpl="${i}">+ ${esc(g.title)}</button>`).join("")}</div>
    <div class="kh-row"><input class="kh-in" id="khNewGoal" style="flex:1" placeholder="هدف جديد، مثلًا: أتعلم ألماني"><button class="btn btn-primary" id="khAddGoal">إضافة</button></div></div>
    <div class="kh-card" style="margin-top:18px"><h3>تدريب الإنجليزي اليومي — 30 سؤال</h3><p class="muted" style="margin:0 0 10px">خمسة عشر كلمة إنجليزي تختار معناها، وخمسة عشر بالعكس. الأسئلة بتتغيّر كل يوم.</p><div id="khEnQuiz"></div></div>`;
    $$("[data-tpl]", box).forEach(b => b.onclick = () => { const g = window.KH_GOAL_TEMPLATES[+b.dataset.tpl]; goals.push({ title: g.title, steps: g.steps.map(t => ({ t, d: 0 })) }); save("khatwa-goals", goals); renderGoals(); });
    $("#khAddGoal").onclick = () => { const v = $("#khNewGoal").value.trim(); if (!v) return; goals.push({ title: v, steps: [] }); save("khatwa-goals", goals); renderGoals(); };
    $$("[data-delg]", box).forEach(b => b.onclick = () => { goals.splice(+b.dataset.delg, 1); save("khatwa-goals", goals); renderGoals(); });
    $$("input[data-g]", box).forEach(c => c.onchange = () => { goals[+c.dataset.g].steps[+c.dataset.s].d = c.checked ? 1 : 0; save("khatwa-goals", goals); if (c.checked) addXP(5); renderGoals(); });
    $$("[data-addstep]", box).forEach(i => i.onkeydown = e => { if (e.key === "Enter" && i.value.trim()) { goals[+i.dataset.addstep].steps.push({ t: i.value.trim(), d: 0 }); save("khatwa-goals", goals); renderGoals(); } });
    // تدريب الإنجليزي اليومي: 30 سؤال اختيارات (15 إنجليزي→عربي و15 العكس)
    (function enQuiz(){
      const box2 = $("#khEnQuiz"); if (!box2) return;
      const dayKey = (() => { const n = new Date(); return n.getFullYear() + "-" + String(n.getMonth() + 1).padStart(2, "0") + "-" + String(n.getDate()).padStart(2, "0"); })();
      const seed = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
      const rnd = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
      const R = rnd(seed(dayKey + "|khatwa-en"));
      const sh = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
      const idxAll = V.map((_, i) => i);
      const order = sh(idxAll), Q = [];
      order.slice(0, 15).forEach(i => { const w = V[i]; const o = sh(idxAll.filter(k => k !== i)).slice(0, 3).map(k => V[k][1]); Q.push({ ask: w[0], sub: w[2], right: w[1], opts: sh([w[1]].concat(o)) }); });
      order.slice(15, 30).forEach(i => { const w = V[i]; const o = sh(idxAll.filter(k => k !== i)).slice(0, 3).map(k => V[k][0]); Q.push({ ask: w[1], sub: w[2], right: w[0], opts: sh([w[0]].concat(o)) }); });
      const st0 = load("khatwa-enquiz", {});
      let s = st0.day === dayKey ? st0 : { day: dayKey, i: 0, ok: 0 };
      const persist = () => save("khatwa-enquiz", s);
      function draw2() {
        if (s.i >= Q.length) {
          box2.innerHTML = `<div style="text-align:center;padding:8px"><b style="font-size:20px">نتيجتك: ${s.ok} من ${Q.length}</b><p class="muted">${s.ok >= 24 ? "ممتاز، جاهز للامتحان." : s.ok >= 15 ? "كويس، راجع الكلمات اللي غلطت فيها." : "محتاج مراجعة، جرّب تاني بكرة."}</p><button class="btn btn-primary" id="khEnAgain">جرّب تاني</button></div>`;
          $("#khEnAgain").onclick = () => { s = { day: dayKey, i: 0, ok: 0 }; persist(); draw2(); };
          return;
        }
        const q = Q[s.i];
        box2.innerHTML = `<div class="kh-bar" style="margin-bottom:10px"><span style="width:${Math.round(100 * s.i / Q.length)}%"></span></div><p class="muted" style="margin:0 0 6px">سؤال ${s.i + 1} من ${Q.length} · صح ${s.ok}</p><div class="kh-flash" style="cursor:default;font-size:22px">${esc(q.ask)}${q.sub ? `<small>${esc(q.sub)}</small>` : ""}</div><div id="khEnOpts" style="display:grid;gap:8px;margin-top:10px"></div><p id="khEnFb" style="min-height:22px;margin:8px 0 0;font-weight:700"></p>`;
        const wrap = $("#khEnOpts"), fb = $("#khEnFb");
        q.opts.forEach(o => {
          const b = document.createElement("button"); b.type = "button"; b.className = "btn btn-light";
          b.style.cssText = "text-align:start;justify-content:flex-start;padding:12px 14px"; b.textContent = o;
          b.onclick = () => {
            if (b.dataset.done) return;
            [...wrap.children].forEach(x => { x.dataset.done = 1; });
            const right = o === q.right;
            if (right) { b.style.cssText += ";border-color:#2e9e6b;background:#eafaf1;font-weight:700"; fb.textContent = "صح ✓"; fb.style.color = "#2e9e6b"; try { addXP(2); } catch (e) {} }
            else { b.style.cssText += ";border-color:#b3261e;background:#fdecea"; const rb = [...wrap.children].find(x => x.textContent === q.right); if (rb) rb.style.cssText += ";border-color:#2e9e6b;background:#eafaf1"; fb.textContent = "الصح: " + q.right; fb.style.color = "#b3261e"; }
            s.i++; if (right) s.ok++; persist();
            setTimeout(draw2, right ? 700 : 1300);
          };
          wrap.appendChild(b);
        });
      }
      draw2();
    })();
  }

  function renderSoon() {
    const L = [["hour", "تذكير يوصلك في وقتك", "هنفكّرك باللي فاضل في منهجك قبل ما تنساه"], ["star", "مراجعة على مقاس اللي غلطت فيه", "الأسئلة اللي غلطت فيها بترجع لك في الوقت المناسب"], ["globe", "تحديات مع زمايلك", "تحدي ولوحة شرف أسبوعية تخليك تكمل"], ["plan", "خطة على قد وقتك", "خطة بتتعمل لك أوتوماتيك على حسب وقتك وأهدافك"], ["trophy", "بطاقة إنجاز تشاركها", "صورة حلوة لإنجازك تشاركها مع صحابك", 1], ["moon", "قراءة مريحة للعين", "خط أكبر ومسافات أوسع عشان تقرا الدرس الطويل من غير ما تعيّن", 1]];
    $("#khSoon").innerHTML = L.map(x => `<div class="kh-card kh-soonc"><div class="kh-ico">${window.khIcon(x[0], 26)}</div><div><b>${x[1]}</b> ${x[3] ? `<button type="button" class="kh-soont kh-try" data-try="${x[0]}">جرّبه دلوقتي</button>` : `<span class="kh-soont">قريبًا</span>`}<p class="muted" style="margin:4px 0 0">${x[2]}</p></div></div>`).join("");
    $$(".kh-try", $("#khSoon")).forEach(btn => btn.onclick = () => {
      const k = btn.dataset.try;
      if (k === "moon") { window.khReadMode(); window.khToast(window.khReadMode() ? "وضع القراءة شغال: خط أكبر ومسافات أوسع وعمود أضيق" : "رجعت للقراءة العادية"); }
      if (k === "trophy") { const last = (window.khLastDone && window.khLastDone()) || null; window.khAchOpen(last ? last.title : "الوحدة الأولى", last && last.score ? last.score : "20/20"); }
    });
  }
  // ---------- جلسة مراجعة بعدّاد ----------
  function openReview() {
    const d = done(), pool = [];
    mistakes().forEach(m => { const t = Object.values(T).find(x => x.title === m.track); const l = t && t.lessons.find(z => z.title === m.lesson); const q = l && l.quiz.find(z => z.q === m.q); if (q) pool.push({ t: t.title, l: l.title, q, wrong: 1 }); });
    Object.keys(d).forEach(id => T[id] && (d[id] || []).forEach(k => { const l = T[id].lessons[k]; if (l) l.quiz.forEach(q => pool.push({ t: T[id].title, l: l.title, q })); }));
    if (pool.length < 3) { window.khToast("خلّص كام درس الأول وبعدها تعمل جلسة مراجعة"); return; }
    const seen = new Set(), picks = [];
    pool.sort((a, b) => (b.wrong || 0) - (a.wrong || 0) || Math.random() - .5);
    for (const x of pool) { if (seen.has(x.q.q)) continue; seen.add(x.q.q); picks.push(x); if (picks.length >= 10) break; }
    picks.forEach(x => { const ix = x.q.options.map((_, k) => k).sort(() => Math.random() - .5); x.q = { q: x.q.q, why: x.q.why, options: ix.map(k => x.q.options[k]), answer: ix.indexOf(x.q.answer) }; });
    let i = 0, ok = 0, left = 600, tm = null, locked = false;
    const ov = document.createElement("div");
    ov.style.cssText = "position:fixed;inset:0;z-index:300;background:var(--bg,#fff);display:flex;flex-direction:column;padding:16px;overflow:auto";
    document.body.appendChild(ov);
    const close = () => { clearInterval(tm); ov.remove(); };
    const fmt = n => String(Math.floor(n / 60)).padStart(2, "0") + ":" + String(n % 60).padStart(2, "0");
    const end = (why) => {
      clearInterval(tm); const pct = Math.round(100 * ok / picks.length);
      if (ok) addXP(ok * 2);
      ov.innerHTML = `<div style="margin:auto;text-align:center;max-width:420px"><h2>${why}</h2><p style="font-size:44px;font-weight:800;color:var(--primary);margin:8px 0">${ok}/${picks.length}</p><p class="muted">${pct >= 80 ? "ممتاز، مراجعتك قوية." : pct >= 50 ? "كويس، راجع الأسئلة اللي غلطت فيها." : "محتاج تراجع الدروس تاني، ومعاك كراسة الأخطاء."} حصلت على ${ok * 2} نقطة.</p><div class="kh-row" style="justify-content:center"><button class="btn btn-primary" id="rvAgain">جلسة جديدة</button><button class="btn btn-light" id="rvClose">خلصنا</button></div></div>`;
      ov.querySelector("#rvClose").onclick = close; ov.querySelector("#rvAgain").onclick = () => { close(); openReview(); };
    };
    const draw = () => {
      locked = false; const x = picks[i];
      ov.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><button class="btn btn-light btn-small" id="rvX">خروج</button><b id="rvT" style="font-size:20px;color:var(--primary)" dir="ltr">${fmt(left)}</b><span class="muted">${i + 1} / ${picks.length}</span></div><div class="kh-bar" style="margin:12px 0"><span style="width:${100 * i / picks.length}%"></span></div><small class="muted">${esc(x.t)} · ${esc(x.l)}</small><p dir="auto" style="font-size:18px;font-weight:800;margin:10px 0 14px">${esc(x.q.q)}</p><div id="rvO">${x.q.options.map((o, j) => `<button dir="auto" class="kh-opt" data-j="${j}">${esc(o)}</button>`).join("")}</div><div class="kh-why" id="rvW" style="display:none"></div><div class="kh-row" style="margin-top:12px"><button class="btn btn-primary" id="rvN" hidden>${i === picks.length - 1 ? "شوف النتيجة" : "السؤال الجاي ←"}</button></div>`;
      ov.querySelector("#rvX").onclick = close;
      $$("#rvO .kh-opt", ov).forEach(b => b.onclick = () => {
        if (locked) return; locked = true; const j = +b.dataset.j, a = x.q.answer;
        $$("#rvO .kh-opt", ov).forEach(o => o.disabled = true); $$("#rvO .kh-opt", ov)[a].classList.add("ok");
        if (j === a) ok++; else b.classList.add("bad");
        const w = ov.querySelector("#rvW"); w.style.display = "block"; w.textContent = (j === a ? "صح. " : "غلط. ") + (x.q.why || "");
        ov.querySelector("#rvN").hidden = false;
      });
      ov.querySelector("#rvN").onclick = () => { i++; if (i >= picks.length) end("خلّصت الجلسة"); else draw(); };
    };
    draw();
    tm = setInterval(() => { left--; const t = ov.querySelector("#rvT"); if (t) t.textContent = fmt(left); if (left <= 0) end("الوقت خلص"); }, 1000);
  }

  // ---------- me: XP, badges, daily challenge, exam, mistakes ----------
  function dailyQ() {
    const S = window.KHATWA_SUBJECTS || {}, pool = [];
    Object.keys(S).forEach(id => (S[id].quiz || []).forEach(q => pool.push({ id, title: S[id].title, q })));
    Object.keys(T).forEach(id => T[id].lessons.forEach(l => l.quiz.forEach(q => pool.push({ id, title: T[id].title, q: { q: q.q, options: q.options, answer: q.answer } }))));
    const d = new Date(), seed = d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate();
    return pool[seed % pool.length];
  }
  function renderMe() {
    const xp = load("khatwa-xp", 0), d = done(), nDone = Object.values(d).reduce((a, b) => a + b.length, 0), goals = load("khatwa-goals", []), fl = load("khatwa-flash", {});
    const known = Object.keys(fl).filter(k => fl[k] === 1 && k !== "__i").length, m = mistakes();
    const B = [["bolt", "أول درس", nDone >= 1], ["book", "5 دروس", nDone >= 5], ["code", "مسار كامل", Object.keys(T).some(k => (d[k] || []).length === T[k].lessons.length)], ["star", "100 نقطة", xp >= 100], ["trophy", "500 نقطة", xp >= 500], ["target", "هدف مكتمل", goals.some(g => g.steps.length && g.steps.every(s => s.d))], ["globe", "10 كلمات", known >= 10]];
    const ex = load("khatwa-exam", { name: "", date: "" }), days = ex.date ? Math.ceil((new Date(ex.date) - new Date(new Date().toDateString())) / 864e5) : null;
    const dq = dailyQ(), today = new Date().toDateString(), dd = load("khatwa-daily", {});
    const lastL = load("khatwa-last", null), canResume = lastL && T[lastL.id] && T[lastL.id].lessons[lastL.i];
    const dash = `<div class="kh-card" style="margin-bottom:16px"><h3>${window.khIcon('hour',20)} جلسة مراجعة 10 دقايق</h3><p class="muted">10 أسئلة من دروسك اللي خلّصتها وأخطائك، بعدّاد. كل إجابة صح بنقطتين.</p><button class="btn btn-primary" id="khRvGo">ابدأ المراجعة</button></div>${canResume ? `<button class="kh-resume" id="khMeResume"><span><b>كمّل من حيث وقفت</b><small>${esc(T[lastL.id].title)} · ${esc(lastL.title)}</small></span><span>←</span></button>` : ""}<div class="kh-card" style="margin-bottom:18px"><h3>${window.khIcon('target',20)} تقدمك في المواد</h3>${Object.keys(T).filter(id => (T[id].group || "prog") === "ministry").map(id => `<a class="kh-prow" href="#track/${id}" data-pgo="${id}"><b><span>${esc(T[id].title)}</span><span style="color:var(--primary)">${trackPct(id)}%</span></b><div class="kh-bar"><span style="width:${trackPct(id)}%"></span></div>${dotsFor(id)}</a>`).join("")}<small class="muted">النقطة المليانة درس خلّصته، والمفرغة هي الدرس الجاي.</small></div>`;
    $("#khMe").innerHTML = dash + `<div class="kh-grid"><div class="kh-card"><h3>مستوى ${level()}</h3><p>${xp} نقطة. باقي ${100 - xp % 100} للمستوى الجاي.</p><div class="kh-bar"><span style="width:${xp % 100}%"></span></div></div>
    <div class="kh-card"><h3>${window.khIcon('hour',20)} عدّاد الامتحان</h3>${days != null ? `<p style="font-size:22px;font-weight:800">${days > 0 ? "باقي " + days + " يوم" : days === 0 ? "النهاردة!" : "عدّى"} <small>${esc(ex.name)}</small></p>` : `<p class="muted">حط امتحانك وشوف باقي كام يوم.</p>`}<input class="kh-in" id="khExN" placeholder="اسم الامتحان" value="${esc(ex.name)}"><input class="kh-in" id="khExD" type="date" style="margin-top:8px" value="${esc(ex.date)}"><button class="btn btn-primary" id="khExS" style="margin-top:8px">حفظ</button></div></div>
    <div class="kh-card" style="margin-top:18px"><h3>${window.khIcon('trophy',20)} أوسمتك</h3>${B.map(b => `<span class="kh-badge ${b[2] ? "" : "off"}">${window.khIcon(b[0],16)} ${b[1]}</span>`).join("")}</div>
    <div class="kh-card" style="margin-top:18px"><h3>${window.khIcon('bolt',20)} تحدي النهاردة</h3><p class="muted">${esc(dq.title)}</p><p><b>${esc(dq.q.q)}</b></p><div id="khDq">${dq.q.options.map((o, j) => `<button dir="auto" class="kh-opt" data-j="${j}">${esc(o)}</button>`).join("")}</div><div class="kh-why" id="khDqW">${dd.day === today ? "خلّصت تحدي النهاردة. تعالى بكرة." : ""}</div></div>
    <div class="kh-card" style="margin-top:18px"><h3>${window.khIcon('note',20)} كراسة أخطائي (${m.length})</h3>${m.length ? m.map((x, i) => `<div class="kh-card" style="margin:10px 0"><small class="muted">${esc(x.track)} · ${esc(x.lesson)}</small><p><b>${esc(x.q)}</b></p><p>إجابتك: ${esc(x.yours)} ✗<br>الصح: ${esc(x.right)} ✓</p><p class="kh-why">${esc(x.why)}</p><button class="btn btn-small btn-light" data-fix="${i}">فهمتها، شيلها</button></div>`).join("") : `<p class="muted">مفيش أخطاء. الأسئلة اللي بتغلط فيها هتتسجل هنا مع سبب الخطأ عشان تراجعها.</p>`}</div>`;
    $$("[data-pgo]").forEach(a => a.onclick = e => { e.preventDefault(); window.navigateKhatwa("track", a.dataset.pgo); });
    $("#khRvGo").onclick = openReview;
    const mr = $("#khMeResume"); if (mr) mr.onclick = () => { window.navigateKhatwa("track", lastL.id); const b = document.querySelector('#khBtns [data-go="' + lastL.i + '"]'); if (b && !b.classList.contains("lock")) b.click(); };
    $("#khExS").onclick = () => { save("khatwa-exam", { name: $("#khExN").value, date: $("#khExD").value }); renderMe(); };
    $$("[data-fix]").forEach(b => b.onclick = () => { m.splice(+b.dataset.fix, 1); save("khatwa-mistakes", m); renderMe(); });
    $$("#khDq .kh-opt").forEach(b => b.onclick = () => {
      if (dd.day === today) return; const j = +b.dataset.j; $$("#khDq .kh-opt").forEach(o => o.disabled = true); $$("#khDq .kh-opt")[dq.q.answer].classList.add("ok");
      if (j === dq.q.answer) { $("#khDqW").textContent = "✓ صح! +15 نقطة"; addXP(15); } else { b.classList.add("bad"); $("#khDqW").textContent = "✗ مش المرة دي. الصح باللون الأخضر."; }
      save("khatwa-daily", { day: today });
    });
  }
  // ---------- home: لوحة تقدمك الحقيقية + كمّل من حيث وقفت ----------
  function khHomeLive() {
    const card = document.querySelector("#view-home .main-study-card");
    if (!card) return;
    const d = done(), exd = load("khatwa-exam-done", {}), xp = load("khatwa-xp", 0);
    const dnSet = new Set(); Object.keys(d).forEach(id => (d[id] || []).forEach(x => dnSet.add(id + ":" + x))); const nDone = dnSet.size;
    const nEx = Object.values(exd).reduce((a, o) => a + Object.keys(o || {}).length, 0);
    const ids = Object.keys(T);
    const total = ids.reduce((a, id) => a + T[id].lessons.length + (T[id].exams || []).length, 0);
    const nL = ids.reduce((a, id) => a + T[id].lessons.length, 0), nE = total - nL;
    const stk = (load("khatwa-streak", {}) || {}).n > 1 ? (load("khatwa-streak", {}) || {}).n : 0;
    const pct = total ? Math.min(100, Math.round(100 * (nDone + nEx) / total)) : 0;
    try { window.__khProg = { pct: pct, done: nDone, exams: nEx }; } catch (e) {}
    const st = load("khatwa-streak", {}) || {}, streak = st.n || 0;
    const last = load("khatwa-last", null);
    const num = n => String(n).replace(/[0-9]/g, c => "0123456789"[c]);
    const pl = (n, one, two, few, many) => n === 1 ? one : n === 2 ? two : (n >= 3 && n <= 10) ? num(n) + " " + few : num(n) + " " + many;
    const top = card.querySelector(".study-card-top");
    const live = nDone + nEx > 0;
    const resume = last && T[last.id] && T[last.id].lessons[last.i];
    card.innerHTML = (top ? top.outerHTML : "") +
      `<h3>${live ? "أهلًا بعودتك" : "ابدأ أول خطوة"}</h3>
      <p class="muted">${live ? `خلّصت ${pl(nDone, "درس واحد", "درسين", "دروس", "درسًا")} و${pl(nEx, "امتحان واحد", "امتحانين", "امتحانات", "امتحانًا")} من ${num(total)} على المنصة.` : `عندنا ${num(nL)} درس و${num(nE)} امتحان جاهزين لمستوى الثانية بكالوريا.`}</p>
      ${live ? `<div class="progress-row"><span>تقدمك الكلي</span><strong>${num(pct)}%</strong></div>
      <div class="progress-track"><span style="width:${pct}%"></span></div>
      <div class="stats-row"><div><strong>${num(nDone)}</strong><small>دروس مكتملة</small></div><div><strong>${num(nEx)}</strong><small>امتحانات</small></div><div><strong>${num(stk)}</strong><small>${stk === 1 ? "يوم متتالي" : "أيام متتالية"}</small></div></div>` : `<div class="stats-row"><div><strong>${num(ids.length)}</strong><small>${ids.length === 1 ? "مادة" : "مواد"}</small></div><div><strong>${num(nL)}</strong><small>درس</small></div><div><strong>${num(nE)}</strong><small>امتحان</small></div></div>`}
      ${resume ? `<a class="btn btn-primary" style="width:100%;justify-content:center;margin-top:6px" href="#track/${last.id}" id="khResume">كمّل: ${esc(last.title)}</a>` : `<a class="btn btn-primary" style="width:100%;justify-content:center;margin-top:6px" href="#curriculum" data-view="curriculum">ابدأ من المناهج</a>`}`;
    const rb = card.querySelector("#khResume");
    if (rb) rb.onclick = ev => { ev.preventDefault(); window.navigateKhatwa("track", last.id); const b = document.querySelector('#khBtns [data-go="' + last.i + '"]'); if (b && !b.classList.contains("lock")) b.click(); };
    const openLast = () => { window.navigateKhatwa("track", last.id); const b = document.querySelector('#khBtns [data-go="' + last.i + '"]'); if (b && !b.classList.contains("lock")) b.click(); };
    setTimeout(() => {
      const mh = document.querySelector(".kh-mhome .container");
      if (!mh || mh.querySelector(".kh-mprog")) return;
      const el = document.createElement("a");
      el.className = "kh-card kh-mprog";
      el.href = resume ? "#track/" + last.id : "#curriculum";
      el.style.cssText = "display:block;margin:0 0 14px;text-decoration:none;color:inherit;padding:14px 16px";
      el.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center"><b>${live ? "تقدمك" : "ابدأ أول خطوة"}</b><strong style="color:var(--primary)">${num(pct)}%</strong></div><div class="kh-bar" style="margin:10px 0 8px"><span style="width:${pct}%"></span></div><small class="muted">${live ? `${pl(nDone, "درس واحد", "درسين", "دروس", "درسًا")} · ${pl(nEx, "امتحان واحد", "امتحانين", "امتحانات", "امتحانًا")} · ${pl(streak, "يوم", "يومين", "أيام", "يومًا")} متتالية` : `${num(nL)} درس و${num(nE)} امتحان جاهزين`}</small>${resume ? `<div style="margin-top:10px;font-weight:700;color:var(--primary)">كمّل: ${esc(last.title)} ←</div>` : ""}`;
      el.onclick = ev => { if (resume) { ev.preventDefault(); openLast(); } };
      mh.insertBefore(el, mh.firstChild);
    }, 120);
  }
  window.khHomeLive = khHomeLive;
  try { khHomeLive(); } catch (e) {}

  // footer / home links
  const ft = $("footer .footer-links, footer nav, footer");
  if (ft) { const wrap = document.createElement("p"); wrap.style.textAlign = "center"; wrap.innerHTML = `<a href="#goals" data-view="goals">أهدافي</a> · <a href="#me" data-view="me">إنجازاتي</a> · <a href="#account" data-view="account">الحساب</a>`; ft.appendChild(wrap); }
  const hs = location.hash.replace("#", "");
  if (hs.indexOf("track/") === 0 && T[hs.split("/")[1]]) {
    const hp = hs.split("/"), tid = hp[1], li = parseInt(hp[2], 10);
    if (!isNaN(li) && T[tid].lessons[li]) { const sec = hp[3] || ""; window.__khDeep = tid + ":" + li; if (sec) { window.__khSec = sec; window.khPick = tid + ":" + li; } window.navigateKhatwa("track", tid); renderTrack(tid, li); history.replaceState(null, "", "#track/" + tid + "/" + li + (sec ? "/" + sec : "")); }
    else window.navigateKhatwa("track", tid);
  }
  else if (mine.includes(hs)) window.navigateKhatwa(hs);
});

document.addEventListener('DOMContentLoaded',function(){
// ---------- mobile: home cards + bottom nav ----------
(function(){
  const $=(s,r)=>(r||document).querySelector(s), $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
  const css=document.createElement("style");
  css.textContent=`
  .kh-mhome,.kh-bn{display:none}
  @media(max-width:768px){
    body{padding-bottom:78px}
    #view-home .hero-visual,#view-home .trust-strip,#view-home .hero-proof,#view-home .hero-actions .btn-light{display:none!important}
    #view-home .hero{padding:4px 0 0!important;min-height:0!important}#view-home .hero-grid{gap:0!important;min-height:0!important;padding:0!important}#view-home .hero-copy{padding:0!important;margin:0!important}#view-home .hero-actions{margin:14px 0 0!important}.kh-log{display:flex;gap:10px;margin-top:14px}.kh-log a{flex:1;text-align:center;padding:12px;border-radius:14px;border:1px solid var(--border);font-weight:700;color:var(--primary);background:#fff;text-decoration:none}
    #view-home .hero h1{font-size:28px;line-height:1.35}
    #view-home .hero-lead{font-size:15px}
    #view-home #features{display:none}
    .kh-mhome{display:block;padding:6px 0 26px}
    .kh-mhome h2{font-size:20px;margin:0 0 14px}
    .kh-mgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
    .kh-mc{display:flex;flex-direction:column;align-items:flex-start;gap:8px;min-height:128px;padding:16px;border-radius:20px;border:1px solid var(--border);background:#fff;box-shadow:0 8px 24px #2e1e4f0d;text-decoration:none;color:inherit;font:inherit;text-align:right;cursor:pointer}
    .kh-mc .e{display:grid;place-items:center;width:50px;height:50px;border-radius:15px;background:#f0eafb;color:#6944a9}.kh-mc.big .e{background:#ffffff2e;color:#fff}.kh-mc b{font-size:17px}.kh-mc small{color:var(--muted);font-size:12.5px;line-height:1.4}
    .kh-mc.big{grid-column:1/-1;background:#6240a5;color:#fff;border-color:#6240a5}.kh-mc.big small{color:#e6dcf7}
    .kh-bn{display:flex;position:fixed;bottom:0;left:0;right:0;z-index:60;background:#fff;border-top:1px solid var(--border);box-shadow:0 -6px 20px #2e1e4f14;padding:6px 4px calc(6px + env(safe-area-inset-bottom))}
    .kh-bn a{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 2px;border-radius:12px;color:#666;text-decoration:none;font-size:11px;font-weight:700}
    .kh-bn a span{display:grid;place-items:center;height:24px}.kh-bn a.on{color:var(--primary);background:#f0eafb}
    .site-header .nav-actions{display:none}
    .site-header .kh-xp{padding:5px 9px}
    .site-footer{padding-bottom:20px}
  }
  html.dark .kh-bn{filter:invert(1) hue-rotate(180deg)}
  `;
  document.head.appendChild(css);
  const cards=[["curriculum","book","المواد والدروس","كل موادك ودروسها"],["download","file","نزّل الموقع","يشتغل من غير نت"],["reviews","note","المراجعات المجانية","مراجعات مدرّسين على يوتيوب"],["ai-assistant","chat","المساعد الذكي","اسأل وهو يشرح لك"],["goals","target","أهدافي","خطط وكروت إنجليزي"],["planner","plan","تنظيم المذاكرة","مهام ومؤقت تركيز"],["summaries","book","الملخصات","ملازم · قراءة · فيديوهات"],["game","trophy","العب وتعلّم","سباق عربيات بالأسئلة"],["contact","chat","تواصل معنا","اسأل أو اقترح أو بلّغ"],["me","trophy","إنجازاتي","نقاط وتحدي يومي"]];
  const h=$("#view-home .hero");
  if(h){const d=document.createElement("section");d.className="kh-mhome";
    d.innerHTML='<div class="container"><h2>تحب تبدأ منين؟</h2><div class="kh-mgrid">'+cards.map((c,i)=>`<a class="kh-mc ${i===0?"big":""}" href="#${c[0]}" data-view="${c[0]}"><span class="e">${window.khIcon(c[1],28)}</span><b>${c[2]}</b><small>${c[3]}</small></a>`).join("")+'</div><a class="kh-mc" style="margin-top:12px;min-height:0;flex-direction:row;align-items:center" href="#soon" data-view="soon"><span class="e">'+window.khIcon("star",28)+'</span><b>المميزات القادمة</b></a><div class="kh-log"><a href="#login" data-view="login">تسجيل الدخول</a><a href="#register" data-view="register">حساب جديد</a></div></div>';
    h.after(d);}
  const bn=document.createElement("nav");bn.className="kh-bn";bn.setAttribute("aria-label","التنقل");
  const items=[["home","home","الرئيسية"],["curriculum","book","المواد"],["summaries","note","الملازم"],["download","file","التنزيل"],["goals","target","أهدافي"]];
  bn.innerHTML=items.map(i=>`<a href="#${i[0]}" data-view="${i[0]}"><span>${window.khIcon(i[1],24)}</span>${i[2]}</a>`).join("");
  document.body.appendChild(bn);
  const mark=v=>{const k=v==="track"?"programming":v==="subject"?"curriculum":v;$$("a",bn).forEach(a=>a.classList.toggle("on",a.dataset.view===k));};
  const w=window.navigateKhatwa;
  window.navigateKhatwa=function(v){const r=w.apply(this,arguments);mark(v);return r;};
  mark(location.hash.replace("#","")||"home");
})();
});
document.addEventListener("DOMContentLoaded",function(){
  var tg=document.getElementById("themeToggle");
  if(tg){var fx=function(){var t=tg.textContent;if(/☀|🌙/.test(t)){tg.innerHTML=window.khIcon(/☀/.test(t)?"sun":"moon",20);}};fx();new MutationObserver(fx).observe(tg,{childList:true,characterData:true,subtree:true});}
  var sc=document.getElementById("streakChip");
  if(sc){var fs=function(){var t=sc.textContent;if(t.charAt(0)==="*"){sc.innerHTML=window.khIcon("flame",15)+" "+t.slice(1).trim();}};fs();new MutationObserver(fs).observe(sc,{childList:true,characterData:true,subtree:true});}
});

document.addEventListener("DOMContentLoaded",function(){var h=document.querySelector("#view-home .hero-actions");if(h&&!h.querySelector(".kh-soon-d")){var a=document.createElement("a");a.className="btn btn-light kh-soon-d";a.href="#soon";a.setAttribute("data-view","soon");a.textContent="المميزات القادمة";h.appendChild(a);}});

/* شريط التقديم: لو الاستضافة بترد على طلبات Range بـ 206، المتصفح بيقدّم ويرجّع
   لوحده ومنعملش أي حاجة. لو مش بترد (بترجّع الملف كامل بـ 200)، الملف بيتحمّل في
   الذاكرة ويتشغّل من blob عشان التقديم والرجوع يشتغلوا. الحجم ~1.5 ميجا. */
window.khSeekable = function (v) {
  if (!v || v.dataset.khs) return;
  var src = v.getAttribute("src");
  if (!src) return;
  v.dataset.khs = "1";
  var box = null, busy = false;
  var showBox = function () {
    if (box || !v.parentNode) return;
    box = document.createElement("div");
    box.className = "kh-vload";
    box.style.cssText = "font-size:13px;color:#6b6480;padding:8px 0";
    box.textContent = "جاري تحميل الفيديو…";
    v.parentNode.insertBefore(box, v);
    v.style.opacity = "0.4";
  };
  var fallback = function () {
    if (busy || v.dataset.khu) return;
    busy = true;
    var at = v.currentTime || 0;
    showBox();
    fetch(src, { credentials: "omit", cache: "force-cache" })
      .then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.blob(); })
      .then(function (b) {
        var u = URL.createObjectURL(b);
        v.dataset.khu = u;
        v.addEventListener("loadedmetadata", function () { try { v.currentTime = at; } catch (e) {} }, { once: true });
        v.src = u;
        v.style.opacity = "";
        if (box) { box.remove(); box = null; }
      })
      .catch(function () { busy = false; v.style.opacity = ""; if (box) { box.remove(); box = null; } });
  };
  var check = function () {
    var d = v.duration || 0;
    var ok = d > 0 && v.seekable && v.seekable.length > 0 && v.seekable.end(v.seekable.length - 1) >= d - 1;
    if (!ok) fallback();
  };
  v.addEventListener("loadedmetadata", function () { setTimeout(check, 600); }, { once: true });
  setTimeout(function () { if (!v.duration) check(); }, 9000);
  window.addEventListener("pagehide", function () { if (v.dataset.khu) { try { URL.revokeObjectURL(v.dataset.khu); } catch (e) {} } }, { once: true });
};

/* ===== وضع القراءة المريحة + بطاقة الإنجاز ===== */
(function () {
  var st = document.createElement("style"); st.id = "khReadCss";
  st.textContent = [
    "html.kh-read .khs-panel p,html.kh-read .khs-panel li,html.kh-read .khs-panel h3,html.kh-read #p2Body p,html.kh-read #p2Body li,html.kh-read #p2Body h3{font-size:19px!important;line-height:2.15!important;letter-spacing:.2px}",
    "html.kh-read .khs-panel,html.kh-read #p2Body{max-width:640px;margin-inline:auto}",
    "html.kh-read .khs-panel .khs-rc{background:#fbf7ef}",
    "#khReadFab{display:none;position:fixed;bottom:88px;left:12px;z-index:130;font:inherit;font-size:13px;font-weight:800;border:1px solid #d9d2c6;background:#fff;color:#4a4458;border-radius:999px;padding:9px 14px;box-shadow:0 4px 14px rgba(0,0,0,.12);cursor:pointer}",
    "html.kh-read #khReadFab{background:#4a4458;color:#fff;border-color:#4a4458}",
    "@media(min-width:761px){#khReadFab{bottom:20px;left:20px}}",
    ".kh-try{background:#e8f5ec!important;color:#1c6b3c!important;border:1px solid #bfe0c9!important;cursor:pointer;font:inherit}",
    "#khAchOv{position:fixed;inset:0;z-index:400;background:rgba(20,16,30,.84);display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto}",
    "#khAchOv .box{background:#fff;border-radius:18px;padding:14px;max-width:420px;width:100%;text-align:center}",
    "#khAchOv img{width:100%;height:auto;border-radius:12px;display:block}",
    "#khAchOv .btns{display:flex;flex-direction:column;gap:8px;margin-top:12px}",
    "@media(min-width:761px){#khSoon{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-items:start}}"
  ].join("");
  document.head.appendChild(st);

  window.khReadMode = function (on) {
    var r = document.documentElement, v = (on === undefined) ? !r.classList.contains("kh-read") : !!on;
    r.classList.toggle("kh-read", v);
    try { localStorage.setItem("khatwa-readmode", v ? "1" : "0"); } catch (e) {}
    var f = document.getElementById("khReadFab"); if (f) f.textContent = v ? "قراءة عادية" : "أ قراءة مريحة";
    return v;
  };
  function mkFab() {
    if (document.getElementById("khReadFab")) return;
    var f = document.createElement("button"); f.id = "khReadFab"; f.type = "button";
    f.textContent = document.documentElement.classList.contains("kh-read") ? "قراءة عادية" : "أ قراءة مريحة";
    f.onclick = function () { var v = window.khReadMode(); if (window.khToast) window.khToast(v ? "وضع القراءة شغال: خط أكبر ومسافات أوسع وعمود أضيق" : "رجعت للقراءة العادية"); };
    document.body.appendChild(f);
  }
  try { if (localStorage.getItem("khatwa-readmode") === "1") document.documentElement.classList.add("kh-read"); } catch (e) {}
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mkFab); else mkFab();
  function _vis(el) { if (!el) return false; if (el.offsetParent === null && getComputedStyle(el).position !== "fixed") return false; var r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; }
  function readingOn() { return [].some.call(document.querySelectorAll(".khs-panel"), _vis) || _vis(document.querySelector("#p2Body .p2-sec, #p2Body .p2-done")); }
  function syncFab() { var f = document.getElementById("khReadFab"); if (f) f.style.display = readingOn() ? "block" : "none"; }
  setInterval(syncFab, 500); window.addEventListener("hashchange", syncFab); syncFab();

  function wrap(ctx, txt, cx, cy, maxW, lh, maxLines) {
    var words = String(txt).split(/\s+/), line = "", lines = [];
    for (var i = 0; i < words.length; i++) {
      var t = line ? line + " " + words[i] : words[i];
      if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = words[i]; } else line = t;
    }
    if (line) lines.push(line);
    if (lines.length > maxLines) { lines = lines.slice(0, maxLines); lines[maxLines - 1] += " …"; }
    lines.forEach(function (l, k) { ctx.fillText(l, cx, cy + k * lh); });
  }
  window.khAchCanvas = function (title, score) {
    var W = 1080, H = 1350, c = document.createElement("canvas"); c.width = W; c.height = H;
    var x = c.getContext("2d");
    var g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#2b2140"); g.addColorStop(1, "#4a2f6b");
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.fillStyle = "rgba(255,255,255,.06)";
    for (var i = 0; i < 7; i++) { x.beginPath(); x.arc(90 + i * 150, 120 + (i % 3) * 90, 58, 0, 7); x.fill(); }
    x.textAlign = "center"; x.direction = "rtl";
    x.fillStyle = "#ffd76a"; x.font = 'bold 58px "Cairo","Tajawal",system-ui,sans-serif';
    x.fillText("خطوة", W / 2, 150);
    x.fillStyle = "rgba(255,255,255,.72)"; x.font = '28px "Cairo","Tajawal",system-ui,sans-serif';
    x.fillText("منصة تعليمية مجانية", W / 2, 198);
    x.fillStyle = "#ffd76a"; x.font = 'bold 140px system-ui,sans-serif'; x.fillText("★", W / 2, 430);
    x.fillStyle = "#fff"; x.font = 'bold 54px "Cairo","Tajawal",system-ui,sans-serif';
    x.fillText("مبروك! خلّصت", W / 2, 530);
    x.font = 'bold 60px "Cairo","Tajawal",system-ui,sans-serif'; x.fillStyle = "#fff";
    wrap(x, title || "وحدة", W / 2, 650, W - 180, 76, 2);
    x.fillStyle = "rgba(255,255,255,.68)"; x.font = '30px "Cairo","Tajawal",system-ui,sans-serif';
    x.fillText("النتيجة", W / 2, 850);
    var _sc = String(score || ""), _sz = 120;
    do { x.font = 'bold ' + _sz + 'px "Cairo","Tajawal",system-ui,sans-serif'; if (x.measureText(_sc).width <= W - 150) break; _sz -= 4; } while (_sz > 52);
    x.fillStyle = "#7ee2a8"; x.fillText(_sc, W / 2, 975);
    x.strokeStyle = "rgba(255,255,255,.22)"; x.lineWidth = 3; x.beginPath(); x.moveTo(170, 1075); x.lineTo(W - 170, 1075); x.stroke();
    x.fillStyle = "rgba(255,255,255,.88)"; x.font = 'bold 34px "Cairo","Tajawal",system-ui,sans-serif';
    x.fillText("من إعداد خطوة", W / 2, 1150);
    x.fillStyle = "rgba(255,255,255,.5)"; x.font = '26px system-ui,sans-serif';
    x.fillText("khatwa-edu-e3f48.web.app", W / 2, 1240);
    return c;
  };
  window.khAchOpen = function (title, score) {
    var old = document.getElementById("khAchOv"); if (old) old.remove();
    var cv = window.khAchCanvas(title, score), url = cv.toDataURL("image/png");
    var ov = document.createElement("div"); ov.id = "khAchOv";
    ov.innerHTML = '<div class="box"><img alt="بطاقة إنجاز" src="' + url + '"><div class="btns"><a class="btn btn-primary" download="khatwa-achievement.png" href="' + url + '">نزّل الصورة</a><button type="button" class="btn btn-light" id="khAchSh">شارك</button><button type="button" class="btn btn-light" id="khAchX">قفل</button></div></div>';
    document.body.appendChild(ov);
    ov.addEventListener("click", function (e) { if (e.target === ov) ov.remove(); });
    ov.querySelector("#khAchX").onclick = function () { ov.remove(); };
    ov.querySelector("#khAchSh").onclick = function () {
      cv.toBlob(function (blob) {
        if (!blob) return;
        var f = new File([blob], "khatwa-achievement.png", { type: "image/png" });
        if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f], title: "إنجازي على خطوة" }).catch(function () {});
        else { var a = document.createElement("a"); a.download = "khatwa-achievement.png"; a.href = url; a.click(); }
      }, "image/png");
    };
  };
})();
