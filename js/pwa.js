(function(){
let dp=null;
window.addEventListener("beforeinstallprompt",function(e){
  e.preventDefault();dp=e;
  updateBtn(true);
});
function updateBtn(ready){
  const b=document.getElementById("pwa-btn");
  if(!b)return;
  b.style.display="inline-block";
  b.style.borderColor=ready?"#8b5cf6":"#3b82f6";
  b.style.color=ready?"#a78bfa":"#60a5fa";
}
function showManualHelp(){
  if(document.getElementById("pwa-help"))return;
  const m=document.createElement("div");
  m.id="pwa-help";
  m.style.cssText="position:fixed;inset:0;background:rgba(5,7,12,.94);z-index:9998;display:flex;align-items:center;justify-content:center;padding:18px;direction:rtl;";
  m.innerHTML=`<div style="background:#111827;border:2px solid #3b82f6;border-radius:20px;padding:20px;max-width:360px;width:100%;text-align:center;">
    <div style="font-size:2.5rem;">📲</div>
    <h3 style="color:#60a5fa;margin:8px 0;">تثبيت الموقع كتطبيق</h3>
    <p style="color:#cbd5e1;font-size:.9rem;line-height:1.7;">
      من قائمة متصفحك (⋮ النقاط الثلاث فوق):<br>
      اختر <b style="color:#fbbf24;">"إضافة إلى الشاشة الرئيسية"</b> أو <b style="color:#fbbf24;">"تثبيت التطبيق"</b>.<br><br>
      <span style="font-size:.78rem;color:#9ca3af;">إذا كنت داخل واتساب أو فيسبوك، افتح الرابط في Chrome أولاً.</span>
    </p>
    <button class="btn btn-green" style="width:100%;margin-top:8px;" onclick="document.getElementById('pwa-help').remove()">فهمت ✓</button>
  </div>`;
  document.body.appendChild(m);
}
function addBtn(){
  if(document.getElementById("pwa-btn"))return;
  const w=document.querySelector(".hdr-btns")||document.querySelector("header");
  if(!w)return;
  const b=document.createElement("button");
  b.id="pwa-btn";b.className="home-btn";
  b.style.cssText="padding:5px 9px;font-size:0.82rem;";
  b.innerText="📲";b.title="تثبيت التطبيق";
  b.onclick=async function(){
    if(dp){
      dp.prompt();
      const r=await dp.userChoice;
      dp=null;
      if(r&&r.outcome==="accepted")b.style.display="none";
    }else{
      showManualHelp();
    }
  };
  w.insertBefore(b,w.firstChild);
}
if("serviceWorker" in navigator){
  navigator.serviceWorker.register("./sw.js").catch(function(){});
}
window.addEventListener("load",function(){setTimeout(function(){addBtn();updateBtn(!!dp);},800);});
})();
