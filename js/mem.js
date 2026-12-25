(function(){
let C=null,U=null;
const EMOJIS=["🍎","🍌","🍇","🍓","🍒","🥝","🍍","🥥"];
const uid=()=>window.getPlayerId?window.getPlayerId():(window.currentUser?window.currentUser.uid:"g");
const nick=()=>window.getNick?window.getNick():"لاعب";
const fs=()=>import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
const esc=s=>(s||"").replace(/</g,"&lt;");
function build(){
  const s=document.getElementById("sec-mem");if(!s)return;
  s.innerHTML=`<div class="tool-box"><h2>🧠 تحدي الذاكرة (1v1)</h2>
  <p style="color:#9ca3af;margin-bottom:10px">طابق أكبر عدد من أزواج الإيموجي لتهزم خصمك!</p>
  <div id="mm-l"><button class="btn" style="width:100%;margin-bottom:10px;background:#3b82f6" onclick="createMemRoom()">➕ إنشاء غرفة</button>
  <div style="background:#070a12;padding:12px;border-radius:12px;display:flex;gap:8px"><input id="mm-j" placeholder="رمز الغرفة" style="margin:0"><button class="btn btn-green" onclick="joinMemRoom()">دخول</button></div></div>
  <div id="mm-r" style="display:none;margin-top:12px"></div></div>`;
  if(U){try{U()}catch(e){}U=null}
}
window.createMemRoom=async()=>{
  if(!window.currentUser)return alert("سجّل دخول أولاً!");
  const c=String(Math.floor(1000+Math.random()*9000)),{doc,setDoc}=await fs();
  await setDoc(doc(window.db,"mem_rooms",c),{code:c,host:uid(),phase:"lobby",deck:[],flipped:[],matched:[],turn:"",players:[{uid:uid(),name:nick(),score:0}],lastMsg:"بانتظار اللاعبين..."});
  listen(c);
};
window.joinMemRoom=async()=>{
  if(!window.currentUser)return alert("سجّل دخول أولاً!");
  const c=document.getElementById("mm-j").value.trim();if(!c)return;
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"mem_rooms",c),s=await getDoc(r);
  if(!s.exists())return alert("الغرفة غير موجودة!");
  const d=s.data();
  if(!d.players.some(p=>p.uid===uid())){
    if(d.players.length>=2)return alert("الغرفة ممتلئة!");
    await updateDoc(r,{players:[...d.players,{uid:uid(),name:nick(),score:0}]});
  }
  listen(c);
};
function listen(c){
  C=c;document.getElementById("mm-l").style.display="none";document.getElementById("mm-r").style.display="block";
  if(U){try{U()}catch(e){}}
  fs().then(({doc,onSnapshot})=>{U=onSnapshot(doc(window.db,"mem_rooms",c),s=>{if(s.exists())render(s.data())})});
}
let flipLock=false;
function render(r){
  const rv=document.getElementById("mm-r"),host=r.host===uid(),me=r.players.find(p=>p.uid===uid()),op=r.players.find(p=>p.uid!==uid());
  if(!me){rv.innerHTML="<p>غير مسموح</p>";return;}
  if(r.phase==="lobby"){
    rv.innerHTML=`<div style="text-align:center"><p>رمز الغرفة:</p><h1 style="color:#8b5cf6;font-size:2.2rem">${r.code}</h1><p>اللاعبون (${r.players.length}/2): ${r.players.map(p=>esc(p.name)).join(" • ")}</p>${host?`<button class="btn btn-green" onclick="startMem()" ${r.players.length<2?"disabled style='opacity:.5'":""}>ابدأ 🚀</button>`:`<p style="color:#60a5fa">بانتظار المضيف...</p>`}</div>`;return;
  }
  if(r.phase==="ended"){
    rv.innerHTML=`<div style="text-align:center"><h2 style="color:#34d399">${esc(r.lastMsg)}</h2><p style="margin:10px 0">${r.players.map(p=>`${esc(p.name)}: ${p.score}`).join(" | ")}</p><button class="btn" onclick="location.reload()">لعبة جديدة 🔄</button></div>`;return;
  }
  const isMyTurn=r.turn===uid();
  const scores=r.players.map(p=>`${esc(p.name)}: ${p.score}`).join(" | ");
  let grid="";
  for(let i=0;i<16;i++){
    const isMatched=(r.matched||[]).includes(i),isFlipped=(r.flipped||[]).includes(i);
    const show=isMatched||isFlipped;
    const canClick=isMyTurn&&!show&&(r.flipped||[]).length<2&&!flipLock;
    grid+=`<div onclick="${canClick?"flipMem("+i+")":""}" style="aspect-ratio:1;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:1.8rem;cursor:${canClick?"pointer":"default"};transition:.2s;background:${show?(isMatched?"#064e3b":"#1e3a8a"):"#1f2937"};border:2px solid ${show?"#3b82f6":"#374151"};opacity:${isMatched?.7:1}">${show?r.deck[i]:"❓"}</div>`;
  }
  rv.innerHTML=`<div style="text-align:center;font-size:.85rem;color:#cbd5e1;margin-bottom:8px">${scores}</div>
    <p style="text-align:center;color:${isMyTurn?"#34d399":"#fbbf24"};font-weight:bold;margin-bottom:10px">${isMyTurn?"⚔️ دورك! اكشف بطاقتين":"⏳ دور "+esc(op?op.name:"الخصم")}</p>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:320px;margin:0 auto">${grid}</div>`;
}
window.startMem=async()=>{
  const deck=[...EMOJIS,...EMOJIS].sort(()=>Math.random()-0.5);
  const {doc,updateDoc}=await fs();
  const players0=[]; // نحدد دور البداية من الأعضاء
  await updateDoc(doc(window.db,"mem_rooms",C),{deck,flipped:[],matched:[],turn:uid(),phase:"playing",lastMsg:"ابدأوا المطابقة! 🧠"});
};
window.flipMem=async(i)=>{
  if(flipLock)return;
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"mem_rooms",C),s=await getDoc(r);if(!s.exists())return;
  const d=s.data();if(d.turn!==uid()||d.phase!=="playing")return;
  if((d.matched||[]).includes(i)||(d.flipped||[]).includes(i))return;
  if((d.flipped||[]).length>=2)return;
  const flipped=[...(d.flipped||[]),i];
  if(flipped.length===1){await updateDoc(r,{flipped});return;}
  // بطاقتان: فحص التطابق
  flipLock=true;
  const [a,b]=flipped;
  if(d.deck[a]===d.deck[b]){
    const matched=[...(d.matched||[]),a,b];
    const players=d.players.map(p=>p.uid===uid()?{...p,score:(p.score||0)+1}:p);
    const allDone=matched.length===16;
    if(allDone){
      const winner=[...players].sort((x,y)=>(y.score||0)-(x.score||0))[0];
      const tie=players[0].score===players[1].score;
      await updateDoc(r,{flipped:[],matched,players,phase:"ended",lastMsg:tie?"🤝 تعادل!":`🏆 فاز ${winner.name} بالذاكرة!`});
    } else {
      await updateDoc(r,{flipped:[],matched,players,lastMsg:`✅ ${d.players.find(p=>p.uid===uid()).name} طابق زوجاً!`});
    }
    flipLock=false;
  } else {
    const me=d.players.find(p=>p.uid===uid()),op=d.players.find(p=>p.uid!==uid());
    await updateDoc(r,{flipped,lastMsg:`❌ ${me?me.name:"لاعب"} أخطأ!`});
    setTimeout(async()=>{await updateDoc(doc(window.db,"mem_rooms",C),{flipped:[],turn:op?op.uid:uid()});flipLock=false;},1400);
  }
};
window.addEventListener("load",()=>setTimeout(build,900));
})();
