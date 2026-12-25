(function(){
const W={food:["شاورما","بيتزا","منسف","برغر","كبة","فلافل"],animals:["أسد","فيل","زرافة","قرش","بطريق","نمر"],countries:["سوريا","مصر","اليابان","البرازيل","إيطاليا","تركيا"],games:["ببجي","فري فاير","ماينكرافت","فيفا","فورتنايت","جاتا"],jobs:["طبيب","مهندس","مبرمج","طيار","معلم","محامي"]};
let cur=null,unsub=null;
const uid=()=>window.getPlayerId?window.getPlayerId():(window.currentUser?window.currentUser.uid:"g");
const nick=()=>window.getNick?window.getNick():"لاعب";
const fs=()=>import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
const esc=s=>(s||"").replace(/</g,"&lt;");
function build(){
  const sec=document.getElementById("sec-spy");
  if(!sec||sec.dataset.built==="1")return; sec.dataset.built="1";
  sec.innerHTML=`<h2>🕵️‍♂️ برا السالفة أونلاين</h2><p style="color:#9ca3af;margin-bottom:10px;">واحد منكم ما بيعرف الكلمة! اكتشفوه!</p>
  <div id="spy-lobby"><select id="spy-cat" style="margin-bottom:8px;"><option value="food">🍔 أكل</option><option value="animals">🦁 حيوانات</option><option value="countries">🌍 دول</option><option value="games">🎮 ألعاب</option><option value="jobs">👨‍⚕️ مهن</option></select>
  <button class="btn btn-orange" style="width:100%;margin-bottom:10px;" onclick="createSpyRoom()">➕ إنشاء غرفة</button>
  <div style="background:#070a12;padding:12px;border-radius:12px;display:flex;gap:8px;"><input type="number" id="spy-code-in" placeholder="رمز الغرفة" style="margin:0;"><button class="btn btn-green" onclick="joinSpyRoom()">دخول</button></div></div>
  <div id="spy-room-view" style="display:none;"></div>`;
}
window.createSpyRoom=async()=>{
  if(!window.currentUser)return alert("سجّل دخول أولاً!");
  const c=Math.floor(1000+Math.random()*9000).toString(),{doc,setDoc}=await fs();
  await setDoc(doc(window.db,"spy_rooms",c),{code:c,host:uid(),cat:document.getElementById("spy-cat").value,phase:"lobby",players:[{uid:uid(),name:nick()}],spyUid:"",word:"",options:[],votes:{},messages:[]});
  listen(c);
};
window.joinSpyRoom=async()=>{
  if(!window.currentUser)return alert("سجّل دخول أولاً!");
  const c=document.getElementById("spy-code-in").value.trim();if(!c)return;
  const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"spy_rooms",c),s=await getDoc(r);
  if(!s.exists())return alert("الغرفة غير موجودة!");
  const d=s.data();if(!d.players.some(p=>p.uid===uid()))await updateDoc(r,{players:[...d.players,{uid:uid(),name:nick()}]});
  listen(c);
};
function listen(c){
  cur=c;document.getElementById("spy-lobby").style.display="none";document.getElementById("spy-room-view").style.display="block";
  if(unsub){try{unsub()}catch(e){}}
  fs().then(({doc,onSnapshot})=>{unsub=onSnapshot(doc(window.db,"spy_rooms",c),s=>{if(s.exists())render(s.data())})});
}
function render(r){
  const rv=document.getElementById("spy-room-view"),host=r.host===uid(),spy=r.spyUid===uid();
  const chat=`<div style="margin-top:10px;background:#070a12;padding:10px;border-radius:12px;"><div id="spy-log" style="height:90px;overflow-y:auto;margin-bottom:6px;">${(r.messages||[]).map(m=>`<p style="font-size:0.8rem;"><b>${esc(m.s)}:</b> ${esc(m.t)}</p>`).join("")}</div><div style="display:flex;gap:6px;"><input id="spy-in" placeholder="نقاش..." style="margin:0;" onkeypress="if(event.key==='Enter')sendSpyChat()"><button class="btn btn-green" onclick="sendSpyChat()">إرسال</button></div></div>`;
  if(r.phase==="lobby"){rv.innerHTML=`<div style="background:#070a12;padding:16px;border-radius:14px;text-align:center;"><p>رمز الغرفة:</p><h1 style="color:#f59e0b;font-size:2.2rem;">${r.code}</h1><p style="margin:8px 0;">اللاعبون (${r.players.length}): ${r.players.map(p=>esc(p.name)).join(" • ")}</p>${host?`<button class="btn btn-green" onclick="startSpyGame()">ابدأ 🚀</button>`:`<p style="color:#60a5fa;">بانتظار المضيف...</p>`}</div>${chat}`;return;}
  if(r.phase==="playing"){rv.innerHTML=`<div style="background:${spy?"#450a0a":"#064e3b"};padding:12px;border-radius:12px;text-align:center;margin-bottom:10px;">${spy?`<h3 style="color:#f87171;">🕵️‍♂️ أنت برا السالفة!</h3>`:`<p>الكلمة السرية:</p><h2>${esc(r.word)}</h2>`}</div><div style="background:#070a12;padding:12px;border-radius:12px;">${r.players.filter(p=>p.uid!==uid()).map(p=>`<button class="btn btn-red" style="width:100%;margin-bottom:5px;" onclick="voteSpy('${p.uid}')">تصويت ضد: ${esc(p.name)}</button>`).join("")}${host?`<button class="btn btn-purple" style="width:100%;" onclick="revealSpy()">كشف التصويت 🔍</button>`:""}</div>${chat}`;return;}
  if(r.phase==="guess"){rv.innerHTML=`<div style="background:#070a12;padding:16px;border-radius:14px;text-align:center;"><h3>فرصة الجاسوس للتخمين:</h3>${spy?r.options.map(o=>`<button class="btn" style="width:100%;margin-bottom:5px;" onclick="spyGuess('${esc(o)}')">${esc(o)}</button>`).join(""):`<p>بانتظار تخمين الجاسوس...</p>`}</div>`;return;}
  rv.innerHTML=`<div style="background:#070a12;padding:16px;border-radius:14px;text-align:center;"><h2 style="color:#34d399;">${esc(r.endMsg)}</h2><p>الكلمة: <b>${esc(r.word)}</b></p><button class="btn" onclick="location.reload()">خروج</button></div>`;
}
window.sendSpyChat=async()=>{const i=document.getElementById("spy-in"),t=i.value.trim();if(!t)return;i.value="";const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"spy_rooms",cur),s=await getDoc(r);await updateDoc(r,{messages:[...(s.data().messages||[]),{s:nick(),t}]});};
window.startSpyGame=async()=>{const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"spy_rooms",cur),d=(await getDoc(r)).data();if(d.players.length<3)return alert("تحتاج 3 لاعبين!");const l=[...(W[d.cat]||W.food)].sort(()=>Math.random()-.5);await updateDoc(r,{phase:"playing",spyUid:d.players[Math.floor(Math.random()*d.players.length)].uid,word:l[0],options:l.slice(0,4).sort(()=>Math.random()-.5),votes:{}});};
window.voteSpy=async(u)=>{const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"spy_rooms",cur),s=await getDoc(r),v=s.data().votes||{};v[uid()]=u;await updateDoc(r,{votes:v});alert("تم التصويت");};
window.revealSpy=async()=>{const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"spy_rooms",cur),d=(await getDoc(r)).data(),c={};Object.values(d.votes||{}).forEach(u=>c[u]=(c[u]||0)+1);const top=Object.keys(c).sort((a,b)=>c[b]-c[a])[0];await updateDoc(r,top===d.spyUid?{phase:"guess"}:{phase:"ended",endMsg:"🎉 الجاسوس نجا! اتهام خاطئ"});};
window.spyGuess=async(w)=>{const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"spy_rooms",cur),d=(await getDoc(r)).data();await updateDoc(r,{phase:"ended",endMsg:w===d.word?"🕵️‍♂️ الجاسوس عرف الكلمة وفاز!":"🎉 المواطنون فازوا!"});};
window.addEventListener("load",()=>setTimeout(build,1000));
})();
