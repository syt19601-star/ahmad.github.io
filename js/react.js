(function(){
let state="idle",t0=0,tm=null;
function build(){
  const s=document.getElementById("sec-games");
  if(!s||s.dataset.rb==="1")return; s.dataset.rb="1";
  const tabs=s.querySelector(".tabs");if(!tabs)return;
  const b=document.createElement("button");b.className="tab";b.textContent="⏱️ ردة الفعل";
  b.onclick=function(){window.showGame("g-react",this);};tabs.appendChild(b);
  const d=document.createElement("div");d.id="g-react";d.className="tool-box";d.style.display="none";
  d.innerHTML=`<p style="color:#9ca3af;margin-bottom:12px">انتظر الأخضر ثم اضغط بأقصى سرعة!</p>
    <div id="rt-box" onclick="handleRtClick()" style="background:#ef4444;height:170px;border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:1.2rem;font-weight:bold;cursor:pointer;user-select:none;margin-bottom:15px">اضغط للبدء</div>
    <h3>🏆 أسرع 5:</h3><div id="rt-board"><p style="color:#9ca3af;font-size:0.85rem">جاري التحميل...</p></div>`;
  s.appendChild(d);
}
window.handleRtClick=function(){
  const b=document.getElementById("rt-box");
  if(state==="idle"){
    state="waiting";b.style.background="#f59e0b";b.innerText="انتظر...";
    tm=setTimeout(()=>{state="ready";b.style.background="#10b981";b.innerText="اضغط الآن!";t0=Date.now();},1000+Math.random()*2000);
  }else if(state==="waiting"){
    clearTimeout(tm);state="idle";b.style.background="#ef4444";b.innerText="🚫 استعجلت!";
  }else if(state==="ready"){
    const ms=Date.now()-t0;state="idle";b.style.background="#3b82f6";b.innerText=`⚡ ${ms} ms`;
    if(window.currentUser)saveRt(ms);
    setTimeout(()=>{if(state==="idle"){b.style.background="#ef4444";b.innerText="اضغط للبدء";}},2500);
  }
};
async function saveRt(ms){
  try{
    const {collection,addDoc}=await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
    const n=localStorage.getItem("ahmad_nick_"+window.currentUser.uid)||window.currentUser.displayName||"عضو";
    await addDoc(collection(window.db,"reaction_scores"),{name:n,ms});
    loadRt();
  }catch(e){}
}
window.loadRt=async function(){
  const b=document.getElementById("rt-board");if(!b||!window.db)return;
  try{
    const {collection,getDocs}=await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
    const s=await getDocs(collection(window.db,"reaction_scores"));
    let a=[];s.forEach(d=>a.push(d.data()));a.sort((x,y)=>x.ms-y.ms);a=a.slice(0,5);
    b.innerHTML=a.length?a.map((x,i)=>`<div class="msg-item"><span>#${i+1} ${x.name}</span><strong style="color:#34d399">${x.ms}ms</strong></div>`).join(""):"<p style='color:#9ca3af'>لا نتائج</p>";
  }catch(e){}
}
window.addEventListener("load",()=>setTimeout(()=>{build();if(window.db)loadRt();},1200));
})();
