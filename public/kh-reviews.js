/* قسم المراجعات — مراجعات مجانية من قنوات المدرّسين الرسمية على يوتيوب.
   كل الفيديوهات اتأكدت: القناة الرسمية + الشغل على بكالوريا 2027 + التضمين شغال.
   الحقوق محفوظة لأصحاب القنوات. مفيش أي محتوى منسوخ من كتب الوزارة هنا. */
window.KH_REVIEWS = [
  {
    id: "arabic",
    title: "اللغة العربية",
    icon: "📖",
    teachers: [
      {
        name: "أ. محمد صلاح",
        channel: "بسطتهالك",
        handle: "@mohamedsalah.bashtalk",
        vids: [
          { id: "vigQbRS47wM", title: "مراجعة شهر أكتوبر — الوحدة الأولى", note: "نحو + قصة + نصوص + تعبير" },
          { id: "_lxUvqHJvzU", title: "مراجعة الشهر الثاني (نوفمبر) — الوحدة الثانية", note: "نحو (الممنوع من الصرف، النعت، البدل) + نصوص + مقارنة الروايتين" }
        ]
      },
      {
        name: "أ. إبراهيم بدوي",
        channel: "بالعربي شرحنالك",
        handle: "@Mr.ibrahim.badwyy",
        vids: [
          { id: "eEFH1YdkH4g", title: "حل التقييم الأسبوعي الرابع", note: "حل تقييمات الوزارة لعربي تانية بكالوريا 2027" }
        ]
      }
    ]
  },
  {
    id: "hist",
    title: "التاريخ الوطني",
    icon: "🏛️",
    teachers: [
      {
        name: "المؤرخ أحمد عادل",
        channel: "كلام مؤرخين",
        handle: "@mrahmedadel9962",
        vids: [
          { id: "PQT7PSVbt_U", title: "مراجعة شهر أكتوبر — الوحدة الأولى كاملة", note: "شرح الوحدة الأولى كلها على منهج تانية بكالوريا 2027" }
        ]
      },
      {
        name: "القيصر جمعة السيد",
        channel: "Gomaa El Sayed",
        handle: "@GomaaElSayed",
        vids: [
          { id: "SU_P5GsOZGI", title: "مراجعة شهر أكتوبر — الجزء الأول", note: "نص الوحدة الأولى — دفعة 2027" }
        ]
      },
      {
        name: "مستر مصطفى ناصر",
        channel: "مستر مصطفى ناصر (الأنصاري)",
        handle: "@MostafaNasser",
        vids: [
          { id: "sGC55XjwJ0s", title: "مراجعة شهر نوفمبر — الوحدة الثانية", note: "التاريخ كامل — الوحدة الثانية على منهج 2027" }
        ]
      }
    ]
  },
  {
    id: "english",
    title: "اللغة الإنجليزية",
    icon: "🔤",
    teachers: [
      {
        name: "مستر محمود رضوان",
        channel: "إنجلشاوي",
        handle: "@MahmoudRadwan.Englishawy",
        vids: [
          { id: "Igx5TySwrac", title: "مراجعة الوحدة الأولى كاملة", note: "كلمات + جرامر + حل تقييمات الوزارة" },
          { id: "kRKQK2f48T0", title: "الوحدة الأولى — الجزء الثاني", note: "حالات IF وكلمات 3-4-5 مع تقييمات الوزارة" }
        ]
      },
      {
        name: "مستر محمود عبد العزيز",
        channel: "Mr Mahmoud Abdelaziz",
        handle: "@Mrm2023",
        vids: [
          { id: "MHaLWtYI6_E", title: "مراجعة الوحدة الرابعة كاملة", note: "كلمات + جرامر + حل وشرح — تانية بكالوريا 2027" }
        ]
      }
    ]
  }
];

