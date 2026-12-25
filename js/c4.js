(function(){
let C=null,U=null;
const R=6,COL=7;
const uid=()=>window.getPlayerId?window.getPlayerId():(window.currentUser?window.currentUser.uid:"g");
const nick=()=>window.getNick?window.getNick():"لاعب";
const fs=()=>import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
const esc=s=>(s||"").replace(/</g,"&lt;");
function build(){
  const s=document.getElementById("sec-c4");if(!s)return;
  s.innerHTML=`<div class="tool-box"><h2>🔴🟡 أربعة تربح (1v1)</h2>
  <p style="color:#9ca3af;margin-bottom:10px">صفّ 4 أقراص متتالية لتهزم خصمك!</p>
  <div id="c4-l"><button class="btn btn-red" style="width:100%;margin-bottom:10px" onclick="createC4Room()">➕ إنشاء غرفة</button>
  <div style="background:#070a12;padding:12px;border-radius:12px;display:flex;gap:8px"><input id="c4-j" placeholder="رمز الغرفة" style="margin:0"><button class="btn btn-green" onclick="joinC4Room()">دخول</button></div></div>
  <div id="c4-r" style="display:none;margin-top:12px"></div></div>`;
  if(U){try{U()}catch(e){}U=null}
}
window.createC4Room=async()=>{
  if(!window.currentUser)return alert("سجّل دخول أولاً!");
  const c=String(Math.floor(1000+Math.random()*9000)),{doc,setDoc}=await fs();
  await setDoc(doc(window.db,"c4_rooms",c),{code:c,host:uid(),phase:"lobby",board:Array(R*COL).fill(""),turn:"R",players:[{uid:uid(),name:nick(),color:"R",score:0}],lastMsg:"بانتظار اللاعبين..."});
  listen(c);
};
window.joinC4Room=async()=>{
  if(!window.currentUser)return alert("سجّل دخول أولاً!");
  const c=document.getElementById("c4-j").value.trim();if(!c)return;
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"c4_rooms",c),s=await getDoc(r);
  if(!s.exists())return alert("الغرفة غير موجودة!");
  const d=s.data();
  if(!d.players.some(p=>p.uid===uid())){
    if(d.players.length>=2)return alert("الغرفة ممتلئة!");
    await updateDoc(r,{players:[...d.players,{uid:uid(),name:nick(),color:"Y",score:0}]});
  }
  listen(c);
};
function listen(c){
  C=c;document.getElementById("c4-l").style.display="none";document.getElementById("c4-r").style.display="block";
  if(U){try{U()}catch(e){}}
  fs().then(({doc,onSnapshot})=>{U=onSnapshot(doc(window.db,"c4_rooms",c),s=>{if(s.exists())render(s.data())})});
}
function render(r){
  const rv=document.getElementById("c4-r"),host=r.host===uid(),me=r.players.find(p=>p.uid===uid()),op=r.players.find(p=>p.uid!==uid());
  if(!me){rv.innerHTML="<p>غير مسموح</p>";return;}
  if(r.phase==="lobby"){
    rv.innerHTML=`<div style="text-align:center"><p>رمز الغرفة:</p><h1 style="color:#ef4444;font-size:2.2rem">${r.code}</h1><p>اللاعبون (${r.players.length}/2): ${r.players.map(p=>esc(p.name)+" ("+(p.color==="R"?"🔴":"🟡")+")").join(" • ")}</p>${host?`<button class="btn btn-green" onclick="startC4()" ${r.players.length<2?"disabled style='opacity:.5'":""}>ابدأ 🚀</button>`:`<p style="color:#60a5fa">بانتظار المضيف...</p>`}</div>`;return;
  }
  if(r.phase==="ended"){
    rv.innerHTML=`<div style="text-align:center"><h2 style="color:#34d399">${esc(r.lastMsg)}</h2><button class="btn" onclick="location.reload()">لعبة جديدة 🔄</button></div>`;return;
  }
  const isMyTurn=r.turn===me.color;
  const scores=r.players.map(p=>`${esc(p.name)} (${p.color==="R"?"🔴":"🟡"}): ${p.score}`).join(" | ");
  let grid="";
  for(let row=0;row<R;row++){
    for(let col=0;col<COL;col++){
      const idx=row*COL+col,v=r.board[idx]||"";
      const bg=v==="R"?"#ef4444":v==="Y"?"#fbbf24":"#070a12";
      grid+=`<div onclick="${isMyTurn?"playC4("+col+")":""}" style="aspect-ratio:1;border-radius:50%;background:${bg};cursor:${isMyTurn?"pointer":"default"};box-shadow:inset 0 2px 4px rgba(0,0,0,.4)"></div>`;
    }
  }
  rv.innerHTML=`<div style="text-align:center;font-size:.85rem;color:#cbd5e1;margin-bottom:8px">${scores}</div>
    <p style="text-align:center;color:${isMyTurn?"#34d399":"#fbbf24"};font-weight:bold;margin-bottom:8px">${isMyTurn?"⚔️ دورك ("+(me.color==="R"?"🔴":"🟡")+")":"⏳ دور "+esc(op?op.name:"الخصم")}</p>
    <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;background:#1e3a8a;padding:6px;border-radius:14px;max-width:340px;margin:0 auto">${grid}</div>`;
}
window.startC4=async()=>{
  const {doc,updateDoc}=await fs();
  await updateDoc(doc(window.db,"c4_rooms",C),{phase:"playing",board:Array(R*COL).fill(""),turn:"R",lastMsg:"بدأت المعركة!"});
};
function winCheck(b,color){
  const dirs=[[1,0],[0,1],[1,1],[1,-1]];
  for(let r=0;r<R;r++)for(let c=0;c<COL;c++){
    if(b[r*COL+c]!==color)continue;
    for(const[dr,dc]of dirs){
      let cnt=1;
      for(let k=1;k<4;k++){
        const nr=r+dr*k,nc=c+dc*k;
        if(nr<0||nr>=R||nc<0||nc>=COL||b[nr*COL+nc]!==color)break;
        cnt++;
      }
      if(cnt>=4)return true;
    }
  }
  return false;
}
window.playC4=async(col)=>{
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"c4_rooms",C),s=await getDoc(r);if(!s.exists())return;
  const d=s.data(),me=d.players.find(p=>p.uid===uid());
  if(!me||d.turn!==me.color)return;
  const board=[...d.board];
  let placed=-1;
  for(let row=R-1;row>=0;row--){
    const idx=row*COL+col;
    if(!board[idx]){board[idx]=me.color;placed=idx;break;}
  }
  if(placed===-1)return;
  if(winCheck(board,me.color)){
    const players=d.players.map(p=>p.color===me.color?{...p,score:(p.score||0)+1}:p);
    await updateDoc(r,{board,players,phase:"ended",lastMsg:`🎉 فاز ${me.name}!`});return;
  }
  if(board.every(x=>x)){await updateDoc(r,{board,phase:"ended",lastMsg:"🤝 تعادل!"});return;}
  await updateDoc(r,{board,turn:me.color==="R"?"Y":"R",lastMsg:`لعب ${me.name}`});
};
window.addEventListener("load",()=>setTimeout(build,900));
})();
