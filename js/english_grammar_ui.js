(function(){
// ننتظر تحميل الصفحة الرئيسية للإنجليزي ثم نضيف الزر
function injectBtn(){
  var app=document.getElementById("eng-app");
  if(!app) return;
  if(document.querySelectorAll('#eng-grammar-btn').length>1){document.querySelectorAll('#eng-grammar-btn').forEach(function(e,i){if(i>0)e.remove();});return;}
  if(document.getElementById("eng-grammar-btn")) return;
  // نتأكد إنو احنا في الصفحة الرئيسية للإنجليزي (فيها كلمة "اختر مستواك")
  if(app.innerText.indexOf("اختر مستواك") === -1) return;
  if(!window._ENG_GRAMMAR) return; // ننتظر تحميل بيانات القواعد

  var b=document.createElement("div");
  b.id="eng-grammar-btn";
  b.style.cssText="margin-top:10px;background:linear-gradient(135deg,#8b5cf6,#ec4899);border-radius:16px;padding:14px;cursor:pointer;text-align:center;color:#fff";
  b.onclick=engGrammarHome;
  b.innerHTML='<div style="font-size:1.9rem">📚</div><h3 style="font-size:.95rem;margin:6px 0">دروس القواعد (Grammar)</h3><p style="font-size:.78rem;opacity:.9">6 قواعد أساسية بشرح مبسط وأمثلة!</p>';
  app.appendChild(b);
}

window.engGrammarHome=function(){
  var a=document.getElementById("eng-app");if(!a)return;
  var list=window._ENG_GRAMMAR||[];
  if(!list.length){ console.log('❌ _ENG_GRAMMAR مو محمّل!'); }
  var h='<button class="btn" style="background:#374151;padding:6px 12px;font-size:.8rem;margin-bottom:12px" onclick="engHome()">← رجوع</button>';
  h+='<h2 style="margin-bottom:6px">📚 دروس القواعد</h2>';
  h+='<p style="color:#9ca3af;font-size:.85rem;margin-bottom:14px">تعلّم كيف تركب الجُمل صح — 6 قواعد أساسية.</p>';
  h+='<div style="display:flex;flex-direction:column;gap:8px">';
  list.forEach(function(g){
    h+='<div onclick="engGrammarLesson(\''+g.id+'\')" style="background:#070a12;border:1px solid #1f2937;border-radius:14px;padding:14px;cursor:pointer;display:flex;align-items:center;gap:12px"><div style="font-size:1.8rem">'+g.icon+'</div><div style="flex:1"><h3 style="font-size:.95rem;margin-bottom:2px">'+g.title+'</h3><p style="color:#9ca3af;font-size:.8rem">'+g.titleAr+'</p></div><div style="font-size:1.2rem">▶️</div></div>';
  });
  h+='</div>';
  a.innerHTML=h;
};

window.engGrammarLesson=function(id){
  var list=window._ENG_GRAMMAR||[];
  if(!list.length){ console.log('❌ _ENG_GRAMMAR مو محمّل!'); }
  var g=list.find(function(x){return x.id===id;});
  if(!g)return;
  var a=document.getElementById("eng-app");if(!a)return;
  var A=window._engAttr||function(s){return (s||"").replace(/</g,"&lt;");};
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
  if(!list.length){ console.log('❌ _ENG_GRAMMAR مو محمّل!'); }
  var g=list.find(function(x){return x.id===id;});
  if(!g)return;
  var q=g.quiz[qi],exp=document.getElementById("gg-"+qi+"-exp");
  if(oi===q.answer){btn.style.background="#10b981";btn.innerText="✅ "+btn.innerText;}
  else{btn.style.background="#ef4444";btn.innerText="❌ "+btn.innerText;}
  if(exp)exp.style.display="block";
};

// نحاول نضيف الزر كل ثانية (لأنو الصفحة الرئيسية للإنجليزي تتغير)
setInterval(injectBtn,800);
window.addEventListener("load",function(){setTimeout(injectBtn,1200);});
})();
