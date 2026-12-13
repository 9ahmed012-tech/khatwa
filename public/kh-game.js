document.addEventListener("DOMContentLoaded",function(){
  var main=document.querySelector("#appMain");if(!main||!window.navigateKhatwa)return;
  var B=window.KH_EXAMBANK||{};
  var SUBS=[["hist","التاريخ",""],["fin","الثقافة المالية",""],["progai","البرمجة والذكاء الاصطناعي",""],["arabic","اللغة العربية",""]].filter(function(s){return B[s[0]]});
  var st=document.createElement("style");
  st.textContent=".kg{max-width:520px;margin:0 auto;padding:14px 14px 90px;text-align:center}.kg h2{margin:6px 0 4px;font-size:21px}.kg p.s{color:#6b6480;font-size:13px;margin:0 0 12px}"+
  ".kg-subs{display:grid;grid-template-columns:1fr 1fr;gap:10px}.kg-sub{border:1px solid var(--border);background:#fff;border-radius:16px;padding:16px 8px;font:inherit;color:inherit;cursor:pointer;display:grid;gap:6px;justify-items:center}.kg-sub b{font-size:14px}.kg-sub span{font-size:30px}"+
  ".kg-road{direction:ltr;position:relative;height:74px;border-radius:14px;background:linear-gradient(#e9f4ff 0 55%,#4b4b57 55%);overflow:hidden;margin:10px 0}.kg-road:after{content:'';position:absolute;left:0;right:0;bottom:14px;border-top:3px dashed #fff;opacity:.8}"+
  ".kg-car{position:absolute;bottom:18px;left:2%;width:56px;transition:left .8s cubic-bezier(.3,.9,.3,1)}.kg-flag{position:absolute;right:6px;top:6px;font-size:26px}"+
  ".kg-hud{display:flex;justify-content:space-between;font-weight:700;font-size:14px;color:var(--primary)}"+
  ".kg-q{background:#fff;border:1px solid var(--border);border-radius:16px;padding:14px;margin:10px 0;font-weight:700;line-height:1.7;text-align:right}"+
  ".kg-o{display:block;width:100%;text-align:right;margin:8px 0;padding:12px;border-radius:12px;border:1.5px solid var(--border);background:#faf9fd;font:inherit;color:inherit;cursor:pointer;line-height:1.6}.kg-o.ok{background:#e1f4eb;border-color:#258263}.kg-o.no{background:#fde8e8;border-color:#c0392b}"+
  ".kg-why{font-size:13px;color:#4a4560;background:#f4f1fb;border-radius:12px;padding:10px;margin:8px 0;text-align:right}@keyframes kgs{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}.kg-car.bad{animation:kgs .4s}";
  document.head.appendChild(st);
  var v=document.createElement("div");v.className="spa-view";v.id="view-game";v.hidden=true;main.appendChild(v);
  var CAR='<svg viewBox="0 0 64 34"><rect x="4" y="14" width="56" height="12" rx="5" fill="#6a3fb0"/><path d="M16 14l7-10h18l8 10z" fill="#8e63d6"/><path d="M24 6h7v8H20zM34 6h6l6 8H34z" fill="#dff1ff"/><circle cx="18" cy="27" r="6" fill="#222"/><circle cx="46" cy="27" r="6" fill="#222"/><circle cx="18" cy="27" r="2.5" fill="#ccc"/><circle cx="46" cy="27" r="2.5" fill="#ccc"/></svg>';
  var esc=function(s){return String(s).replace(/[&<>]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})};
  function pool(id){var o=[],b=B[id];Object.keys(b).forEach(function(k){(b[k]||[]).forEach(function(q){if(q&&q.options&&q.options.length>1)o.push(q)})});return o}
  function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
  function menu(){var best=0;try{best=+localStorage.getItem("kh-game-best")||0}catch(e){}
    v.innerHTML='<div class="kg"><h2>العب وتعلّم</h2><p class="s">جاوب صح والعربية تمشي لقدام. غلط؟ تقف مكانها. 10 أسئلة وكل إجابة صح بـ10 نقاط.'+(best?'<br>أعلى نتيجة ليك: '+best+'':'')+'</p><div class="kg-subs">'+SUBS.map(function(s){return'<button class="kg-sub" data-s="'+s[0]+'"><span>'+s[2]+'</span><b>'+s[1]+'</b></button>'}).join("")+'</div></div>';
    v.querySelectorAll(".kg-sub").forEach(function(b){b.onclick=function(){start(b.dataset.s)}})}
  function start(id){var qs=shuffle(pool(id)).slice(0,10),i=0,pts=0,right=0,streak=0;
    function draw(){var q=qs[i];if(!q)return end();
      var ord=shuffle(q.options.map(function(t,k){return{t:t,k:k}}));
      v.innerHTML='<div class="kg"><div class="kg-hud"><span>سؤال '+(i+1)+' / '+qs.length+'</span><span>★ '+pts+'</span></div><div class="kg-road"><div class="kg-car" style="left:'+(2+right*8.2)+'%">'+CAR+'</div><span class="kg-flag">★</span></div><div class="kg-q">'+esc(q.q)+'</div><div id="kgo">'+ord.map(function(o,n){return'<button class="kg-o" data-k="'+o.k+'">'+esc(o.t)+'</button>'}).join("")+'</div><div id="kgw"></div></div>';
      var done=false;v.querySelectorAll(".kg-o").forEach(function(b){b.onclick=function(){if(done)return;done=true;var ok=+b.dataset.k===q.answer;
        v.querySelectorAll(".kg-o").forEach(function(x){if(+x.dataset.k===q.answer)x.classList.add("ok")});
        var car=v.querySelector(".kg-car");
        if(ok){right++;streak++;pts+=10+(streak>=3?5:0);car.style.left=(2+right*8.2)+"%"}else{streak=0;b.classList.add("no");car.classList.add("bad")}
        v.querySelector(".kg-hud span:last-child").textContent="⭐ "+pts;
        v.querySelector("#kgw").innerHTML=(q.why?'<div class="kg-why">'+(ok?"✓ ":"✗ ")+esc(q.why)+'</div>':"")+'<button class="btn btn-primary" id="kgn">'+(i+1>=qs.length?"النتيجة":"التالي")+'</button>';
        v.querySelector("#kgn").onclick=function(){i++;draw()}}})}
    function end(){var best=0;try{best=+localStorage.getItem("kh-game-best")||0;if(pts>best){localStorage.setItem("kh-game-best",pts);best=pts}}catch(e){}
      v.innerHTML='<div class="kg"><h2>'+(right>=8?"ممتاز!":right>=5?"كويس!":"كمّل وهتتحسن")+'</h2><div class="kg-road"><div class="kg-car" style="left:'+(2+right*8.2)+'%">'+CAR+'</div><span class="kg-flag">★</span></div><p class="s" style="font-size:16px">جاوبت '+right+' من '+qs.length+' صح<br>نقاطك: ⭐ '+pts+' · أعلى نتيجة: '+best+'</p><button class="btn btn-primary" id="kga">العب تاني</button> <button class="btn btn-light" id="kgm">مادة تانية</button></div>';
      v.querySelector("#kga").onclick=function(){start(id)};v.querySelector("#kgm").onclick=menu}
    draw()}
  var prev=window.navigateKhatwa;
  window.navigateKhatwa=function(vn){
    if(vn==="game"){document.querySelectorAll(".spa-view").forEach(function(x){x.hidden=x.id!=="view-game"});
      document.querySelectorAll(".kh-bn a").forEach(function(a){a.classList.toggle("on",a.dataset.view==="home")});
      document.title="العب وتعلّم | خطوة";menu();window.scrollTo({top:0});try{history.replaceState(null,"","#game")}catch(e){}return}
    return prev.apply(this,arguments)};
  menu();
  setTimeout(function(){try{var hh=(location.hash||"").replace(/^#/,"").split("/")[0];if(hh==="game"){window.navigateKhatwa("game")}}catch(e){}},700);
});
