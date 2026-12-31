(function(){
var RECIPES=[
  {t:"🔨 Crafting Table", r:"4 Wood Planks (2×2)"},
  {t:"🔥 Furnace", r:"8 Cobblestone (3×3)"},
  {t:"🛏️ Bed", r:"3 Wool + 3 Planks"},
  {t:"⚔️ Iron Sword", r:"2 Iron Ingot + 1 Stick"},
  {t:"⛏️ Iron Pickaxe", r:"3 Iron Ingot + 2 Sticks"},
  {t:"🛡️ Iron Armor (كامل)", r:"24 Iron Ingot"},
  {t:"🏹 Bow", r:"3 Sticks + 3 String"},
  {t:"🧨 TNT", r:"5 Gunpowder + 4 Sand"},
  {t:"🪣 Bucket", r:"3 Iron Ingot"},
  {t:"🧭 Compass", r:"4 Iron Ingot + 1 Redstone"},
  {t:"🕰️ Clock", r:"4 Gold Ingot + 1 Redstone"},
  {t:"📦 Chest", r:"8 Wood Planks (3×3)"},
  {t:"⚔️ Diamond Sword", r:"2 Diamond + 1 Stick"},
  {t:"🛡️ Diamond Armor", r:"24 Diamond"},
  {t:"🎯 Enchanting Table", r:"4 Obsidian + 2 Diamond + 1 Book"}
];
var MOBS=[
  {n:"Zombie", hp:20, dmg:3, drop:"Rotten Flesh, Iron Ingot"},
  {n:"Skeleton", hp:20, dmg:4, drop:"Bone, Arrow, Bow"},
  {n:"Creeper", hp:20, dmg:25, drop:"Gunpowder"},
  {n:"Spider", hp:16, dmg:2, drop:"String, Spider Eye"},
  {n:"Enderman", hp:40, dmg:7, drop:"Ender Pearl"},
  {n:"Witch", hp:26, dmg:6, drop:"Redstone, Glowstone, Potion"},
  {n:"Blaze", hp:20, dmg:6, drop:"Blaze Rod"},
  {n:"Ghast", hp:10, dmg:17, drop:"Ghast Tear"},
  {n:"Piglin", hp:16, dmg:5, drop:"Gold, Crying Obsidian"}
];

function mcBuild(){
  var s=document.getElementById("sec-minecraft");
  if(!s||s.dataset.built)return;
  s.dataset.built="1";
  s.innerHTML='<div class="tool-box"><div id="mc-app"></div></div>';
  mcHome();
}

window.mcHome=function(){
  var app=document.getElementById("mc-app");if(!app)return;
  var h='<h2 style="margin-bottom:6px">⛏️ أدوات ماينكرافت</h2>';
  h+='<p style="color:#9ca3af;font-size:.85rem;margin-bottom:14px">كل ما يحتاجه لاعب Minecraft في مكان واحد.</p>';
  h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">';
  h+='<div onclick="mcRecipes()" style="background:linear-gradient(135deg,#10b981,#059669);border-radius:14px;padding:16px;cursor:pointer;text-align:center;color:#fff"><div style="font-size:2rem">📖</div><h3 style="font-size:.9rem;margin:6px 0">وصفات Crafting</h3><p style="font-size:.72rem;opacity:.9">15 وصفة أساسية</p></div>';
  h+='<div onclick="mcCalc()" style="background:linear-gradient(135deg,#3b82f6,#1e40af);border-radius:14px;padding:16px;cursor:pointer;text-align:center;color:#fff"><div style="font-size:2rem">🧮</div><h3 style="font-size:.9rem;margin:6px 0">حاسبة البناء</h3><p style="font-size:.72rem;opacity:.9">كم بلوك تحتاج؟</p></div>';
  h+='<div onclick="mcMobs()" style="background:linear-gradient(135deg,#ef4444,#991b1b);border-radius:14px;padding:16px;cursor:pointer;text-align:center;color:#fff"><div style="font-size:2rem">👹</div><h3 style="font-size:.9rem;margin:6px 0">جدول الموبات</h3><p style="font-size:.72rem;opacity:.9">HP، ضرر، دروب</p></div>';
  h+='<div onclick="mcCmd()" style="background:linear-gradient(135deg,#8b5cf6,#6d28d9);border-radius:14px;padding:16px;cursor:pointer;text-align:center;color:#fff"><div style="font-size:2rem">⌨️</div><h3 style="font-size:.9rem;margin:6px 0">مولّد أوامر</h3><p style="font-size:.72rem;opacity:.9">tp / give / summon</p></div>';
  h+='</div>';
  app.innerHTML=h;
};

window.mcRecipes=function(){
  var app=document.getElementById("mc-app");if(!app)return;
  var h='<button class="btn" style="background:#374151;padding:6px 12px;font-size:.8rem;margin-bottom:12px" onclick="mcHome()">← رجوع</button>';
  h+='<h2 style="margin-bottom:12px">📖 وصفات Crafting</h2>';
  h+='<div style="display:flex;flex-direction:column;gap:8px">';
  RECIPES.forEach(function(r){
    h+='<div style="background:#070a12;border:1px solid #1f2937;border-radius:12px;padding:12px"><h3 style="color:#60a5fa;font-size:.92rem;margin-bottom:4px">'+r.t+'</h3><p style="color:#9ca3af;font-size:.82rem">'+r.r+'</p></div>';
  });
  h+='</div>';
  app.innerHTML=h;
};

window.mcCalc=function(){
  var app=document.getElementById("mc-app");if(!app)return;
  var h='<button class="btn" style="background:#374151;padding:6px 12px;font-size:.8rem;margin-bottom:12px" onclick="mcHome()">← رجوع</button>';
  h+='<h2 style="margin-bottom:12px">🧮 حاسبة البناء</h2>';
  h+='<p style="color:#9ca3af;font-size:.82rem;margin-bottom:12px">احسب عدد البلوكات المطلوبة.</p>';
  h+='<input type="number" id="mc-w" placeholder="العرض (W)">';
  h+='<input type="number" id="mc-l" placeholder="الطول (L)">';
  h+='<input type="number" id="mc-h" placeholder="الارتفاع (H)">';
  h+='<button class="btn btn-green" style="width:100%;margin-bottom:12px" onclick="mcCalcRun()">احسب</button>';
  h+='<div id="mc-calc-res"></div>';
  app.innerHTML=h;
};

window.mcCalcRun=function(){
  var w=parseFloat(document.getElementById("mc-w").value)||0;
  var l=parseFloat(document.getElementById("mc-l").value)||0;
  var h=parseFloat(document.getElementById("mc-h").value)||0;
  if(w<=0||l<=0||h<=0)return alert("أدخل الأبعاد أولاً!");
  var floorC=Math.ceil(w*l), wallsC=Math.ceil((2*w+2*l)*h), roof=Math.ceil(w*l*1.1);
  var res=document.getElementById("mc-calc-res");
  res.innerHTML='<div style="background:#070a12;border:1px solid #10b981;border-radius:14px;padding:14px"><h3 style="color:#34d399;margin-bottom:10px">📊 النتيجة</h3><div style="display:flex;flex-direction:column;gap:8px"><div style="display:flex;justify-content:space-between"><span>🟫 الأرضية:</span><strong style="color:#60a5fa">'+floorC+' بلوك</strong></div><div style="display:flex;justify-content:space-between"><span>🧱 الجدران:</span><strong style="color:#60a5fa">'+wallsC+' بلوك</strong></div><div style="display:flex;justify-content:space-between"><span>🏠 السقف:</span><strong style="color:#60a5fa">'+roof+' بلوك</strong></div><div style="display:flex;justify-content:space-between;border-top:1px solid #1f2937;padding-top:8px;margin-top:8px"><span style="color:#fbbf24">📦 الإجمالي:</span><strong style="color:#fbbf24;font-size:1.1rem">'+(floorC+wallsC+roof)+' بلوك</strong></div></div></div>';
};

window.mcMobs=function(){
  var app=document.getElementById("mc-app");if(!app)return;
  var h='<button class="btn" style="background:#374151;padding:6px 12px;font-size:.8rem;margin-bottom:12px" onclick="mcHome()">← رجوع</button>';
  h+='<h2 style="margin-bottom:12px">👹 جدول الموبات</h2>';
  h+='<div style="display:flex;flex-direction:column;gap:8px">';
  MOBS.forEach(function(m){
    h+='<div style="background:#070a12;border:1px solid #1f2937;border-radius:12px;padding:12px"><h3 style="color:#ef4444;font-size:.92rem;margin-bottom:6px">'+m.n+'</h3><div style="display:flex;gap:10px;font-size:.78rem"><span style="color:#34d399">❤️ HP: '+m.hp+'</span><span style="color:#fbbf24">⚔️ الضرر: '+m.dmg+'</span></div><p style="color:#9ca3af;font-size:.78rem;margin-top:4px">📦 الدروب: '+m.drop+'</p></div>';
  });
  h+='</div>';
  app.innerHTML=h;
};

window.mcCmd=function(){
  var app=document.getElementById("mc-app");if(!app)return;
  var h='<button class="btn" style="background:#374151;padding:6px 12px;font-size:.8rem;margin-bottom:12px" onclick="mcHome()">← رجوع</button>';
  h+='<h2 style="margin-bottom:12px">⌨️ مولّد الأوامر</h2>';
  h+='<select id="mc-type" onchange="mcCmdForm()" style="margin-bottom:10px"><option value="give">/give - إعطاء عنصر</option><option value="tp">/tp - نقل لاعب</option><option value="summon">/summon - استدعاء مخلوق</option><option value="effect">/effect - تأثير</option><option value="weather">/weather - الطقس</option><option value="time">/time - الوقت</option></select>';
  h+='<div id="mc-form"></div>';
  h+='<div id="mc-cmd-out" style="display:none;background:#070a12;border:1px solid #10b981;border-radius:12px;padding:12px;margin-top:12px"><p style="color:#34d399;font-size:.8rem;margin-bottom:6px">📋 الأمر:</p><p id="mc-cmd-text" style="color:#fff;font-family:monospace;font-size:.85rem;direction:ltr;word-break:break-all;margin-bottom:8px"></p><button class="btn btn-green" style="width:100%" onclick="mcCopyCmd()">نسخ</button></div>';
  app.innerHTML=h;
  mcCmdForm();
};

window.mcCmdForm=function(){
  var type=document.getElementById("mc-type").value;
  var form=document.getElementById("mc-form");if(!form)return;
  var h="";
  if(type==="give"){
    h+='<input type="text" id="mc-player" placeholder="اسم اللاعب" value="@p">';
    h+='<input type="text" id="mc-item" placeholder="اسم العنصر (مثل: diamond_sword)">';
    h+='<input type="number" id="mc-count" placeholder="العدد" value="1">';
  } else if(type==="tp"){
    h+='<input type="text" id="mc-player" placeholder="اللاعب" value="@p">';
    h+='<input type="number" id="mc-x" placeholder="X" value="0">';
    h+='<input type="number" id="mc-y" placeholder="Y" value="64">';
    h+='<input type="number" id="mc-z" placeholder="Z" value="0">';
  } else if(type==="summon"){
    h+='<input type="text" id="mc-entity" placeholder="المخلوق (مثل: zombie)">';
    h+='<input type="number" id="mc-x" placeholder="X" value="0">';
    h+='<input type="number" id="mc-y" placeholder="Y" value="64">';
    h+='<input type="number" id="mc-z" placeholder="Z" value="0">';
  } else if(type==="effect"){
    h+='<input type="text" id="mc-player" placeholder="اللاعب" value="@p">';
    h+='<input type="text" id="mc-effect" placeholder="التأثير (مثل: speed)">';
    h+='<input type="number" id="mc-dur" placeholder="المدة (ثواني)" value="60">';
    h+='<input type="number" id="mc-amp" placeholder="القوة (0-255)" value="1">';
  } else if(type==="weather"){
    h+='<select id="mc-weather"><option value="clear">☀️ صافي</option><option value="rain">🌧️ مطر</option><option value="thunder">⛈️ رعد</option></select>';
  } else if(type==="time"){
    h+='<select id="mc-time"><option value="day">☀️ نهار</option><option value="noon">🕛 ظهر</option><option value="night">🌙 ليل</option><option value="midnight">🕛 منتصف الليل</option><option value="sunrise">🌅 شروق</option><option value="sunset">🌇 غروب</option></select>';
  }
  h+='<button class="btn btn-green" style="width:100%" onclick="mcGenCmd()">توليد الأمر</button>';
  form.innerHTML=h;
};

window.mcGenCmd=function(){
  var type=document.getElementById("mc-type").value;
  var cmd="";
  if(type==="give"){
    var p=document.getElementById("mc-player").value||"@p";
    var it=document.getElementById("mc-item").value.trim();
    var c=document.getElementById("mc-count").value||"1";
    if(!it)return alert("اكتب اسم العنصر!");
    cmd="/give "+p+" minecraft:"+it+" "+c;
  } else if(type==="tp"){
    var p=document.getElementById("mc-player").value||"@p";
    var x=document.getElementById("mc-x").value||"0";
    var y=document.getElementById("mc-y").value||"64";
    var z=document.getElementById("mc-z").value||"0";
    cmd="/tp "+p+" "+x+" "+y+" "+z;
  } else if(type==="summon"){
    var e=document.getElementById("mc-entity").value.trim();
    var x=document.getElementById("mc-x").value||"0";
    var y=document.getElementById("mc-y").value||"64";
    var z=document.getElementById("mc-z").value||"0";
    if(!e)return alert("اكتب اسم المخلوق!");
    cmd="/summon minecraft:"+e+" "+x+" "+y+" "+z;
  } else if(type==="effect"){
    var p=document.getElementById("mc-player").value||"@p";
    var ef=document.getElementById("mc-effect").value.trim();
    var d=document.getElementById("mc-dur").value||"60";
    var a=document.getElementById("mc-amp").value||"1";
    if(!ef)return alert("اكتب اسم التأثير!");
    cmd="/effect give "+p+" minecraft:"+ef+" "+d+" "+a;
  } else if(type==="weather"){
    cmd="/weather "+document.getElementById("mc-weather").value;
  } else if(type==="time"){
    cmd="/time set "+document.getElementById("mc-time").value;
  }
  document.getElementById("mc-cmd-text").innerText=cmd;
  document.getElementById("mc-cmd-out").style.display="block";
};

window.mcCopyCmd=function(){
  var t=document.getElementById("mc-cmd-text").innerText;
  navigator.clipboard.writeText(t).then(function(){
    if(window.showToast)window.showToast("✅ تم نسخ الأمر!","success");else alert("✅ تم نسخ الأمر!");
  });
};

window.addEventListener("load",function(){setTimeout(mcBuild,800);});
setInterval(function(){if(!document.getElementById("sec-minecraft").dataset.built)mcBuild();},3000);
})();
