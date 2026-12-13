document.addEventListener("DOMContentLoaded",function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var main=$("#appMain");if(!main||!window.navigateKhatwa)return;
  var PK="kh-local-photo",NK="kh-local-name";
  var rd=function(k){try{return localStorage.getItem(k)||""}catch(e){return ""}};
  var wr=function(k,v){try{if(v)localStorage.setItem(k,v);else localStorage.removeItem(k);return true}catch(e){return false}};
  var uic='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>';
  var st=document.createElement("style");
  st.textContent=".kh-acc{max-width:460px;margin:0 auto;text-align:center}.kh-av{width:116px;height:116px;border-radius:50%;margin:0 auto 14px;background:var(--primary-light);color:var(--primary);display:grid;place-items:center;overflow:hidden;border:3px solid #fff;box-shadow:0 8px 22px #4c2d8826;font-size:44px;font-weight:800}.kh-av img{width:100%;height:100%;object-fit:cover;display:block}.kh-acc .kh-r{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:18px}.kh-acc label{display:block;text-align:right;font-weight:700;margin:8px 0 6px}.kh-acc input[type=text]{width:100%;padding:12px 14px;border:1px solid var(--border);border-radius:12px;font:inherit;background:#fff}.kh-acc .kh-msg{min-height:22px;color:#28775d;font-weight:700;margin:8px 0}.kh-acc .kh-n{font-size:12.5px;color:#8a849a;margin-top:14px;line-height:1.8}.kh-acc .kh-ct{width:100%;margin-top:22px}.kh-clist{display:grid;gap:12px;margin:8px 0 18px}.kh-clist a{display:flex;align-items:center;gap:12px;padding:16px;border:1px solid var(--border);border-radius:16px;background:#fff;font-weight:800;color:var(--primary-dark);text-decoration:none}.kh-clist a small{display:block;font-weight:500;color:#8a849a}.site-footer{background:#f7f4fc!important;color:#625e70!important;border-top:1px solid #e9e6f0}.site-footer .footer-main{display:flex!important;flex-direction:column;align-items:center;text-align:center;gap:8px;padding:6px 0!important}.site-footer .brand img{height:34px;width:auto}.site-footer p{color:#625e70!important;font-size:13px;margin:0!important}@media(max-width:800px){.site-footer{padding-bottom:84px!important}}.kh-hi{display:none;align-items:center;gap:8px;justify-content:flex-end;padding:8px 16px 0;max-width:1100px;margin:0 auto}.kh-hi.on{display:flex}.kh-hi .a{width:34px;height:34px;border-radius:50%;background:var(--primary-light);color:var(--primary);display:grid;place-items:center;overflow:hidden;font-weight:800;font-size:15px;flex-shrink:0;cursor:pointer}.kh-hi .a img{width:100%;height:100%;object-fit:cover}.kh-hi b{font-size:14px;color:var(--primary-dark);cursor:pointer}html.dark .kh-hi .a img{filter:invert(1) hue-rotate(180deg)}.kh-hub{display:grid;gap:14px;max-width:460px;margin:0 auto}.kh-hub .h{display:flex;align-items:center;gap:14px;padding:18px;border:1px solid var(--border);border-radius:20px;background:#fff;color:var(--primary-dark);text-decoration:none;text-align:right;font:inherit;width:100%;cursor:pointer}.kh-hub .h .e{width:52px;height:52px;border-radius:16px;background:var(--primary-light);color:var(--primary);display:grid;place-items:center;flex-shrink:0}.kh-hub .h b{display:block;font-size:17px}.kh-hub .h small{color:#8a849a;font-size:13px}.kh-hub .h.soon{cursor:default;opacity:.78;background:#faf9fc}.kh-hub .bd{margin-inline-start:auto;background:#f6ecd4;color:#8a6a1f;border-radius:999px;padding:3px 12px;font-size:12px;font-weight:800;white-space:nowrap}.kh-back{display:inline-flex;align-items:center;gap:6px;margin:12px 16px 0;padding:7px 14px;border:0;border-radius:999px;background:var(--primary-light);color:var(--primary);font:inherit;font-weight:700;font-size:13px;cursor:pointer}html.kh-in a[data-view=register],html.kh-in a[data-view=login]{display:none!important}.kh-av svg{width:48px;height:48px}html.dark .kh-av img{filter:invert(1) hue-rotate(180deg)}@media(max-width:800px){.kh-bn a{font-size:10.5px;padding-inline:0}}";
  document.head.appendChild(st);
  function mkView(id,html){var d=document.createElement("div");d.className="spa-view";d.id="view-"+id;d.hidden=true;d.innerHTML=html;main.appendChild(d);return d}
  var hero=function(e,h,p){return '<section class="page-hero compact-hero"><div class="container"><span class="eyebrow">'+e+'</span><h1>'+h+'</h1><p>'+p+'</p></div></section>'};
  mkView("account",hero("حسابك","الحساب <span>والملف.</span>","ضيف صورتك واسمك. بيتحفظوا على جهازك بس.")+'<section class="section"><div class="container kh-acc"><div id="khGuest" hidden><div class="kh-av">'+uic+'</div><div class="kh-r"><button class="btn btn-primary" type="button" id="khLogin">تسجيل الدخول</button><button class="btn btn-outline" type="button" id="khReg">إنشاء حساب</button></div></div><div id="khMember"><div class="kh-av" id="khAv"></div><div class="kh-r"><button class="btn btn-light" type="button" id="khPick">اختار صورة</button><button class="btn btn-outline" type="button" id="khDel">مسح الصورة</button></div><input type="file" id="khFile" accept="image/*" hidden><label for="khName">اسمك</label><input type="text" id="khName" maxlength="40" placeholder="اكتب اسمك" autocomplete="off"><div class="kh-msg" id="khMsg" role="status"></div><button class="btn btn-primary btn-block" type="button" id="khSave" style="width:100%">حفظ</button><p class="kh-n">الصورة والاسم بيتحفظوا في متصفحك على جهازك بس، من غير سيرفر، وممكن تغيّرهم في أي وقت.</p><small id="khEmail" style="display:block;color:#8a849a;direction:ltr;margin-top:10px"></small><button class="btn btn-light" type="button" id="khOut" style="width:100%;margin-top:14px" hidden>تسجيل الخروج</button></div></div></section>');
  mkView("contact",hero("محتاج مساعدة؟","التواصل <span>معنا.</span>","تواصل معنا على واتساب أو ابعت إيميل، وهنرد عليك.")+'<section class="section"><div class="container kh-acc"><div class="kh-clist"><a href="mailto:9ahmed012@gmail.com" target="_blank" rel="noopener"><span>البريد الإلكتروني<small><span dir="ltr" style="display:inline-block">+20 114 059 3878</span> · أسرع طريقة للرد</small></span></a><a href="mailto:9ahmed012@gmail.com"><span>الإيميل<small>9ahmed012@gmail.com</small></span></a></div><button class="btn btn-light" type="button" id="khBack" style="margin-top:14px">رجوع للحساب</button></div></section>');
  var U=function(){return window.__khatwaUser||null};
  function sync(){var u=U();document.documentElement.classList.toggle("kh-in",!!u);
    if(u&&u.name&&!rd(NK))wr(NK,u.name);
    var g=$("#khGuest"),m=$("#khMember");if(g&&m){g.hidden=!!u;m.hidden=!u;$("#khOut").hidden=!u;$("#khEmail").textContent=u?u.email:"";}
    var hp=$("#view-account .page-hero p");if(hp)hp.textContent=u?"ملفك الشخصي، وبياناتك محفوظة على حسابك.":"سجّل دخولك علشان بياناتك تتحفظ.";
    paint();}
  var cloud=function(p){try{if(window.khatwaAuth&&window.khatwaAuth.loggedIn())window.khatwaAuth.saveProfile(p)}catch(e){}};
  function paint(){var av=$("#khAv"),p=rd(PK),n=rd(NK);av.innerHTML=p?'<img alt="صورتك" src="'+p+'">':(n?n.trim().charAt(0):uic);var u0=U();if(!n&&u0&&u0.name)n=u0.name;var hi=$("#khHi");if(hi){hi.classList.toggle("on",!!(p||n));$(".a",hi).innerHTML=p?'<img alt="" src="'+p+'">':(n?n.trim().charAt(0):uic);var hb=$("b",hi);hb.textContent=n?"أهلًا "+n:"أهلًا بيك";}
    var i=$("#khName");if(i&&document.activeElement!==i)i.value=n;var nt=$(".kh-n",$("#view-account"));if(nt)nt.textContent=(window.khatwaAuth&&window.khatwaAuth.loggedIn())?"اسمك وصورتك بيتحفظوا على حسابك، وتقدر تغيّرهم في أي وقت.":"الاسم والصورة محفوظين على جهازك بس. سجّل دخولك علشان يتحفظوا على حسابك.";}
  var msg=function(t,bad){var m=$("#khMsg");m.textContent=t;m.style.color=bad?"#b3261e":"#28775d"};
  $("#khPick").onclick=function(){$("#khFile").click()};
  $("#khDel").onclick=function(){wr(PK,"");cloud({photo:null});paint();msg("اتمسحت الصورة")};
  $("#khSave").onclick=function(){var v=$("#khName").value.trim().slice(0,40);wr(NK,v);cloud({nick:v});paint();window.navigateKhatwa("home")};
  $("#khName").addEventListener("keydown",function(e){if(e.key==="Enter")$("#khSave").click()});
  $("#khFile").onchange=function(){var f=this.files&&this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var s=256,c=document.createElement("canvas");c.width=c.height=s;var x=c.getContext("2d"),m=Math.min(im.width,im.height);x.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,s,s);var u=c.toDataURL("image/jpeg",.8);if(wr(PK,u)){cloud({photo:u});paint();msg("اتحفظت الصورة")}else msg("مقدرناش نحفظ الصورة",1)};im.onerror=function(){msg("الملف ده مش صورة",1)};im.src=r.result};r.readAsDataURL(f);this.value=""};
  var hh=$("#view-home"),hero0=hh&&$(".hero",hh);if(hh){var hd=document.createElement("div");hd.className="kh-hi";hd.id="khHi";hd.innerHTML='<b></b><span class="a"></span>';hd.onclick=function(){window.navigateKhatwa("account")};hh.insertBefore(hd,hh.firstChild);}
  var ic=function(n){return window.khIcon?window.khIcon(n,26):""};
  mkView("learn",hero("اتعلّم براحتك","التعليم <span>كله هنا.</span>","اختار اللي عايز تبدأ بيه.")+'<section class="section"><div class="container"><div class="kh-hub"><a class="h" href="#curriculum" data-view="curriculum"><span class="e">'+ic("book")+'</span><span><b>المواد الدراسية</b><small>الدروس والاختبارات</small></span></a><a class="h" href="#programming" data-view="programming"><span class="e">'+ic("code")+'</span><span><b>البرمجة</b><small>دروس حقيقية وتمارين</small></span></a><div class="h soon" aria-disabled="true"><span class="e">'+ic("star")+'</span><span><b>الترفيه</b><small>ألعاب بسيطة</small></span><span class="bd">قريبًا</span></div><div class="h soon" aria-disabled="true"><span class="e">'+ic("chat")+'</span><span><b>اللغات</b><small>تعلّم اللغات</small></span><span class="bd">قريبًا</span></div><div class="h soon" aria-disabled="true"><span class="e">'+ic("book")+'</span><span><b>المكتبة</b><small>كتب ترفيهية</small></span><span class="bd">قريبًا</span></div></div></div></section>');
  ["curriculum","programming","track","subject"].forEach(function(id){var v=$("#view-"+id);if(v&&!$(".kh-back",v)){var b=document.createElement("button");b.type="button";b.className="kh-back";b.textContent="→ التعليم";b.onclick=function(){window.navigateKhatwa("learn")};v.insertBefore(b,v.firstChild);}});
  var LV=["learn","curriculum","programming","track","subject"];
  function hl(v){var inL=LV.indexOf(v)>-1;$$(".kh-bn a").forEach(function(a){if(inL)a.classList.toggle("on",a.dataset.view==="learn")});}
  var mineV=["account","contact","learn"],tt={account:"الحساب",contact:"التواصل",learn:"التعليم"};
  var prev=window.navigateKhatwa;
  window.navigateKhatwa=function(v){
    if(mineV.indexOf(v)>-1){
      $$(".spa-view").forEach(function(x){x.hidden=x.id!=="view-"+v});
      $$(".main-nav a").forEach(function(a){a.classList.toggle("active",a.dataset.view==="account")});
      $$(".kh-bn a").forEach(function(a){a.classList.toggle("on",a.dataset.view===(v==="learn"?"learn":"account"))});
      document.title=tt[v]+" | خطوة";paint();window.scrollTo({top:0});history.replaceState(null,"","#"+v);return;
    }
    if((v==="login"||v==="register")&&window.khOpenAuth&&!U()){window.khOpenAuth(v==="register");return;}
    if((v==="login"||v==="register")&&U()){return window.navigateKhatwa("home");}
    mineV.forEach(function(m){var e=$("#view-"+m);if(e)e.hidden=true});
    var r=prev.apply(this,arguments);hl(v);return r;
  };
  var ctEl=$("#khContact");if(ctEl)ctEl.onclick=function(){window.navigateKhatwa("contact")};
  $("#khBack").onclick=function(){window.navigateKhatwa("account")};
  paint();
  // nav tabs
  var nav=$(".main-nav");if(nav){var a=document.createElement("a");a.href="#account";a.dataset.view="account";a.textContent="الحساب";nav.appendChild(a);}
  var bn=$(".kh-bn");
  if(bn){var pr=$('a[data-view="programming"]',bn);if(pr)pr.remove();var cu=$('a[data-view="curriculum"]',bn);if(cu){cu.dataset.view="learn";cu.setAttribute("href","#learn");cu.lastChild.textContent="التعليم";}
    var b=document.createElement("a");b.href="#account";b.dataset.view="account";b.innerHTML="<span>"+uic+"</span>الحساب";bn.appendChild(b);}
  // footer developer credit removed
  var di=$(".developer-info");if(di)di.remove();
  var ft=$(".site-footer");if(ft){var fm=$(".footer-main",ft);var keep=[$(".brand-footer",ft),$("p",fm)];$$(".footer-main > *",ft).forEach(function(x){if(keep.indexOf(x)<0)x.remove()});var fb=$(".footer-bottom",ft);if(fb)fb.remove();$$("p",ft).forEach(function(x,i){if(i>0)x.remove()});ft.style.padding="22px 0";var fc=document.createElement("div");fc.className="kh-fcontact";fc.innerHTML='<div class="kh-fct">تواصل معايا</div><div class="kh-fcl"><a class="kh-fwa" href="mailto:9ahmed012@gmail.com" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="width:16px;height:16px;vertical-align:-3px;margin-inline-end:6px"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.97L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm5.8 14.1c-.24.68-1.4 1.3-1.93 1.35-.53.05-1.03.24-3.47-.72-2.94-1.16-4.79-4.2-4.94-4.4-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .55.01.18.01.42-.07.65.5.24.58.82 2 .89 2.14.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.15.46.12.63-.07.17-.19.73-.85.93-1.14.19-.29.39-.24.65-.14.26.1 1.66.78 1.95.92.29.15.48.22.55.34.07.12.07.68-.17 1.36z"/></svg>البريد الإلكتروني</a><a class="kh-fem" href="mailto:9ahmed012@gmail.com"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="width:16px;height:16px;vertical-align:-3px;margin-inline-end:6px"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>الإيميل</a></div><div class="kh-fbn">كلّمني على واتساب أو ابعت إيميل وأرد عليك بنفسي</div>';var fmain=$(".footer-main",ft);if(fmain)fmain.appendChild(fc);else ft.appendChild(fc);var fl=document.createElement("div");fl.className="kh-flinks";fl.innerHTML='<a href="/privacy.html">سياسة الخصوصية</a><a href="/terms.html">الشروط والأحكام</a>';(fmain||ft).appendChild(fl);var cs=document.createElement("style");cs.textContent=".kh-fcontact{margin-top:14px;text-align:center}.kh-fct{font-weight:700;font-size:14px;margin-bottom:8px;opacity:.85}.kh-fcl{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.kh-fbn{font-size:12px;opacity:.75;margin-top:8px}.kh-fcl a.kh-fwa{background:#25d366;color:#fff}.kh-fcl a.kh-fem{background:#fff;color:#4d2e89}.kh-fcl a{display:inline-flex;align-items:center;padding:9px 18px;border-radius:999px;background:var(--primary-light,#ece6fb);color:var(--primary,#4b2f8f);font-weight:700;font-size:13px;text-decoration:none}.kh-flinks{display:flex;gap:16px;justify-content:center;margin-top:12px;flex-wrap:wrap}.kh-flinks a{color:inherit;opacity:.72;font-size:12.5px;text-decoration:none}.kh-flinks a:hover{opacity:1;text-decoration:underline}";document.head.appendChild(cs);}
  window.addEventListener("kh-profile",sync);window.addEventListener("kh-authed",sync);
  $("#khLogin").onclick=function(){window.khOpenAuth&&window.khOpenAuth(false)};$("#khReg").onclick=function(){window.khOpenAuth&&window.khOpenAuth(true)};
  $("#khOut").onclick=function(){try{localStorage.removeItem(NK);localStorage.removeItem(PK);}catch(e){}window.khatwaSignOut&&window.khatwaSignOut();window.navigateKhatwa("home");};
  window.khResizePhoto=function(f){return new Promise(function(res,rej){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var s=256,c=document.createElement("canvas");c.width=c.height=s;var x=c.getContext("2d"),m=Math.min(im.width,im.height);x.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,s,s);res(c.toDataURL("image/jpeg",.8))};im.onerror=rej;im.src=r.result};r.onerror=rej;r.readAsDataURL(f)})};
  sync();
  var h=location.hash.replace("#","");if(h==="account"||h==="contact"||h==="learn")window.navigateKhatwa(h);else hl(h.split("/")[0]);
});

