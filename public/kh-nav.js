/* رجوع جوه الموقع: كل تنقل بيتسجل في history، وإيماءة/زرار الرجوع بيرجع خطوة جوه الموقع. */
(function () {
  var S = [], armed = false, restoring = false, lastMode = null, lastView = null;
  var ps = history.pushState.bind(history), rs = history.replaceState.bind(history);
  ["pointerdown", "touchstart", "keydown", "click"].forEach(function (ev) { addEventListener(ev, function () { armed = true; }, { capture: true, passive: true }); });
  function curView() {
    var v = document.querySelectorAll(".spa-view");
    for (var i = 0; i < v.length; i++) { if (!v[i].hidden) return v[i].id.replace(/^view-/, ""); }
    return "home";
  }
  function navToHash(h) {
    var p = String(h || "").replace(/^#/, "").split("/"), nv = window.navigateKhatwa;
    if (!nv) return;
    if (p[0] === "track" && p[1]) nv("track", p[1]); else nv(p[0] || "home");
  }
  function goView(v) {
    var nv = window.navigateKhatwa;
    if (!v || !nv || v === "track") return;
    nv(v);
    var tgt = document.getElementById("view-" + v);
    if (!tgt) return;
    var all = document.querySelectorAll(".spa-view");
    for (var i = 0; i < all.length; i++) all[i].hidden = all[i] !== tgt;
    tgt.hidden = false;
  }
  function push(e) { S.push(e); try { ps({ khd: S.length }, "", e.url || location.href); } catch (_) { } }
  history.replaceState = function (st, t, url) {
    if (typeof url === "string" && url.charAt(0) === "#" && url.indexOf("#track/") !== 0) lastMode = null;
    if (st == null && history.state && typeof history.state.khd === "number") st = history.state;
    return rs(st, t, url);
  };
  // كل تنقل بيفتح شاشة جديدة جوه نفس الصفحة (زي «المواد الدراسية») بيتسجل خطوة كمان
  function hookNav() {
    var nv = window.navigateKhatwa;
    if (!nv || nv.__khHook) return;
    var inNav = 0;
    var w = function () {
      var outer = inNav === 0, before = outer ? (lastView || curView()) : null;
      inNav++;
      var r;
      try { r = nv.apply(this, arguments); } finally { inNav--; }
      var after = curView();
      if (outer && armed && !restoring && before && after !== before) {
        var top = S[S.length - 1];
        if (!(top && top.view === after)) push({ kind: "view", view: after, undo: function () { goView(before); } });
      }
      lastView = after;
      return r;
    };
    w.__khHook = 1; window.navigateKhatwa = w;
  }
  setTimeout(hookNav, 0); setTimeout(hookNav, 800); setTimeout(hookNav, 2500);
  lastView = curView();
  window.khNavLayer = function (undo, kind) {
    if (!armed || restoring) return null;
    var e = { kind: kind || "layer", undo: undo }; push(e); return e;
  };
  window.khNavPop = function (e) { if (e && S.length && S[S.length - 1] === e) { history.back(); return true; } return false; };
  window.khNavBack = function (kind) { var t = S[S.length - 1]; if (t && t.kind === kind) { history.back(); return true; } return false; };
  window.addEventListener("popstate", function (ev) {
    var target = ev.state && typeof ev.state.khd === "number" ? ev.state.khd : 0;
    while (S.length > target) {
      var e = S.pop(); restoring = true;
      try { e.undo && e.undo(); } catch (_) { }
      restoring = false;
    }
    lastView = curView();
  });
  // درس جوه مسار: القائمة -> الدرس خطوة واحدة
  window.khNavScreen = function (id, mode) {
    if (mode && mode !== "list" && lastMode === "list" && !restoring) window.khNavLayer(function () { window.khRenderTrack && window.khRenderTrack(id); }, "screen");
    lastMode = mode;
  };
  // النوافذ اللي بتتضاف على الصفحة (ملخص، مراجعة)
  var IDS = { khRecap: 1, khRecapPick: 1, khRev: 1 }, map = new WeakMap();
  new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      m.addedNodes.forEach(function (n) {
        if (n.id && IDS[n.id] && !map.has(n)) { var e = window.khNavLayer(function () { if (n.parentNode) n.remove(); }, "ov"); if (e) map.set(n, e); }
      });
      m.removedNodes.forEach(function (n) {
        var e = map.get(n); if (!e) return; map.delete(n);
        if (S[S.length - 1] === e) { e.undo = function () { }; history.back(); } else e.undo = function () { };
      });
    });
  }).observe(document.body || document.documentElement, { childList: true });
})();
