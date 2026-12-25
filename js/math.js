(function(){
let C=null,U=null;
const uid=()=>window.getPlayerId?window.getPlayerId():(window.currentUser?window.currentUser.uid:"g");
const nick=()=>window.getNick?window.getNick():"لاعب";
const fs=()=>import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
const esc=s=>(s||"").replace(/</g,"&lt;");
function genQ(){
const ops=["+","-","×"];const op=ops[Math.floor(Math.random()*3)];
let a,b,ans;
if(op==="+"){a=Math.floor(Math.random()*40)+10;b=Math.floor(Math.random()*40)+10;ans=a+b;}
else if(op==="-"){a=Math.floor(Math.random()*40)+30;b=Math.floor(Math.random()*25)+5;if(a<b)[a,b]=[b,a];ans=a-b;}
else{a=Math.floor(Math.random()*10)+2;b=Math.floor(Math.random()*10)+2;ans=a*b;}
const wrong=new Set();
while(wrong.size<3){const w=ans+(Math.floor(Math.random()*10)-5);if(w!==ans&&w>=0)wrong.add(w);}
const opts=[ans,...wrong].sort(()=>Math.random()-0.5);
return{q:`${a} ${op} ${b} = ?`,ans,opts};
}
function build(){
const s=document.getElementById("sec-math");if(!s)return;
s.innerHTML=`<div class="tool-box"><h2>🧮 سباق الرياضيات الذهني (1v1)</h2>
<p style="color:#9ca3af;margin-bottom:10px">أسرع من يضغط الإجابة الصحيحة يكسب النقطة! أول من يجمع 5 نقاط يفوز.</p>
<div id="mt-l"><button class="btn btn-green" style="width:100%;margin-bottom:10px" onclick="createMathRoom()">➕ إنشاء غرفة</button>
<div style="background:#070a12;padding:12px;border-radius:12px;display:flex;gap:8px"><input id="mt-j" placeholder="رمز الغرفة" style="margin:0"><button class="btn" onclick="joinMathRoom()">دخول</button></div></div>
<div id="mt-r" style="display:none;margin-top:12px"></div></div>`;
if(U){try{U()}catch(e){}U=null}
}
window.createMathRoom=async()=>{
if(!window.currentUser)return alert("سجّل دخول أولاً!");
const c=String(Math.floor(1000+Math.random()*9000)),{doc,setDoc}=await fs();
await setDoc(doc(window.db,"math_rooms",c),{code:c,host:uid(),phase:"lobby",players:[{uid:uid(),name:nick(),score:0}],question:null,wrongBy:[],lastMsg:"بانتظار اللاعبين..."});
listen(c);
};
window.joinMathRoom=async()=>{
if(!window.currentUser)return alert("سجّل دخول أولاً!");
const c=document.getElementById("mt-j").value.trim();if(!c)return;
const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"math_rooms",c),s=await getDoc(r);
if(!s.exists())return alert("الغرفة غير موجودة!");
const d=s.data();
if(!d.players.some(p=>p.uid===uid())){
if(d.players.length>=2)return alert("الغرفة ممتلئة!");
await updateDoc(r,{players:[...d.players,{uid:uid(),name:nick(),score:0}]});
}
listen(c);
};
function listen(c){
C=c;document.getElementById("mt-l").style.display="none";document.getElementById("mt-r").style.display="block";
if(U){try{U()}catch(e){}}
fs().then(({doc,onSnapshot})=>{U=onSnapshot(doc(window.db,"math_rooms",c),s=>{if(s.exists())render(s.data())})});
}
function render(r){
const rv=document.getElementById("mt-r"),host=r.host===uid(),me=r.players.find(p=>p.uid===uid()),op=r.players.find(p=>p.uid!==uid());
if(!me){rv.innerHTML="<p>غير مسموح</p>";return;}
if(r.phase==="lobby"){
rv.innerHTML=`<div style="text-align:center"><p>رمز الغرفة:</p><h1 style="color:#22c55e;font-size:2.2rem">${r.code}</h1><p>اللاعبون (${r.players.length}/2): ${r.players.map(p=>esc(p.name)).join(" • ")}</p>${host?`<button class="btn btn-green" onclick="startMath()" ${r.players.length<2?"disabled style='opacity:.5'":""}>ابدأ 🚀</button>`:`<p style="color:#60a5fa">بانتظار المضيف...</p>`}</div>`;
return;
}
if(r.phase==="ended"){
rv.innerHTML=`<div style="text-align:center"><h2 style="color:#34d399">${esc(r.lastMsg)}</h2><p style="margin:10px 0">${r.players.map(p=>`${esc(p.name)}: ${p.score}`).join(" | ")}</p><button class="btn" onclick="location.reload()">لعبة جديدة 🔄</button></div>`;
return;
}
const q=r.question,scores=r.players.map(p=>`${esc(p.name)}: ${p.score}`).join(" | ");
const locked=(r.wrongBy||[]).includes(uid());
rv.innerHTML=`<div style="text-align:center;font-size:.85rem;color:#cbd5e1;margin-bottom:8px">${scores}</div>
<div style="background:#070a12;padding:20px;border-radius:14px;text-align:center;margin-bottom:10px"><h2 style="color:#fff;font-size:1.8rem;direction:ltr;font-family:monospace">${esc(q.q)}</h2></div>
${locked?`<p style="color:#ef4444;text-align:center;font-weight:bold">❌ أخطأت! انتظر السؤال التالي...</p>`:`<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px">${q.opts.map(v=>`<button class="btn" style="background:#1f2937;padding:14px;font-size:1.2rem" onclick="submitMath(${v})">${v}</button>`).join("")}</div>`}`;
}
window.startMath=async()=>{
const {doc,updateDoc}=await fs();
await updateDoc(doc(window.db,"math_rooms",C),{phase:"playing",question:genQ(),wrongBy:[],lastMsg:"ابدأ!"});
};
window.submitMath=async(v)=>{
const {doc,runTransaction}=await fs();
try{
await runTransaction(window.db,async(tx)=>{
const ref=doc(window.db,"math_rooms",C);
const snap=await tx.get(ref);
const d=snap.data();
if(d.phase!=="playing"||!d.question)return;
if((d.wrongBy||[]).includes(uid()))return;
if(v===d.question.ans){
const newScore=(d.players.find(p=>p.uid===uid()).score||0)+1;
const newPlayers=d.players.map(p=>p.uid===uid()?{...p,score:newScore}:p);
if(newScore>=5){
const sorted=[...newPlayers].sort((a,b)=>(b.score||0)-(a.score||0));
tx.update(ref,{players:newPlayers,phase:"ended",lastMsg:`🏆 فاز ${sorted[0].name}!`});
}else{
tx.update(ref,{players:newPlayers,question:genQ(),wrongBy:[],lastMsg:"✅ +1!"});
}
}else{
tx.update(ref,{wrongBy:[...(d.wrongBy||[]),uid()],lastMsg:"❌ خطأ!"});
}
});
}catch(e){console.warn("math tx:",e);}
};
window.addEventListener("load",()=>setTimeout(build,900));
})();
