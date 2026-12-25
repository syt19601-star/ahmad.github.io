(function(){
const W=["تفاحة","شمس","قمر","بيت","سيارة","شجرة","بحر","جبل","كتاب","قلم","مفتاح","هاتف","قطة","كلب","طائرة","سمكة","زهرة","نجمة","قوس قزح","سحابة","بيتزا","قهوة","ساعة","نظارة","حذاء","كرسي","باب","نافذة","مدرسة","ملعب"];
let C=null,U=null,localPts=null,drawColor="#000000",drawWidth=4,isDrawer=false,curRoom=null;
const uid=()=>window.getPlayerId?window.getPlayerId():(window.currentUser?window.currentUser.uid:"g");
const nick=()=>window.getNick?window.getNick():"لاعب";
const fs=()=>import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
const esc=s=>(s||"").replace(/</g,"&lt;");
function build(){
  const s=document.getElementById("sec-draw"); if(!s)return;
  s.innerHTML=`<div class="tool-box"><h2>🎨 ارسم وخمّن أونلاين</h2>
  <p style="color:#9ca3af;margin-bottom:10px;">ارسم الكلمة بإصبعك وخلي أصحابك يخمنوها!</p>
  <div id="dr-l"><button class="btn btn-pink" style="width:100%;margin-bottom:10px" onclick="createDrawRoom()">➕ إنشاء غرفة رسم</button>
  <div style="background:#070a12;padding:12px;border-radius:12px;display:flex;gap:8px"><input id="dr-j" placeholder="رمز الغرفة" style="margin:0"><button class="btn btn-green" onclick="joinDrawRoom()">دخول</button></div></div>
  <div id="dr-r" style="display:none;margin-top:12px"></div></div>`;
  if(U){try{U()}catch(e){}U=null}
}
window.createDrawRoom=async()=>{
  if(!window.currentUser)return alert("سجّل دخول أولاً!");
  const c=String(Math.floor(1000+Math.random()*9000)),{doc,setDoc}=await fs();
  await setDoc(doc(window.db,"draw_v1",c),{code:c,host:uid(),phase:"lobby",players:[{uid:uid(),name:nick(),score:0}],drawer:"",word:"",strokes:[],messages:[]});
  listen(c);
};
window.joinDrawRoom=async()=>{
  if(!window.currentUser)return alert("سجّل دخول أولاً!");
  const c=document.getElementById("dr-j").value.trim();if(!c)return;
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"draw_v1",c),s=await getDoc(r);
  if(!s.exists())return alert("الغرفة غير موجودة!");
  const d=s.data();if(!d.players.some(p=>p.uid===uid()))await updateDoc(r,{players:[...d.players,{uid:uid(),name:nick(),score:0}]});
  listen(c);
};
function listen(c){
  C=c;document.getElementById("dr-l").style.display="none";document.getElementById("dr-r").style.display="block";
  if(U){try{U()}catch(e){}}
  fs().then(({doc,onSnapshot})=>{U=onSnapshot(doc(window.db,"draw_v1",c),s=>{if(s.exists())render(s.data())})});
}
function drawAll(ctx,strokes,local){
  ctx.fillStyle="#ffffff";ctx.fillRect(0,0,300,300);
  (strokes||[]).forEach(st=>{
    ctx.strokeStyle=st.c||"#000";ctx.lineWidth=st.w||4;ctx.lineCap="round";ctx.lineJoin="round";
    const p=st.p||[];if(p.length<2)return;
    ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);
    for(let i=1;i<p.length;i++)ctx.lineTo(p[i][0],p[i][1]);
    ctx.stroke();
  });
  if(local&&local.length>1){
    ctx.strokeStyle=drawColor;ctx.lineWidth=drawWidth;ctx.lineCap="round";ctx.lineJoin="round";
    ctx.beginPath();ctx.moveTo(local[0][0],local[0][1]);
    for(let i=1;i<local.length;i++)ctx.lineTo(local[i][0],local[i][1]);
    ctx.stroke();
  }
}
function attachCanvas(cv,canDraw){
  if(!canDraw)return;
  const pos=(e)=>{
    const rect=cv.getBoundingClientRect();
    const cx=e.clientX!==undefined?e.clientX:(e.touches&&e.touches[0].clientX)||0;
    const cy=e.clientY!==undefined?e.clientY:(e.touches&&e.touches[0].clientY)||0;
    return [Math.round((cx-rect.left)*300/rect.width),Math.round((cy-rect.top)*300/rect.height)];
  };
  const start=(e)=>{e.preventDefault();localPts=[pos(e)];drawAll(cv.getContext("2d"),curRoom.strokes,localPts);};
  const move=(e)=>{
    if(!localPts)return;e.preventDefault();
    const p=pos(e),l=localPts[localPts.length-1];
    if(Math.abs(l[0]-p[0])<2&&Math.abs(l[1]-p[1])<2)return;
    localPts.push(p);drawAll(cv.getContext("2d"),curRoom.strokes,localPts);
  };
  const end=async()=>{
    if(!localPts||localPts.length<2){localPts=null;return;}
    const st={c:drawColor,w:drawWidth,p:localPts};localPts=null;
    const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"draw_v1",C),s=await getDoc(r);
    if(s.exists()){const d=s.data();await updateDoc(r,{strokes:[...(d.strokes||[]),st]});}
  };
  cv.onpointerdown=start;cv.onpointermove=move;cv.onpointerup=end;cv.onpointerleave=end;
  cv.ontouchstart=start;cv.ontouchmove=move;cv.ontouchend=end;
}
window.setDrawColor=(c)=>{drawColor=c;};
window.clearCanvas=async()=>{const {doc,updateDoc}=await fs();await updateDoc(doc(window.db,"draw_v1",C),{strokes:[]});};
function drawAll(ctx,strokes,local){
  ctx.fillStyle="#ffffff";ctx.fillRect(0,0,300,300);
  (strokes||[]).forEach(st=>{
    ctx.strokeStyle=st.c||"#000";ctx.lineWidth=st.w||4;ctx.lineCap="round";ctx.lineJoin="round";
    const p=st.p||[];if(p.length<2)return;
    ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);
    for(let i=1;i<p.length;i++)ctx.lineTo(p[i][0],p[i][1]);
    ctx.stroke();
  });
  if(local&&local.length>1){
    ctx.strokeStyle=drawColor;ctx.lineWidth=drawWidth;ctx.lineCap="round";ctx.lineJoin="round";
    ctx.beginPath();ctx.moveTo(local[0][0],local[0][1]);
    for(let i=1;i<local.length;i++)ctx.lineTo(local[i][0],local[i][1]);
    ctx.stroke();
  }
}
function attachCanvas(cv,canDraw){
  if(!canDraw)return;
  const pos=(e)=>{
    const rect=cv.getBoundingClientRect();
    const cx=e.clientX!==undefined?e.clientX:(e.touches&&e.touches[0].clientX)||0;
    const cy=e.clientY!==undefined?e.clientY:(e.touches&&e.touches[0].clientY)||0;
    return [Math.round((cx-rect.left)*300/rect.width),Math.round((cy-rect.top)*300/rect.height)];
  };
  const start=(e)=>{e.preventDefault();localPts=[pos(e)];drawAll(cv.getContext("2d"),curRoom.strokes,localPts);};
  const move=(e)=>{
    if(!localPts)return;e.preventDefault();
    const p=pos(e),l=localPts[localPts.length-1];
    if(Math.abs(l[0]-p[0])<2&&Math.abs(l[1]-p[1])<2)return;
    localPts.push(p);drawAll(cv.getContext("2d"),curRoom.strokes,localPts);
  };
  const end=async()=>{
    if(!localPts||localPts.length<2){localPts=null;return;}
    const st={c:drawColor,w:drawWidth,p:localPts};localPts=null;
    const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"draw_v1",C),s=await getDoc(r);
    if(s.exists()){const d=s.data();await updateDoc(r,{strokes:[...(d.strokes||[]),st]});}
  };
  cv.onpointerdown=start;cv.onpointermove=move;cv.onpointerup=end;cv.onpointerleave=end;
  cv.ontouchstart=start;cv.ontouchmove=move;cv.ontouchend=end;
}
window.setDrawColor=(c)=>{drawColor=c;};
window.clearCanvas=async()=>{const {doc,updateDoc}=await fs();await updateDoc(doc(window.db,"draw_v1",C),{strokes:[]});};
window.startDraw=async()=>{
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"draw_v1",C),d=(await getDoc(r)).data();
  if(d.players.length<2)return alert("تحتاج لاعبين اثنين على الأقل!");
  const drawer=d.players[Math.floor(Math.random()*d.players.length)].uid;
  const word=W[Math.floor(Math.random()*W.length)];
  await updateDoc(r,{phase:"playing",drawer,word,strokes:[],messages:[]});
};
window.nextDrawTurn=async()=>{
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"draw_v1",C),d=(await getDoc(r)).data();
  let pool=d.players.filter(p=>p.uid!==d.drawer);if(!pool.length)pool=d.players;
  const drawer=pool[Math.floor(Math.random()*pool.length)].uid;
  const word=W[Math.floor(Math.random()*W.length)];
  await updateDoc(r,{phase:"playing",drawer,word,strokes:[],messages:[]});
};
window.sendGuess=async()=>{
  const inp=document.getElementById("dr-guess"),t=inp?inp.value.trim():"";if(!t)return;inp.value="";
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"draw_v1",C),s=await getDoc(r);if(!s.exists())return;
  const d=s.data(),myUid=uid(),me=d.players.find(p=>p.uid===myUid);
  if(!me||d.drawer===myUid)return;
  const guess=t.toLowerCase().trim(),word=(d.word||"").toLowerCase().trim();
  const msgs=[...(d.messages||[])];
  if(guess===word&&d.phase==="playing"){
    const players=d.players.map(p=>p.uid===myUid?{...p,score:(p.score||0)+10}:p);
    msgs.push({s:"النظام",t:`🎉 ${me.name} خمّن الكلمة: ${d.word}`});
    await updateDoc(r,{players,messages:msgs,phase:"reveal"});
  } else {
    msgs.push({s:me.name,t:t});
    await updateDoc(r,{messages:msgs});
  }
};
function render(r){
  curRoom=r;const rv=document.getElementById("dr-r"),host=r.host===uid();
  if(r.phase==="lobby"){rv.innerHTML=`<div style="text-align:center"><p>رمز الغرفة:</p><h1 style="color:#ec4899;font-size:2.2rem">${r.code}</h1><p>اللاعبون (${r.players.length}): ${r.players.map(p=>esc(p.name)).join(" • ")}</p>${host?`<button class="btn btn-green" onclick="startDraw()">ابدأ اللعبة 🚀</button>`:`<p style="color:#60a5fa">بانتظار المضيف...</p>`}</div>`;return;}
  if(r.phase==="ended"){rv.innerHTML=`<div style="text-align:center"><h2 style="color:#34d399">${esc(r.lastMsg||"انتهت اللعبة")}</h2><button class="btn" onclick="location.reload()">خروج</button></div>`;return;}
  const drawer=r.drawer===uid();isDrawer=drawer;
  const msg=r.messages||[],scores=r.players.map(p=>`${esc(p.name)}: ${p.score||0}`).join(" | ");
  rv.innerHTML=`
    <div style="text-align:center;margin-bottom:8px;font-size:0.82rem;color:#cbd5e1">النقاط: ${scores}</div>
    <div style="background:#111827;border:1px solid #1f2937;border-radius:14px;padding:12px">
      <h3 style="color:#fbbf24;text-align:center;margin-bottom:8px">${drawer?`ارسم: ${esc(r.word)}`:`خمّن الكلمة!`}</h3>
      <canvas id="dr-canvas" width="300" height="300" style="width:100%;max-width:300px;border-radius:12px;background:#fff;display:block;margin:0 auto;touch-action:none"></canvas>
      ${drawer?`<div style="display:flex;gap:6px;justify-content:center;margin-top:8px"><button class="btn" style="padding:6px 10px;background:#ef4444" onclick="setDrawColor('#ef4444')">🔴</button><button class="btn" style="padding:6px 10px;background:#3b82f6" onclick="setDrawColor('#3b82f6')">🔵</button><button class="btn" style="padding:6px 10px;background:#10b981" onclick="setDrawColor('#10b981')">🟢</button><button class="btn" style="padding:6px 10px;background:#111" onclick="setDrawColor('#000000')">⚫</button><button class="btn" style="padding:6px 10px" onclick="clearCanvas()">🧹</button></div>`:`<div style="display:flex;gap:6px;margin-top:8px"><input id="dr-guess" placeholder="اكتب تخمينك..." style="margin:0" onkeypress="if(event.key==='Enter')sendGuess()"><button class="btn btn-green" onclick="sendGuess()">خمّن</button></div>`}
      <div id="dr-msgs" style="max-height:110px;overflow:auto;margin-top:10px;background:#070a12;padding:8px;border-radius:10px">${msg.map(m=>`<p style="font-size:0.8rem"><b>${esc(m.s)}:</b> ${esc(m.t)}</p>`).join("")}</div>
      ${r.phase==="reveal"&&host?`<button class="btn btn-purple" style="width:100%;margin-top:8px" onclick="nextDrawTurn()">الجولة التالية ▶️</button>`:""}
      ${r.phase==="reveal"?`<p style="text-align:center;color:#34d399;margin-top:8px">الكلمة كانت: <b>${esc(r.word)}</b></p>`:""}
    </div>`;
  const cv=document.getElementById("dr-canvas");
  if(cv){drawAll(cv.getContext("2d"),r.strokes,localPts);attachCanvas(cv,drawer&&r.phase==="playing");}
  const mb=document.getElementById("dr-msgs");if(mb)mb.scrollTop=mb.scrollHeight;
}
window.addEventListener("load",()=>setTimeout(build,1000));
})();
