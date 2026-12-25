(function(){
const REQS=["اكتب كلمة تبدأ بحرف (م)","اكتب اسم فاكهة","اكتب اسم حيوان","اكتب اسم دولة","اكتب اسم أكلة","اكتب مهنة","اكتب لون","اكتب اسم لاعب أو فريق"];
let C=null,U=null,T=null;
const uid=()=>window.getPlayerId?window.getPlayerId():(window.currentUser?window.currentUser.uid:"g");
const nick=()=>window.getNick?window.getNick():"لاعب";
const fs=()=>import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
const esc=s=>(s||"").replace(/</g,"&lt;");
function build(){
  const s=document.getElementById("sec-bomb"); if(!s)return;
  s.innerHTML=`<div class="tool-box"><h2>💣 القنبلة الموقوتة</h2>
  <p style="color:#9ca3af;margin-bottom:10px;">اكتب كلمة صحيحة قبل ما تنفجر بيدك!</p>
  <div id="bm-l"><button class="btn btn-red" style="width:100%;margin-bottom:10px" onclick="createBombRoom()">➕ إنشاء غرفة</button>
  <div style="background:#070a12;padding:12px;border-radius:12px;display:flex;gap:8px"><input id="bm-j" placeholder="رمز الغرفة" style="margin:0"><button class="btn btn-green" onclick="joinBombRoom()">دخول</button></div></div>
  <div id="bm-r" style="display:none;margin-top:12px"></div></div>`;
  if(U){try{U()}catch(e){}U=null}
}
window.createBombRoom=async()=>{
  if(!window.currentUser)return alert("سجّل دخول أولاً!");
  const c=String(Math.floor(1000+Math.random()*9000)),{doc,setDoc}=await fs();
  await setDoc(doc(window.db,"bomb_v1",c),{code:c,host:uid(),phase:"lobby",players:[{uid:uid(),name:nick(),hearts:3}],holder:"",req:"",turnStart:0,duration:14000,lastMsg:"بانتظار اللاعبين..."});
  listen(c);
};
window.joinBombRoom=async()=>{
  if(!window.currentUser)return alert("سجّل دخول أولاً!");
  const c=document.getElementById("bm-j").value.trim();if(!c)return;
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"bomb_v1",c),s=await getDoc(r);
  if(!s.exists())return alert("الغرفة غير موجودة!");
  const d=s.data();if(!d.players.some(p=>p.uid===uid()))await updateDoc(r,{players:[...d.players,{uid:uid(),name:nick(),hearts:3}]});
  listen(c);
};
function listen(c){
  C=c;document.getElementById("bm-l").style.display="none";document.getElementById("bm-r").style.display="block";
  if(U){try{U()}catch(e){}}
  fs().then(({doc,onSnapshot})=>{U=onSnapshot(doc(window.db,"bomb_v1",c),s=>{if(s.exists())render(s.data())})});
}
function render(r){
  const rv=document.getElementById("bm-r"),host=r.host===uid(),me=r.players.find(p=>p.uid===uid());
  if(r.phase==="lobby"){
    rv.innerHTML=`<div style="text-align:center"><p>رمز الغرفة:</p><h1 style="color:#ef4444;font-size:2.2rem">${r.code}</h1><p>اللاعبون (${r.players.length}): ${r.players.map(p=>esc(p.name)).join(" • ")}</p>${host?`<button class="btn btn-green" onclick="startBomb()">ابدأ اللعبة 🚀</button>`:`<p style="color:#60a5fa">بانتظار المضيف...</p>`}</div>`;return;
  }
  if(r.phase==="ended"){
    rv.innerHTML=`<div style="text-align:center"><h2 style="color:#34d399">${esc(r.lastMsg)}</h2><button class="btn" onclick="location.reload()">خروج</button></div>`;return;
  }
  const isHolder=r.holder===uid();
  const secLeft=Math.max(0,Math.ceil((r.turnStart+r.duration-Date.now())/1000));
  const alive=r.players.filter(p=>p.hearts>0);
  rv.innerHTML=`<div style="background:${isHolder?"#450a0a":"#070a12"};padding:14px;border-radius:14px;text-align:center;border:1px solid #1f2937">
    <p style="color:#9ca3af;font-size:0.85rem">${esc(r.lastMsg)}</p>
    <h3 style="color:#fbbf24;margin:10px 0">${isHolder?"💣 القنبلة بيدك!":"⏳ بانتظار صاحب القنبلة..."}</h3>
    <h2 style="color:#fff;font-size:1.15rem">${esc(r.req)}</h2>
    <p style="font-size:1.6rem;color:#ef4444;font-weight:900;margin:8px 0" id="bm-timer">${secLeft}s</p>
    ${isHolder?`<div style="display:flex;gap:6px;margin-top:8px"><input id="bm-w" placeholder="اكتب كلمتك بسرعة..." style="margin:0" onkeypress="if(event.key==='Enter')passBomb()"><button class="btn btn-green" onclick="passBomb()">تمرير 💨</button></div>`:""}
    <div style="margin-top:12px;font-size:0.85rem;color:#cbd5e1">❤️ القلوب: ${alive.map(p=>`${esc(p.name)}(${p.hearts})`).join(" | ")}</div>
  </div>`;
  clearInterval(T);
  if(r.phase==="playing"){
    T=setInterval(()=>{
      const el=document.getElementById("bm-timer");
      const left=Math.max(0,Math.ceil((r.turnStart+r.duration-Date.now())/1000));
      if(el)el.innerText=left+"s";
      if(Date.now()>r.turnStart+r.duration+300)explode(r.turnStart);
    },500);
  }
}
window.startBomb=async()=>{
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"bomb_v1",C),d=(await getDoc(r)).data();
  if(d.players.length<2)return alert("تحتاج لاعبين اثنين على الأقل!");
  const req=REQS[Math.floor(Math.random()*REQS.length)];
  const holder=d.players[Math.floor(Math.random()*d.players.length)].uid;
  await updateDoc(r,{phase:"playing",holder,req,turnStart:Date.now(),lastMsg:"انطلق المؤقت! 💣"});
};
window.passBomb=async()=>{
  const inp=document.getElementById("bm-w"),w=inp?inp.value.trim():"";
  if(!w)return alert("اكتب كلمة أولاً!");
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"bomb_v1",C),d=(await getDoc(r)).data();
  if(d.holder!==uid())return;
  const alive=d.players.filter(p=>p.hearts>0);
  const idx=alive.findIndex(p=>p.uid===uid());
  const next=alive[(idx+1)%alive.length];
  const req=REQS[Math.floor(Math.random()*REQS.length)];
  await updateDoc(r,{holder:next.uid,req,turnStart:Date.now(),lastMsg:`${nick()} مرّر القنبلة (${w}) 💨`});
  if(inp)inp.value="";
};
async function explode(ts){
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"bomb_v1",C),d=(await getDoc(r)).data();
  if(d.phase!=="playing"||d.turnStart!==ts)return;
  const players=d.players.map(p=>({...p}));
  const victim=players.find(p=>p.uid===d.holder);
  if(victim)victim.hearts=Math.max(0,(victim.hearts||1)-1);
  const alive=players.filter(p=>p.hearts>0);
  const vName=victim?victim.name:"لاعب";
  if(alive.length<=1){
    const winner=alive[0]?alive[0].name:"لا أحد";
    await updateDoc(r,{players,phase:"ended",lastMsg:`💥 انفجرت القنبلة بـ ${vName}! الفائز: ${winner} 🏆`});
    return;
  }
  const next=alive[Math.floor(Math.random()*alive.length)];
  const req=REQS[Math.floor(Math.random()*REQS.length)];
  await updateDoc(r,{players,holder:next.uid,req,turnStart:Date.now(),lastMsg:`💥 انفجرت بـ ${vName}! انتقلت لـ ${next.name}`});
}
window.addEventListener("load",()=>setTimeout(build,900));
})();
