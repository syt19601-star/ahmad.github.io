(function(){
const SHAM="dc1f451054550cbf491d474969888b52";
const SHAM_LINK="https://shamcash.com";
const AD_MS=5*60*1000, SHOW_MS=12000;
function isOwner(){return window.currentUser&&window.currentUser.email&&window.currentUser.email.startsWith("syt19601");}
function addStyles(){
  if(document.getElementById("ad-style"))return;
  const st=document.createElement("style");st.id="ad-style";
  st.innerText=`
    #site-ad-bar{position:fixed;left:0;right:0;bottom:0;z-index:9990;background:linear-gradient(90deg,#1e3a8a,#701a75);border-top:2px solid #fbbf24;padding:12px 14px;display:none;align-items:center;gap:10px;justify-content:space-between;direction:rtl;box-shadow:0 -6px 20px rgba(0,0,0,.5);animation:adSlide .4s ease;}
    @keyframes adSlide{from{transform:translateY(100%)}to{transform:translateY(0)}}
    #site-ad-bar .ad-txt{color:#fff;font-size:0.88rem;font-weight:700;line-height:1.5;flex:1;}
    #site-ad-bar .ad-txt b{color:#fbbf24;}
    #site-ad-bar button{cursor:pointer;border:none;border-radius:10px;padding:8px 12px;font-weight:700;font-size:0.82rem;}
    #site-ad-cta{background:#fbbf24;color:#111827;}
    #site-ad-close{background:transparent;color:#fca5a5;font-size:1rem;padding:4px 8px !important;}
  `;document.head.appendChild(st);
}
function buildBar(){
  if(document.getElementById("site-ad-bar"))return;
  const d=document.createElement("div");d.id="site-ad-bar";
  d.innerHTML=`<div class="ad-txt">🚀 <b>بدك تعمل موقع مثل هاد؟</b> ادفع <b>1$ فقط</b> على شام كاش ونعملك موقع كامل!</div>
    <button id="site-ad-cta" onclick="openSiteAdModal()">📲 اطلب الآن</button>
    <button id="site-ad-close" onclick="hideSiteAd()">✖</button>`;
  document.body.appendChild(d);
}
window.hideSiteAd=function(){const b=document.getElementById("site-ad-bar");if(b)b.style.display="none";};
function showAd(){const b=document.getElementById("site-ad-bar");if(!b)return;b.style.display="flex";setTimeout(()=>{if(b)b.style.display="none";},SHOW_MS);}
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
  setTimeout(showAd,1500);
  setInterval(showAd,AD_MS);
  setInterval(injectAdminBtn,1500);
});
window.openSiteAdModal=function(){
  window.hideSiteAd();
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
      <span id="ad-acc" style="font-family:monospace;color:#fbbf24;font-size:0.72rem;direction:ltr;word-break:break-all;">${SHAM}</span>
      <button class="btn" style="padding:5px 10px;font-size:0.78rem;" onclick="copyShamAcc()">نسخ</button>
    </div>
    <input type="text" id="ord-name" placeholder="اسمك أو اسم متجرك">
    <input type="text" id="ord-contact" placeholder="واتساب أو إنستغرام">
    <input type="text" id="ord-note" placeholder="شو بدك؟ (موقع شخصي، متجر...)">
    <label style="display:block;font-size:0.78rem;color:#fbbf24;margin-bottom:5px;">📸 صورة وصل التحويل:</label>
    <input type="file" id="ord-img" accept="image/*" style="padding:8px;font-size:0.82rem;">
    <button id="ord-btn" class="btn btn-green" style="width:100%;" onclick="submitSiteOrder()">إرسال الطلب ✓</button>
  </div>`;
  document.body.appendChild(m);
  if(window.QRious){new QRious({element:document.getElementById("ad-qr"),value:SHAM,size:150,level:"H"});}
};
window.copyShamAcc=function(){navigator.clipboard.writeText(SHAM).then(()=>alert("✅ تم نسخ رقم الحساب!"));};
function compressReceipt(file){return new Promise(res=>{const r=new FileReader();r.onload=e=>{const img=new Image();img.onload=()=>{const c=document.createElement("canvas");const s=Math.min(1,500/img.width);c.width=img.width*s;c.height=img.height*s;c.getContext("2d").drawImage(img,0,0,c.width,c.height);res(c.toDataURL("image/jpeg",0.6));};img.src=e.target.result;};r.readAsDataURL(file);});}
window.submitSiteOrder=async function(){
  const n=document.getElementById("ord-name").value.trim();
  const c=document.getElementById("ord-contact").value.trim();
  const no=document.getElementById("ord-note").value.trim();
  const f=document.getElementById("ord-img").files[0];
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
  loadOrders();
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
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
        <strong style="color:#60a5fa;">${o.name}</strong>
        <span style="font-size:0.75rem;color:${o.done?"#34d399":"#fbbf24"};">${o.done?"✅ منجز":"⏳ جديد"}</span>
      </div>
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
  await updateDoc(doc(window.db,"site_orders",id),{done:!done});loadOrders();
};
window.delOrder=async function(id){
  if(!confirm("حذف هذا الطلب؟"))return;
  const {doc,deleteDoc}=await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
  await deleteDoc(doc(window.db,"site_orders",id));loadOrders();
};
})();
