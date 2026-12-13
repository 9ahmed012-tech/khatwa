/* زرار ثابت لمساعد خطوة — زي زرار اللاب: بيفتح المساعد وقت ما المستخدم عايز. المساعد العائم اتشال. */
document.addEventListener("DOMContentLoaded",function(){
  document.querySelectorAll(".khb").forEach(function(e){e.remove()});
  var st=document.createElement("style");
  st.textContent=".khai-fab{position:fixed;left:14px;bottom:16px;z-index:99970;display:inline-flex;align-items:center;gap:8px;border:0;border-radius:999px;background:linear-gradient(135deg,#7956bd,#4d2e89);color:#fff;font:inherit;font-weight:800;font-size:14px;line-height:1;padding:13px 18px;box-shadow:0 8px 22px rgba(60,30,120,.32);cursor:pointer;direction:rtl;-webkit-tap-highlight-color:transparent}@media (max-width:768px){.khai-fab{left:10px;bottom:calc(80px + env(safe-area-inset-bottom));font-size:13px;padding:9px 14px;gap:6px}}"+
  ".khai-fab:active{transform:translateY(1px)}.khai-fab.off{display:none!important}"+
  "html[dir=ltr] .khai-fab{left:auto;right:14px;direction:ltr}"+
  "html.kh-quiz .khai-fab{display:none!important}@media print{.khai-fab{display:none!important}}";
  document.head.appendChild(st);
  var fab=document.createElement("button");
  fab.type="button"; fab.className="khai-fab"; fab.setAttribute("aria-label","مساعد خطوة");
  fab.innerHTML='<span style="font-size:16px">✦</span><span>مساعد خطوة</span>';
  fab.addEventListener("click",function(){
    if(window.khOpenAI){window.khOpenAI();return}
    if(window.navigateKhatwa){window.navigateKhatwa("ai-assistant");return}
    location.hash="#ai-assistant";
  });
  document.body.appendChild(fab);
  var root=document.documentElement;
  setInterval(function(){
    var sh=document.getElementById("khAiSheet");
    fab.classList.toggle("off",!!(sh&&sh.classList.contains("on")));
    var q=document.querySelectorAll(".kh-q"),on=false;
    for(var i=0;i<q.length;i++){ if(q[i].offsetParent!==null){ on=true; break; } }
    root.classList.toggle("kh-quiz",on);
  },700);
});

