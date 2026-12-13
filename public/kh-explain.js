/* خطوة — شرح «ليه إجابتك غلط».
   مفيش شرح مكتوب لكل اختيار (ده كان هيحتاج آلاف النصوص). بدل كده، لما الطالب يغلط
   بنجيب أقرب مقطع من شرح الدرس نفسه بيوضّح النقطة: مقطع للسؤال + الاختيار الغلط،
   ومقطع للسؤال + الاختيار الصح. كله محلي في المتصفح، من غير أي خدمة مدفوعة. */
(function () {
  var STOP = {};
  ("من في على عن الى إلى مع هذا هذه ذلك تلك التي الذي اللي هو هي ما لا مش مو أو او ثم قد كان كانت يكون تكون كل بعض بين عند لكن او أيضا كذلك حيث كما بعد قبل وهو وهي ده دي ال انت أنت انا أنا فيه فيها منه منها به بها له لها ولا وما التى الذى يا اي أي كيف ايه إيه ليه لماذا هل نعم").split(/\s+/).forEach(function (w) { if (w) STOP[w] = 1; });

  function norm(s) {
    return String(s == null ? "" : s).toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640\u06D6-\u06ED]/g, "")
      .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/ة/g, "ه")
      .replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
  }
  function toks(s) {
    var a = norm(s).split(" "), out = [];
    for (var i = 0; i < a.length; i++) { var w = a[i]; if (w.length > 2 && !STOP[w]) out.push(w); }
    return out;
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var IDX = {};
  function build(track) {
    if (IDX[track]) return IDX[track];
    var T = (window.KH_TRACKS || {})[track] || {}, list = [];
    (T.lessons || []).forEach(function (L, li) {
      function add(txt, kind) {
        if (!txt) return;
        var clean = String(txt).replace(/\*\*/g, "").replace(/<[^>]+>/g, " ");
        var tk = toks(clean);
        if (tk.length < 3) return;
        list.push({ li: li, title: L.title || "", text: clean, tk: tk, kind: kind || "p" });
      }
      add(L.summary, "s");
      (L.body || []).forEach(function (b) { if (b && b.t === "p") add(b.x, "p"); else if (b && (b.t === "h" || b.t === "q")) add(b.x, "h"); });
      (L.recap || []).forEach(function (x) { add(x, "r"); });
      (L.points || []).forEach(function (x) { add(x, "r"); });
    });
    var df = {}, N = list.length || 1;
    list.forEach(function (p) {
      var seen = {};
      p.tk.forEach(function (t) { if (!seen[t]) { seen[t] = 1; df[t] = (df[t] || 0) + 1; } });
    });
    var byLesson = {};
    list.forEach(function (p) { (byLesson[p.li] = byLesson[p.li] || []).push(p); });
    IDX[track] = { list: list, df: df, N: N, byLesson: byLesson };
    return IDX[track];
  }

  function best(track, query, opts) {
    opts = opts || {};
    var ix = build(track);
    if (!ix.list.length) return null;
    var qt = toks(query), qset = {}, i;
    for (i = 0; i < qt.length; i++) qset[qt[i]] = 1;
    var keys = Object.keys(qset);
    if (!keys.length) return null;
    var top = null;
    for (i = 0; i < ix.list.length; i++) {
      var p = ix.list[i], score = 0, hits = [];
      if (opts.kind && p.kind !== opts.kind) continue;
      if (opts.lesson != null && p.li !== opts.lesson) continue;
      for (var k = 0; k < keys.length; k++) {
        var t = keys[k];
        if (p.tk.indexOf(t) >= 0) { score += Math.log(1 + ix.N / (1 + (ix.df[t] || 1))); hits.push(t); }
      }
      if (!hits.length) continue;
      score = score / Math.sqrt(p.tk.length);
      if (!top || score > top.score) top = { li: p.li, title: p.title, text: p.text, score: score, hits: hits };
    }
    if (!top || top.score < 0.35) return null;
    if (opts.minScore && top.score < opts.minScore) return null;
    return top;
  }

  /* مقطع من نفس الدرس بيتكلم عن الاختيار اللي الطالب اختاره (لو موجود نصًا) */
  function aboutOption(track, lessonIdx, optionText) {
    if (lessonIdx == null || !optionText) return null;
    var ix = build(track), paras = (ix.byLesson[lessonIdx] || []);
    var ot = toks(optionText), uniq = {}, keys = [], i;
    for (i = 0; i < ot.length; i++) if (!uniq[ot[i]]) { uniq[ot[i]] = 1; keys.push(ot[i]); }
    if (keys.length < 1) return null;
    var bestP = null, bestScore = 0, bestHits = [];
    for (i = 0; i < paras.length; i++) {
      var p = paras[i];
      if (p.kind === "h") continue;
      var hits = [];
      for (var k = 0; k < keys.length; k++) if (p.tk.indexOf(keys[k]) >= 0) hits.push(keys[k]);
      if (!hits.length) continue;
      var sc = hits.length / keys.length;
      if (sc > bestScore || (sc === bestScore && bestP && p.text.length > bestP.text.length)) { bestP = p; bestScore = sc; bestHits = hits; }
    }
    if (!bestP || bestScore < 0.5 || bestP.text.length < 40) return null;
    return { li: bestP.li, title: bestP.title, text: bestP.text, score: bestScore, hits: bestHits };
  }

  function snip(p, max) {
    max = max || 240;
    var txt = p.text.replace(/\s+/g, " ").trim();
    if (txt.length <= max) return txt;
    var low = norm(txt), pos = -1;
    for (var i = 0; i < p.hits.length; i++) { var at = low.indexOf(p.hits[i]); if (at >= 0 && (pos < 0 || at < pos)) pos = at; }
    if (pos < 0) pos = 0;
    var start = Math.max(0, pos - Math.floor(max / 3));
    var out = txt.slice(start, start + max);
    if (start > 0) out = "…" + out;
    if (start + max < txt.length) out = out + "…";
    return out;
  }

  var LBL = {
    ar: { ok: "✓ صح!", wrong: "✗ إجابتك:", notright: "مش صح", right: "✓ الصح:", why: "ليه؟", from: "من الدرس:", pick: "والجزء ده بيشرح الاختيار اللي انت اخترته:", lesson: "الدرس" },
    en: { ok: "✓ Correct!", wrong: "✗ Your answer:", notright: "is not correct", right: "✓ Correct answer:", why: "Why?", from: "From the lesson:", pick: "Where your pick is explained in the lesson:", lesson: "Lesson" },
    fr: { ok: "✓ Correct !", wrong: "✗ Ta réponse :", notright: "n'est pas correcte", right: "✓ Bonne réponse :", why: "Pourquoi ?", from: "Du cours :", pick: "Là où ton choix est expliqué dans le cours :", lesson: "Leçon" }
  };
  function lbl() {
    var lg = (document.documentElement.lang || "ar").slice(0, 2);
    return LBL[lg] || LBL.ar;
  }

  var CSS = ".kx{font-size:13.5px;line-height:1.85;text-align:start}" +
    ".kx .kxl{display:block;margin:3px 0}" +
    ".kx .kxw{color:#b3261e}.kx .kxr{color:#1b6e3a}" +
    ".kx .kxq{background:#fff6f4;border:1px solid #f2d6d1;border-radius:10px;padding:4px 8px;margin:4px 0}" +
    ".kx .kxs{background:#f6f4fc;border:1px solid #e3ddf3;border-radius:10px;padding:6px 9px;margin:4px 0;font-size:12.8px;color:#4a4266}" +
    ".kx .kxsrc{display:block;font-size:11.5px;color:#7a7391;margin-top:2px}";

  function style() {
    if (document.getElementById("kxStyle")) return;
    var s = document.createElement("style"); s.id = "kxStyle"; s.textContent = CSS; document.head.appendChild(s);
  }

  /* o = {track, q, chosen, right, why, lesson} */
  function fb(el, o) {
    if (!el) return;
    style();
    var L = lbl();
    if (o.chosen == null || String(o.chosen) === String(o.right)) {
      el.innerHTML = '<div class="kx"><span class="kxr">' + esc(L.ok) + "</span> " + esc(o.why || "") + "</div>";
      return;
    }
    var html = '<div class="kx">';
    html += '<span class="kxl kxw">' + esc(L.wrong) + " «" + esc(o.chosen) + "» — " + esc(L.notright) + "</span>";
    html += '<span class="kxl kxr">' + esc(L.right) + " «" + esc(o.right) + "»</span>";
    if (o.why) html += '<div class="kxq"><b>' + esc(L.why) + "</b> " + esc(o.why) + "</div>";
    var wrongRef = null, rightRef = null;
    try { rightRef = best(o.track, (o.q || "") + " " + (o.right || "")); } catch (e) { }
    try { wrongRef = aboutOption(o.track, o.lesson != null ? o.lesson : (rightRef ? rightRef.li : null), o.chosen); } catch (e) { }
    if (wrongRef && rightRef && snip(wrongRef) === snip(rightRef)) wrongRef = null;
    if (rightRef) {
      html += '<div class="kxs"><b>' + esc(L.from) + "</b> " + esc(snip(rightRef)) +
        '<span class="kxsrc">' + esc(L.lesson) + ": " + esc(rightRef.title) + "</span></div>";
    }
    if (wrongRef) {
      html += '<div class="kxs"><b>' + esc(L.pick) + "</b> " + esc(snip(wrongRef)) +
        '<span class="kxsrc">' + esc(L.lesson) + ": " + esc(wrongRef.title) + "</span></div>";
    }
    html += "</div>";
    el.innerHTML = html;
  }

  window.KHExplain = { fb: fb, best: best, _norm: norm };
})();