(function () {
  var CSS =
    '.khrv-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 18px}'
    + '.khrv-tab{display:inline-flex;align-items:center;gap:6px;padding:9px 14px;border-radius:999px;border:1px solid var(--border);background:#fff;font:inherit;font-size:14px;font-weight:700;color:#4a4560;cursor:pointer}'
    + '.khrv-tab.on{background:var(--primary);border-color:var(--primary);color:#fff}'
    + '.khrv-player{display:none;margin:0 0 18px;border-radius:18px;overflow:hidden;border:1px solid var(--border);background:#000;box-shadow:0 10px 28px #2e1e4f1a}'
    + '.khrv-player.on{display:block}'
    + '.khrv-fr{position:relative;width:100%;aspect-ratio:16/9;background:#000}'
    + '.khrv-fr iframe{position:absolute;inset:0;width:100%;height:100%;border:0}'
    + '.khrv-meta{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;background:#fff;font-size:13px;color:#4a4560}'
    + '.khrv-meta span{line-height:1.4}'
    + '.khrv-meta a{color:var(--primary);font-weight:700;text-decoration:none;white-space:nowrap}'
    + '.khrv-card{border:1px solid var(--border);border-radius:18px;background:#fff;padding:16px;margin:0 0 14px;box-shadow:0 8px 24px #2e1e4f0d}'
    + '.khrv-top{display:flex;align-items:center;gap:10px;margin:0 0 10px}'
    + '.khrv-av{display:grid;place-items:center;width:42px;height:42px;border-radius:13px;background:#f0eafb;color:#6944a9;font-weight:800;font-size:17px;flex:0 0 auto}'
    + '.khrv-nm{font-size:16px;font-weight:800;margin:0;line-height:1.3}'
    + '.khrv-ch{font-size:12.5px;color:var(--muted);margin:2px 0 0}'
    + '.khrv-v{display:flex;align-items:center;gap:10px;width:100%;text-align:right;padding:11px 12px;border-radius:14px;border:1px solid var(--border);background:#faf8ff;font:inherit;cursor:pointer;margin:0 0 8px}'
    + '.khrv-v:last-child{margin-bottom:0}'
    + '.khrv-v .p{flex:0 0 auto;display:grid;place-items:center;width:32px;height:32px;border-radius:10px;background:#6240a5;color:#fff;font-size:12px}'
    + '.khrv-v b{display:block;font-size:14px;line-height:1.35;color:#2e1e4f}'
    + '.khrv-v small{display:block;font-size:12px;color:var(--muted);margin-top:2px;line-height:1.4}'
    + '.khrv-note{font-size:12.5px;color:var(--muted);margin:16px 0 0;line-height:1.7}'
    + '@media(max-width:768px){.khrv-card{padding:13px;border-radius:16px}.khrv-tab{font-size:13px;padding:8px 12px}.khrv-nm{font-size:15px}}';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function render() {
    var box = document.getElementById('khReviews');
    if (!box || box.getAttribute('data-rdy')) return;
    var D = window.KH_REVIEWS || [];
    if (!D.length) return;
    box.setAttribute('data-rdy', '1');
    if (!document.getElementById('khrvCSS')) {
      var st = document.createElement('style');
      st.id = 'khrvCSS';
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    box.innerHTML =
      '<h3 class="khrv-grp">مراجعات المدرّسين المعروفين على يوتيوب</h3>'
      + '<div class="khrv-tabs" id="khrvTabs"></div>'
      + '<div class="khrv-player" id="khrvPlayer"><div class="khrv-fr" id="khrvFr"></div>'
      + '<div class="khrv-meta"><span id="khrvNow"></span><a id="khrvYt" href="#" target="_blank" rel="noopener">فتح على يوتيوب ›</a></div></div>'
      + '<div id="khrvList"></div>'
      + '<h3 class="khrv-grp">مراجعات منّنا احنا</h3>'
      + '<div class="khrv-our"><button type="button" id="khrvOursBtn">فيديوهات الملخصات اللي عملناها ›</button><span>ملخصات بالفيديو لكل درس، من إنتاج خطوة.</span></div>'
      + '<h3 class="khrv-grp">الملخصات والملازم والمذكرات بتاعتنا</h3>'
      + '<div class="khrv-our"><button type="button" id="khrvNotesBtn">افتح الملازم والملخصات المكتوبة ›</button><span>ملزمة مراجعة لكل درس + ملخصات مكتوبة.</span></div>'
      + '<p class="khrv-note">الفيديوهات دي من قنوات المدرّسين الرسمية على يوتيوب، وبتتضمّن هنا للعرض بس والحقوق محفوظة لأصحابها. لو فيديو مش بيفتح عندك، اضغط «فتح على يوتيوب».</p>';

    if (!document.getElementById('khrvGrpCSS')) {
      var sg = document.createElement('style'); sg.id = 'khrvGrpCSS';
      sg.textContent = '.khrv-grp{margin:22px 0 10px;font-size:16px;color:#4a2f6b;border-bottom:2px solid #e6e0f5;padding-bottom:6px}'
        + '.khrv-our{display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:#fff;border:1px solid var(--border);border-radius:14px;padding:12px 14px;margin-bottom:6px}'
        + '.khrv-our button{border:0;border-radius:999px;padding:10px 16px;font:inherit;font-weight:800;background:#efe9fd;color:#4a2f6b;cursor:pointer}'
        + '.khrv-our span{font-size:13px;color:#6b6480}';
      document.head.appendChild(sg);
    }
    var _ob = box.querySelector('#khrvOursBtn'), _nb = box.querySelector('#khrvNotesBtn');
    if (_ob) _ob.onclick = function () { if (window.khZubda) window.khZubda(); };
    if (_nb) _nb.onclick = function () { if (window.khZubda) window.khZubda(); };
    var tabs = box.querySelector('#khrvTabs');
    var list = box.querySelector('#khrvList');
    var player = box.querySelector('#khrvPlayer');
    var fr = box.querySelector('#khrvFr');
    var now = box.querySelector('#khrvNow');
    var yt = box.querySelector('#khrvYt');

    function drawTabs() {
      tabs.innerHTML = D.map(function (s, i) {
        return '<button type="button" class="khrv-tab' + (i === cur ? ' on' : '') + '" data-i="' + i + '">'
          + '<span aria-hidden="true">' + esc(s.icon) + '</span>' + esc(s.title) + '</button>';
      }).join('');
    }

    function drawList() {
      var s = D[cur];
      list.innerHTML = s.teachers.map(function (t) {
        var init = esc(String(t.name || '').replace(/^(أ\.|مستر|المؤرخ|القيصر)\s*/, '').charAt(0));
        return '<div class="khrv-card"><div class="khrv-top"><div class="khrv-av" aria-hidden="true">' + init + '</div>'
          + '<div><h3 class="khrv-nm">' + esc(t.name) + '</h3><p class="khrv-ch">قناة ' + esc(t.channel) + ' · يوتيوب</p></div></div>'
          + t.vids.map(function (v) {
            return '<button type="button" class="khrv-v" data-vid="' + esc(v.id) + '" data-t="' + esc(t.name + ' — ' + v.title) + '">'
              + '<span class="p" aria-hidden="true">▶</span><span><b>' + esc(v.title) + '</b>'
              + (v.note ? '<small>' + esc(v.note) + '</small>' : '') + '</span></button>';
          }).join('')
          + '</div>';
      }).join('');
    }

    function play(id, title) {
      fr.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id)
        + '?rel=0&autoplay=1&modestbranding=1" title="' + esc(title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>';
      now.textContent = title;
      yt.href = 'https://www.youtube.com/watch?v=' + encodeURIComponent(id);
      player.classList.add('on');
      if (player.scrollIntoView) player.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    var cur = 0;
    tabs.addEventListener('click', function (e) {
      var b = e.target.closest('.khrv-tab');
      if (!b) return;
      cur = +b.getAttribute('data-i') || 0;
      fr.innerHTML = '';
      player.classList.remove('on');
      drawTabs();
      drawList();
    });
    list.addEventListener('click', function (e) {
      var b = e.target.closest('.khrv-v');
      if (!b) return;
      play(b.getAttribute('data-vid'), b.getAttribute('data-t'));
    });

    drawTabs();
    drawList();
  }

  window.khRenderReviews = render;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { render(); setTimeout(render, 400); });
  } else {
    render();
    setTimeout(render, 400);
  }
})();
