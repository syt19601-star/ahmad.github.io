(function(){
function uid(){return window.currentUser?window.currentUser.uid:null;}
function getNick(){return uid()?(localStorage.getItem("ahmad_nick_"+uid())||window.currentUser.displayName||"عضو"):"زائر";}
window.getNick=getNick;

function addBtn(){
  if(!window.currentUser)return;
  if(document.getElementById("nick-hdr-btn"))return;
  const wrap=document.querySelector(".hdr-btns")||document.querySelector("header");
  if(!wrap)return;
  const b=document.createElement("button");
  b.id="nick-hdr-btn";b.className="home-btn";
  b.style.cssText="padding:5px 9px;font-size:0.78rem;border-color:#60a5fa;color:#60a5fa;";
  b.innerText="✏️ اسمي";b.title="تغيير اسمك المستعار";
  b.onclick=openNickModal;
  wrap.insertBefore(b,wrap.firstChild);
}
function openNickModal(){
  if(!window.currentUser)return alert("سجّل دخول أولاً!");
  if(document.getElementById("nick-edit-modal"))return;
  const cur=getNick();
  const m=document.createElement("div");m.id="nick-edit-modal";
  m.style.cssText="position:fixed;inset:0;background:rgba(5,7,12,.94);z-index:9998;display:flex;align-items:center;justify-content:center;padding:18px;direction:rtl;";
  m.innerHTML=`<div style="background:#111827;border:2px solid #3b82f6;border-radius:20px;padding:22px;max-width:380px;width:100%;text-align:center;">
    <h3 style="color:#60a5fa;margin:0 0 8px;">✏️ اسمك المستعار</h3>
    <p style="color:#9ca3af;font-size:0.85rem;margin:0 0 14px;">هذا الاسم يظهر للزوار في الشات والألعاب بدل اسم حسابك.</p>
    <input type="text" id="nick-edit-in" maxlength="20" value="${cur}" placeholder="اكتب اسمك أو لقبك..." style="text-align:center;">
    <div style="display:flex;gap:8px;">
      <button class="btn btn-green" style="flex:1;" onclick="saveNickEdit()">حفظ ✓</button>
      <button class="btn" style="background:#374151;padding:10px 14px;" onclick="document.getElementById('nick-edit-modal').remove()">إلغاء</button>
    </div>
  </div>`;
  document.body.appendChild(m);
  const inp=document.getElementById("nick-edit-in");
  if(inp){inp.focus();inp.onkeypress=e=>{if(e.key==="Enter")saveNickEdit();};}
}
window.openNickModal=openNickModal;
window.saveNickEdit=function(){
  const v=(document.getElementById("nick-edit-in").value||"").trim();
  if(!v)return alert("اكتب اسماً أولاً!");
  if(!window.currentUser)return;
  localStorage.setItem("ahmad_nick_"+uid(),v);
  const chatN=document.getElementById("chat-nick");
  if(chatN)chatN.value=v;
  const modal=document.getElementById("nick-edit-modal");
  if(modal)modal.remove();
  if(window.showToast)window.showToast("✅ تم حفظ اسمك: "+v,"success");
  else alert("✅ تم حفظ اسمك!");
};
import("https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js").then(({onAuthStateChanged})=>{
  if(window.auth)onAuthStateChanged(window.auth,()=>setTimeout(addBtn,400));
}).catch(()=>{});
setInterval(addBtn,1500);
window.addEventListener("load",()=>setTimeout(addBtn,600));
})();
