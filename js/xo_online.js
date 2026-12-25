(function(){
let C=null,U=null;
const uid=()=>window.getPlayerId?window.getPlayerId():(window.currentUser?window.currentUser.uid:"g");
const nick=()=>window.getNick?window.getNick():"لاعب";
const fs=()=>import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
const esc=s=>(s||"").replace(/</g,"&lt;");
function build(){
  const s=document.getElementById("sec-xo");if(!s)return;
  s.innerHTML=`<div class="tool-box"><h2>❌⭕ إكس أو المتطورة (1v1)</h2>
  <p style="color:#9ca3af;margin-bottom:10px">تحدي سريع 1 ضد 1 مع عداد انتصارات!</p>
  <div id="xoo-l"><button class="btn btn-purple" style="width:100%;margin-bottom:10px" onclick="createXoRoom()">➕ إنشاء غرفة</button>
  <div style="background:#070a12;padding:12px;border-radius:12px;display:flex;gap:8px"><input id="xoo-j" placeholder="رمز الغرفة" style="margin:0"><button class="btn btn-green" onclick="joinXoRoom()">دخول</button></div></div>
  <div id="xoo-r" style="display:none;margin-top:12px"></div></div>`;
  if(U){try{U()}catch(e){}U=null}
}
window.createXoRoom=async()=>{
  if(!window.currentUser)return alert("سجّل دخول أولاً!");
  const c=String(Math.floor(1000+Math.random()*9000)),{doc,setDoc}=await fs();
  await setDoc(doc(window.db,"xo_online",c),{code:c,host:uid(),phase:"lobby",board:Array(9).fill(""),turn:"X",players:[{uid:uid(),name:nick(),symbol:"X",score:0}],lastMsg:"بانتظار اللاعبين..."});
  listen(c);
};
window.joinXoRoom=async()=>{
  if(!window.currentUser)return alert("سجّل دخول أولاً!");
  const c=document.getElementById("xoo-j").value.trim();if(!c)return;
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"xo_online",c),s=await getDoc(r);
  if(!s.exists())return alert("الغرفة غير موجودة!");
  const d=s.data();
  if(!d.players.some(p=>p.uid===uid())){
    if(d.players.length>=2)return alert("الغرفة ممتلئة!");
    await updateDoc(r,{players:[...d.players,{uid:uid(),name:nick(),symbol:"O",score:0}]});
  }
  listen(c);
};
function listen(c){
  C=c;document.getElementById("xoo-l").style.display="none";document.getElementById("xoo-r").style.display="block";
  if(U){try{U()}catch(e){}}
  fs().then(({doc,onSnapshot})=>{U=onSnapshot(doc(window.db,"xo_online",c),s=>{if(s.exists())render(s.data())})});
}
function checkWin(b){
  const wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  for(const w of wins){const[a,b2,c]=w;if(b[a]&&b[a]===b[b2]&&b[a]===b[c])return b[a];}
  return b.every(x=>x)?"draw":"";
}
function render(r){
  const rv=document.getElementById("xoo-r"),host=r.host===uid(),me=r.players.find(p=>p.uid===uid()),op=r.players.find(p=>p.uid!==uid());
  if(!me){rv.innerHTML="<p>غير مسموح</p>";return;}
  if(r.phase==="lobby"){
    rv.innerHTML=`<div style="text-align:center"><p>رمز الغرفة:</p><h1 style="color:#8b5cf6;font-size:2.2rem">${r.code}</h1><p>اللاعبون (${r.players.length}/2): ${r.players.map(p=>esc(p.name)+" ("+p.symbol+")").join(" • ")}</p>${host?`<button class="btn btn-green" onclick="startXo()" ${r.players.length<2?"disabled style='opacity:.5'":""}>ابدأ 🚀</button>`:`<p style="color:#60a5fa">بانتظار المضيف...</p>`}</div>`;return;
  }
  if(r.phase==="ended"){
    rv.innerHTML=`<div style="text-align:center"><h2 style="color:#34d399">${esc(r.lastMsg)}</h2><button class="btn" onclick="location.reload()">لعبة جديدة 🔄</button></div>`;return;
  }
  const isMyTurn=r.turn===me.symbol;
  const scores=r.players.map(p=>`${esc(p.name)} (${p.symbol}): ${p.score}`).join(" | ");
  let grid="";
  for(let i=0;i<9;i++){
    const v=r.board[i],canClick=isMyTurn&&!v&&r.phase==="playing";
    grid+=`<div onclick="${canClick?"playXo("+i+")":""}" style="aspect-ratio:1;background:#070a12;border:2px solid #1f2937;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:2rem;font-weight:800;color:${v==="X"?"#60a5fa":"#f472b6"};cursor:${canClick?"pointer":"default"}">${v||""}</div>`;
  }
  rv.innerHTML=`<div style="text-align:center;font-size:.85rem;color:#cbd5e1;margin-bottom:8px">${scores}</div>
    <p style="text-align:center;color:${isMyTurn?"#34d399":"#fbbf24"};margin-bottom:8px;font-weight:bold">${isMyTurn?"⚔️ دورك ("+me.symbol+")":"⏳ دور "+esc(op?op.name:"الخصم")+" ("+(op?op.symbol:"?")+")"}</p>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:250px;margin:0 auto">${grid}</div>`;
}
window.startXo=async()=>{
  const {doc,updateDoc}=await fs();
  await updateDoc(doc(window.db,"xo_online",C),{phase:"playing",board:Array(9).fill(""),turn:"X",lastMsg:"بدأت اللعبة!"});
};
window.playXo=async(i)=>{
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"xo_online",C),s=await getDoc(r);if(!s.exists())return;
  const d=s.data(),me=d.players.find(p=>p.uid===uid());
  if(!me||d.turn!==me.symbol||d.board[i])return;
  const board=[...d.board];board[i]=me.symbol;
  const w=checkWin(board);
  if(w==="draw"){await updateDoc(r,{board,phase:"ended",lastMsg:"🤝 تعادل!"});return;}
  if(w){
    const players=d.players.map(p=>p.symbol===w?{...p,score:(p.score||0)+1}:p);
    await updateDoc(r,{board,players,phase:"ended",lastMsg:`🎉 فاز ${me.name} (${w})!`});return;
  }
  await updateDoc(r,{board,turn:me.symbol==="X"?"O":"X",lastMsg:`لعب ${me.name}: ${me.symbol}`});
};
window.addEventListener("load",()=>setTimeout(build,900));
})();
