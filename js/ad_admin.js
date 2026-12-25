(function(){
const SHAM="dc1f451054550cbf491d474969888b52";
const POPUP_MS=2*60*1000; // كل دقيقتين
function isOwner(){return window.currentUser&&window.currentUser.email&&window.currentUser.email.startsWith("syt19601");}
function addStyles(){
  if(document.getElementById("ad-style"))return;
  const st=document.createElement("style");st.id="ad-style";
  st.innerText=`
    body{padding-bottom:72px !important;}
    #site-ad-bar{position:fixed;left:0;right:0;bottom:0;z-index:9990;background:linear-gradient(90deg,#1e3a8a,#701a75);border-top:2px solid #fbbf24;padding:10px 12px;display:flex;align-items:center;gap:8px;justify-content:space-between;direction:rtl;box-shadow:0 -6px 20px rgba(0,0,0,.55);}
    #site-ad-bar .ad-txt{color:#fff;font-size:0.82rem;font-weight:700;line-height:1.4;flex:1;}
    #site-ad-bar .ad-txt b{color:#fbbf24;}
    #site-ad-cta{background:#fbbf24;color:#111827;cursor:pointer;border:none;border-radius:10px;padding:8px 12px;font-weight:800;font-size:0.8rem;white-space:nowrap;}
    .ad-pop-anim{animation:adPop .35s ease;}
    @keyframes adPop{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:scale(1)}}
  `;document.head.appendChild(st);
}
function buildBar(){
  if(document.getElementById("site-ad-bar"))return;
  const d=document.createElement("div");d.id="site-ad-bar";
  d.innerHTML=`<div class="ad-txt">🚀 <b>بدك تعمل موقع مثل هاد؟</b> نعملك موقع كامل بـ <b>1$ فقط</b> على شام كاش!</div>
    <button id="site-ad-cta" onclick="openSiteAdModal()">📲 اطلب الآن</button>`;
  document.body.appendChild(d);
}
function showAdPopup(){
  if(document.getElementById("ad-popup-modal")||document.getElementById("site-ad-modal"))return;
  const m=document.createElement("div");m.id="ad-popup-modal";
  m.className="ad-pop-anim";
  m.style.cssText="position:fixed;inset:0;background:rgba(5,7,12,.88);z-index:9995;display:flex;align-items:center;justify-content:center;padding:18px;direction:rtl;";
  m.innerHTML=`<div style="background:linear-gradient(135deg,#1e1b4b,#312e81);border:2px solid #fbbf24;border-radius:22px;padding:22px;max-width:360px;width:100%;text-align:center;box-shadow:0 12px 35px rgba(0,0,0,.6);">
    <div style="font-size:2.8rem;margin-bottom:6px;">⚡</div>
    <h2 style="color:#fbbf24;margin:0 0 8px;font-size:1.2rem;">عرض خاص من موقع أحمد!</h2>
    <p style="color:#e0e7ff;font-size:0.92rem;line-height:1.6;margin:0 0 16px;">
      بدك <b style="color:#fff;">موقع أو متجر إلكتروني</b> مثل هاد؟<br>
      نعملك <b style="color:#34d399;">موقع كامل + ألعاب وأدوات</b> بـ <b style="color:#fbbf24;">1$ فقط</b> عبر شام كاش! 💳
    </p>
    <button class="btn btn-green" style="width:100%;margin-bottom:8px;padding:12px;font-size:0.95rem;" onclick="document.getElementById('ad-popup-modal').remove();openSiteAdModal()">💳 اطلب موقعك الآن (1$)</button>
    <button class="btn" style="width:100%;background:#374151;padding:9px;font-size:0.82rem;" onclick="document.getElementById('ad-popup-modal').remove()">لاحقاً ✖</button>
  </div>`;
  document.body.appendChild(m);
}
window.hideSiteAd=function(){};
window._showAdPopup=showAdPopup;
function injectAdminBtn(){
  if(!isOwner())return;
  if(document.getElementById("adm-hdr-btn"))return;
  const wrap=document.querySelector(".hdr-btns")||document.querySelector("header");
  if(!wrap)return;
  const b=document.createElement("button");b.id="adm-hdr-btn";b.className="home-btn";
  b.style.cssText="padding:5px 9px;font-size:0.78rem;border-color:#f59e0b;color:#fbbf24;";
  b.innerText="👑 الإدارة";b.onclick=window.openAdminPanel;
  wrap.insertBefore(b,wrap.firstChild);
}
window.addEventListener("load",()=>{
  addStyles();buildBar();
  setInterval(function(){ if(window.adPopupTick) window.adPopupTick(); else showAdPopup(); }, 15000); // منبثق كل دقيقتين
  setInterval(injectAdminBtn,1200);
});
window.openSiteAdModal=function(){
  if(document.getElementById("site-ad-modal"))return;
  const m=document.createElement("div");m.id="site-ad-modal";
  m.style.cssText="position:fixed;inset:0;background:rgba(5,7,12,.94);z-index:9998;display:flex;justify-content:center;align-items:center;padding:18px;overflow-y:auto;direction:rtl;";
  m.innerHTML=`<div style="background:#111827;border:2px solid #10b981;border-radius:20px;padding:20px;max-width:420px;width:100%;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <h3 style="color:#34d399;margin:0;font-size:1.05rem;">💳 اطلب موقعك بـ 1$ (شام كاش)</h3>
      <span style="cursor:pointer;color:#ef4444;font-size:1.2rem;" onclick="document.getElementById('site-ad-modal').remove()">✖</span>
    </div>
    <p style="color:#9ca3af;font-size:0.82rem;line-height:1.5;margin-bottom:10px;">حوّل <b style="color:#fbbf24;">1$ فقط</b> لحساب شام كاش التالي، ثم أرفق وصل التحويل:</p>
    <div style="text-align:center;margin-bottom:8px;"><canvas id="ad-qr" style="background:#fff;padding:8px;border-radius:10px;"></canvas></div>
    <div style="background:#070a12;padding:10px;border-radius:10px;border:1px solid #1f2937;display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:6px;">
      <span style="font-family:monospace;color:#fbbf24;font-size:0.72rem;direction:ltr;word-break:break-all;">${SHAM}</span>
      <button class="btn" style="padding:5px 10px;font-size:0.78rem;" onclick="navigator.clipboard.writeText('${SHAM}').then(()=>alert('✅ تم النسخ!'))">نسخ</button>
    </div>
    <input type="text" id="ord-name" placeholder="اسمك أو اسم متجرك">
    <input type="text" id="ord-contact" placeholder="واتساب أو إنستغرام">
    <input type="text" id="ord-note" placeholder="شو بدك؟ (موقع شخصي، متجر...)">
    <label style="display:block;font-size:0.78rem;color:#fbbf24;margin-bottom:5px;">📸 صورة وصل التحويل:</label>
    <input type="file" id="ord-img" accept="image/*" style="padding:8px;font-size:0.82rem;">
    <button id="ord-btn" class="btn btn-green" style="width:100%;" onclick="submitSiteOrder()">إرسال الطلب ✓</button>
  </div>`;
  document.body.appendChild(m);
  if(window.QRious){new QRious({element:document.getElementById("ad-qr"),value:SHAM,size:140,level:"H"});}
};
function compressReceipt(file){return new Promise(res=>{const r=new FileReader();r.onload=e=>{const img=new Image();img.onload=()=>{const c=document.createElement("canvas");const s=Math.min(1,500/img.width);c.width=img.width*s;c.height=img.height*s;c.getContext("2d").drawImage(img,0,0,c.width,c.height);res(c.toDataURL("image/jpeg",0.6));};img.src=e.target.result;};r.readAsDataURL(file);});}
window.submitSiteOrder=async function(){
  const n=document.getElementById("ord-name").value.trim(),c=document.getElementById("ord-contact").value.trim(),no=document.getElementById("ord-note").value.trim(),f=document.getElementById("ord-img").files[0];
  if(!n||!c||!f)return alert("يرجى تعبئة الاسم والتواصل وإرفاق وصل التحويل!");
  const btn=document.getElementById("ord-btn");btn.innerText="جاري الإرسال...";btn.disabled=true;
  try{
    const data=await compressReceipt(f);
    const {collection,addDoc,serverTimestamp}=await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
    await addDoc(collection(window.db,"site_orders"),{name:n,contact:c,note:no,receipt:data,done:false,time:serverTimestamp()});
    document.getElementById("site-ad-modal").remove();
    alert("✅ تم إرسال طلبك! رح نتواصل معك قريباً.");
  }catch(e){alert("خطأ: "+e.message);}
  btn.innerText="إرسال الطلب ✓";btn.disabled=false;
};
window.openAdminPanel=async function(){
  if(document.getElementById("adm-modal"))return;
  const m=document.createElement("div");m.id="adm-modal";
  m.style.cssText="position:fixed;inset:0;background:rgba(5,7,12,.96);z-index:9999;display:flex;justify-content:center;align-items:flex-start;padding:18px;overflow-y:auto;direction:rtl;";
  m.innerHTML=`<div style="background:#111827;border:2px solid #f59e0b;border-radius:20px;padding:18px;max-width:520px;width:100%;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <h3 style="color:#fbbf24;margin:0;font-size:1.05rem;">👑 لوحة إدارة الطلبات</h3>
      <span style="cursor:pointer;color:#ef4444;font-size:1.3rem;" onclick="document.getElementById('adm-modal').remove()">✖</span>
    </div>
    <div id="adm-list"><p style="color:#9ca3af;text-align:center;">جاري التحميل...</p></div>
  </div>`;
  document.body.appendChild(m);
  window.loadOrders();
};
window.loadOrders=async function(){
  const box=document.getElementById("adm-list");if(!box)return;
  try{
    const {collection,getDocs}=await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
    const s=await getDocs(collection(window.db,"site_orders"));
    if(s.empty){box.innerHTML="<p style='color:#9ca3af;text-align:center;'>لا توجد طلبات بعد.</p>";return;}
    let arr=[];s.forEach(d=>arr.push({id:d.id,...d.data()}));
    arr.sort((a,b)=>(b.time?.seconds||0)-(a.time?.seconds||0));
    box.innerHTML=arr.map(o=>`<div style="background:#070a12;border:1px solid ${o.done?"#10b981":"#f59e0b"};border-radius:12px;padding:12px;margin-bottom:10px;">
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><strong style="color:#60a5fa;">${o.name}</strong><span style="font-size:0.75rem;color:${o.done?"#34d399":"#fbbf24"};">${o.done?"✅ منجز":"⏳ جديد"}</span></div>
      <p style="font-size:0.82rem;color:#34d399;margin:2px 0;">📲 ${o.contact}</p>
      <p style="font-size:0.82rem;color:#cbd5e1;margin:2px 0;">📝 ${o.note||"بدون ملاحظة"}</p>
      ${o.receipt?`<img src="${o.receipt}" style="width:100%;max-height:200px;object-fit:contain;border-radius:8px;margin:8px 0;background:#000;">`:""}
      <div style="display:flex;gap:8px;">
        <button class="btn btn-green" style="flex:1;padding:6px;" onclick="toggleOrder('${o.id}',${!!o.done})">${o.done?"↩️ إرجاع":"✅ تم التنفيذ"}</button>
        <button class="btn btn-red" style="padding:6px 10px;" onclick="delOrder('${o.id}')">حذف</button>
      </div>
    </div>`).join("");
  }catch(e){box.innerHTML="<p style='color:#ef4444;'>خطأ: "+e.message+"</p>";}
};
window.toggleOrder=async function(id,done){
  const {doc,updateDoc}=await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
  await updateDoc(doc(window.db,"site_orders",id),{done:!done});window.loadOrders();
};
window.delOrder=async function(id){
  if(!confirm("حذف هذا الطلب؟"))return;
  const {doc,deleteDoc}=await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
  await deleteDoc(doc(window.db,"site_orders",id));window.loadOrders();
};
})();
