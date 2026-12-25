(function(){
let C=null,U=null;
const uid=()=>window.getPlayerId?window.getPlayerId():(window.currentUser?window.currentUser.uid:"g");
const nick=()=>window.getNick?window.getNick():"لاعب";
const fs=()=>import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
const esc=s=>(s||"").replace(/</g,"&lt;");
function calcHints(secret,guess){
  let bulls=0,cows=0;
  const s=secret.split(""),g=guess.split("");
  const sU=[false,false,false,false],gU=[false,false,false,false];
  for(let i=0;i<4;i++)if(g[i]===s[i]){bulls++;sU[i]=true;gU[i]=true;}
  for(let i=0;i<4;i++){if(gU[i])continue;for(let j=0;j<4;j++){if(sU[j])continue;if(g[i]===s[j]){cows++;sU[j]=true;break;}}}
  return{bulls,cows};
}
function build(){
  const s=document.getElementById("sec-code");if(!s)return;
  s.innerHTML=`<div class="tool-box"><h2>🎯 كاسر الشيفرة (1v1)</h2>
  <p style="color:#9ca3af;margin-bottom:10px">ضع رقماً سرياً من 4 خانات، وخمّن رقم خصمك قبل ما يخمّن رقمك!</p>
  <div id="cd-l"><button class="btn btn-green" style="width:100%;margin-bottom:10px" onclick="createCodeRoom()">➕ إنشاء غرفة</button>
  <div style="background:#070a12;padding:12px;border-radius:12px;display:flex;gap:8px"><input id="cd-j" placeholder="رمز الغرفة" style="margin:0"><button class="btn" onclick="joinCodeRoom()">دخول</button></div></div>
  <div id="cd-r" style="display:none;margin-top:12px"></div></div>`;
  if(U){try{U()}catch(e){}U=null}
}
window.createCodeRoom=async()=>{
  if(!window.currentUser)return alert("سجّل دخول أولاً!");
  const c=String(Math.floor(1000+Math.random()*9000)),{doc,setDoc}=await fs();
  await setDoc(doc(window.db,"code_rooms",c),{code:c,host:uid(),phase:"lobby",players:[{uid:uid(),name:nick(),secret:"",ready:false,attempts:[]}],turn:"",lastMsg:"بانتظار اللاعبين..."});
  listen(c);
};
window.joinCodeRoom=async()=>{
  if(!window.currentUser)return alert("سجّل دخول أولاً!");
  const c=document.getElementById("cd-j").value.trim();if(!c)return;
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"code_rooms",c),s=await getDoc(r);
  if(!s.exists())return alert("الغرفة غير موجودة!");
  const d=s.data();
  if(!d.players.some(p=>p.uid===uid())){
    if(d.players.length>=2)return alert("الغرفة ممتلئة!");
    await updateDoc(r,{players:[...d.players,{uid:uid(),name:nick(),secret:"",ready:false,attempts:[]}]});
  }
  listen(c);
};
function listen(c){
  C=c;document.getElementById("cd-l").style.display="none";document.getElementById("cd-r").style.display="block";
  if(U){try{U()}catch(e){}}
  fs().then(({doc,onSnapshot})=>{U=onSnapshot(doc(window.db,"code_rooms",c),s=>{if(s.exists())render(s.data())})});
}
function render(r){
  const rv=document.getElementById("cd-r"),host=r.host===uid(),me=r.players.find(p=>p.uid===uid()),op=r.players.find(p=>p.uid!==uid());
  if(!me){rv.innerHTML="<p>غير مسموح</p>";return;}
  if(r.phase==="lobby"){
    rv.innerHTML=`<div style="text-align:center"><p>رمز الغرفة:</p><h1 style="color:#10b981;font-size:2.2rem">${r.code}</h1><p>اللاعبون (${r.players.length}/2): ${r.players.map(p=>esc(p.name)).join(" • ")}</p>${host?`<button class="btn btn-green" onclick="startCode()" ${r.players.length<2?"disabled style='opacity:.5'":""}>ابدأ 🚀</button>`:`<p style="color:#60a5fa">بانتظار المضيف...</p>`}</div>`;return;
  }
  if(r.phase==="setup"){
    rv.innerHTML=`<div style="text-align:center;margin-bottom:8px;color:#cbd5e1">${me.ready?"✅ جاهز! بانتظار الخصم...":"🔐 اكتب رقمك السري (4 خانات):"}</div>${!me.ready?`<input id="cd-secret" type="text" inputmode="numeric" maxlength="4" placeholder="1234" style="text-align:center;font-size:1.5rem;letter-spacing:8px;direction:ltr"><button class="btn btn-green" style="width:100%" onclick="confirmSecret()">تأكيد الرقم السري 🔒</button>`:""}`;return;
  }
  if(r.phase==="ended"){rv.innerHTML=`<div style="text-align:center"><h2 style="color:#34d399">${esc(r.lastMsg)}</h2><button class="btn" onclick="location.reload()">لعبة جديدة 🔄</button></div>`;return;}
  const isMyTurn=r.turn===uid(),atts=me.attempts||[];
  const attsHtml=atts.length?atts.slice().reverse().map(a=>`<div style="background:#1f2937;padding:8px;border-radius:8px;margin-bottom:4px;display:flex;justify-content:space-between;font-family:monospace;direction:ltr"><strong>${a.guess}</strong><span>${a.bulls===4?"🎉 صحيح!":`🎯 ${a.bulls} | 🔄 ${a.cows}`}</span></div>`).join(""):`<p style="color:#9ca3af;font-size:.82rem;text-align:center">لا محاولات بعد</p>`;
  rv.innerHTML=`<p style="text-align:center;color:#9ca3af;font-size:.8rem;margin-bottom:6px">🔒 رقمك السري: <b style="color:#fbbf24">${esc(me.secret)}</b></p><p style="text-align:center;color:${isMyTurn?"#34d399":"#fbbf24"};font-weight:bold;margin-bottom:10px">${isMyTurn?"⚔️ دورك! خمّن رقم "+esc(op?op.name:"الخصم"):"⏳ دور "+esc(op?op.name:"الخصم")}</p>${isMyTurn?`<div style="display:flex;gap:8px;margin-bottom:12px"><input id="cd-guess" type="text" inputmode="numeric" maxlength="4" placeholder="1234" style="text-align:center;font-size:1.3rem;letter-spacing:6px;direction:ltr;margin:0"><button class="btn btn-green" onclick="submitGuess()">خمّن 🎯</button></div>`:""}<h4 style="margin-bottom:8px">📋 محاولاتك:</h4><div style="max-height:220px;overflow-y:auto">${attsHtml}</div><p style="font-size:.75rem;color:#9ca3af;text-align:center;margin-top:10px">🎯 صحيح بالمكان | 🔄 صحيح بمكان آخر</p>`;
}
window.startCode=async()=>{const {doc,updateDoc}=await fs();await updateDoc(doc(window.db,"code_rooms",C),{phase:"setup",lastMsg:"ضعوا أرقامكم السرية!"});};
window.confirmSecret=async()=>{
  const inp=document.getElementById("cd-secret"),v=inp?inp.value.trim():"";
  if(!/^\d{4}$/.test(v))return alert("اكتب 4 أرقام فقط!");
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"code_rooms",C),s=await getDoc(r);if(!s.exists())return;
  const d=s.data(),players=d.players.map(p=>p.uid===uid()?{...p,secret:v,ready:true}:p);
  if(players.length===2&&players.every(p=>p.ready)){
    const starter=players[Math.floor(Math.random()*2)].uid;
    await updateDoc(r,{players,phase:"playing",turn:starter,lastMsg:"بدأت المعركة! 🎯"});
  } else await updateDoc(r,{players,lastMsg:"بانتظار الخصم لوضع رقمه..."});
};
window.submitGuess=async()=>{
  const inp=document.getElementById("cd-guess"),g=inp?inp.value.trim():"";
  if(!/^\d{4}$/.test(g))return alert("اكتب 4 أرقام فقط!");
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"code_rooms",C),s=await getDoc(r);if(!s.exists())return;
  const d=s.data();if(d.turn!==uid())return;
  const me=d.players.find(p=>p.uid===uid()),op=d.players.find(p=>p.uid!==uid());if(!me||!op)return;
  const {bulls,cows}=calcHints(op.secret,g);
  const newAttempts=[...(me.attempts||[]),{guess:g,bulls,cows}];
  const players=d.players.map(p=>p.uid===uid()?{...p,attempts:newAttempts}:p);
  if(bulls===4){await updateDoc(r,{players,phase:"ended",lastMsg:`🎉 ${me.name} كسر الشيفرة!`});return;}
  await updateDoc(r,{players,turn:op.uid,lastMsg:`${me.name} خمّن: ${g}`});
};
window.addEventListener("load",()=>setTimeout(build,900));
})();
