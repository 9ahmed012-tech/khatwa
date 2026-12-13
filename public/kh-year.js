/* خطوة: اختيار السنة الدراسية + زرار تبديل السنة (إضافة مستقلة، من غير تعديل على المسارات) */
(function () {
  "use strict";
  var KEY = "khatwa-year";
  var YEARS = [
    { id: "bac2", name: "تانية بكالوريا", sub: "مناهج الوزارة متاحة", ready: true },
    { id: "prep2", name: "تانية إعدادي", sub: "", ready: true, open: true },
    { id: "prep1", name: "أولى إعدادي", sub: "", soon: true },
    { id: "prep3", name: "تالتة إعدادي", sub: "", soon: true }
  ];
  function get() { try { return localStorage.getItem(KEY) || ""; } catch (e) { return ""; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function nameOf(id) { for (var i = 0; i < YEARS.length; i++) if (YEARS[i].id === id) return YEARS[i].name; return ""; }

  var css = document.createElement("style");
  css.textContent =
    "#khYear{position:fixed;inset:0;z-index:99998;display:none;align-items:center;justify-content:center;padding:18px;background:rgba(40,24,78,.62);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);direction:rtl}" +
    "#khYear.show{display:flex}" +
    ".ky-card{width:min(440px,100%);max-height:92vh;overflow:auto;background:#fff;border-radius:24px;padding:22px 18px 18px;box-shadow:0 24px 60px rgba(30,16,70,.35);font-family:inherit}" +
    ".ky-card h2{margin:0 0 6px;font-size:22px;color:#25133f}" +
    ".ky-card p{margin:0 0 14px;color:#6b6480;font-size:15px;line-height:1.7}" +
    ".ky-opt{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:60px;margin:0 0 10px;padding:12px 14px;border:2px solid #e6e0f2;border-radius:16px;background:#fff;font:inherit;text-align:right;cursor:pointer;color:#25133f}" +
    ".ky-opt b{display:block;font-size:17px}.ky-opt small{display:block;margin-top:2px;color:#6b6480;font-size:13px}" +
    ".ky-opt.on{border-color:#6240a5;background:#f4effc}" +
    ".ky-opt[disabled]{opacity:.55;cursor:not-allowed;background:#faf9fc}" +
    ".ky-tag{flex-shrink:0;padding:5px 10px;border-radius:999px;font-size:13px;font-weight:700;background:#e8f6ee;color:#17744a}" +
    ".ky-tag.soon{background:#fff1da;color:#9a5b00}" +
    "#khYearBar{display:flex;justify-content:center;padding:0 12px 8px;direction:rtl}" +
    "#khYearBtn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:36px;min-width:200px;padding:0 16px;border:1.5px solid #d9d0ec;border-radius:999px;background:#f7f3fd;color:#4a2f86;font:inherit;font-size:14px;font-weight:700;cursor:pointer;white-space:nowrap}";
  document.head.appendChild(css);

  var ov = document.createElement("div");
  ov.id = "khYear";
  ov.setAttribute("role", "dialog");
  ov.setAttribute("aria-modal", "true");
  ov.setAttribute("aria-labelledby", "kyT");
  ov.innerHTML = '<div class="ky-card"><h2 id="kyT">انت في أنهي سنة؟</h2><p>اختار سنتك الدراسية. تقدر تغيّرها في أي وقت من زرار «تبديل السنة» فوق.</p><div id="kyList"></div></div>';
  document.body.appendChild(ov);

  function close() { ov.classList.remove("show"); document.body.style.overflow = ""; }
  function pick(y) {
    set(y.id);
    refresh();
    close();
    /* السنة المختارة لازم تحكم المحتوى: إعدادي يفتح قسم إعدادي، وبكالوريا تقفل قسم إعدادي */
    if (y.id === "prep2") { if (window.KH_PREP2_OPEN) window.KH_PREP2_OPEN(); }
    else if (window.KH_PREP2_CLOSE) { window.KH_PREP2_CLOSE(); }
  }
  function render() {
    var cur = get(), list = ov.querySelector("#kyList");
    list.innerHTML = "";
    YEARS.forEach(function (y) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "ky-opt" + (cur === y.id ? " on" : "");
      var tagText = y.ready ? "جاهزة" : "قريبًا";
      b.innerHTML = "<span><b></b><small></small></span><span class=\"ky-tag" + (y.ready ? "" : " soon") + "\">" + tagText + "</span>";
      b.querySelector("b").textContent = y.name;
      var subTxt = y.sub;
      if (y.id === "prep2" && window.KH_PREP2 && window.KH_PREP2.units && window.KH_PREP2.units.length) {
        var un = window.KH_PREP2.units.length;
        subTxt = un === 1 ? "وحدة واحدة متاحة" : un + " وحدات متاحة";
      }
      b.querySelector("small").textContent = subTxt;
      if (!subTxt) b.querySelector("small").remove();
      if (y.soon && !y.open) b.disabled = true;
      else b.addEventListener("click", function () { pick(y); });
      list.appendChild(b);
    });
  }
  function show() { render(); ov.classList.add("show"); document.body.style.overflow = "hidden"; }

  var btn = document.createElement("button");
  btn.id = "khYearBtn";
  btn.type = "button";
  btn.addEventListener("click", show);
  function refresh() { btn.innerHTML = "<span aria-hidden=\"true\">⇄</span><span>تبديل السنة · " + (nameOf(get()) || "اختار السنة") + "</span>"; btn.setAttribute("aria-label", "تبديل السنة، الحالية: " + (nameOf(get()) || "غير محددة")); }
  function mount() {
    var hdr = document.querySelector(".site-header");
    if (hdr) { var bar = document.createElement("div"); bar.id = "khYearBar"; bar.appendChild(btn); hdr.appendChild(bar); }
    refresh();
    /* الموقع يفتح على السنة المحفوظة للطالب، مش على بكالوريا افتراضي */
    if (get() === "prep2") {
      var op = function () { if (window.KH_PREP2_OPEN) window.KH_PREP2_OPEN(); };
      setTimeout(op, 60); setTimeout(op, 900);
    } else if (!get()) show();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
  window.KH_YEAR = { get: get, show: show };
})();
