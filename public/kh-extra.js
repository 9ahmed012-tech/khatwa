/* كمّل من حيث وقفت + تحدي اليوم — بدون أي محتوى جديد، من بيانات الموقع نفسها */
(function(){
  var LAST="kh-last-lesson", CH="kh-daily-chal";
  function T(){ return window.KH_TRACKS || {}; }
  function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]}); }
  function trackIdFromPage(){
    try{ var m=(location.hash||"").match(/#track\/([a-z0-9_]+)/i); if(m && T()[m[1]]) return m[1]; }catch(_){}
    var h=document.querySelector("#view-track h1, #view-track h2, #khTrack h2");
    if(h){
      var t=(h.textContent||"").replace(/\s+/g," ").trim(), ids=Object.keys(T());
      for(var i=0;i<ids.length;i++){ if(T()[ids[i]] && String(T()[ids[i]].title||"").trim()===t) return ids[i]; }
    }
    var cur=document.querySelector("#view-track [data-subject]");
    return cur?String(cur.getAttribute("data-subject")):"";
  }
  // تسجيل آخر درس اتفتح
  document.addEventListener("click",function(e){
    var li=e.target&&e.target.closest?e.target.closest(".kh-li"):null; if(!li) return;
    try{
      var id=trackIdFromPage(); if(!id) return;
      var list=li.parentNode?li.parentNode.querySelectorAll(".kh-li"):[];
      var i=Array.prototype.indexOf.call(list,li); if(i<0) i=0;
      var L=T()[id].lessons||[]; var l=L[i]||{};
      localStorage.setItem(LAST,JSON.stringify({id:id,i:i,title:String(l.title||""),t:Date.now()}));
    }catch(_){}
  },true);

  function resumeData(){
    try{ var d=JSON.parse(localStorage.getItem("khatwa-last")||"null"); if(d&&d.id&&T()[d.id]) return d; }catch(_){}
    try{ var e=JSON.parse(localStorage.getItem(LAST)||"null"); if(e&&e.id&&T()[e.id]) return e; }catch(_){}
    return null;
  }

  function todayKey(){ var d=new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
  function dayDiff(a,b){ var A=new Date(a+"T00:00:00"),B=new Date(b+"T00:00:00"); return Math.round((B-A)/86400000); }

  function pickQuestion(){
    var E=window.KH_EXAMBANK||{}, ids=Object.keys(E).filter(function(k){ return T()[k] && E[k] && Object.keys(E[k]).length; });
    if(!ids.length) return null;
    var seed=0, k=todayKey(); for(var i=0;i<k.length;i++) seed=(seed*31+k.charCodeAt(i))%99991;
    var id=ids[seed%ids.length], units=Object.keys(E[id]), u=units[seed%units.length], arr=E[id][u]||[];
    if(!arr.length) return null;
    var q=arr[seed%arr.length];
    return {id:id,title:String((T()[id]||{}).title||""),q:q};
  }

  function streak(){ try{ var s=JSON.parse(localStorage.getItem(CH)||"null"); return s&&s.last?s:null; }catch(_){ return null; } }

  function openLast(d){
    try{ if(window.navigateKhatwa){ window.navigateKhatwa("track", d.id); } else { location.hash="#track/"+d.id; } }catch(_){}
    var tries=0;
    (function tick(){
      tries++;
      var list=document.querySelectorAll("#view-track .kh-li"), hit=null;
      if(d.title){ for(var k=0;k<list.length;k++){ if((list[k].textContent||"").indexOf(d.title)>-1){ hit=list[k]; break; } } }
      if(!hit && list[d.i]) hit=list[d.i];
      if(hit){ hit.click(); return; }
      if(tries<15) setTimeout(tick,300);
    })();
  }
  function updateResume(){
    var box=document.getElementById("khResumeCard"); if(!box) return;
    var d=resumeData();
    if(!d){ box.style.display="none"; return; }
    box.style.display="";
    var t=document.getElementById("khResumeCardT"); if(t) t.textContent=(d.title||"").slice(0,90);
    var b=document.getElementById("khResumeCardB");
    if(b) b.onclick=function(){ openLast(d); };
  }
  try{
    var _nv=window.navigateKhatwa;
    if(_nv && !_nv.__khExtra){
      var w=function(v){ var r=_nv.apply(this,arguments); if(v==="home") setTimeout(updateResume,250); return r; };
      w.__khExtra=1; window.navigateKhatwa=w;
    }
  }catch(_){}
  function render(){
    var home=document.getElementById("view-home"); if(!home||document.getElementById("khExtra")) return;
    var hero=home.querySelector(".hero"); if(!hero) return;
    var sec=document.createElement("section"); sec.className="section"; sec.id="khExtra";
    sec.innerHTML='<div class="container"><div style="display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(290px,1fr))">'
      +'<div class="kh-card kh-tile" id="khResumeCard" style="display:none;text-align:right"><div class="kh-ico">↩</div><h3>كمّل من حيث وقفت</h3><small class="muted" id="khResumeCardT"></small><div style="margin-top:10px"><button class="btn btn-primary btn-small" id="khResumeCardB" type="button">افتح الدرس</button></div></div>'
      +'<div class="kh-card kh-tile" id="khChal" style="text-align:right"><div class="kh-ico">✎</div><h3>تحدي اليوم</h3><small class="muted" id="khChalSub">سؤال واحد من بنك الأسئلة</small><div id="khChalBody" style="margin-top:10px;font-size:14px;line-height:1.7"></div></div>'
      +'</div></div>';
    hero.parentNode.insertBefore(sec, hero.nextSibling);

    updateResume();

    // تحدي اليوم
    var qq=pickQuestion(), body=document.getElementById("khChalBody"), sub=document.getElementById("khChalSub");
    if(!qq){ body.textContent="مفيش أسئلة متاحة دلوقتي."; return; }
    var done=null; try{ done=JSON.parse(localStorage.getItem(CH)||"null"); }catch(_){}
    var st=streak();
    sub.textContent=qq.title + (st&&st.n?(" · سلسلتك: "+st.n+" يوم"):"");
    if(done&&done.date===todayKey()&&done.ans!=null){
      body.innerHTML='<b>'+esc(qq.q.q)+'</b><p style="margin:6px 0;color:#2e7d32">الإجابة الصح: '+esc(qq.q.options[qq.q.answer])+'</p>'+(qq.q.why?'<small class="muted">'+esc(qq.q.why)+'</small>':'');
      return;
    }
    var html='<b>'+esc(qq.q.q)+'</b><div style="display:grid;gap:6px;margin-top:8px">';
    qq.q.options.forEach(function(o,i){ html+='<button type="button" class="btn btn-light btn-small" data-i="'+i+'" style="text-align:right">'+esc(o)+'</button>'; });
    body.innerHTML=html+'</div>';
    body.querySelectorAll("button[data-i]").forEach(function(b){
      b.onclick=function(){
        var pick=+b.getAttribute("data-i"), ok=pick===qq.q.answer;
        var s=streak()||{last:"",n:0};
        var t=todayKey();
        if(s.last!==t){ s.n = (s.last && dayDiff(s.last,t)===1) ? (s.n||0)+1 : 1; s.last=t; }
        try{ localStorage.setItem(CH,JSON.stringify({date:t,ans:pick,n:s.n,last:s.last})); }catch(_){}
        body.innerHTML='<b>'+esc(qq.q.q)+'</b><p style="margin:6px 0;color:'+(ok?"#2e7d32":"#b3261e")+'">'+(ok?"صح ✓":"غلط")+' — الإجابة الصح: '+esc(qq.q.options[qq.q.answer])+'</p>'+(qq.q.why?'<small class="muted">'+esc(qq.q.why)+'</small>':'')+'<p style="margin:8px 0 0"><b>سلسلتك: '+s.n+' يوم</b></p>';
        var sc=document.getElementById("khChalSub"); if(sc) sc.textContent=qq.title+" · سلسلتك: "+s.n+" يوم";
      };
    });
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",function(){ setTimeout(render,600); });
  else setTimeout(render,600);
  window.addEventListener("load",function(){ setTimeout(render,400); });
})();
