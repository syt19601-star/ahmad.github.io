(function(){
let C=null,U=null;
const QS=[
{q:"لونك المفضل؟",opts:["🔵 أزرق","🔴 أحمر","⚫ أسود","⚪ أبيض"]},
{q:"أكلتك المفضلة؟",opts:["🍕 بيتزا","🍔 برغر","🌯 شاورما","🍖 كباب"]},
{q:"هوايتك؟",opts:["📚 قراءة","🎮 ألعاب","⚽ رياضة","🎵 موسيقى"]},
{q:"فصلك المفضل؟",opts:["🌸 ربيع","☀️ صيف","🍂 خريف","❄️ شتاء"]},
{q:"بلد تحب تزورها؟",opts:["🇹🇷 تركيا","🇦🇪 الإمارات","🇪🇬 مصر","🇱🇧 لبنان"]}
];
const uid=()=>window.getPlayerId?window.getPlayerId():(window.currentUser?window.currentUser.uid:"g");
const nick=()=>window.getNick?window.getNick():"لاعب";
const fs=()=>import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
const esc=s=>(s||"").replace(/</g,"&lt;");
function build(){
const s=document.getElementById("sec-know");if(!s)return;
s.innerHTML=`<div class="tool-box"><h2>💬 هل تعرفني؟ (1v1)</h2>
<p style="color:#9ca3af;margin-bottom:10px">اختبر معرفة شريكك بك! 4 جولات، والأعلى نقاطاً يفوز.</p>
<div id="kn-l"><button class="btn btn-pink" style="width:100%;margin-bottom:10px" onclick="createKnowRoom()">➕ إنشاء غرفة</button>
<div style="background:#070a12;padding:12px;border-radius:12px;display:flex;gap:8px"><input id="kn-j" placeholder="رمز الغرفة" style="margin:0"><button class="btn btn-green" onclick="joinKnowRoom()">دخول</button></div></div>
<div id="kn-r" style="display:none;margin-top:12px"></div></div>`;
if(U){try{U()}catch(e){}U=null}
}
window.createKnowRoom=async()=>{
if(!window.currentUser)return alert("سجّل دخول أولاً!");
const c=String(Math.floor(1000+Math.random()*9000)),{doc,setDoc}=await fs();
await setDoc(doc(window.db,"know_rooms",c),{code:c,host:uid(),phase:"lobby",players:[{uid:uid(),name:nick(),score:0}],round:0,question:0,answerer:"",answer:null,guess:null,lastMsg:"بانتظار اللاعبين..."});
listen(c);
};
window.joinKnowRoom=async()=>{
if(!window.currentUser)return alert("سجّل دخول أولاً!");
const c=document.getElementById("kn-j").value.trim();if(!c)return;
const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"know_rooms",c),s=await getDoc(r);
if(!s.exists())return alert("الغرفة غير موجودة!");
const d=s.data();
if(!d.players.some(p=>p.uid===uid())){
if(d.players.length>=2)return alert("الغرفة ممتلئة!");
await updateDoc(r,{players:[...d.players,{uid:uid(),name:nick(),score:0}]});
}
listen(c);
};
function listen(c){
C=c;document.getElementById("kn-l").style.display="none";document.getElementById("kn-r").style.display="block";
if(U){try{U()}catch(e){}}
fs().then(({doc,onSnapshot})=>{U=onSnapshot(doc(window.db,"know_rooms",c),s=>{if(s.exists())render(s.data())})});
}
function render(r){
const rv=document.getElementById("kn-r"),host=r.host===uid(),me=r.players.find(p=>p.uid===uid()),op=r.players.find(p=>p.uid!==uid());
if(!me){rv.innerHTML="<p>غير مسموح</p>";return;}
if(r.phase==="lobby"){
rv.innerHTML=`<div style="text-align:center"><p>رمز الغرفة:</p><h1 style="color:#ec4899;font-size:2.2rem">${r.code}</h1><p>اللاعبون (${r.players.length}/2): ${r.players.map(p=>esc(p.name)).join(" • ")}</p>${host?`<button class="btn btn-green" onclick="startKnow()" ${r.players.length<2?"disabled style='opacity:.5'":""}>ابدأ 🚀</button>`:`<p style="color:#60a5fa">بانتظار المضيف...</p>`}</div>`;
return;
}
if(r.phase==="ended"){
rv.innerHTML=`<div style="text-align:center"><h2 style="color:#34d399">${esc(r.lastMsg)}</h2><p style="margin:10px 0">${r.players.map(p=>`${esc(p.name)}: ${p.score}`).join(" | ")}</p><button class="btn" onclick="location.reload()">لعبة جديدة 🔄</button></div>`;
return;
}
const q=QS[r.question],isAns=r.answerer===uid();
const scores=r.players.map(p=>`${esc(p.name)}: ${p.score}`).join(" | ");
const ansName=r.players.find(p=>p.uid===r.answerer).name;
let content="";
if(isAns){
content=r.answer===null?
`<p style="color:#34d399;text-align:center;margin-bottom:8px">✍️ جاوب عن نفسك: <b>${q.q}</b></p><div style="display:flex;flex-direction:column;gap:6px">${q.opts.map((o,i)=>`<button class="btn" style="background:#1f2937" onclick="submitAnswer(${i})">${o}</button>`).join("")}</div>`:
`<p style="color:#fbbf24;text-align:center">✓ جاوبت: <b>${q.opts[r.answer]}</b> — بانتظار تخمين ${esc(op?op.name:"الخصم")}...</p>`;
}else{
if(r.answer===null){content=`<p style="color:#fbbf24;text-align:center">⏳ بانتظار ${esc(ansName)} ليجاوب...</p>`;}
else if(r.guess===null){content=`<p style="color:#60a5fa;text-align:center;margin-bottom:8px">🎯 خمّن جواب ${esc(ansName)}: <b>${q.q}</b></p><div style="display:flex;flex-direction:column;gap:6px">${q.opts.map((o,i)=>`<button class="btn" style="background:#1f2937" onclick="submitGuess(${i})">${o}</button>`).join("")}</div>`;}
else{content=`<p style="color:#9ca3af;text-align:center">جاري الحساب...</p>`;}
}
rv.innerHTML=`<div style="text-align:center;font-size:.85rem;color:#cbd5e1;margin-bottom:8px">${scores}</div><p style="text-align:center;color:#fbbf24;font-size:.85rem;margin-bottom:10px">الجولة ${r.round+1}/4</p>${content}`;
if(r.answer!==null&&r.guess!==null)processKnow(r);
}
async function processKnow(r){
const correct=r.answer===r.guess;
const newPlayers=r.players.map(p=>p.uid!==r.answerer&&correct?{...p,score:(p.score||0)+1}:p);
const nextRound=r.round+1;
const {doc,updateDoc}=await fs();
if(nextRound>=4){
const sorted=[...newPlayers].sort((a,b)=>(b.score||0)-(a.score||0));
const tie=newPlayers[0].score===newPlayers[1].score;
await updateDoc(doc(window.db,"know_rooms",C),{players:newPlayers,phase:"ended",lastMsg:tie?"🤝 تعادل!":`🏆 فاز ${sorted[0].name}!`});
}else{
const swap=r.players.find(p=>p.uid!==r.answerer).uid;
await updateDoc(doc(window.db,"know_rooms",C),{players:newPlayers,round:nextRound,question:(r.question+1)%QS.length,answerer:swap,answer:null,guess:null,lastMsg:correct?"✅ صح!":"❌ خطأ"});
}
}
window.startKnow=async()=>{
const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"know_rooms",C),d=(await getDoc(r)).data();
const starter=d.players[Math.floor(Math.random()*2)].uid;
await updateDoc(r,{phase:"playing",answerer:starter,question:Math.floor(Math.random()*QS.length),round:0,answer:null,guess:null,lastMsg:"ابدأ!"});
};
window.submitAnswer=async(i)=>{const {doc,updateDoc}=await fs();await updateDoc(doc(window.db,"know_rooms",C),{answer:i});};
window.submitGuess=async(i)=>{const {doc,updateDoc}=await fs();await updateDoc(doc(window.db,"know_rooms",C),{guess:i});};
window.addEventListener("load",()=>setTimeout(build,900));
})();
