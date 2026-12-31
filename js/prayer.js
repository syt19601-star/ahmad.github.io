(function(){
var PRAYERS = [
  {key:"Fajr", name:"الفجر", icon:"🌅"},
  {key:"Dhuhr", name:"الظهر", icon:"☀️"},
  {key:"Asr", name:"العصر", icon:"🌤️"},
  {key:"Maghrib", name:"المغرب", icon:"🌇"},
  {key:"Isha", name:"العشاء", icon:"🌙"}
];

function uid(){return window.currentUser?window.currentUser.uid:"guest";}
function fmtTime(t){if(!t)return"---";var p=t.split(":");var h=parseInt(p[0]),m=parseInt(p[1]);var ampm=h<12?"ص":"م";var h12=h%12;if(h12===0)h12=12;return h12+":"+(m<10?"0"+m:m)+" "+ampm;}
function getLoc(){return JSON.parse(localStorage.getItem("prayer_loc")||"null")||{lat:33.5138,lng:36.2765,city:"دمشق"};}
function saveLoc(loc){localStorage.setItem("prayer_loc",JSON.stringify(loc));}

async function fetchTimes(){
  var loc=getLoc();
  var today=new Date();
  var d=today.getDate(),m=today.getMonth()+1,y=today.getFullYear();
  var url="https://api.aladhan.com/v1/timings/"+d+"-"+m+"-"+y+"?latitude="+loc.lat+"&longitude="+loc.lng+"&method=4";
  try{
    var r=await fetch(url);
    var j=await r.json();
    return {timings:j.data.timings, hijri:j.data.date.hijri};
  }catch(e){return null;}
}

function findNext(timings){
  var now=new Date();var nowMin=now.getHours()*60+now.getMinutes();
  for(var i=0;i<PRAYERS.length;i++){
    var t=timings[PRAYERS[i].key];
    if(!t)continue;
    var p=t.split(":");var pm=parseInt(p[0])*60+parseInt(p[1]);
    if(pm>nowMin)return {prayer:PRAYERS[i], minutes:pm-nowMin};
  }
  var f=timings.Fajr.split(":");var fm=parseInt(f[0])*60+parseInt(f[1]);
  return {prayer:PRAYERS[0], minutes:1440-nowMin+fm};
}

function build(){
  var s=document.getElementById("sec-prayer");if(!s||s.dataset.built)return;
  s.dataset.built="1";
  s.innerHTML='<div class="tool-box"><div id="pr-app"></div></div>';
  renderHome();
}

async function renderHome(){
  var app=document.getElementById("pr-app");if(!app)return;
  var loc=getLoc();
  app.innerHTML='<div style="text-align:center;padding:40px 0;color:#9ca3af">⏳ جاري جلب المواقيت...</div>';
  var data=await fetchTimes();
  if(!data){app.innerHTML='<p style="color:#ef4444;text-align:center">تعذر الاتصال بخدمة المواقيت. تحقق من الإنترنت.</p>';return;}
  var next=findNext(data.timings);
  var h=Math.floor(next.minutes/60),m=next.minutes%60;
  var h2='<h2 style="margin-bottom:6px">🕌 مواقيت الصلاة</h2>';
  h2+='<p style="color:#9ca3af;font-size:.85rem;margin-bottom:6px">📍 '+loc.city+'</p>';
  h2+='<p style="color:#34d399;font-size:.85rem;margin-bottom:14px">📅 '+data.hijri.day+' '+data.hijri.month.ar+' '+data.hijri.year+' هـ</p>';
  h2+='<div style="background:linear-gradient(135deg,#1e3a8a,#701a75);border-radius:16px;padding:18px;text-align:center;margin-bottom:14px;color:#fff">';
  h2+='<p style="font-size:.85rem;opacity:.9">الصلاة القادمة</p>';
  h2+='<h2 style="font-size:1.6rem;margin:6px 0">'+next.prayer.icon+' '+next.prayer.name+'</h2>';
  h2+='<p style="font-size:1.2rem;font-weight:800;color:#fbbf24">بعد '+h+' ساعة و '+m+' دقيقة</p>';
  h2+='</div>';
  h2+='<div style="display:flex;flex-direction:column;gap:8px">';
  PRAYERS.forEach(function(p){
    var t=data.timings[p.key]||"";
    h2+='<div style="background:#070a12;border:1px solid #1f2937;border-radius:12px;padding:12px 14px;display:flex;justify-content:space-between;align-items:center"><div style="display:flex;align-items:center;gap:10px"><span style="font-size:1.4rem">'+p.icon+'</span><strong style="color:#fff">'+p.name+'</strong></div><span style="color:#60a5fa;font-weight:700;font-size:1.05rem">'+fmtTime(t)+'</span></div>';
  });
  h2+='</div>';
  h2+='<div style="display:flex;gap:8px;margin-top:14px"><button class="btn" style="flex:1;background:#374151" onclick="prayerChangeLoc()">📍 تغيير الموقع</button><button class="btn btn-green" style="flex:1" onclick="prayerRefresh()">🔄 تحديث</button></div>';
  h2+='<div style="display:flex;gap:8px;margin-top:8px"><button class="btn btn-purple" style="flex:1" onclick="prayerAthkar()">📿 الأذكار</button><button class="btn btn-orange" style="flex:1" onclick="prayerAyah()">📖 آية اليوم</button></div>';
  app.innerHTML=h2;
}

var ATHKAR=[
  {t:"سبحان الله وبحمده، سبحان الله العظيم", c:100},
  {t:"لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير", c:10},
  {t:"اللهم صل وسلم على نبينا محمد", c:10},
  {t:"أستغفر الله العظيم وأتوب إليه", c:100},
  {t:"لا حول ولا قوة إلا بالله", c:100},
  {t:"سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر", c:33},
  {t:"اللهم إني أسألك العفو والعافية", c:1}
];

window.prayerAthkar=function(){
  var app=document.getElementById("pr-app");if(!app)return;
  var h='<button class="btn" style="background:#374151;padding:6px 12px;font-size:.8rem;margin-bottom:12px" onclick="prayerBack()">← رجوع</button>';
  h+='<h2 style="margin-bottom:6px">📿 أذكار الصباح والمساء</h2>';
  h+='<p style="color:#9ca3af;font-size:.85rem;margin-bottom:14px">اضغط على كل ذكر لعدّه.</p>';
  h+='<div style="display:flex;flex-direction:column;gap:10px">';
  ATHKAR.forEach(function(a,i){
    h+='<div style="background:#070a12;border:1px solid #1f2937;border-radius:12px;padding:14px;cursor:pointer" onclick="prayerCount('+i+',this)">';
    h+='<p style="color:#fff;font-size:.92rem;line-height:1.7;margin-bottom:8px">'+a.t+'</p>';
    h+='<div style="display:flex;justify-content:space-between;align-items:center"><span style="color:#34d399;font-size:.8rem">العدد المطلوب: '+a.c+'</span><span class="athkar-count" style="color:#fbbf24;font-weight:700;font-size:1rem">0 / '+a.c+'</span></div>';
    h+='</div>';
  });
  h+='</div>';
  app.innerHTML=h;
};

window.prayerCount=function(i,el){
  var counts=JSON.parse(localStorage.getItem("prayer_count_"+i)||"0");
  var c=ATHKAR[i].c;
  if(counts>=c){counts=0;}
  else {counts++;}
  localStorage.setItem("prayer_count_"+i,counts.toString());
  var sp=el.querySelector(".athkar-count");
  if(sp)sp.innerText=counts+" / "+c;
  if(counts===c&&window.showToast)window.showToast("✅ أكملت الذكر!","success");
};

window.prayerAyah=async function(){
  var app=document.getElementById("pr-app");if(!app)return;
  app.innerHTML='<div style="text-align:center;padding:40px 0;color:#9ca3af">⏳ جاري جلب الآية...</div>';
  try{
    var r=await fetch("https://api.alquran.cloud/v1/ayah/random/editions/quran-uthmani,ar.alafasy");
    var j=await r.json();
    var ayah=j.data[0].text;
    var num=j.data[0].numberInSurah;
    var surah=j.data[0].surah.name;
    var h='<button class="btn" style="background:#374151;padding:6px 12px;font-size:.8rem;margin-bottom:12px" onclick="prayerBack()">← رجوع</button>';
    h+='<h2 style="margin-bottom:6px">📖 آية اليوم</h2>';
    h+='<p style="color:#9ca3af;font-size:.85rem;margin-bottom:14px">'+surah+' - الآية '+num+'</p>';
    h+='<div style="background:#070a12;border:1px solid #10b981;border-radius:14px;padding:18px"><p style="color:#fff;font-size:1.05rem;line-height:1.9;text-align:center;font-family:serif">'+ayah+'</p></div>';
    h+='<button class="btn btn-green" style="width:100%;margin-top:12px" onclick="prayerAyah()">🔄 آية أخرى</button>';
    app.innerHTML=h;
  }catch(e){app.innerHTML='<p style="color:#ef4444;text-align:center">تعذر جلب الآية.</p>';}
};

window.prayerChangeLoc=function(){
  var app=document.getElementById("pr-app");if(!app)return;
  var h='<button class="btn" style="background:#374151;padding:6px 12px;font-size:.8rem;margin-bottom:12px" onclick="prayerBack()">← رجوع</button>';
  h+='<h2 style="margin-bottom:12px">📍 موقعك</h2>';
  h+='<input type="text" id="pr-city" placeholder="اكتب اسم المدينة (مثل: دمشق)">';
  h+='<button class="btn btn-green" style="width:100%;margin-bottom:10px" onclick="prayerSearchCity()">🔍 ابحث</button>';
  h+='<div id="pr-results"></div>';
  h+='<div style="margin-top:14px;padding-top:14px;border-top:1px solid #1f2937">';
  h+='<p style="color:#9ca3af;font-size:.8rem;margin-bottom:8px">أو أدخل الإحداثيات يدوياً:</p>';
  h+='<input type="number" id="pr-lat" placeholder="Latitude (مثال: 33.5138)" step="0.0001">';
  h+='<input type="number" id="pr-lng" placeholder="Longitude (مثال: 36.2765)" step="0.0001">';
  h+='<button class="btn btn-purple" style="width:100%;margin-top:8px" onclick="prayerSaveCoords()">📌 حفظ الموقع</button>';
  h+='</div>';
  app.innerHTML=h;
};

window.prayerSearchCity=async function(){
  var city=document.getElementById("pr-city").value.trim();
  if(!city)return alert("اكتب اسم المدينة!");
  var res=document.getElementById("pr-results");
  res.innerHTML='<p style="color:#9ca3af;font-size:.85rem">⏳ جاري البحث...</p>';
  try{
    var r=await fetch("https://geocoding-api.open-meteo.com/v1/search?name="+encodeURIComponent(city)+"&count=5&language=ar");
    var j=await r.json();
    if(!j.results||!j.results.length){res.innerHTML='<p style="color:#ef4444">لم نجد المدينة.</p>';return;}
    var h='<div style="display:flex;flex-direction:column;gap:6px">';
    j.results.forEach(function(c){
      h+='<button class="btn" style="background:#1f2937;text-align:right;width:100%" onclick="prayerPickCity(\''+c.name+'\','+c.latitude+','+c.longitude+')">'+c.name+(c.admin1?' - '+c.admin1:'')+(c.country?' ('+c.country+')':'')+'</button>';
    });
    h+='</div>';
    res.innerHTML=h;
  }catch(e){res.innerHTML='<p style="color:#ef4444">خطأ: '+e.message+'</p>';}
};

window.prayerPickCity=function(name,lat,lng){
  saveLoc({lat:lat,lng:lng,city:name});
  prayerBack();
};

window.prayerSaveCoords=function(){
  var lat=parseFloat(document.getElementById("pr-lat").value);
  var lng=parseFloat(document.getElementById("pr-lng").value);
  if(isNaN(lat)||isNaN(lng))return alert("أدخل إحداثيات صحيحة!");
  saveLoc({lat:lat,lng:lng,city:"موقع مخصص"});
  prayerBack();
};

window.prayerBack=function(){renderHome();};
window.prayerRefresh=function(){renderHome();};

window.addEventListener("load",function(){setTimeout(build,1000);});
})();
