(function(){
let C=null,U=null;
const uid=()=>window.getPlayerId?window.getPlayerId():(window.currentUser?window.currentUser.uid:"g");
const nick=()=>window.getNick?window.getNick():"لاعب";
const fs=()=>import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
const esc=s=>(s||"").replace(/</g,"&lt;");
function build(){
  const s=document.getElementById("sec-rps");if(!s)return;
  s.innerHTML=`<div class="tool-box"><h2>✂️ حجر ورقة مقص (1v1)</h2>
  <p style="color:#9ca3af;margin-bottom:10px">اختر حركتك بالسر، وأول من يجمع 3 نقاط يفوز!</p>
  <div id="rps-l"><button class="btn" style="width:100%;margin-bottom:10px;background:#3b82f6" onclick="createRpsRoom()">➕ إنشاء غرفة</button>
  <div style="background:#070a12;padding:12px;border-radius:12px;display:flex;gap:8px"><input id="rps-j" placeholder="رمز الغرفة" style="margin:0"><button class="btn btn-green" onclick="joinRpsRoom()">دخول</button></div></div>
  <div id="rps-r" style="display:none;margin-top:12px"></div></div>`;
  if(U){try{U()}catch(e){}U=null}
}
window.createRpsRoom=async()=>{
  if(!window.currentUser)return alert("سجّل دخول أولاً!");
  const c=String(Math.floor(1000+Math.random()*9000)),{doc,setDoc}=await fs();
  await setDoc(doc(window.db,"rps_rooms",c),{code:c,host:uid(),phase:"lobby",players:[{uid:uid(),name:nick(),choice:"",score:0}],lastMsg:"بانتظار اللاعبين..."});
  listen(c);
};
window.joinRpsRoom=async()=>{
  if(!window.currentUser)return alert("سجّل دخول أولاً!");
  const c=document.getElementById("rps-j").value.trim();if(!c)return;
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"rps_rooms",c),s=await getDoc(r);
  if(!s.exists())return alert("الغرفة غير موجودة!");
  const d=s.data();if(!d.players.some(p=>p.uid===uid()))await updateDoc(r,{players:[...d.players,{uid:uid(),name:nick(),choice:"",score:0}]});
  listen(c);
};
function listen(c){
  C=c;document.getElementById("rps-l").style.display="none";document.getElementById("rps-r").style.display="block";
  if(U){try{U()}catch(e){}}
  fs().then(({doc,onSnapshot})=>{U=onSnapshot(doc(window.db,"rps_rooms",c),s=>{if(s.exists())render(s.data())})});
}
const M={rock:"🪨 حجر",paper:"📄 ورقة",scissors:"✂️ مقص"};
function winner(a,b){if(a===b)return 0;if((a==="rock"&&b==="scissors")||(a==="paper"&&b==="rock")||(a==="scissors"&&b==="paper"))return 1;return 2;}
function render(r){
  const rv=document.getElementById("rps-r"),host=r.host===uid(),me=r.players.find(p=>p.uid===uid()),op=r.players.find(p=>p.uid!==uid());
  if(r.phase==="lobby"){
    rv.innerHTML=`<div style="text-align:center"><p>رمز الغرفة:</p><h1 style="color:#8b5cf6;font-size:2.2rem">${r.code}</h1><p>اللاعبون (${r.players.length}/2): ${r.players.map(p=>esc(p.name)).join(" • ")}</p>${host?`<button class="btn btn-green" onclick="startRps()" ${r.players.length<2?"disabled style='opacity:.5'":""}>ابدأ 🚀</button>`:`<p style="color:#60a5fa">بانتظار المضيف...</p>`}</div>`;return;
  }
  if(r.phase==="ended"){
    rv.innerHTML=`<div style="text-align:center"><h2 style="color:#34d399">${esc(r.lastMsg)}</h2><p style="margin:10px 0">${r.players.map(p=>`${esc(p.name)}: ${p.score}`).join(" | ")}</p><button class="btn" onclick="location.reload()">لعبة جديدة 🔄</button></div>`;return;
  }
  const myC=me.choice||"",opC=op?(op.choice||""):"";
  const chosen=!!myC;
  const buttons=chosen?`<p style="color:#34d399;text-align:center">✓ اخترت: ${M[myC]} (بانتظار الخصم...)</p>`:`
    <div style="display:flex;gap:8px;justify-content:center;margin:10px 0">
      <button class="btn btn-purple" onclick="pickRps('rock')">🪨</button>
      <button class="btn btn-purple" onclick="pickRps('paper')">📄</button>
      <button class="btn btn-purple" onclick="pickRps('scissors')">✂️</button>
    </div>`;
  rv.innerHTML=`<div style="text-align:center;margin-bottom:8px;font-size:.85rem;color:#cbd5e1">${esc(me.name)}: ${me.score} | ${op?esc(op.name):"الخصم"}: ${op?op.score:0}</div>
    <p style="text-align:center;color:#fbbf24">${esc(r.lastMsg)}</p>${buttons}`;
}
window.startRps=async()=>{
  const {doc,updateDoc}=await fs();
  await updateDoc(doc(window.db,"rps_rooms",C),{phase:"playing",lastMsg:"اختر حركتك بالسر! 🤫"});
};
window.pickRps=async(ch)=>{
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"rps_rooms",C),s=await getDoc(r);if(!s.exists())return;
  let d=s.data();if(d.phase!=="playing")return;
  let players=d.players.map(p=>p.uid===uid()?{...p,choice:ch}:p);
  if(players.length===2&&players.every(p=>p.choice)){
    const [p1,p2]=players;const w=winner(p1.choice,p2.choice);
    let msg=`${p1.name} (${M[p1.choice]}) ضد ${p2.name} (${M[p2.choice]}) — `;
    if(w===0)msg+="تعادل! 🤝";
    else{
      const win=w===1?p1:p2;win.score=(win.score||0)+1;
      msg+=`فاز ${win.name}! 🎉`;
      if(win.score>=3){await updateDoc(r,{players,phase:"ended",lastMsg:`🏆 فاز ${win.name} بالمباراة!`});return;}
    }
    players=players.map(p=>({...p,choice:""}));
    await updateDoc(r,{players,lastMsg:msg});
  } else await updateDoc(r,{players,lastMsg:"بانتظار اختيار الخصم..."});
};
window.addEventListener("load",()=>setTimeout(build,900));
})();
