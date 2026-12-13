/* المكتبة: ملفات الوزارة بتتعرض من سيرفر الوزارة نفسه (embed)، مفيش نسخ عندنا. */
(function () {
  const B = "https://egyptianbaccalaureate.blob.core.windows.net/egyptianbaccalaureate/";
  const LIB = [
    { s: "التاريخ الوطني", e: "", f: [["كتاب الطالب: الجزء الأول", "EgyptianHistory-Ar-EB-part1.pdf", "57 ميجا"], ["كتاب الطالب: الجزء الثاني", "EgyptianHistory-Ar-EB-part2.pdf", "28 ميجا"], ["كتاب الأداءات والتقييمات: الجزء الأول", "EB-Assessments/EgyptianHistory-Ar-EB-Assessments-1.pdf", "1 ميجا"]] },
    { s: "اللغة العربية", e: "", f: [["كتاب الطالب: الجزء الأول", "Arabic-EB-part1.pdf", "36 ميجا"], ["كتاب الطالب: الجزء الثاني", "Arabic-EB-part2.pdf", "24 ميجا"], ["كتاب الأداءات والتقييمات: الجزء الأول", "EB-Assessments/Arabic-EB-Assessments-1.pdf", "8 ميجا"]] },
    { s: "البرمجة والذكاء الاصطناعي", e: "", f: [["كتاب الطالب: الجزء الأول", "Programming-ArtificialIntelligence-Ar-EB-part1.pdf", "33 ميجا"], ["كتاب الطالب: الجزء الثاني", "Programming-ArtificialIntelligence-Ar-EB-part2.pdf", ""], ["كتاب الأداءات والتقييمات: الجزء الأول", "EB-Assessments/Programming-ArtificialIntelligence-Ar-EB-Assessments-1.pdf", "1 ميجا"]] },
    { s: "الثقافة المالية", e: "", f: [["كتاب الطالب: الجزء الأول", "EB-Assessments/FinancialLiteracy-Ar-EB-part1.pdf", "26 ميجا"]] }
  ];
  const MIN = "وزارة التربية والتعليم والتعليم الفني";
  window.khRenderLibrary = function (root) {
    root.innerHTML = "";
    const wrap = document.createElement("div"); wrap.dir = "rtl"; root.appendChild(wrap);
    const home = () => {
      wrap.innerHTML = `<p style="line-height:1.9;margin:0 0 14px">كتب البكالوريا الرسمية للصف التاني، بتتعرض من موقع الوزارة نفسه. مفيش نسخ مستضافة عندنا، والحقوق كلها لـ${MIN}.</p>`;
      LIB.forEach(g => {
        const c = document.createElement("div"); c.className = "khs-rc"; c.style.cssText = "margin-bottom:14px;padding:16px";
        c.innerHTML = `<h3 style="margin:0 0 10px">${g.e} ${g.s}</h3><div style="display:flex;flex-direction:column;gap:8px"></div>`;
        g.f.forEach(f => { const b = document.createElement("button"); b.type = "button"; b.className = "btn btn-light"; b.style.cssText = "text-align:start;justify-content:flex-start;line-height:1.6;padding:12px 14px"; b.textContent = f[0] + (f[2] ? " · " + f[2] : ""); b.onclick = () => view(g, f); c.lastChild.appendChild(b); });
        wrap.appendChild(c);
      });
    };
    const view = (g, f) => {
      const url = B + f[1];
      wrap.innerHTML = "";
      const c = document.createElement("div"); c.className = "khs-rc"; c.style.padding = "16px";
      c.innerHTML = `<h3 style="margin:0 0 4px"></h3><p style="margin:0 0 10px;font-size:13px;color:#6b6480;line-height:1.8">المصدر: ${MIN}. الحقوق محفوظة لوزارة التربية والتعليم والتعليم الفني. الملف بيتعرض من موقع الوزارة.</p><div class="khl-box" style="position:relative;height:70vh;min-height:420px;background:#1d1535;border-radius:14px;overflow:hidden"><button type="button" class="khl-go" style="all:unset;cursor:pointer;position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:#fff;text-align:center;padding:16px"><span style="font-size:42px"></span><b>اضغط لعرض الملف</b><span style="font-size:12px;opacity:.8">الملف كبير وممكن ياخد وقت</span></button></div><p style="font-size:13px;line-height:1.8;margin:10px 0 0">لو الملف مش بيظهر على موبايلك، افتحه من المصدر.</p>`;
      c.firstChild.textContent = g.s + " · " + f[0];
      c.querySelector(".khl-go").onclick = () => { const i = document.createElement("iframe"); i.src = url + "#view=FitH"; i.title = f[0]; i.referrerPolicy = "no-referrer"; i.style.cssText = "position:absolute;inset:0;width:100%;height:100%;border:0;background:#fff"; const bx = c.querySelector(".khl-box"); bx.innerHTML = ""; bx.appendChild(i); };
      const a = document.createElement("a"); a.className = "btn btn-primary"; a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = "افتح من المصدر"; a.style.cssText = "display:inline-block;margin:12px 0 0 8px";
      const bk = document.createElement("button"); bk.type = "button"; bk.className = "btn btn-light"; bk.style.marginTop = "12px"; bk.textContent = "← المكتبة"; bk.onclick = home;
      c.appendChild(a); c.appendChild(bk); wrap.appendChild(c); window.scrollTo(0, 0);
    };
    home();
  };
})();
