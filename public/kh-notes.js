/* ملازم المراجعة: بتتولّد من نص الدرس نفسه (صياغتنا). */
(function () {
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>");
  const plain = s => String(s).replace(/\*\*/g, "").replace(/\*/g, "").trim();
  const firstSentence = (s, max) => { const t = plain(s); const m = t.match(/^(.{40,}?[.؟!])(\s|$)/); const r = m ? m[1] : t; return r.length > max ? r.slice(0, max).replace(/\s\S*$/, "") + "…\u200e" : r; };
  window.khNote = function (L) {
    const body = (L.body || []), secs = []; let cur = null;
    body.forEach(b => { if (b.t === "h") { cur = { h: plain(b.x), p: [], svg: [] }; secs.push(cur); } else if (cur && b.t === "p") cur.p.push(b.x); else if (cur && b.t === "svg") cur.svg.push(b.x); });
    const terms = [], dates = [], seen = {};
    body.filter(b => b.t === "p").forEach(b => { (String(b.x).match(/\*\*(.+?)\*\*/g) || []).forEach(m => { const t = plain(m); if (t.length < 3 || t.length > 45 || seen[t]) return; seen[t] = 1; (/[0-90-9]/.test(t) ? dates : terms).push(t); }); });
    const chips = a => a.slice(0, 18).map(t => `<span class="n-chip">${esc(t)}</span>`).join("");
    let h = `<div class="n-doc" dir="rtl"><h2 class="n-t">${esc(L.title)}</h2><p class="n-sub">ملزمة مراجعة من إعداد منصة خطوة بصياغتنا، على فكرة الدرس في كتاب الوزارة.</p>`;
    if (L.recap && L.recap.length) h += `<h3>⚡ الزبدة</h3><ul>${L.recap.map(x => `<li>${md(x)}</li>`).join("")}</ul>`;
    h += `<h3>خريطة الدرس</h3>`;
    secs.forEach(s => { h += `<div class="n-sec"><h4>${esc(s.h)}</h4>${s.p[0] ? `<p>${esc(firstSentence(s.p[0], 260))}</p>` : ""}${s.svg.map(v => `<div class="n-svg">${v}</div>`).join("")}</div>`; });
    if (terms.length) h += `<h3>📚 مصطلحات وأسماء مهمة</h3><div class="n-chips">${chips(terms)}</div>`;
    if (dates.length) h += `<h3>تواريخ وأرقام مهمة</h3><div class="n-chips">${chips(dates)}</div>`;
    h += `<h3>نقاط مراجعة قبل الاختبار</h3><ul class="n-chk">${secs.map(s => `<li>اشرح بكلامك: ${esc(s.h.replace(/^\d+\)\s*/, ""))}</li>`).join("")}</ul></div>`;
    return h;
  };
  window.khNoteCss = ".n-doc{font-size:15px;line-height:1.95}.n-t{margin:0 0 4px}.n-sub{margin:0 0 10px;color:#6b6480;font-size:13px}.n-doc h3{margin:18px 0 6px;color:#4b2f8f}.n-doc h4{margin:10px 0 2px}.n-sec{border-inline-start:3px solid #b9a8e0;padding-inline-start:10px;margin:8px 0}.n-sec p{margin:2px 0}.n-chip{display:inline-block;background:#efe9fb;color:#3d2a73;border-radius:999px;padding:2px 11px;margin:3px;font-size:13.5px}.n-chk{list-style:none;padding:0}.n-chk li:before{content:'• ';}.n-svg{margin:8px 0;max-width:420px}.n-svg svg{width:100%;height:auto}";
})();
