(function(){
window._adSettings = window._adSettings || {
  barEnabled:true, popupEnabled:true, popupMinutes:2,
  barText:'🚀 <b>بدك تعمل موقع مثل هاد؟</b> نعملك موقع كامل بـ <b>1$ فقط</b> على شام كاش!',
  popupTitle:'عرض خاص من موقع أحمد!',
  popupBody:'بدك <b style="color:#fff;">موقع أو متجر إلكتروني</b> مثل هاد؟<br>نعملك <b style="color:#34d399;">موقع كامل + ألعاب وأدوات</b> بـ <b style="color:#fbbf24;">1$ فقط</b> عبر شام كاش! 💳'
};
const FS=()=>import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");

function applyBar(){
  const s=window._adSettings;
  const bar=document.getElementById("site-ad-bar");
  if(!bar)return;
  bar.style.display=s.barEnabled?"flex":"none";
  const t=bar.querySelector(".ad-txt");
  if(t)t.innerHTML=s.barText;
}

window.adPopupTick=function(){
  const s=window._adSettings;
  if(!s.popupEnabled)return;
  const now=Date.now();
  if(now<(window._adNextPopup||0))return;
  if(document.getElementById("ad-popup-modal")||document.getElementById("site-ad-modal"))return;
  window._adNextPopup=now+(s.popupMinutes||2)*60000;
  if(window._showAdPopup)window._showAdPopup();
  setTimeout(()=>{
    const h=document.querySelector("#ad-popup-modal h2");
    const p=document.querySelector("#ad-popup-modal p");
    if(h)h.innerText=s.popupTitle;
    if(p)p.innerHTML=s.popupBody;
  },60);
};

async function loadSettings(){
  try{
    const {doc,getDoc}=await FS();
    const snap=await getDoc(doc(window.db,"settings","ad"));
    if(snap.exists())Object.assign(window._adSettings,snap.data());
  }catch(e){}
  window._adNextPopup=Date.now()+(window._adSettings.popupMinutes||2)*60000;
  applyBar();
}

window.saveAdSettings=async function(){
  const barOn=document.getElementById("s-bar-on").checked;
  const popOn=document.getElementById("s-pop-on").checked;
  const mins=parseInt(document.getElementById("s-mins").value)||2;
  const btxt=document.getElementById("s-btext").value.trim();
  const ptitle=document.getElementById("s-ptitle").value.trim();
  const pbody=document.getElementById("s-pbody").value.trim();
  Object.assign(window._adSettings,{
    barEnabled:barOn,popupEnabled:popOn,popupMinutes:Math.max(1,mins),
    barText:btxt||window._adSettings.barText,
    popupTitle:ptitle||window._adSettings.popupTitle,
    popupBody:pbody||window._adSettings.popupBody
  });
  try{
    const {doc,setDoc}=await FS();
    await setDoc(doc(window.db,"settings","ad"),window._adSettings,{merge:true});
  }catch(e){alert("خطأ بالحفظ: "+e.message);return;}
  window._adNextPopup=Date.now()+(window._adSettings.popupMinutes||2)*60000;
  applyBar();
  alert("✅ تم حفظ الإعدادات!");
};

async function trackVisit(){
  if(sessionStorage.getItem("ahmad_visited"))return;
  sessionStorage.setItem("ahmad_visited","1");
  try{
    const {doc,runTransaction}=await FS();
    const ref=doc(window.db,"stats","visits");
    await runTransaction(window.db,async(tx)=>{
      const snap=await tx.get(ref);
      const c=snap.exists()?(snap.data().count||0):0;
      tx.set(ref,{count:c+1},{merge:true});
    });
    showVisits();
  }catch(e){}
}

async function showVisits(){
  try{
    const {doc,getDoc}=await FS();
    const snap=await getDoc(doc(window.db,"stats","visits"));
    const c=snap.exists()?(snap.data().count||0):0;
    let el=document.getElementById("visits-count");
    if(!el){
      el=document.createElement("p");
      el.id="visits-count";
      el.style.cssText="color:#34d399;font-size:0.82rem;margin-top:-10px;margin-bottom:16px;font-weight:700;";
      const sub=document.querySelector(".hero-sub");
      if(sub)sub.parentElement.insertBefore(el,sub.nextSibling);
    }
    el.innerText="👥 "+c+" زيارة للموقع";
  }catch(e){}
}

function addSettingsUI(){
  const wrap=document.querySelector("#adm-modal > div");
  if(!wrap||document.getElementById("adm-settings"))return;
  const s=window._adSettings;
  const box=document.createElement("div");
  box.id="adm-settings";
  box.style.cssText="background:#070a12;border:1px solid #3b82f6;border-radius:14px;padding:14px;margin-bottom:14px;";
  box.innerHTML=`<h4 style="color:#60a5fa;margin:0 0 10px;">⚙️ إعدادات الإعلان</h4>
    <label style="font-size:.8rem;color:#cbd5e1;display:flex;gap:6px;align-items:center;margin-bottom:8px;">
      <input type="checkbox" id="s-bar-on" style="width:auto;margin:0;" ${s.barEnabled?"checked":""}> شريط الإعلان السفلي
    </label>
    <label style="font-size:.8rem;color:#cbd5e1;display:flex;gap:6px;align-items:center;margin-bottom:8px;">
      <input type="checkbox" id="s-pop-on" style="width:auto;margin:0;" ${s.popupEnabled?"checked":""}> الإعلان المنبثق التلقائي
    </label>
    <label style="font-size:.8rem;color:#cbd5e1;display:block;margin-bottom:4px;">⏱️ كل كم دقيقة يظهر المنبثق؟</label>
    <input type="number" id="s-mins" min="1" max="60" value="${s.popupMinutes||2}" style="margin-bottom:10px;">
    <label style="font-size:.8rem;color:#cbd5e1;display:block;margin-bottom:4px;">📝 نص الشريط السفلي (HTML مسموح)</label>
    <textarea id="s-btext" rows="2" style="margin-bottom:10px;">${s.barText}</textarea>
    <label style="font-size:.8rem;color:#cbd5e1;display:block;margin-bottom:4px;">📝 عنوان المنبثق</label>
    <input type="text" id="s-ptitle" value="${s.popupTitle.replace(/"/g,"&quot;")}" style="margin-bottom:10px;">
    <label style="font-size:.8rem;color:#cbd5e1;display:block;margin-bottom:4px;">📝 نص المنبثق (HTML مسموح)</label>
    <textarea id="s-pbody" rows="3" style="margin-bottom:10px;">${s.popupBody}</textarea>
    <button class="btn btn-green" style="width:100%;" onclick="saveAdSettings()">💾 حفظ الإعدادات</button>`;
  wrap.insertBefore(box,wrap.firstChild);
}

const origOpen=window.openAdminPanel;
window.openAdminPanel=async function(){
  await origOpen.apply(this,arguments);
  setTimeout(addSettingsUI,350);
};

window.addEventListener("load",()=>{
  setTimeout(()=>{loadSettings();trackVisit();},1500);
});
})();
