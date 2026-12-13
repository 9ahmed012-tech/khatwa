/* تحميل المحتوى عند الحاجة: الرئيسية تفتح من غير ما تنزّل محتوى كل المواد */
(function () {
  var CONTENT = [
    "kh-content.arabic.js", "kh-content.english.js", "kh-content.fin.js", "kh-content.hist.js",
    "kh-exambank.arabic.js", "kh-exambank.hist.js", "kh-exambank.fin.js"
  ];
  var BUILD = (function () {
    var m = document.querySelector('meta[name="kh-build"]');
    return m ? m.getAttribute("content") : "";
  })();
  var NEEDS = { curriculum: 1, track: 1, subject: 1, library: 1, practice: 1, summaries: 1, reviews: 1 };

  function loadSeq(list, done) {
    var i = 0;
    (function next() {
      if (i >= list.length) return done && done();
      var s = document.createElement("script");
      s.src = list[i++] + (BUILD ? "?v=" + BUILD : "");
      s.onload = next; s.onerror = next;
      document.head.appendChild(s);
    })();
  }

  /* بعد وصول المحتوى: نعيد رسم اللي على الشاشة عشان الأرقام والكروت تبقى صح */
  function afterLoad() {
    try { window.khHomeLive && window.khHomeLive(); } catch (e) {}
    try {
      var h = String(location.hash || "").replace(/^#/, "");
      var v = h.split("/")[0] || "home";
      if (v !== "home" && NEEDS[v]) {
        var id = h.split("/")[1] || "";
        if (window.navigateKhatwa) window.navigateKhatwa(v, id);
      }
    } catch (e) {}
  }

  window.khNeedContent = function (cb) {
    if (window.__khContentLoaded) { if (cb) cb(); return; }
    if (window.__khContentLoading) { window.__khContentQueue.push(cb); return; }
    window.__khContentLoading = true; window.__khContentQueue = [cb];
    loadSeq(CONTENT, function () {
      window.__khContentLoaded = true; window.__khContentLoading = false;
      var q = window.__khContentQueue || []; window.__khContentQueue = [];
      for (var i = 0; i < q.length; i++) { try { q[i] && q[i](); } catch (e) {} }
      afterLoad();
    });
  };

  var orig = window.navigateKhatwa;
  if (typeof orig === "function") {
    window.navigateKhatwa = function (v, id) {
      if (NEEDS[v] && !window.__khContentLoaded) {
        var self = this, args = arguments;
        window.khNeedContent(function () { orig.apply(self, args); });
        return;
      }
      return orig.apply(this, arguments);
    };
  }

  /* تحميل مسبق وقت الفراغ: الصفحة ظهرت خلاص، والمحتوى يبقى جاهز قبل أول ضغطة */
  function preload() {
    var go = function () { try { window.khNeedContent(); } catch (e) {} };
    if (window.requestIdleCallback) window.requestIdleCallback(go, { timeout: 2500 });
    else setTimeout(go, 1200);
  }
  if (document.readyState === "complete") setTimeout(preload, 400);
  else window.addEventListener("load", function () { setTimeout(preload, 400); });
})();
