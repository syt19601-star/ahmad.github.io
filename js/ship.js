(function(){
let C=null,U=null;
const N=5,SHIPS=4;
const uid=()=>window.getPlayerId?window.getPlayerId():(window.currentUser?window.currentUser.uid:"g");
const nick=()=>window.getNick?window.getNick():"لاعب";
const fs=()=>import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
const esc=s=>(s||"").replace(/</g,"&lt;");
const idxs=[...Array(N*N).keys()];
function build(){
  const s=document.getElementById("sec-ship"); if(!s)return;
  s.innerHTML=`<div class="tool-box"><h2>🚢 معركة السفن (1v1)</h2>
  <p style="color:#9ca3af;margin-bottom:10px;">اخفِ 4 سفن في شبكتك، ودمّر أسطول خصمك!</p>
  <div id="sh-l"><button class="btn" style="width:100%;margin-bottom:10px;background:#3b82f6" onclick="createShipRoom()">➕ إنشاء غرفة</button>
  <div style="background:#070a12;padding:12px;border-radius:12px;display:flex;gap:8px"><input id="sh-j" placeholder="رمز الغرفة" style="margin:0"><button class="btn btn-green" onclick="joinShipRoom()">دخول</button></div></div>
  <div id="sh-r" style="display:none;margin-top:12px"></div></div>`;
  if(U){try{U()}catch(e){}U=null}
}
window.createShipRoom=async()=>{
  if(!window.currentUser)return alert("سجّل دخول أولاً!");
  const c=String(Math.floor(1000+Math.random()*9000)),{doc,setDoc}=await fs();
  await setDoc(doc(window.db,"ship_final",c),{
    code:c,host:uid(),phase:"lobby",
    players:[{uid:uid(),name:nick(),ships:[],shots:[],ready:false}],
    turn:"",winner:"",lastMsg:"بانتظار اللاعبين..."
  });
  listen(c);
};
window.joinShipRoom=async()=>{
  if(!window.currentUser)return alert("سجّل دخول أولاً!");
  const c=document.getElementById("sh-j").value.trim();if(!c)return;
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"ship_final",c),s=await getDoc(r);
  if(!s.exists())return alert("الغرفة غير موجودة!");
  const d=s.data();
  if(!d.players.some(p=>p.uid===uid())){
    if(d.players.length>=2)return alert("الغرفة ممتلئة!");
    await updateDoc(r,{players:[...d.players,{uid:uid(),name:nick(),ships:[],shots:[],ready:false}]});
  }
  listen(c);
};
function listen(c){
  C=c;document.getElementById("sh-l").style.display="none";document.getElementById("sh-r").style.display="block";
  if(U){try{U()}catch(e){}}
  fs().then(({doc,onSnapshot})=>{U=onSnapshot(doc(window.db,"ship_final",c),s=>{if(s.exists())render(s.data())})});
}
function cellStyle(hasShip,isShot,isOwn){
  let bg="#1f2937",txt="";
  if(isOwn&&hasShip){bg="#3b82f6";txt="🚢";}
  if(isShot){bg="#dc2626";txt="🎯";}
  return `background:${bg};color:#fff;border:2px solid #1f2937;border-radius:10px;aspect-ratio:1;font-size:1.1rem;cursor:pointer;display:flex;align-items:center;justify-content:center;`;
}
function render(r){
  const rv=document.getElementById("sh-r"),me=r.players.find(p=>p.uid===uid()),enemy=r.players.find(p=>p.uid!==uid());
  if(!me){rv.innerHTML="<p>غير مسموح</p>";return;}
  if(r.phase==="lobby"){
    const host=r.host===uid();
    rv.innerHTML=`<div style="text-align:center"><p>رمز الغرفة:</p><h1 style="color:#3b82f6;font-size:2.2rem">${r.code}</h1>
    <p style="margin:8px 0">اللاعبون (${r.players.length}/2): ${r.players.map(p=>esc(p.name)).join(" • ")}</p>
    ${host?`<button class="btn btn-green" onclick="startShip()" ${r.players.length<2?"disabled style='opacity:0.5'":""}>ابدأ اللعبة 🚀</button>`:`<p style="color:#60a5fa">بانتظار المضيف...</p>`}</div>`;
    return;
  }
  if(r.phase==="ended"){
    const win=r.winner===uid();
    rv.innerHTML=`<div style="text-align:center"><h2 style="color:${win?"#34d399":"#ef4444"}">${win?"🎉 فزت!":"💔 خسرت!"}</h2>
    <p style="margin:10px 0">${esc(r.lastMsg||"")}</p><button class="btn" onclick="location.reload()">لعبة جديدة 🔄</button></div>`;
    return;
  }
  const myShips=me.ships||[],myShots=me.shots||[],myReady=me.ready;
  if(r.phase==="setup"){
    let grid="";
    for(let i=0;i<N*N;i++){
      const has=myShips.includes(i);
      grid+=`<div onclick="${myReady?"":"toggleMyShip("+i+")"}" style="${cellStyle(has,false,true)}${myReady?"opacity:0.7;":""}">${has?"🚢":""}</div>`;
    }
    rv.innerHTML=`<div style="text-align:center;margin-bottom:8px;color:#cbd5e1">${myReady?"✅ جاهز! بانتظار الخصم...":"اختر 4 سفن ("+myShips.length+"/4)"}</div>
    <div style="display:grid;grid-template-columns:repeat(${N},1fr);gap:6px;max-width:280px;margin:0 auto">${grid}</div>
    ${!myReady?`<div style="display:flex;gap:8px;justify-content:center;margin-top:10px"><button class="btn btn-purple" onclick="randomShips()">🎲 عشوائي</button><button class="btn btn-green" onclick="confirmShips()" ${myShips.length!==SHIPS?"disabled style='opacity:0.5'":""}>✅ تأكيد</button></div>`:""}`;
    return;
  }
  const isTurn=r.turn===uid();
  let enemyGrid="";
  for(let i=0;i<N*N;i++){
    const shot=myShots.includes(i);
    const _eh=shot&&((enemy&&enemy.ships)||[]).includes(i);enemyGrid+=`<div onclick="${isTurn&&!shot?"shootCell("+i+")":""}" style="background:${_eh?"#7f1d1d":(shot?"#1e40af":"#1f2937")};color:#fff;border:2px solid #1f2937;border-radius:10px;aspect-ratio:1;font-size:1.15rem;display:flex;align-items:center;justify-content:center;cursor:${isTurn&&!shot?"pointer":"default"};${isTurn&&!shot?"":"opacity:0.7"}">${_eh?"💥":(shot?"💧":"")}</div>`;
  }
  let myGrid="";
  for(let i=0;i<N*N;i++){
    const has=myShips.includes(i);
    const _es=(enemy&&enemy.shots)||[];const _eh2=_es.includes(i)&&has;myGrid+=`<div style="background:${_eh2?"#7f1d1d":(has?"#3b82f6":(_es.includes(i)?"#1e40af":"#070a12"))};color:#fff;border:2px solid #1f2937;border-radius:10px;aspect-ratio:1;font-size:1.15rem;display:flex;align-items:center;justify-content:center;">${_eh2?"💥":(has?"🚢":(_es.includes(i)?"💧":""))}</div>`;
  }
  rv.innerHTML=`<div style="text-align:center;margin-bottom:6px;font-weight:bold;color:${isTurn?"#34d399":"#fbbf24"}">${isTurn?"⚔️ دورك! اضرب على شبكة الخصم":"⏳ دور "+esc(enemy?enemy.name:"الخصم")+"..."}</div>
  <p style="text-align:center;color:#9ca3af;font-size:0.82rem;margin-bottom:4px">🎯 شبكة ${esc(enemy?enemy.name:"الخصم")}</p>
  <div style="display:grid;grid-template-columns:repeat(${N},1fr);gap:6px;max-width:280px;margin:0 auto 12px">${enemyGrid}</div>
  <p style="text-align:center;color:#9ca3af;font-size:0.82rem;margin-bottom:4px">🛡️ شبكتك</p>
  <div style="display:grid;grid-template-columns:repeat(${N},1fr);gap:6px;max-width:280px;margin:0 auto">${myGrid}</div>`;
}
window.startShip=async()=>{
  const {doc,updateDoc}=await fs();
  await updateDoc(doc(window.db,"ship_final",C),{phase:"setup",lastMsg:"وزّعوا سفنكم!"});
};
window.toggleMyShip=async(i)=>{
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"ship_final",C),s=await getDoc(r);
  if(!s.exists())return;
  const d=s.data(),me=d.players.find(p=>p.uid===uid());
  if(!me||me.ready)return;
  let ships=[...(me.ships||[])];
  if(ships.includes(i))ships=ships.filter(x=>x!==i);
  else if(ships.length<SHIPS)ships.push(i);
  const players=d.players.map(p=>p.uid===uid()?{...p,ships}:p);
  await updateDoc(r,{players});
};
window.randomShips=async()=>{
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"ship_final",C),s=await getDoc(r);
  if(!s.exists())return;
  const d=s.data(),me=d.players.find(p=>p.uid===uid());
  if(!me||me.ready)return;
  const ships=[...idxs].sort(()=>Math.random()-0.5).slice(0,SHIPS);
  const players=d.players.map(p=>p.uid===uid()?{...p,ships}:p);
  await updateDoc(r,{players});
};
window.confirmShips=async()=>{
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"ship_final",C),s=await getDoc(r);
  if(!s.exists())return;
  const d=s.data(),me=d.players.find(p=>p.uid===uid());
  if(!me||me.ships.length!==SHIPS)return alert("اختر 4 سفن أولاً!");
  let players=d.players.map(p=>p.uid===uid()?{...p,ready:true}:p);
  if(players.length===2&&players.every(p=>p.ready)){
    const starter=players[Math.floor(Math.random()*2)].uid;
    await updateDoc(r,{players,phase:"playing",turn:starter,lastMsg:"بدأت المعركة! 🔥"});
  } else await updateDoc(r,{players});
};
window.shootCell=async(i)=>{
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"ship_final",C),s=await getDoc(r);
  if(!s.exists())return;
  const d=s.data();if(d.turn!==uid())return;
  const me=d.players.find(p=>p.uid===uid()),enemy=d.players.find(p=>p.uid!==uid());
  if(!me||!enemy)return;
  if((me.shots||[]).includes(i))return;
  const newShots=[...(me.shots||[]),i];
  const hit=(enemy.ships||[]).includes(i);
  const enemyRemaining=(enemy.ships||[]).filter(x=>!newShots.includes(x));
  let players=d.players.map(p=>p.uid===uid()?{...p,shots:newShots}:p);
  if(enemyRemaining.length===0){
    await updateDoc(r,{players,phase:"ended",winner:uid(),lastMsg:hit?"🎯 إصابة قاتلة! دُمّر الأسطول!":"🎉 دُمّر أسطول الخصم!"});
    return;
  }
  await updateDoc(r,{players,turn:enemy.uid,lastMsg:hit?"💥 إصابة!":"💧 سبحت!"});
};
window.addEventListener("load",()=>setTimeout(build,900));
})();
