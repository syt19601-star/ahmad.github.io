(function(){
function speak(t){if(!window.speechSynthesis)return;window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang="en-US";u.rate=.9;window.speechSynthesis.speak(u);}
window.engSpeak=function(t){speak(t);};
function getProg(){try{return JSON.parse(localStorage.getItem("eng_progress")||"{}");}catch(e){return{};}}
function setProg(id){var p=getProg();p[id]={done:true,at:Date.now()};localStorage.setItem("eng_progress",JSON.stringify(p));}
function isDone(id){return!!(getProg()[id]&&getProg()[id].done);}
function attr(s){return (s||"").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
window._engAttr=attr;

var LEVELS={
A1:{title:"A1 — مبتدئ",icon:"🌱",desc:"أساسيات الحياة اليومية",lessons:[
{id:"a1_greet",icon:"👋",title:"Greetings",titleAr:"التحيات والتعريف",words:[
{en:"Hello",ar:"مرحباً",ex:"Hello! Nice to meet you.",exAr:"مرحباً! سعيد بلقائك."},
{en:"Good morning",ar:"صباح الخير",ex:"Good morning, how are you?",exAr:"صباح الخير، كيف حالك؟"},
{en:"My name is...",ar:"اسمي...",ex:"My name is Ahmad.",exAr:"اسمي أحمد."},
{en:"Nice to meet you",ar:"سعيد بلقائك",ex:"I'm Sara. Nice to meet you.",exAr:"أنا سارة. سعيد بلقائك."},
{en:"How are you?",ar:"كيف حالك؟",ex:"Hi Tom, how are you?",exAr:"مرحباً توم، كيف حالك؟"}],
phrases:[
{en:"What's your name?",ar:"ما اسمك؟"},
{en:"Where are you from?",ar:"من أين أنت؟"},
{en:"I'm from Syria.",ar:"أنا من سوريا."},
{en:"See you later!",ar:"أراك لاحقاً!"}],
dialogue:[
{who:"A",en:"Hi! I'm Ahmad. What's your name?",ar:"مرحباً! أنا أحمد. ما اسمك؟"},
{who:"B",en:"Hello Ahmad. My name is Tom.",ar:"مرحباً أحمد. اسمي توم."},
{who:"A",en:"Nice to meet you, Tom. Where are you from?",ar:"سعيد بلقائك يا توم. من أين أنت؟"},
{who:"B",en:"I'm from Canada. And you?",ar:"أنا من كندا. وأنت؟"},
{who:"A",en:"I'm from Syria.",ar:"أنا من سوريا."}],
quiz:[
{q:"شخص جديد قال لك: Nice to meet you — شو الرد الأنسب؟",options:["Nice to meet you too","Good night","Thank you very much","I'm sorry"],answer:0,explain:"الرد الطبيعي: Nice to meet you too (وأنا سعيد بلقائك أيضاً)"},
{q:"تبي تسأل شخص من وين هو — شو تقول؟",options:["How old are you?","Where are you from?","What time is it?","What's your name?"],answer:1,explain:"Where are you from? = من أين أنت؟"}]},
{id:"a1_rest",icon:"🍽️",title:"At the Restaurant",titleAr:"في المطعم",words:[
{en:"Menu",ar:"قائمة الطعام",ex:"Can I see the menu, please?",exAr:"ممكن أشوف قائمة الطعام؟"},
{en:"Order",ar:"يطلب",ex:"Are you ready to order?",exAr:"جاهز تطلب؟"},
{en:"Water",ar:"ماء",ex:"A glass of water, please.",exAr:"كأس ماء، لو سمحت."},
{en:"Bill",ar:"الفاتورة",ex:"Can I have the bill, please?",exAr:"ممكن الفاتورة، لو سمحت؟"},
{en:"Delicious",ar:"لذيذ",ex:"The food is delicious!",exAr:"الأكل لذيذ!"}],
phrases:[
{en:"A table for two, please.",ar:"طاولة لشخصين، لو سمحت."},
{en:"What do you recommend?",ar:"بماذا تنصح؟"},
{en:"I'd like a burger, please.",ar:"أريد برغر، لو سمحت."},
{en:"The bill, please.",ar:"الفاتورة، لو سمحت."}],
dialogue:[
{who:"W",en:"Good evening! Welcome. How many people?",ar:"مساء الخير! أهلاً. كم شخصاً؟"},
{who:"A",en:"A table for two, please.",ar:"طاولة لشخصين، لو سمحت."},
{who:"W",en:"Here's the menu. Are you ready to order?",ar:"هذه قائمة الطعام. جاهزون للطلب؟"},
{who:"A",en:"Yes. I'd like a burger and a glass of water, please.",ar:"نعم. أريد برغر وكأس ماء، لو سمحت."},
{who:"W",en:"Sure. Anything else?",ar:"بالتأكيد. أي شيء آخر؟"},
{who:"A",en:"No, thank you. The bill, please.",ar:"لا، شكراً. الفاتورة، لو سمحت."}],
quiz:[
{q:"في مطعم، النادل يسأل: Are you ready to order? شو معناها؟",options:["جاهز للدفع؟","جاهز للطلب؟","تحب الفاتورة؟","تبي ماء؟"],answer:1,explain:"Order = يطلب. المعنى: هل أنت جاهز للطلب؟"},
{q:"بدك تطلب الفاتورة — شو تقول؟",options:["The menu, please","The bill, please","A table, please","Water, please"],answer:1,explain:"The bill, please = الفاتورة لو سمحت."}]}
]},
A2:{title:"A2 — أساسي",icon:"🌿",desc:"مواقف عملية يومية",lessons:[]},
B1:{title:"B1 — متوسط",icon:"🌳",desc:"محادثات أعمق",lessons:[]},
B2:{title:"B2 — متقدم",icon:"🌲",desc:"طلاقة واحترافية",lessons:[]}
};
var current={level:null,lesson:null,tab:"words"};

// ===== دمج المستويات الجديدة =====
function mergeLevels(){
  if(window._ENG_A2_LESSONS && LEVELS.A2.lessons.length===0) LEVELS.A2.lessons=window._ENG_A2_LESSONS;
  if(window._ENG_B1_LESSONS && LEVELS.B1.lessons.length===0) LEVELS.B1.lessons=window._ENG_B1_LESSONS;
  if(window._ENG_B2_LESSONS && LEVELS.B2.lessons.length===0) LEVELS.B2.lessons=window._ENG_B2_LESSONS;
}

// ===== الصفحة الرئيسية =====
function build(){var s=document.getElementById("sec-english");if(!s||s.dataset.built)return;s.dataset.built="1";s.innerHTML='<div class="tool-box"><div id="eng-app"></div></div>';engHome();}
window.engHome=function(){
  mergeLevels();
  var a=document.getElementById("eng-app");if(!a)return;
  var h='<h2 style="margin-bottom:6px">🗣️ تعلم الإنجليزية الحقيقية</h2>';
  h+='<p style="color:#9ca3af;font-size:.85rem;margin-bottom:14px">فهم ومحادثة ونطق — مو ترجمة حرفية. اختر مستواك:</p>';
  h+='<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px">';
  for(var k in LEVELS){
    var L=LEVELS[k];
    var done=L.lessons.filter(function(l){return isDone(l.id);}).length;
    h+='<div onclick="engLevel(\''+k+'\')" style="background:#070a12;border:1px solid #1f2937;border-radius:16px;padding:14px;cursor:pointer;text-align:center">';
    h+='<div style="font-size:2rem">'+L.icon+'</div>';
    h+='<h3 style="font-size:.95rem;margin:6px 0">'+L.title+'</h3>';
    h+='<p style="color:#9ca3af;font-size:.75rem;margin-bottom:6px">'+L.desc+'</p>';
    h+='<div style="font-size:.72rem;color:#34d399">'+done+'/'+L.lessons.length+' دروس</div>';
    h+='</div>';
  }
  h+='</div>';

  // زر التدريب الصوتي
  h+='<div onclick="engVoiceHome()" style="margin-top:14px;background:linear-gradient(135deg,#10b981,#3b82f6);border-radius:16px;padding:14px;cursor:pointer;text-align:center;color:#fff">';
  h+='<div style="font-size:1.9rem">🎤</div><h3 style="font-size:.95rem;margin:6px 0">تدريب المحادثة الصوتية</h3><p style="font-size:.78rem;opacity:.9">تكلم بالإنجليزية والموقع يرد عليك!</p></div>';

  // زر القواعد (مرة وحدة فقط)
  h+='<div onclick="engGrammarHome()" style="margin-top:10px;background:linear-gradient(135deg,#8b5cf6,#ec4899);border-radius:16px;padding:14px;cursor:pointer;text-align:center;color:#fff">';
  h+='<div style="font-size:1.9rem">📚</div><h3 style="font-size:.95rem;margin:6px 0">دروس القواعد (Grammar)</h3><p style="font-size:.78rem;opacity:.9">6 قواعد أساسية بشرح مبسط وأمثلة!</p></div>';

  a.innerHTML=h;
};

window.engLevel=function(k){
  current.level=k;current.lesson=null;
  var L=LEVELS[k],a=document.getElementById("eng-app");if(!a)return;
  var h='<button class="btn" style="background:#374151;padding:6px 12px;font-size:.8rem;margin-bottom:12px" onclick="engHome()">← رجوع</button>';
  h+='<h2 style="margin-bottom:4px">'+L.icon+' '+L.title+'</h2>';
  h+='<p style="color:#9ca3af;font-size:.82rem;margin-bottom:14px">'+L.desc+'</p>';
  if(!L.lessons.length){h+='<p style="color:#9ca3af;text-align:center;padding:20px">🚧 قريباً — دروس هذا المستوى جاية!</p>';}
  else{
    h+='<div style="display:flex;flex-direction:column;gap:8px">';
    L.lessons.forEach(function(l){
      var d=isDone(l.id);
      h+='<div onclick="engLesson(\''+l.id+'\')" style="background:#070a12;border:1px solid '+(d?'#10b981':'#1f2937')+';border-radius:14px;padding:14px;cursor:pointer;display:flex;align-items:center;gap:12px">';
      h+='<div style="font-size:1.8rem">'+l.icon+'</div>';
      h+='<div style="flex:1"><h3 style="font-size:.95rem;margin-bottom:2px">'+l.title+'</h3><p style="color:#9ca3af;font-size:.8rem">'+l.titleAr+'</p></div>';
      h+='<div style="font-size:1.2rem">'+(d?'✅':'▶️')+'</div></div>';
    });
    h+='</div>';
  }
  a.innerHTML=h;
};

function findLesson(id){
  for(var k in LEVELS){var l=LEVELS[k].lessons.find(function(x){return x.id===id;});if(l)return l;}
  return null;
}

window.engLesson=function(id){
  var same=(current.lesson===id);
  current.lesson=id;
  if(!same) current.tab="words";
  var l=findLesson(id);if(!l)return;
  var a=document.getElementById("eng-app");if(!a)return;
  var h='<button class="btn" style="background:#374151;padding:6px 12px;font-size:.8rem;margin-bottom:12px" onclick="engLevel(\''+current.level+'\')">← رجوع</button>';
  h+='<h2 style="margin-bottom:4px">'+l.icon+' '+l.title+'</h2>';
  h+='<p style="color:#9ca3af;font-size:.85rem;margin-bottom:10px">'+l.titleAr+'</p>';
  h+='<div class="tabs" style="display:flex;gap:6px;overflow-x:auto;margin-bottom:12px">';
  [["words","📖 كلمات"],["phrases","💬 عبارات"],["dialogue","🎭 حوار"],["quiz","✏️ تمرين"]].forEach(function(t){
    h+='<button class="tab '+(current.tab===t[0]?'active':'')+'" onclick="engTab(\''+t[0]+'\')">'+t[1]+'</button>';
  });
  h+='</div><div id="eng-tab-body"></div>';
  a.innerHTML=h;
  renderTab();
};

window.engTab=function(t){current.tab=t;engLesson(current.lesson);};

function renderTab(){
  var l=findLesson(current.lesson),b=document.getElementById("eng-tab-body");if(!b||!l)return;
  var A=attr;
  if(current.tab==="words"){
    b.innerHTML=l.words.map(function(w){
      return '<div style="background:#070a12;border:1px solid #1f2937;border-radius:12px;padding:12px;margin-bottom:8px">'
        +'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">'
        +'<strong style="color:#60a5fa;font-size:1.05rem;direction:ltr">'+A(w.en)+'</strong>'
        +'<button class="btn" style="padding:6px 10px;font-size:.85rem;background:#8b5cf6" data-say="'+A(w.en)+'" onclick="engSpeak(this.dataset.say)">🔊</button></div>'
        +'<p style="color:#fbbf24;font-size:.88rem;margin-bottom:8px">'+A(w.ar)+'</p>'
        +'<div style="background:#111827;border-radius:8px;padding:8px"><p style="color:#fff;font-size:.85rem;direction:ltr;margin-bottom:4px">'+A(w.ex)+'</p><p style="color:#9ca3af;font-size:.78rem">'+A(w.exAr)+'</p></div></div>';
    }).join("");
  }
  else if(current.tab==="phrases"){
    b.innerHTML=l.phrases.map(function(p){
      return '<div style="background:#070a12;border:1px solid #1f2937;border-radius:12px;padding:12px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;gap:10px">'
        +'<div style="flex:1"><p style="color:#60a5fa;font-size:.95rem;direction:ltr;margin-bottom:4px">'+A(p.en)+'</p><p style="color:#9ca3af;font-size:.82rem">'+A(p.ar)+'</p></div>'
        +'<button class="btn" style="padding:8px 10px;font-size:.9rem;background:#8b5cf6" data-say="'+A(p.en)+'" onclick="engSpeak(this.dataset.say)">🔊</button></div>';
    }).join("");
  }
  else if(current.tab==="dialogue"){
    b.innerHTML='<button class="btn btn-green" style="width:100%;margin-bottom:10px" onclick="engPlayDialogue()">▶️ تشغيل الحوار كاملاً</button>'
      +l.dialogue.map(function(d){
        return '<div style="background:'+(d.who==="A"?"#1e3a8a":"#1f2937")+';border-radius:12px;padding:10px 14px;margin-bottom:6px;max-width:88%">'
          +'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px"><span style="font-size:.75rem;color:#93c5fd">'+A(d.who)+'</span>'
          +'<button class="btn" style="padding:3px 8px;font-size:.75rem;background:#8b5cf6" data-say="'+A(d.en)+'" onclick="engSpeak(this.dataset.say)">🔊</button></div>'
          +'<p style="color:#fff;font-size:.88rem;direction:ltr;margin-bottom:4px">'+A(d.en)+'</p>'
          +'<p style="color:#9ca3af;font-size:.78rem">'+A(d.ar)+'</p></div>';
      }).join("");
  }
  else if(current.tab==="quiz"){
    b.innerHTML='<p style="color:#9ca3af;font-size:.82rem;margin-bottom:12px">جاوب على الأسئلة لتكمل الدرس:</p>'
      +l.quiz.map(function(q,qi){
        return '<div style="background:#070a12;border:1px solid #1f2937;border-radius:12px;padding:14px;margin-bottom:10px">'
          +'<p style="color:#fff;margin-bottom:10px;font-size:.9rem">'+(qi+1)+'. '+A(q.q)+'</p>'
          +q.options.map(function(o,oi){
            return '<button class="btn" style="width:100%;margin-bottom:6px;background:#1f2937;text-align:right" onclick="engAnswer('+qi+','+oi+',this)">'+A(o)+'</button>';
          }).join("")
          +'<p id="eng-q-'+qi+'-exp" style="color:#34d399;font-size:.8rem;margin-top:6px;display:none">'+A(q.explain)+'</p></div>';
      }).join("")
      +'<button class="btn btn-green" style="width:100%;margin-top:10px" onclick="engFinishLesson()">✅ إنهاء الدرس</button>';
  }
}

window.engAnswer=function(qi,oi,btn){
  var l=findLesson(current.lesson),q=l.quiz[qi],exp=document.getElementById("eng-q-"+qi+"-exp");
  if(oi===q.answer){btn.style.background="#10b981";btn.innerText="✅ "+btn.innerText;}
  else{btn.style.background="#ef4444";btn.innerText="❌ "+btn.innerText;}
  if(exp)exp.style.display="block";
};

window.engFinishLesson=function(){
  setProg(current.lesson);
  if(window.showToast)window.showToast("🎉 أحسنت! خلصت الدرس!","success");else alert("🎉 أحسنت!");
  engLevel(current.level);
};

window.engPlayDialogue=function(){
  var l=findLesson(current.lesson);if(!l||!window.speechSynthesis)return;
  window.speechSynthesis.cancel();
  var i=0;
  function next(){
    if(i>=l.dialogue.length)return;
    var u=new SpeechSynthesisUtterance(l.dialogue[i].en);
    u.lang="en-US";u.rate=.9;
    u.onend=function(){i++;setTimeout(next,400);};
    window.speechSynthesis.speak(u);
  }
  next();
};

// ===== القواعد =====
window.engGrammarHome=function(){
  mergeLevels();
  var list=window._ENG_GRAMMAR||[];
  var a=document.getElementById("eng-app");if(!a)return;
  var h='<button class="btn" style="background:#374151;padding:6px 12px;font-size:.8rem;margin-bottom:12px" onclick="engHome()">← رجوع</button>';
  h+='<h2 style="margin-bottom:6px">📚 دروس القواعد</h2>';
  h+='<p style="color:#9ca3af;font-size:.85rem;margin-bottom:14px">تعلّم كيف تركب الجُمل صح — '+list.length+' قواعد أساسية.</p>';
  h+='<div style="display:flex;flex-direction:column;gap:8px">';
  list.forEach(function(g){
    h+='<div onclick="engGrammarLesson(\''+g.id+'\')" style="background:#070a12;border:1px solid #1f2937;border-radius:14px;padding:14px;cursor:pointer;display:flex;align-items:center;gap:12px">';
    h+='<div style="font-size:1.8rem">'+g.icon+'</div>';
    h+='<div style="flex:1"><h3 style="font-size:.95rem;margin-bottom:2px">'+g.title+'</h3><p style="color:#9ca3af;font-size:.8rem">'+g.titleAr+'</p></div>';
    h+='<div style="font-size:1.2rem">▶️</div></div>';
  });
  h+='</div>';
  a.innerHTML=h;
};

window.engGrammarLesson=function(id){
  var list=window._ENG_GRAMMAR||[];
  var g=list.find(function(x){return x.id===id;});
  if(!g)return;
  var a=document.getElementById("eng-app");if(!a)return;
  var A=attr;
  var h='<button class="btn" style="background:#374151;padding:6px 12px;font-size:.8rem;margin-bottom:12px" onclick="engGrammarHome()">← رجوع</button>';
  h+='<h2 style="margin-bottom:4px">'+g.icon+' '+g.title+'</h2>';
  h+='<p style="color:#9ca3af;font-size:.85rem;margin-bottom:12px">'+g.titleAr+'</p>';
  h+='<div style="background:#111827;border:1px solid #8b5cf6;border-radius:14px;padding:14px;margin-bottom:14px"><p style="color:#fbbf24;font-size:.85rem;margin-bottom:6px">📖 الشرح:</p><p style="color:#fff;font-size:.9rem;line-height:1.7">'+A(g.explain)+'</p></div>';
  h+='<h3 style="color:#60a5fa;font-size:.95rem;margin-bottom:10px">📝 أمثلة:</h3>';
  g.examples.forEach(function(ex){
    h+='<div style="background:#070a12;border:1px solid #1f2937;border-radius:12px;padding:12px;margin-bottom:8px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><p style="color:#fff;font-size:.9rem;direction:ltr;font-weight:600">'+A(ex.en)+'</p><button class="btn" style="padding:5px 9px;font-size:.8rem;background:#8b5cf6" data-say="'+A(ex.en)+'" onclick="engSpeak(this.dataset.say)">🔊</button></div><p style="color:#9ca3af;font-size:.82rem">'+A(ex.ar)+'</p></div>';
  });
  h+='<h3 style="color:#34d399;font-size:.95rem;margin:14px 0 10px">✏️ تمرين:</h3>';
  g.quiz.forEach(function(q,qi){
    h+='<div style="background:#070a12;border:1px solid #1f2937;border-radius:12px;padding:14px;margin-bottom:10px"><p style="color:#fff;margin-bottom:10px;font-size:.9rem">'+(qi+1)+'. '+A(q.q)+'</p>';
    q.options.forEach(function(o,oi){
      h+='<button class="btn" style="width:100%;margin-bottom:6px;background:#1f2937;text-align:right" onclick="engGrammarAns('+qi+','+oi+',this,\''+id+'\')">'+A(o)+'</button>';
    });
    h+='<p id="gg-'+qi+'-exp" style="color:#34d399;font-size:.8rem;margin-top:6px;display:none">'+A(q.explain)+'</p></div>';
  });
  a.innerHTML=h;
};

window.engGrammarAns=function(qi,oi,btn,id){
  var list=window._ENG_GRAMMAR||[];
  var g=list.find(function(x){return x.id===id;});
  if(!g)return;
  var q=g.quiz[qi],exp=document.getElementById("gg-"+qi+"-exp");
  if(oi===q.answer){btn.style.background="#10b981";btn.innerText="✅ "+btn.innerText;}
  else{btn.style.background="#ef4444";btn.innerText="❌ "+btn.innerText;}
  if(exp)exp.style.display="block";
};

// نحاول دمج المستويات والقواعد عند التحميل
window.addEventListener("load",function(){
  setTimeout(function(){mergeLevels();build();},800);
  setTimeout(function(){mergeLevels();if(document.getElementById("eng-app"))engHome();},2000);
});
console.log("✅ english.js v3 (نظيف)");
})();