document.addEventListener("DOMContentLoaded",function(){
  var panel=document.querySelector("#view-ai-assistant .chat-panel"),msgs=document.getElementById("chatMessages");if(!panel||!msgs)return;
  var home=panel.parentNode,KEY="kh-chat-dom-v1";
  var st=document.createElement("style");
  st.textContent="#khAiSheet{position:fixed;left:0;right:0;bottom:0;z-index:99990;height:min(720px,88dvh);max-height:min(760px,88dvh);min-height:420px;max-width:800px;margin:0 auto;background:#fff;border-radius:22px 22px 0 0;box-shadow:0 -10px 40px rgba(40,20,90,.35);display:none;flex-direction:column;overflow:hidden;direction:rtl}#khAiSheet.on{display:flex;animation:khAiUp .22s ease-out}@keyframes khAiUp{from{transform:translateY(40px);opacity:0}}#khAiSheet .khai-h{display:flex;align-items:center;gap:10px;padding:10px 14px;background:linear-gradient(135deg,#7956bd,#4d2e89);color:#fff;flex:none}#khAiSheet .khai-h b{flex:1;font-size:15px}#khAiSheet .khai-h small{display:block;font-weight:400;font-size:11px;opacity:.85}#khAiSheet .khai-x{border:0;background:rgba(255,255,255,.2);color:#fff;border-radius:50%;width:34px;height:34px;font-size:20px;line-height:1;cursor:pointer}#khAiSheet .khai-b{flex:1;min-height:0;display:flex;flex-direction:column}#khAiSheet .chat-panel{flex:1;min-height:0;display:flex;flex-direction:column;border:0;border-radius:0;box-shadow:none}#khAiSheet .chat-header,#khAiSheet .chat-disclaimer{display:none}#khAiSheet .chat-messages{flex:1;min-height:0;max-height:none;overflow-y:auto;padding:14px}#khAiSheet .chat-form{display:grid!important;grid-template-columns:1fr auto!important;gap:8px;align-items:end;flex:none;padding:8px 10px calc(8px + env(safe-area-inset-bottom))}#khAiSheet .chat-form textarea{flex:1;min-width:0;resize:none}#khAiSheet .chat-form .btn{flex:none;padding:12px 16px}#khAiBack{position:fixed;inset:0;z-index:99989;background:rgba(30,16,60,.25);display:none}#khAiBack.on{display:block}";
  document.head.appendChild(st);
  var st2=document.createElement("style");
  st2.textContent="#khAiBack{position:fixed;inset:0;left:0;top:0;right:0;bottom:0;width:100%;height:100%;background:rgba(24,14,44,.5);z-index:99989;display:none}#khAiBack.on{display:block}"
   +"#khAiSheet .khai-h{position:relative;display:flex;align-items:center;gap:10px;padding:12px 14px}"
   +"#khAiSheet .khai-x{width:44px;height:44px;min-width:44px;min-height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;line-height:1;border:0;border-radius:14px;background:#f0eafc;color:#4a2f6b;margin-inline-start:auto;cursor:pointer;-webkit-tap-highlight-color:transparent}"
   +"#khAiSheet .khai-x:active{background:#e2d6fa}"
   +"#khAiSheet .khai-x::after{content:'';position:absolute;top:0;left:0;right:0;height:68px}"
   +"#khAiSheet .khai-grip{width:44px;height:5px;border-radius:99px;background:#d9d0ee;margin:8px auto 0}"
   +"#khAiSheet #chatMessages{display:flex;flex-direction:column;gap:10px}#khAiSheet:has(#chatMessages > :only-child){height:auto;min-height:0;max-height:min(760px,88dvh)}#khAiSheet:has(#chatMessages > :only-child) .khai-b{flex:0 0 auto}#khAiSheet:has(#chatMessages > :only-child) .chat-panel{flex:0 0 auto}#khAiSheet:has(#chatMessages > :only-child) #chatMessages{height:auto;max-height:none;flex:0 0 auto;justify-content:flex-start}@media(min-width:761px){#khAiSheet{bottom:24px;border-radius:20px}}@media(max-width:760px){#khAiSheet{height:93dvh;max-height:93dvh;min-height:0;border-radius:18px 18px 0 0;bottom:0;max-width:100%}#khAiSheet .khai-b{flex:1;max-height:none;overflow:auto}}";
  document.head.appendChild(st2);
  var back=document.createElement("div");back.id="khAiBack";back.setAttribute("data-kh-nox","");
  var sh=document.createElement("div");sh.id="khAiSheet";sh.setAttribute("role","dialog");sh.setAttribute("aria-label","مساعد خطوة");
  sh.innerHTML='<div class="khai-h"><span style="font-size:22px">✦</span><b>مساعد خطوة<small>اسأل وانت بتذاكر، شايف الدرس اللي قدامك</small></b><button type="button" class="khai-x" aria-label="إغلاق" title="إغلاق">✕</button></div><div class="khai-b"></div>';
  document.body.appendChild(back);document.body.appendChild(sh);
  var body=sh.querySelector(".khai-b");if(msgs)msgs.setAttribute("data-kh-nox","");
  var tok=null,openedAt=0;function open(){if(sh.classList.contains("on"))return;openedAt=Date.now();tok=window.khNavLayer?window.khNavLayer(function(){tok=null;close(true)},"ai"):null;body.appendChild(panel);sh.classList.add("on");back.classList.add("on");msgs.scrollTop=msgs.scrollHeight}
  function close(fromNav){if(!fromNav){if(Date.now()-openedAt<520)return;if(tok&&window.khNavPop&&window.khNavPop(tok))return}tok=null;sh.classList.remove("on");back.classList.remove("on");home.appendChild(panel);try{if(document.activeElement&&document.activeElement.blur)document.activeElement.blur()}catch(e){}}
  window.khOpenAI=open;window.khCloseAI=close;
  sh.querySelector(".khai-x").onclick=function(){close(true)};back.onclick=function(){close(true)};
  // سحب لتحت على الموبايل يقفل
  (function(){var y0=null,hd=sh.querySelector(".khai-h");
    hd.addEventListener("touchstart",function(e){y0=e.touches[0].clientY;},{passive:true});
    hd.addEventListener("touchmove",function(e){if(y0===null)return;var d=e.touches[0].clientY-y0;if(d>0)sh.style.transform="translateY("+Math.min(d,180)+"px)";},{passive:true});
    hd.addEventListener("touchend",function(){var t=sh.style.transform||"";var m=t.match(/translateY\(([-\d.]+)px\)/);var d=m?parseFloat(m[1]):0;sh.style.transform="";if(d>70)close(true);y0=null;},{passive:true});
  })();
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&sh.classList.contains("on"))close()});
  // route every "assistant" entry to the sheet
  var w=window.navigateKhatwa;
  if(w)window.navigateKhatwa=function(v){if(v==="ai-assistant"){if(!document.querySelector(".spa-view:not([hidden])"))w.call(this,"home");open();return}return w.apply(this,arguments)};
  document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('[data-view="ai-assistant"],a[href="#ai-assistant"]');if(!a)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();open()},true);
  // persist the conversation
  try{var sv=localStorage.getItem(KEY);if(sv&&sv.length<200000){msgs.innerHTML=sv}}catch(e){}
  var tm=null;new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(function(){if(msgs.querySelector(".typing"))return;try{localStorage.setItem(KEY,msgs.innerHTML)}catch(e){}},400)}).observe(msgs,{childList:true,subtree:true,characterData:true});
});
