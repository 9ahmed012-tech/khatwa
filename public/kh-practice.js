/* خطوة — امتحانات تدريب: بنك امتحانات تدريبية منفصل عن امتحانات كتاب التقييمات.
   الطالب يختار المادة ← الوحدة ← درس أو وحدة كاملة ← امتحان فوري بتصحيح لحظي،
   الغلط يدخل كراسة الأخطاء والصح يشيله، والتقدم محفوظ لو قفل ورجع. */
document.addEventListener("DOMContentLoaded", function () {
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch { return d; } };
  const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  const T = window.KH_TRACKS || {}, BANK = window.KH_EXAMBANK || {};
  const main = document.getElementById("appMain");
  if (!main) return;
  const arQ = n => n === 1 ? "سؤال واحد" : n === 2 ? "سؤالين" : n <= 10 ? n + " أسئلة" : n + " سؤالًا";

  const st = document.createElement("style");
  st.textContent = `
  .kpx-card{background:#fff;border:1px solid var(--border);border-radius:19px;padding:20px;box-shadow:0 8px 30px #2e1e4f08}
  .kpx-card h3{margin:6px 0}.kpx-ico{display:grid;place-items:center;width:54px;height:54px;border-radius:15px;background:#f0eafb;color:#6944a9;font-weight:800;font-size:20px}
  .kpx-u{border:1px solid var(--border);border-radius:16px;background:#fff;margin:12px 0;overflow:hidden}
  .kpx-u>header{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding:14px 16px;background:#faf8ff;cursor:pointer}
  .kpx-u>header h3{margin:0;font-size:16px}.kpx-u .kpx-ls{display:none;padding:12px 14px}.kpx-u.open .kpx-ls{display:grid;gap:8px}
  .kpx-li{display:flex;gap:10px;align-items:center;justify-content:space-between;background:#faf9fd;border:1px solid var(--border);border-radius:12px;padding:10px 12px}
  .kpx-li .kpx-t{flex:1;text-align:start;font:inherit;color:inherit;background:none;border:0;cursor:pointer;padding:0;font-weight:700}
  .kpx-best{font-size:12px;font-weight:700;color:#258263;white-space:nowrap}
  .kpx-prog{height:8px;border-radius:8px;background:#ece7f4;overflow:hidden;margin:10px 0}.kpx-prog span{display:block;height:100%;background:var(--primary)}
  .kpx-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px}
  .kpx-pill{display:inline-block;background:#fff3d9;color:#8a6212;border-radius:99px;padding:2px 10px;font-size:11px;font-weight:700;margin-inline-start:6px}
  `;
  document.head.appendChild(st);

  const view = document.createElement("div");
  view.className = "spa-view"; view.id = "view-practice"; view.hidden = true;
  view.innerHTML = `<section class="page-hero compact-hero"><div class="container"><span class="eyebrow">تدرّب زي الامتحان الحقيقي</span><h1>امتحانات تدريب.</h1><p>اختار المادة والوحدة، وامتحن درس لوحده أو وحدة كاملة: أسئلة تطبيق وتحليل واستنتاج، تصحيح فوري مع الشرح، والغلط يروح كراسة أخطائك والصح يشيله. تقدر تقفل في أي وقت وتكمّل بعدين. دي امتحانات تدريب، مش امتحانات كتاب التقييمات الرسمي.</p></div></section><section class="section"><div class="container" id="khPx"></div></section>`;
  main.appendChild(view);

  const nav = document.querySelector(".main-nav");
  if (nav) { const a = document.createElement("a"); a.href = "#practice"; a.dataset.view = "practice"; a.textContent = "امتحانات تدريب"; nav.appendChild(a); }

  const box = () => document.getElementById("khPx");
  const PX = "khatwa-practice", PXB = "khatwa-practice-best";
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const bankTracks = () => Object.keys(BANK).filter(id => T[id] && Object.keys(BANK[id] || {}).length);
  const unitsOf = id => {
    const units = {};
    T[id].lessons.forEach((l, i) => {
      let u = null, m = /^الدرس\s+(\d+)-\d+/.exec(l.title || "");
      if (m) u = +m[1]; else { m = /^Unit\s+(\d+)/i.exec(l.title || ""); if (m) u = +m[1]; }
      if (u == null) u = 1;
      (units[u] = units[u] || []).push(i);
    });
    return units;
  };
  const unitName = (id, idxs) => {
    const t = T[id];
    const ex = (t.exams || []).find(e => e.unit && e.covers && idxs.every(i => e.covers.indexOf(i) !== -1));
    if (ex) { const n = ex.title.replace(/^[^—\-]*[—\-]\s*/, ""); if (n) return n; }
    let s = (t.lessons[idxs[0]].title || "").replace(/^الدرس\s+\d+-\d+:\s*/, "").replace(/^Unit\s+\d+\s*·\s*/, "");
    return s.length > 46 ? s.slice(0, 46) + "…" : s;
  };
  const pool = (id, li) => {
    const L = T[id].lessons[li];
    const a = (L.quiz || []).map((x, qi) => ({ q: x.q, options: x.options, answer: x.answer, why: x.why, tag: "q" + qi }));
    const b = ((BANK[id] || {})[li] || []).map((x, bi) => ({ q: x.q, options: x.options, answer: x.answer, why: x.why, tag: "b" + bi }));
    return a.concat(b);
  };
  const examKey = (id, kind, ref) => "px:" + id + ":" + kind + ref;

  function compose(id, kind, ref) {
    let qs = [];
    if (kind === "l") {
      qs = pool(id, ref).map(x => ({ ...x, lesson: ref }));
    } else {
      const idxs = (unitsOf(id)[ref] || []);
      const per = Math.max(6, Math.ceil(30 / (idxs.length || 1)));
      idxs.forEach(li => { qs = qs.concat(shuffle(pool(id, li)).slice(0, per).map(x => ({ ...x, lesson: li }))); });
      qs = shuffle(qs).slice(0, 30);
    }
    const nb = load("khatwa-mistakes", [])
      .filter(m => m.key && m.key.indexOf("px:" + id + ":") === 0 && (kind === "u" || m.key.split(":")[2] === String(ref)))
      .slice(0, 5)
      .map(m => ({ q: m.q, options: m.opts, answer: m.ans, why: m.why, nb: true, tag: m.key.split(":")[3], lesson: +m.key.split(":")[2] }));
    qs = qs.concat(nb);
    return qs.map(x => {
      const ord = shuffle(x.options.map((_, j) => j));
      return { q: x.q, opts: ord.map(j => x.options[j]), ans: ord.indexOf(x.answer), why: x.why, lesson: x.lesson, tag: x.tag, nb: !!x.nb };
    });
  }

  // ---------- screens ----------
  function renderSubjects() {
    const ids = bankTracks();
    box().innerHTML = `<div class="kh-grid kpx-grid">` + ids.map(id => {
      const t = T[id], n = Object.keys(BANK[id]).length;
      return `<div class="kpx-card"><div class="kpx-ico">${esc(t.icon || "📘")}</div><h3>${esc(t.title)}</h3><p class="muted">بنك أسئلة تدريب لـ ${n === 1 ? "درس واحد" : n + " دروس"} · امتحانات دروس ووحدات</p><div class="kh-row"><button class="btn btn-primary" data-px-sub="${id}">ابدأ الامتحانات</button></div></div>`;
    }).join("") + `</div>`;
    $$("[data-px-sub]", box()).forEach(b => b.onclick = () => { renderUnits(b.dataset.pxSub); });
  }

  function renderUnits(id) {
    const t = T[id]; if (!t) return renderSubjects();
    const units = unitsOf(id), best = load(PXB, {}), all = load(PX, {});
    const bestOf = (kind, ref) => { const b = (best[examKey(id, kind, ref)] || {}).pct; return b != null ? `<span class="kpx-best">أحسن نتيجة: ${b}%</span>` : ""; };
    const pending = (kind, ref) => { const r = all[examKey(id, kind, ref)]; return r && Object.keys(r.answers || {}).length && Object.keys(r.answers).length < r.qs.length ? `<span class="kpx-pill">عندك امتحان واقف — هتكمّل من حيث وقفت</span>` : ""; };
    const un = Object.keys(units).map(Number).sort((a, b) => a - b);
    box().innerHTML = `<div class="kh-row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">${esc(t.title)}</h2><button class="btn btn-outline" id="kpxBack">كل المواد</button></div>
    <p class="muted">اختار امتحان درس (تغطية كاملة للدرس) أو امتحان وحدة (حتى 30 سؤال على الوحدة كلها). مفيش فتح ولا قفل: امتحن على طول.</p>` +
      un.map(u => {
        const idxs = units[u].filter(li => ((BANK[id] || {})[li] || []).length || (T[id].lessons[li].quiz || []).length);
        return `<div class="kpx-u"><header data-px-tgl><h3>الوحدة ${u}: ${esc(unitName(id, units[u]))}</h3><span><button class="btn btn-primary btn-small" data-px-u="${u}">امتحان الوحدة (${arQ(30)})</button> ${bestOf("u", u)} ${pending("u", u)}</span></header>
        <div class="kpx-ls">${idxs.map(li => `<div class="kpx-li"><button class="kpx-t" data-px-l="${li}" dir="auto">${esc(T[id].lessons[li].title)}</button><span>${bestOf("l", li)} ${pending("l", li)}</span><button class="btn btn-outline btn-small" data-px-l="${li}">امتحان الدرس (${arQ(pool(id, li).length)})</button></div>`).join("")}</div></div>`;
      }).join("");
    $("#kpxBack").onclick = renderSubjects;
    $$("[data-px-tgl]", box()).forEach(h => h.onclick = e => { if (e.target.closest("button")) return; h.parentElement.classList.toggle("open"); });
    $$("[data-px-u]", box()).forEach(b => b.onclick = () => renderExam(id, "u", +b.dataset.pxU));
    $$("[data-px-l]", box()).forEach(b => b.onclick = () => renderExam(id, "l", +b.dataset.pxL));
  }

  function examTitle(id, kind, ref) {
    if (kind === "l") return "امتحان تدريب — " + T[id].lessons[ref].title;
    return "امتحان تدريب — الوحدة " + ref + ": " + unitName(id, unitsOf(id)[ref]);
  }

  function renderExam(id, kind, ref) {
    const t = T[id], eid = examKey(id, kind, ref), all = load(PX, {});
    if (!all[eid]) { all[eid] = { qs: compose(id, kind, ref), answers: {}, started: Date.now() }; save(PX, all); }
    const rec = all[eid], qs = rec.qs;
    const answeredN = () => Object.keys(rec.answers).length;
    const rightN = () => qs.filter((x, k) => rec.answers[k] === x.ans).length;
    const qhtml = qs.map((x, k) => `<div class="kh-q" data-k="${k}"><p dir="auto"><b>${k + 1}. ${esc(x.q)}</b>${x.nb ? ' <small style="color:#b07b12">(من كراسة الأخطاء)</small>' : ""}${kind === "u" ? ' <small class="muted">(' + esc((T[id].lessons[x.lesson] || {}).title || "") + ')</small>' : ""}</p>${x.opts.map((o, j) => `<button dir="auto" class="kh-opt" data-j="${j}">${esc(o)}</button>`).join("")}<div class="kh-why" dir="auto"></div></div>`).join("");
    box().innerHTML = `<article class="kh-main"><div class="kh-row" style="justify-content:space-between;align-items:center"><h2 style="margin:0" dir="auto">${esc(examTitle(id, kind, ref))}</h2><span><button class="btn btn-primary btn-small" id="kpxJump">اعرف نتيجتك</button></span></div>
    <p class="muted">${arQ(qs.length)} بترتيب عشوائي، والاختيارات متلخبطة. التصحيح فوري مع الشرح، والغلط بينضاف لكراسة أخطائك.</p>
    <div class="kpx-prog"><span style="width:${Math.round(100 * answeredN() / qs.length)}%"></span></div><p class="muted" id="kpxStat"></p>
    <div class="quiz-box">${qhtml}<div id="khRes" class="kh-why" style="margin-top:12px"></div>
    <div id="kpxFoot" class="kh-row" style="justify-content:center;gap:8px;margin-top:16px;flex-wrap:wrap">
      <button class="btn btn-outline btn-small" id="kpxExit">رجوع (هيكمّل من حيث وقفت)</button>
      <button class="btn btn-outline btn-small" id="kpxRestart">ابدأ من جديد</button>
      <button class="btn btn-primary btn-small" id="kpxNext" hidden>الوحدة التالية ←</button>
    </div></div></article>`;
    const stat = () => { const e = $("#kpxStat"); if (e) e.textContent = "أجبت " + answeredN() + " من " + qs.length + " · صح " + rightN(); };
    stat();
    const finish = () => {
      const right = rightN(), pct = Math.round(100 * right / qs.length);
      const best = load(PXB, {}); const prev = best[eid];
      if (!prev || pct > prev.pct) { best[eid] = { pct, t: Date.now() }; save(PXB, best); }
      $("#khRes").innerHTML = `<b style="font-size:18px">درجتك: ${right} من ${qs.length} (${pct}%)</b><p>${pct >= 60 ? "ممتاز ✓ راجع اللي غلط فيه بالشرح، وهتلاقيه في كراسة أخطائك." : "راجع الشرح تحت كل سؤال، وجاوب تاني — الغلط متسجل في كراسة أخطائك."}</p>${prev && pct <= prev.pct ? `<p class="muted">أحسن نتيجة ليك في الامتحان ده: ${prev.pct}%</p>` : ""}`;
      $("#khRes").scrollIntoView({ block: "center", behavior: "smooth" });
    };
    // restore previous answers
    qs.forEach((x, k) => {
      const j = rec.answers[k]; if (j == null) return;
      const qb = $$(".kh-q", box())[k]; if (!qb) return;
      $$(".kh-opt", qb).forEach(o => o.disabled = true);
      const btns = $$(".kh-opt", qb); btns[x.ans].classList.add("ok");
      if (j !== x.ans) btns[j].classList.add("bad");
      $(".kh-why", qb).innerHTML = ""; if (window.KHExplain) KHExplain.fb($(".kh-why", qb), { track: id, q: x.q, chosen: x.opts[j], right: x.opts[x.ans], why: x.why, lesson: x.lesson }); else $(".kh-why", qb).textContent = (j === x.ans ? "✓ صح! " : "✗ غلط. ") + x.why;
    });
    $$(".kh-q", box()).forEach(qb => {
      const k = +qb.dataset.k, x = qs[k];
      $$(".kh-opt", qb).forEach(b => b.onclick = () => {
        if (rec.answers[k] != null) return;
        const j = +b.dataset.j; rec.answers[k] = j; save(PX, all);
        $$(".kh-opt", qb).forEach(o => o.disabled = true);
        const w = $(".kh-why", qb);
        const key = "px:" + id + ":" + x.lesson + ":" + x.tag;
        if (j === x.ans) {
          b.classList.add("ok"); w.textContent = "✓ صح! " + x.why;
          if (x.nb) { save("khatwa-mistakes", load("khatwa-mistakes", []).filter(z => z.key !== key)); }
        } else {
          b.classList.add("bad"); $$(".kh-opt", qb)[x.ans].classList.add("ok");
          if (window.KHExplain) KHExplain.fb(w, { track: id, q: x.q, chosen: x.opts[j], right: x.opts[x.ans], why: x.why, lesson: x.lesson }); else w.textContent = "✗ غلط. " + x.why;
          const m = load("khatwa-mistakes", []);
          if (!m.find(z => z.key === key)) { m.push({ key, track: t.title, lesson: (t.lessons[x.lesson] || {}).title || "", q: x.q, yours: x.opts[j], right: x.opts[x.ans], why: x.why, opts: x.opts, ans: x.ans }); save("khatwa-mistakes", m); }
        }
        stat();
        const bar = $(".kpx-prog span", box()); if (bar) bar.style.width = Math.round(100 * answeredN() / qs.length) + "%";
        if (answeredN() === qs.length) finish();
      });
    });
    /* زر «اعرف نتيجتك»: ينزّل على النتيجة على طول */
    var jb = $("#kpxJump");
    if (jb) jb.onclick = () => { const r = $("#khRes"); if (r) r.scrollIntoView({ block: "center", behavior: "smooth" }); };
    /* الوحدة التالية */
    const nextTarget = () => {
      const us = unitsOf(id);
      const keys = Object.keys(us).map(Number).sort((a, b) => a - b);
      if (kind === "u") {
        const i = keys.indexOf(ref);
        if (i >= 0 && i < keys.length - 1) return ["u", keys[i + 1]];
      } else {
        if (T[id] && T[id].lessons && T[id].lessons[ref + 1]) return ["l", ref + 1];
        const uOf = keys.find(k => (us[k] || []).indexOf(ref) !== -1);
        const i = keys.indexOf(uOf);
        if (i >= 0 && i < keys.length - 1) return ["u", keys[i + 1]];
      }
      return null;
    };
    const nb = $("#kpxNext");
    if (nb) {
      const nt = nextTarget();
      if (nt) { nb.hidden = false; nb.onclick = () => renderExam(id, nt[0], nt[1]); }
    }
    $("#kpxExit").onclick = () => renderUnits(id);
    $("#kpxRestart").onclick = () => { delete all[eid]; save(PX, all); renderExam(id, kind, ref); };
    if (answeredN() === qs.length) finish();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- router ----------
  const prev = window.navigateKhatwa;
  window.navigateKhatwa = function (v, id) {
    if (v === "practice") {
      $$(".spa-view").forEach(x => x.hidden = x.id !== "view-practice");
      $$(".main-nav a").forEach(a => a.classList.toggle("active", a.dataset.view === "practice"));
      document.title = "امتحانات تدريب | خطوة";
      if (id && T[id]) renderUnits(id); else renderSubjects();
      window.scrollTo({ top: 0, behavior: "smooth" });
      history.replaceState(null, "", "#practice");
      return;
    }
    const pv = document.getElementById("view-practice"); if (pv) pv.hidden = true;
    return prev.apply(this, arguments);
  };
  const hs = location.hash.replace("#", "");
  if (hs.indexOf("practice") === 0) window.navigateKhatwa("practice", hs.split("/")[1] || "");
});
