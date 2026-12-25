(function(){
let C=null,U=null;
const uid=()=>window.getPlayerId?window.getPlayerId():(window.currentUser?window.currentUser.uid:"g");
const nick=()=>window.getNick?window.getNick():"لاعب";
const fs=()=>import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
const esc=s=>(s||"").replace(/</g,"&lt;");
function norm(s){return(s||"").replace(/[\u064B-\u0652]/g,"").trim();}
function lastCh(s){let n=norm(s);if(!n)return"";let c=n.slice(-1);if(c==="ة")c="ه";if(c==="ى")c="ي";return c;}
function build(){
const s=document.getElementById("sec-wchain");if(!s)return;
s.innerHTML=`<div class="tool-box"><h2>🔠 الكلمات المتسلسلة (1v1)</h2>
<p style="color:#9ca3af;margin-bottom:10px">كل كلمة لازم تبدأ بآخر حرف من كلمة الخصم! من يخسر 3 نقاط يخرج.</p>
<div id="wc-l"><button class="btn btn-red" style="width:100%;margin-bottom:10px" onclick="createWcRoom()">➕ إنشاء غرفة</button>
<div style="background:#070a12;padding:12px;border-radius:12px;display:flex;gap:8px"><input id="wc-j" placeholder="رمز الغرفة" style="margin:0"><button class="btn btn-green" onclick="joinWcRoom()">دخول</button></div></div>
<div id="wc-r" style="display:none;margin-top:12px"></div></div>`;
if(U){try{U()}catch(e){}U=null}
}
window.createWcRoom=async()=>{
if(!window.currentUser)return alert("سجّل دخول أولاً!");
const c=String(Math.floor(1000+Math.random()*9000)),{doc,setDoc}=await fs();
await setDoc(doc(window.db,"wc_rooms",c),{code:c,host:uid(),phase:"lobby",players:[{uid:uid(),name:nick(),score:0}],turn:"",lastWord:"",used:[],lastMsg:"بانتظار اللاعبين..."});
listen(c);
};
window.joinWcRoom=async()=>{
if(!window.currentUser)return alert("سجّل دخول أولاً!");
const c=document.getElementById("wc-j").value.trim();if(!c)return;
const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"wc_rooms",c),s=await getDoc(r);
if(!s.exists())return alert("الغرفة غير موجودة!");
const d=s.data();
if(!d.players.some(p=>p.uid===uid())){
if(d.players.length>=2)return alert("الغرفة ممتلئة!");
await updateDoc(r,{players:[...d.players,{uid:uid(),name:nick(),score:0}]});
}
listen(c);
};
function listen(c){
C=c;document.getElementById("wc-l").style.display="none";document.getElementById("wc-r").style.display="block";
if(U){try{U()}catch(e){}}
fs().then(({doc,onSnapshot})=>{U=onSnapshot(doc(window.db,"wc_rooms",c),s=>{if(s.exists())render(s.data())})});
}
function render(r){
const rv=document.getElementById("wc-r"),host=r.host===uid(),me=r.players.find(p=>p.uid===uid()),op=r.players.find(p=>p.uid!==uid());
if(!me){rv.innerHTML="<p>غير مسموح</p>";return;}
if(r.phase==="lobby"){
rv.innerHTML=`<div style="text-align:center"><p>رمز الغرفة:</p><h1 style="color:#ef4444;font-size:2.2rem">${r.code}</h1><p>اللاعبون (${r.players.length}/2): ${r.players.map(p=>esc(p.name)).join(" • ")}</p>${host?`<button class="btn btn-green" onclick="startWc()" ${r.players.length<2?"disabled style='opacity:.5'":""}>ابدأ 🚀</button>`:`<p style="color:#60a5fa">بانتظار المضيف...</p>`}</div>`;
return;
}
if(r.phase==="ended"){
rv.innerHTML=`<div style="text-align:center"><h2 style="color:#34d399">${esc(r.lastMsg)}</h2><p style="margin:10px 0">${r.players.map(p=>`${esc(p.name)}: ${p.score}`).join(" | ")}</p><button class="btn" onclick="location.reload()">لعبة جديدة 🔄</button></div>`;
return;
}
const isMyTurn=r.turn===uid(),lw=r.lastWord,need=lw?lastCh(lw):"";
const scores=r.players.map(p=>`${esc(p.name)}: ${p.score}`).join(" | ");
rv.innerHTML=`<div style="text-align:center;font-size:.85rem;color:#cbd5e1;margin-bottom:8px">${scores}</div>
<p style="text-align:center;color:${isMyTurn?"#34d399":"#fbbf24"};font-weight:bold;margin-bottom:10px">${isMyTurn?"⚔️ دورك":"⏳ دور "+esc(op?op.name:"الخصم")}</p>
${lw?`<p style="text-align:center;color:#9ca3af;font-size:.85rem">آخر كلمة: <b style="color:#fbbf24">${esc(lw)}</b></p><p style="text-align:center;color:#60a5fa;margin-bottom:8px">اكتب كلمة تبدأ بـ «${need}»</p>`:`<p style="text-align:center;color:#9ca3af;margin-bottom:8px">ابدأ بأي كلمة!</p>`}
${isMyTurn?`<div style="display:flex;gap:8px;margin-bottom:8px"><input id="wc-in" placeholder="اكتب كلمتك..." style="margin:0" onkeypress="if(event.key==='Enter')submitWord()"><button class="btn btn-green" onclick="submitWord()">إرسال</button></div><button class="btn" style="background:#374151;width:100%;font-size:.85rem" onclick="giveUp()">استسلام (-1)</button>`:""}`;
}
window.startWc=async()=>{
const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"wc_rooms",C),d=(await getDoc(r)).data();
const starter=d.players[Math.floor(Math.random()*2)].uid;
await updateDoc(r,{phase:"playing",turn:starter,lastWord:"",used:[],lastMsg:"ابدأ!"});
};
window.submitWord=async()=>{
const inp=document.getElementById("wc-in"),w=norm(inp?inp.value:"");
if(!w)return alert("اكتب كلمة!");
const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"wc_rooms",C),s=await getDoc(r);if(!s.exists())return;
const d=s.data();if(d.turn!==uid())return;
if(d.lastWord){
const need=lastCh(d.lastWord),got=norm(w).charAt(0);
if(need!==got)return alert(`الكلمة يجب أن تبدأ بحرف «${need}»`);
}
if((d.used||[]).includes(w))return alert("هذه الكلمة مستعملة!");
const op=d.players.find(p=>p.uid!==uid());
await updateDoc(r,{lastWord:w,used:[...(d.used||[]),w],turn:op.uid,lastMsg:`${nick()}: ${w}`});
if(inp)inp.value="";
};
window.giveUp=async()=>{
const {doc,getDoc,updateDoc}=await fs(),r=doc(window.db,"wc_rooms",C),s=await getDoc(r);if(!s.exists())return;
const d=s.data();if(d.turn!==uid())return;
const me=d.players.find(p=>p.uid===uid()),op=d.players.find(p=>p.uid!==uid());
const newPlayers=d.players.map(p=>p.uid===op.uid?{...p,score:(p.score||0)+1}:p);
const newOpScore=newPlayers.find(p=>p.uid===op.uid).score;
if(newOpScore>=3){await updateDoc(r,{players:newPlayers,phase:"ended",lastMsg:`🏆 فاز ${op.name}!`});}
else{await updateDoc(r,{players:newPlayers,turn:op.uid,lastMsg:`${me.name} استسلم! +1 لـ ${op.name}`});}
};
window.addEventListener("load",()=>setTimeout(build,900));
})();
