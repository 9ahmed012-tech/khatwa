document.addEventListener("DOMContentLoaded",function(){
  var main=document.querySelector("#appMain");if(!main||!window.navigateKhatwa)return;
  var T=window.KH_TRACKS||{};var ORDER=["progai","fin","hist","arabic","english","html","css","js","python"];
  var ICON={progai:"",fin:"",hist:"",arabic:"",english:"",html:"",css:"",js:"",python:""};
  var st=document.createElement("style");
  st.textContent=".ksm{max-width:560px;margin:0 auto;padding:14px 14px 90px;text-align:center}.ksm h2{margin:6px 0 4px;font-size:21px}.ksm h2.ksm-h2{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:0 10px;font-size:20px;line-height:1.45}.ksm-h2 .ksm-w{white-space:nowrap}.ksm-h2 .ksm-e{font-size:19px;line-height:1}.ksm p.s{color:#6b6480;font-size:13px;margin:0 0 12px}.ksm-g{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ksm-t{border:1px solid var(--border);background:#fff;border-radius:16px;padding:14px 8px;font:inherit;color:inherit;cursor:pointer;display:grid;gap:6px;justify-items:center;min-height:92px;align-content:center}.ksm-t span{font-size:28px}.ksm-t b{font-size:13.5px;line-height:1.5}.ksm-t small{font-size:11px;color:#6b6480}.ksm-t.lock{opacity:.55}.ksm-w{grid-column:1/-1}.ksm-back{margin:0 0 10px;background:var(--primary-light);color:var(--primary);border:0;border-radius:999px;padding:7px 14px;font:inherit;font-weight:700;cursor:pointer}.ksm-box{background:#fff;border:1px solid var(--border);border-radius:16px;padding:14px;text-align:right;line-height:1.9}.ksm-box ul{margin:8px 0;padding-inline-start:20px}.ksm-toast{position:fixed;left:50%;bottom:100px;transform:translateX(-50%);background:#2a1f4a;color:#fff;border-radius:12px;padding:10px 16px;font-size:13px;z-index:70}";
  document.head.appendChild(st);
  var v=document.createElement("div");v.className="spa-view";v.id="view-summaries";v.hidden=true;main.appendChild(v);
  var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
  function toast(m,el){document.querySelectorAll(".ksm-toast").forEach(function(x){x.remove()});var t=document.createElement("div");t.className="ksm-toast";t.textContent=m;document.body.appendChild(t);if(el&&el.getBoundingClientRect){var r=el.getBoundingClientRect(),w=t.offsetWidth||190,x=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2)),y=Math.min(innerHeight-120,r.bottom+8);t.style.cssText+=";left:"+x+"px;top:"+y+"px;bottom:auto;transform:none"}setTimeout(function(){t.remove()},1800)}
  function code(id,l){var t=l.title||"",m=t.match(/(\d+)\s*-\s*(\d+)/)||t.match(/Unit\s*(\d+)[^\d]+(\d+)\.(\d+)/);if(m)return id+"-"+((m[3]?m[2]:m[1]))+"-"+((m[3]||m[2]));if(["html","css","js","python"].indexOf(id)>-1){var L=window.KH_TRACKS[id].lessons;for(var i=0;i<L.length;i++)if(L[i]===l)return id+"-"+i}return ""}
  function has(id,kind){var L=T[id].lessons;return L.some(function(l,i){return ok(id,l,i,kind)})}
  function ok(id,l,i,kind){if(kind==="r")return !!(l.summary||l.recap);if(kind==="v")return (window.KH_SUMVID||[]).indexOf(code(id,l))>-1;if(kind==="n")return (window.KH_SUMNOTES||[]).indexOf(id+"-"+i)>-1;return false}
  function back(fn){var b=document.createElement("button");b.className="ksm-back";b.textContent="→ رجوع";b.onclick=function(){if(window.khNavBack&&window.khNavBack("sum"))return;fn()};return b}
  function mount(h,bk,extra){v.innerHTML="";var d=document.createElement("div");d.className="ksm";if(bk)d.appendChild(bk);var t=document.createElement("div");t.innerHTML=h;d.appendChild(t);v.appendChild(d);return d}
  function lock(el){el.onclick=function(){toast("قريبًا إن شاء الله",el)}}
  var MODE="";
  var UO=["الأولى","الثانية","الثالثة","الرابعة","الخامسة","السادسة","السابعة","الثامنة","التاسعة","العاشرة"];
  var LO=["الأول","الثاني","الثالث","الرابع","الخامس","السادس","السابع","الثامن","التاسع","العاشر","الحادي عشر","الثاني عشر"];
  function unitOf(l){var m=(l.title||"").match(/^الدرس\s*(\d+)\s*-/)||(l.title||"").match(/^Unit\s*(\d+)/);return m?+m[1]:0}
  function cleanTitle(l){return String(l.title||"").replace(/^الدرس\s*\d+\s*-\s*\d+\s*[:：]?\s*/,"").replace(/^Unit\s*\d+\s*·\s*/,"")}
  function hasNote(id,i){return (window.KH_SUMNOTES||[]).indexOf(id+"-"+i)>-1}
  function hasRead(l){return !!(l.summary||l.recap||l.points)}
  function hasVid(id,l){return (window.KH_SUMVID||[]).indexOf(code(id,l))>-1}
  function home(){MODE="";
    var d=mount('<h2 class="ksm-h2"><span class="ksm-e">📚</span><span class="ksm-w">الملخصات</span><span class="ksm-w">والملازم</span></h2><p class="s">ملخصات لكل درس لمن عارف وعايز يراجع بسرعة. للتعليم من الأول ادخل على المواد.</p><div class="ksm-g"></div>',back(function(){if(window.khNavBack&&window.khNavBack("view"))return;var v=document.getElementById("view-summaries");if(v)v.hidden=true;window.navigateKhatwa("home")}));var g=d.querySelector(".ksm-g");
    [["n","<svg viewBox='0 0 24 24' width='28' height='28' fill='none' stroke='currentColor' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M12 6.5C10.5 5 8.5 4.3 5.5 4.3c-.8 0-1.5.1-2 .3v13.2c.5-.2 1.2-.3 2-.3 3 0 5 .7 6.5 2.2'/><path d='M12 6.5c1.5-1.5 3.5-2.2 6.5-2.2.8 0 1.5.1 2 .3v13.2c-.5-.2-1.2-.3-2-.3-3 0-5 .7-6.5 2.2'/><path d='M12 6.5v13.2'/><path d='M6.5 8.5h3M6.5 11.5h3M14.5 8.5h3M14.5 11.5h3'/></svg>","الملازم والكتب","ملخصات مكتوبة وملازم لكل درس، مرتبة بالوحدات"],["v","🎬","الفيديوهات الملخصة","ملخصات بالفيديو لكل درس، مرتبة بالوحدات"],["z","⚡","الزبدة والأسئلة","ملخص سريع وأسئلة تختبر بيها نفسك"]].forEach(function(k){var b=document.createElement("button");b.className="ksm-t ksm-w";b.innerHTML='<span>'+k[1]+'</span><b>'+k[2]+'</b><small>'+k[3]+'</small>';b.onclick=function(){MODE=k[0];subjects()};g.appendChild(b)});
    var sg=document.createElement("div");sg.className="ksm-g";sg.style.cssText="margin-top:12px";d.appendChild(sg);subjGrid(sg,MODE||"n");
  }
  var zub=home;
  window.khZubda=function(){window.navigateKhatwa("summaries")};
  function subjGrid(host,kind){ORDER.filter(function(k){return T[k]}).forEach(function(id){var L=(T[id].lessons||[]);var n=L.filter(function(l,i){return kind==="v"?hasVid(id,l):kind==="z"?hasRead(l):(hasNote(id,i)||hasRead(l))}).length;var b=document.createElement("button");b.className="ksm-t ksm-w";b.innerHTML="<span>"+(ICON[id]||"\ud83d\udcda")+"</span><b>"+esc(T[id].title)+"</b><small>"+(L.length?n+" من "+L.length+" درس":"قريبًا إن شاء الله")+"</small>";b.onclick=function(){if(!L.length){toast("\ud83d\udd12 قريبًا إن شاء الله \ud83c\udf31",b);return}list(id,kind)};host.appendChild(b)})}
  function subjects(){if(window.khNavLayer)window.khNavLayer(home,"sum");var ids=ORDER.filter(function(k){return T[k]});
    var d=mount('<h2>'+(MODE==="v"?"🎬 الفيديوهات الملخصة":MODE==="z"?"الزبدة والأسئلة":"الملازم والكتب")+'</h2><p class="s">اختار المادة</p><div class="ksm-g"></div>',back(home));var g=d.querySelector(".ksm-g");
    subjGrid(g,MODE);}
  var top=subjects;
  function list(id,kind){if(window.khNavLayer)window.khNavLayer(subjects,"sum");var t=T[id],L=t.lessons;
    var d=mount('<h2>'+(ICON[id]||"")+' '+esc(t.title)+'</h2><p class="s">'+(kind==="v"?"فيديوهات الملخصات":"الملازم والملخصات المكتوبة")+' · مرتبة بالدروس</p><div class="ksl"></div>',back(subjects));var host=d.querySelector(".ksl");
    var groups=[],map={};L.forEach(function(l,i){var u=unitOf(l);if(!map[u]){map[u]={u:u,items:[]};groups.push(map[u])}map[u].items.push(i)});
    groups.forEach(function(gr){
      if(gr.u){var h=document.createElement("h3");h.style.cssText="margin:16px 0 8px;text-align:right;color:#5b4a91;font-size:15px;border-bottom:2px solid #e6e0f5;padding-bottom:4px";h.textContent="الوحدة "+(UO[gr.u-1]||gr.u);host.appendChild(h)}
      gr.items.forEach(function(i,k){var l=L[i];var row=document.createElement("div");row.style.cssText="display:flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--border);border-radius:14px;padding:10px 12px;margin:0 0 8px;text-align:right";
        var ord=LO[k]?"الدرس "+LO[k]:"الدرس "+(k+1);
        row.innerHTML='<div style="flex:1;min-width:0"><b style="font-size:13px;color:#5b4a91">'+ord+'</b><div style="font-size:13.5px;line-height:1.5" dir="auto">'+esc(cleanTitle(l))+'</div></div><div class="ksl-b" style="display:flex;gap:6px;flex:none"></div>';
        var bx=row.querySelector(".ksl-b");
        function chip(txt,on,fn){var c=document.createElement("button");c.type="button";c.textContent=on?txt:"🔒 "+txt;c.style.cssText="border:0;border-radius:999px;padding:7px 11px;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer;"+(on?"background:var(--primary);color:#fff":"background:#f1edfa;color:#9a90b5");c.onclick=on?fn:function(){toast("🔒 قريبًا إن شاء الله 🌱",c)};bx.appendChild(c)}
        if(kind==="v"){chip("🎬 شاهد",hasVid(id,l),function(){show(id,"v",i)})}
        else{chip("ملزمة",hasNote(id,i),function(){show(id,"n",i)});chip("ملخص",hasRead(l),function(){show(id,"r",i)})}
        host.appendChild(row)})});
  }
  function show(id,kind,i){var l=T[id].lessons[i];
    if(kind==="n"){window.open("notes/"+id+"-"+i+".pdf","_blank","noopener");return}
    if(window.khNavLayer)window.khNavLayer(function(){list(id,kind==="v"?"v":"n")},"sum");
    var bk=function(){list(id,kind==="v"?"v":"n")};
    var body;
    if(kind==="v"){body='<video controls playsinline preload="auto" style="width:100%;border-radius:12px;background:#000" src="sumvid/'+code(id,l)+'.mp4?v=20261207b"></video><p style="font-size:12px;color:#777;margin:8px 0 0;text-align:center">من إعداد خطوة</p>'}
    else{var pts=(l.recap&&l.recap.length)?l.recap:(l.points||[]);var fig="";var bf=(l.body||[]).find(function(b){return b.t==="svg"});if(bf)fig='<div dir="auto" style="margin:10px 0">'+(bf.hd?'<b style="display:block;color:#5b4a91;font-size:13px">'+esc(bf.hd)+'</b>':"")+bf.x+'</div>';else if(window.khRevSvg)fig=window.khRevSvg(id,i);
      body='<div class="ksm-box"><p style="margin:0"><b>'+esc(l.title)+'</b></p><p>'+esc(l.summary||"")+'</p>'+fig+(pts.length?'<b>أهم النقط:</b><ul dir="rtl">'+pts.map(function(x){return"<li>"+esc(String(x).replace(/\*\*/g,""))+"</li>"}).join("")+'</ul>':"")+(l.example?'<p style="font-size:13.5px;background:#faf8ff;border:1px solid #e6e0f5;border-radius:12px;padding:8px 10px" dir="auto"><b>مثال:</b> '+esc(l.example)+'</p>':"")+'</div>'}
    var _m=mount('<h2 style="font-size:17px">'+esc(l.title)+'</h2>'+body,back(bk));var _vv=_m.querySelector("video");if(_vv&&window.khSeekable)window.khSeekable(_vv)}
  var prev=window.navigateKhatwa;
  window.navigateKhatwa=function(vn){
    if(vn==="summaries"){document.querySelectorAll(".spa-view").forEach(function(x){x.hidden=x.id!=="view-summaries"});
      document.querySelectorAll(".kh-bn a").forEach(function(a){a.classList.toggle("on",a.dataset.view==="summaries")});
      document.title="الملخصات | خطوة";MODE="";home();window.scrollTo({top:0});try{history.replaceState(null,"","#summaries")}catch(e){}return}
    return prev.apply(this,arguments)};
  setTimeout(function(){try{var hh=(location.hash||"").replace(/^#/,"").split("/")[0];if(hh==="summaries"){window.navigateKhatwa("summaries")}}catch(e){}},700);
});
