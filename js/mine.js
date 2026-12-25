(function(){
let C=null,U=null;
const N=6,MINES=7;
const uid=()=>window.getPlayerId?window.getPlayerId():(window.currentUser?window.currentUser.uid:"g");
const nick=()=>window.getNick?window.getNick():"لاعب";
const fs=()=>import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
const esc=s=>(s||"").replace(/</g,"&lt;");
function neighbors(i){
  const r=Math.floor(i/N),c=i%N,out=[];
  for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){
    if(!dr&&!dc)continue;
    const nr=r+dr,nc=c+dc;
    if(nr>=0&&nr<N&&nc>=0&&nc<N)out.push(nr*N+nc);
  }
  return out;
}
function build(){
  const s=document.getElementById("sec-mine");if(!s)return;
  s.innerHTML=`<div class="tool-box"><h2>💣 كاسحة الألغام (1v1)</h2>
  <p style="color:#9ca3af;margin-bottom:10px">افتح المربعات الآمنة (+1) واحذر من الألغام (-3)!</p>
  <div id="mn-l"><button class="btn btn-orange" style="width:100%;margin-bottom:10px" onclick="createMineRoom()">➕ إنشاء غرفة</button>
  <div style="background:#070a12;padding:12px;border-radius:12px;display:flex;gap:8px"><input id="mn-j" placeholder="رمز الغرفة" style="margin:0"><button class="btn btn-green" onclick="joinMineRoom()">دخول</button></div></div>
  <div id="mn-r" style="display:none;margin-top:12px"></div></div>`;
  if(U){try{U()}catch(e){}U=null}
}
window.createMineRoom=async()=>{
  if(!window.currentUser)return alert("سجّل دخول أولاً!");
  const c=String(Math.floor(1000+Math.random()*9000)),{doc,setDoc}=await fs();
  await setDoc(doc(window.db,"mine_rooms",c),{code:c,host:uid(),phase:"lobby",mines:[],opened:[],turn:"",players:[{uid:uid(),name:nick(),score:0}],lastMsg:"بانتظار اللاعبين..."});
  listen(c);
};
window.joinMineRoom=async()=>{
  if(!window.currentUser)return alert("سجّل دخول أولاً!");
  const c=document.getElementById("mn-j").value.trim();if(!c)return;
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"mine_rooms",c),s=await getDoc(r);
  if(!s.exists())return alert("الغرفة غير موجودة!");
  const d=s.data();
  if(!d.players.some(p=>p.uid===uid())){
    if(d.players.length>=2)return alert("الغرفة ممتلئة!");
    await updateDoc(r,{players:[...d.players,{uid:uid(),name:nick(),score:0}]});
  }
  listen(c);
};
function listen(c){
  C=c;document.getElementById("mn-l").style.display="none";document.getElementById("mn-r").style.display="block";
  if(U){try{U()}catch(e){}}
  fs().then(({doc,onSnapshot})=>{U=onSnapshot(doc(window.db,"mine_rooms",c),s=>{if(s.exists())render(s.data())})});
}
function render(r){
  const rv=document.getElementById("mn-r"),host=r.host===uid(),me=r.players.find(p=>p.uid===uid()),op=r.players.find(p=>p.uid!==uid());
  if(!me){rv.innerHTML="<p>غير مسموح</p>";return;}
  if(r.phase==="lobby"){
    rv.innerHTML=`<div style="text-align:center"><p>رمز الغرفة:</p><h1 style="color:#f59e0b;font-size:2.2rem">${r.code}</h1><p>اللاعبون (${r.players.length}/2): ${r.players.map(p=>esc(p.name)).join(" • ")}</p>${host?`<button class="btn btn-green" onclick="startMine()" ${r.players.length<2?"disabled style='opacity:.5'":""}>ابدأ 🚀</button>`:`<p style="color:#60a5fa">بانتظار المضيف...</p>`}</div>`;return;
  }
  if(r.phase==="ended"){
    rv.innerHTML=`<div style="text-align:center"><h2 style="color:#34d399">${esc(r.lastMsg)}</h2><p style="margin:10px 0">${r.players.map(p=>`${esc(p.name)}: ${p.score}`).join(" | ")}</p><button class="btn" onclick="location.reload()">لعبة جديدة 🔄</button></div>`;return;
  }
  const isMyTurn=r.turn===uid();
  const scores=r.players.map(p=>`${esc(p.name)}: ${p.score}`).join(" | ");
  const mines=r.mines||[],opened=r.opened||[];
  let grid="";
  for(let i=0;i<N*N;i++){
    const isOpen=opened.includes(i),isMine=mines.includes(i);
    let bg="#1f2937",txt="",col="#fff";
    if(isOpen){
      if(isMine){bg="#7f1d1d";txt="💥";}
      else{
        const cnt=neighbors(i).filter(j=>mines.includes(j)).length;
        bg="#064e3b";txt=cnt>0?String(cnt):"";col=cnt>0?"#fbbf24":"#34d399";
      }
    }
    const canClick=isMyTurn&&!isOpen;
    grid+=`<div onclick="${canClick?"openMine("+i+")":""}" style="aspect-ratio:1;border-radius:10px;background:${bg};display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1.1rem;color:${col};cursor:${canClick?"pointer":"default"};border:2px solid ${isOpen?"#0f172a":"#374151"}">${isOpen?txt:"?"}</div>`;
  }
  const openedSafe=opened.filter(i=>!mines.includes(i)).length;
  const totalSafe=N*N-MINES;
  rv.innerHTML=`<div style="text-align:center;font-size:.85rem;color:#cbd5e1;margin-bottom:6px">${scores}</div>
    <p style="text-align:center;color:${isMyTurn?"#34d399":"#fbbf24"};font-weight:bold;margin-bottom:6px">${isMyTurn?"⚔️ دورك!":"⏳ دور "+esc(op?op.name:"الخصم")}</p>
    <p style="text-align:center;color:#9ca3af;font-size:.78rem;margin-bottom:8px">📊 آمن مفتوح: ${openedSafe}/${totalSafe} • 💣 ألغام: ${MINES}</p>
    <div style="display:grid;grid-template-columns:repeat(${N},1fr);gap:6px;max-width:320px;margin:0 auto">${grid}</div>`;
}
window.startMine=async()=>{
  const mines=[...Array(N*N).keys()].sort(()=>Math.random()-0.5).slice(0,MINES);
  const {doc,getDoc,updateDoc}=await fs();
  const s=await getDoc(doc(window.db,"mine_rooms",C)),d=s.data();
  const starter=d.players[Math.floor(Math.random()*d.players.length)].uid;
  await updateDoc(doc(window.db,"mine_rooms",C),{mines,opened:[],turn:starter,phase:"playing",lastMsg:"احذروا الألغام! 💣"});
};
window.openMine=async(i)=>{
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"mine_rooms",C),s=await getDoc(r);if(!s.exists())return;
  const d=s.data();if(d.turn!==uid()||d.phase!=="playing")return;
  if((d.opened||[]).includes(i))return;
  const me=d.players.find(p=>p.uid===uid()),op=d.players.find(p=>p.uid!==uid());
  const isMine=(d.mines||[]).includes(i);
  const opened=[...(d.opened||[]),i];
  const players=d.players.map(p=>p.uid===uid()?{...p,score:(p.score||0)+(isMine?-3:1)}:p);
  const newMe=players.find(p=>p.uid===uid());
  const totalSafe=N*N-MINES;
  const safeOpened=opened.filter(x=>!(d.mines||[]).includes(x)).length;
  if(safeOpened>=totalSafe){
    const winner=[...players].sort((a,b)=>(b.score||0)-(a.score||0))[0];
    const tie=players[0].score===players[1].score;
    await updateDoc(r,{opened,players,phase:"ended",lastMsg:tie?"🤝 تعادل!":`🏆 فاز ${winner.name}!`});return;
  }
  await updateDoc(r,{opened,players,turn:op?op.uid:uid(),lastMsg:isMine?`💥 ${me.name} فتح لغماً (-3)`:`✅ ${me.name} فتح مربعاً آمناً (+1)`});
};
window.addEventListener("load",()=>setTimeout(build,900));
})();
