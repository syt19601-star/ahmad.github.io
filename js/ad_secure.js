(function(){
const KEY="ahmad_pin";
function owner(){return window.currentUser&&window.currentUser.email&&window.currentUser.email.startsWith("syt19601");}
function hide(){const b=document.getElementById("adm-hdr-btn");if(b&&!owner())b.remove();}
const orig=window.openAdminPanel;
window.openAdminPanel=async function(){
  if(!owner()){alert("غير مصرح");return;}
  let p=localStorage.getItem(KEY);
  if(!p){
    p=prompt("اختر رمز PIN جديد (4 أرقام):");
    if(!p||!/^\d{4}$/.test(p)){alert("4 أرقام فقط!");return;}
    localStorage.setItem(KEY,p);alert("✅ تم حفظ PIN");
  }else{
    const e=prompt("🔐 أدخل رمز PIN:");
    if(e!==p){alert("❌ رمز خاطئ!");return;}
  }
  if(orig)return orig.call(this);
};
import("https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js").then(({onAuthStateChanged})=>{
  if(window.auth)onAuthStateChanged(window.auth,()=>setTimeout(hide,300));
}).catch(()=>{});
setInterval(hide,2000);
})();
