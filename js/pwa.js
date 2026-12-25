(function(){
let dp=null;
window.addEventListener("beforeinstallprompt",function(e){
  e.preventDefault();dp=e;
  const b=document.getElementById("pwa-btn");
  if(b)b.style.display="inline-block";
});
function addBtn(){
  if(document.getElementById("pwa-btn"))return;
  const w=document.querySelector(".hdr-btns")||document.querySelector("header");
  if(!w)return;
  const b=document.createElement("button");
  b.id="pwa-btn";b.className="home-btn";
  b.style.cssText="padding:5px 9px;font-size:0.78rem;border-color:#8b5cf6;color:#a78bfa;display:none;";
  b.innerText="📲";b.title="تثبيت التطبيق";
  b.onclick=async function(){
    if(!dp)return alert("التثبيت غير متاح هنا. افتح الموقع في Chrome على أندرويد.");
    dp.prompt();const r=await dp.userChoice;dp=null;
    if(r.outcome==="accepted")b.style.display="none";
  };
  w.insertBefore(b,w.firstChild);
}
if("serviceWorker" in navigator){
  navigator.serviceWorker.register("./sw.js").catch(function(){});
}
window.addEventListener("load",function(){setTimeout(addBtn,1000);});
})();
