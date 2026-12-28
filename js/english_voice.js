(function(){
var SCENARIOS=[
{id:"v_rest",icon:"🍽️",title:"At the Restaurant",titleAr:"في المطعم",steps:[
{bot:"Good evening! Welcome. How many people?",ar:"مساء الخير! أهلاً. كم شخصاً؟",keys:["table","two","one","people","person"]},
{bot:"Here's the menu. Are you ready to order?",ar:"هذه قائمة الطعام. جاهزون للطلب؟",keys:["yes","burger","pizza","order","water","food","ready"]},
{bot:"Anything to drink?",ar:"أي شيء للشرب؟",keys:["water","juice","tea","coffee","drink","coke","nothing"]},
{bot:"Great! Anything else?",ar:"رائع! أي شيء آخر؟",keys:["no","bill","thanks","thank","yes"]},
{bot:"Here's your bill. Have a nice day!",ar:"هذه فاتورتك. يوم سعيد!",keys:["thanks","thank","goodbye","bye"]}
]},
{id:"v_intro",icon:"👋",title:"Introducing Yourself",titleAr:"التعريف عن نفسك",steps:[
{bot:"Hi! What's your name?",ar:"مرحباً! ما اسمك؟",keys:["my","name","is","im","i'm"]},
{bot:"Nice to meet you! Where are you from?",ar:"سعيد بلقائك! من أين أنت؟",keys:["from","syria","country","im","i'm"]},
{bot:"How old are you?",ar:"كم عمرك؟",keys:["year","old","years","im","i'm"]},
{bot:"What do you do?",ar:"ماذا تعمل؟",keys:["student","work","teacher","engineer","im","i'm"]}
]},
{id:"v_shop",icon:"🛍️",title:"Shopping",titleAr:"التسوق",steps:[
{bot:"Hi! Can I help you?",ar:"مرحباً! هل أساعدك؟",keys:["yes","looking","for","just","browsing","thanks"]},
{bot:"What size do you need?",ar:"أي مقاس تحتاج؟",keys:["size","small","medium","large","xl"]},
{bot:"What color do you prefer?",ar:"أي لون تفضل؟",keys:["color","red","blue","black","white","green"]},
{bot:"That's 20 dollars. Cash or card?",ar:"20 دولاراً. نقداً أم بطاقة؟",keys:["cash","card","here","please"]},
{bot:"Thank you! Have a great day!",ar:"شكراً! يوم سعيد!",keys:["thanks","thank","goodbye","bye"]}
]}
];

function A(s){return (s||"").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
window._evAttr=A;

window.engVoiceHome=function(){
var a=document.getElementById("eng-app");if(!a)return;
var h='<button class="btn" style="background:#374151;padding:6px 12px;font-size:.8rem;margin-bottom:12px" onclick="engHome()">← رجوع</button>';
h+='<h2 style="margin-bottom:6px">🎤 تدريب المحادثة الصوتية</h2>';
h+='<p style="color:#9ca3af;font-size:.85rem;margin-bottom:14px">اختر موقفاً، اضغط المايك، وتكلم بالإنجليزية — الموقع يسمعك ويرد عليك!</p>';
h+='<div style="display:flex;flex-direction:column;gap:10px">';
SCENARIOS.forEach(function(sc){
h+='<div onclick="engVoiceStart(\''+sc.id+'\')" style="background:#070a12;border:1px solid #1f2937;border-radius:14px;padding:14px;cursor:pointer;display:flex;align-items:center;gap:12px"><div style="font-size:1.8rem">'+sc.icon+'</div><div style="flex:1"><h3 style="font-size:.95rem;margin-bottom:2px">'+sc.title+'</h3><p style="color:#9ca3af;font-size:.8rem">'+sc.titleAr+'</p></div><div style="font-size:1.2rem">▶️</div></div>';
});
h+='</div>';
a.innerHTML=h;
};

window.engVoiceStart=function(id){
var sc=SCENARIOS.find(function(s){return s.id===id;});if(!sc)return;
window._vc={sc:sc,step:0,history:[],lastAuto:-1};
engVoiceRender();
};

window.engVoiceRender=function(){
var vc=window._vc,a=document.getElementById("eng-app");if(!vc||!a)return;
var step=vc.sc.steps[vc.step];
if(!step){
var h='<button class="btn" style="background:#374151;padding:6px 12px;font-size:.8rem;margin-bottom:12px" onclick="engVoiceHome()">← رجوع</button>';
h+='<div style="text-align:center;padding:20px"><div style="font-size:3rem">🎉</div><h2 style="color:#34d399;margin:10px 0">أحسنت! خلصت المحادثة!</h2>';
h+='<button class="btn btn-green" style="margin-top:10px;margin-bottom:8px;width:100%" onclick="engVoiceStart(\''+vc.sc.id+'\')">🔄 جرب مرة ثانية</button>';
h+='<button class="btn" style="background:#374151;width:100%" onclick="engVoiceHome()">اختر موقفاً آخر</button></div>';
a.innerHTML=h;return;
}
var h='<button class="btn" style="background:#374151;padding:6px 12px;font-size:.8rem;margin-bottom:12px" onclick="engVoiceHome()">← رجوع</button>';
h+='<h2 style="margin-bottom:4px">'+vc.sc.icon+' '+vc.sc.title+'</h2>';
h+='<p style="color:#9ca3af;font-size:.82rem;margin-bottom:12px">'+vc.sc.titleAr+' — خطوة '+(vc.step+1)+'/'+vc.sc.steps.length+'</p>';
h+='<div style="max-height:200px;overflow-y:auto;background:#070a12;border:1px solid #1f2937;border-radius:14px;padding:12px;margin-bottom:12px" id="vc-hist">';
vc.history.forEach(function(it){
if(it.who==="bot")h+='<div style="margin-bottom:10px"><div style="font-size:.72rem;color:#93c5fd;margin-bottom:2px">🤖</div><p style="color:#fff;font-size:.9rem;direction:ltr;margin-bottom:2px">'+A(it.text)+'</p><p style="color:#9ca3af;font-size:.78rem">'+A(it.ar)+'</p></div>';
else h+='<div style="margin-bottom:10px;text-align:left"><div style="font-size:.72rem;color:#34d399;margin-bottom:2px">👤 أنت</div><p style="color:#34d399;font-size:.9rem;direction:ltr">'+A(it.text)+'</p></div>';
});
h+='</div>';
h+='<div style="background:#1e3a8a;border-radius:14px;padding:14px;margin-bottom:12px"><div style="font-size:.72rem;color:#93c5fd;margin-bottom:4px">🤖 الخصم</div><p style="color:#fff;font-size:.95rem;direction:ltr;margin-bottom:6px">'+A(step.bot)+'</p><p style="color:#c7d2fe;font-size:.8rem">'+A(step.ar)+'</p><button class="btn" style="margin-top:8px;padding:6px 12px;font-size:.82rem;background:#8b5cf6" data-say="'+A(step.bot)+'" onclick="engSpeak(this.dataset.say)">🔊 استمع</button></div>';
h+='<div style="background:#070a12;border:1px solid #10b981;border-radius:14px;padding:14px;text-align:center">';
h+='<p style="color:#9ca3af;font-size:.82rem;margin-bottom:10px">🎤 اضغط وتكلم بالإنجليزية:</p>';
h+='<button id="vc-mic" class="btn btn-green" style="width:100%;padding:14px;font-size:1.05rem" onclick="engVoiceListen()">🎤 اضغط للتحدث</button>';
h+='<p id="vc-status" style="color:#9ca3af;font-size:.8rem;margin-top:10px"></p>';
h+='<div style="margin-top:10px"><input id="vc-text" placeholder="أو اكتب إجابتك بالإنجليزية..." style="margin:0;direction:ltr" onkeypress="if(event.key===\'Enter\')engVoiceTextSubmit()"><button class="btn" style="margin-top:6px;background:#374151" onclick="engVoiceTextSubmit()">إرسال نصي</button></div>';
h+='</div>';
a.innerHTML=h;
if(vc.lastAuto!==vc.step){vc.lastAuto=vc.step;setTimeout(function(){if(window.engSpeak)engSpeak(step.bot);},300);}
var he=document.getElementById("vc-hist");if(he)he.scrollTop=he.scrollHeight;
};

var _rec=null;
window.engVoiceListen=function(){
var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(!SR){alert("متصفحك ما يدعم التعرف على الصوت. جرب Chrome على أندرويد أو استخدم خانة الكتابة.");return;}
if(_rec){try{_rec.stop();}catch(e){}}
_rec=new SR();_rec.lang="en-US";_rec.interimResults=false;_rec.maxAlternatives=1;
var st=document.getElementById("vc-status"),mb=document.getElementById("vc-mic");
if(st)st.innerText="🎤 جاري الاستماع...";
if(mb){mb.innerText="🔴 استمع...";mb.disabled=true;}
_rec.onresult=function(e){var t=e.results[0][0].transcript;_rec=null;evCheck(t);};
_rec.onerror=function(e){_rec=null;if(st)st.innerText="❌ خطأ: "+e.error;if(mb){mb.innerText="🎤 اضغط للتحدث";mb.disabled=false;}};
_rec.onend=function(){if(_rec){_rec=null;if(st)st.innerText="لم يتم التقاط صوت";if(mb){mb.innerText="🎤 اضغط للتحدث";mb.disabled=false;}}};
_rec.start();
};

window.engVoiceTextSubmit=function(){
var inp=document.getElementById("vc-text");if(!inp)return;
var t=inp.value.trim();if(!t)return;inp.value="";evCheck(t);
};

function evCheck(text){
var vc=window._vc;if(!vc)return;
var step=vc.sc.steps[vc.step];
var low=text.toLowerCase();
var m=step.keys.filter(function(k){return low.indexOf(k)!==-1;});
vc.history.push({who:"user",text:text});
if(m.length>0){
vc.history.push({who:"bot",text:"✅ Great! You said it right.",ar:"أحسنت! نطقك واضح."});
if(window.showToast)window.showToast("✅ ممتاز!","success");else alert("✅ ممتاز!");
vc.step++;
}else{
vc.history.push({who:"bot",text:"🤔 I heard: \""+text+"\". Try saying something like: "+step.bot,ar:"لم أفهم تماماً. حاول مرة أخرى."});
if(window.showToast)window.showToast("🤔 حاول مرة أخرى","warning");
}
engVoiceRender();
}
})();