/* تثبيت التطبيق (PWA) */
(function(){
  try{
    if("serviceWorker" in navigator)navigator.serviceWorker.register("/sw.js").catch(function(){});
    var standalone=window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
    if(standalone||window.KH_PWA_BANNER===false)return;
    var ev=null,ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
    var st=document.createElement("style");
    st.textContent=".kh-pwa{bottom:86px!important;left:0!important;right:0!important;border-radius:0!important;padding:5px 12px!important;max-width:none!important;margin:0!important;box-shadow:0 -2px 8px rgba(60,30,120,.15)!important;font-size:12.5px!important}.kh-pwa img{display:none!important}.kh-pwa b{font-size:13px!important}.kh-pwa button.go{padding:6px 14px!important}.kh-pwa{position:fixed;right:12px;left:12px;bottom:78px;z-index:60;background:#fff;color:#2a1f4a;border-radius:16px;box-shadow:0 8px 28px rgba(60,30,120,.22);padding:12px 14px;display:flex;align-items:center;gap:10px;font-size:13px;direction:rtl;max-width:520px;margin:0 auto}.kh-pwa img{width:38px;height:38px;border-radius:9px}.kh-pwa b{display:block;font-size:14px}.kh-pwa button{border:0;border-radius:999px;padding:9px 14px;font-weight:800;font-size:13px;cursor:pointer;font-family:inherit}.kh-pwa .go{background:#6240a5;color:#fff}.kh-pwa .x{background:transparent;color:#888;padding:6px;font-size:18px}.kh-fcl a.kh-finst{background:#6240a5;color:#fff;border:0;cursor:pointer}";
    document.head.appendChild(st);
    function dismissed(){try{return localStorage.getItem("kh-pwa-x")==="1"}catch(e){return false}}
    function install(){
      if(ev){ev.prompt();ev.userChoice.then(function(){ev=null;var b=document.querySelector(".kh-pwa");if(b)b.remove();var f=document.querySelector(".kh-finst");if(f)f.remove()}).catch(function(){});}
      else if(ios){alert("لتثبيت خطوة على الآيفون: اضغط زر المشاركة (⬆️) في سفاري، ثم «إضافة إلى الشاشة الرئيسية».");}
      else{alert("لتثبيت خطوة: من قائمة المتصفح (⋮) اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».");}
    }
    function footBtn(){
      var row=document.querySelector(".kh-fcl");if(!row||row.querySelector(".kh-finst"))return;
      var a=document.createElement("a");a.className="kh-finst";a.href="#";a.textContent="ثبّت التطبيق";a.addEventListener("click",function(e){e.preventDefault();install()});row.insertBefore(a,row.firstChild);
    }
    function banner(){
      if(dismissed()||document.querySelector(".kh-pwa"))return;if(!document.querySelector("#view-home:not([hidden])"))return;
      var d=document.createElement("div");d.className="kh-pwa";
      d.innerHTML='<img src="/icon-192.png" alt=""><div style="flex:1"><b>ثبّت تطبيق خطوة</b></div><button class="go">ثبّت</button><button class="x" aria-label="إغلاق">×</button>';
      d.querySelector(".go").addEventListener("click",install);
      d.querySelector(".x").addEventListener("click",function(){try{localStorage.setItem("kh-pwa-x","1")}catch(e){}d.remove()});
      document.body.appendChild(d);
      setTimeout(function(){try{localStorage.setItem("kh-pwa-x","1")}catch(e){}if(d.parentNode)d.remove()},9000);var iv=setInterval(function(){if(!d.parentNode){clearInterval(iv);return}if(!document.querySelector("#view-home:not([hidden])")){d.remove();clearInterval(iv)}},400);
    }
    window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();ev=e;footBtn();setTimeout(banner,4000)});
    window.addEventListener("appinstalled",function(){var b=document.querySelector(".kh-pwa");if(b)b.remove();var f=document.querySelector(".kh-finst");if(f)f.remove()});
    setTimeout(footBtn,1500);
    if(ios)setTimeout(banner,6000);
  }catch(e){}
})();
