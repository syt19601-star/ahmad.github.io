(function(){
window._MC_CATS = {
  beauty:{icon:"✨",title:"تأثيرات جمالية",color:"#8b5cf6"},
  build:{icon:"🏰",title:"بناء إبداعي",color:"#3b82f6"},
  move:{icon:"🚀",title:"حركة وطيران",color:"#10b981"},
  mobs:{icon:"🎭",title:"شخصيات ومخلوقات",color:"#ef4444"},
  world:{icon:"🌍",title:"بيئة وعالم",color:"#f59e0b"},
  tools:{icon:"🎁",title:"أدوات سحرية",color:"#ec4899"}
};

window._MC_COMMANDS = [
  // ===== الفئة 1: تأثيرات جمالية =====
  {cat:"beauty", icon:"🌈", name:"قوس قزح من الجزيئات", desc:"يصنع قوس قزح متحرك بألوان متدرجة حول اللاعب", cmd:"/execute at @p run particle minecraft:redstone ~ ~1 ~ 0 0 0 0 1", ver:"java", tip:"كرر الأمر مع تغيير الألوان لصنع قوس قزح كامل"},
  {cat:"beauty", icon:"✨", name:"نافورة نجوم", desc:"جزيئات نجمية تنفجر حول اللاعب", cmd:"/execute at @p run particle minecraft:end_rod ~ ~ ~ 0.5 0.5 0.5 0.1 50", ver:"java"},
  {cat:"beauty", icon:"💫", name:"دوامة سحرية", desc:"جزيئات ساحرة تدور حول اللاعب", cmd:"/execute at @p run particle minecraft:enchant ~ ~1 ~ 1 1 1 0.5 100", ver:"java"},
  {cat:"beauty", icon:"🔥", name:"لهب أخضر", desc:"لهب بلون أخضر ساحر", cmd:"/execute at @p run particle minecraft:witch ~ ~1 ~ 0.5 0.5 0.5 0.1 30", ver:"java"},
  {cat:"beauty", icon:"❄️", name:"ثلج متساقط", desc:"جزيئات ثلج حول اللاعب", cmd:"/execute at @p run particle minecraft:cloud ~ ~1 ~ 1 1 1 0.1 30", ver:"java"},
  {cat:"beauty", icon:"💎", name:"ألماس متلألئ", desc:"جزيئات ألماس متلألئة", cmd:"/execute at @p run particle minecraft:diamond_golem ~ ~ ~ 0.5 0.5 0.5 0.1 20", ver:"java", tip:"استخدم particle diamond_golem إذا كان الإصدار يدعمها"},
  {cat:"beauty", icon:"🌟", name:"انفجار نجوم", desc:"انفجار جزيئات نجمية", cmd:"/execute at @p run particle minecraft:flash ~ ~1 ~ 0.1 0.1 0.1 0 1", ver:"java"},
  {cat:"beauty", icon:"🎆", name:"ألعاب نارية آلية", desc:"ألعاب نارية تلقائية كل 5 ثواني", cmd:"/execute at @p run particle minecraft:firework ~ ~2 ~ 1 1 1 0.1 200", ver:"java", tip:"استخدم /effect @p night_vision 9999 للرؤية الليلية"},
  {cat:"beauty", icon:"🌊", name:"أمواج ماء", desc:"جزيئات ماء على شكل موجة", cmd:"/execute at @p run particle minecraft:splash ~ ~ ~ 2 0.1 2 0.1 50", ver:"java"},
  {cat:"beauty", icon:"🌌", name:"نجوم السماء", desc:"جزيئات نجوم حول اللاعب", cmd:"/execute at @p run particle minecraft:end_rod ~ ~2 ~ 3 3 3 0.05 200", ver:"java"},
  {cat:"beauty", icon:"🔮", name:"كرة سحرية", desc:"كرة جزيئات حول اللاعب", cmd:"/execute at @p run particle minecraft:witch ~ ~1 ~ 1.5 1.5 1.5 0 150", ver:"java"},
  {cat:"beauty", icon:"💚", name:"قلوب متطايرة", desc:"قلوب حمراء تتطاير", cmd:"/execute at @p run particle minecraft:heart ~ ~2 ~ 1 1 1 0.1 20", ver:"java"},
  {cat:"beauty", icon:"⚡", name:"برق", desc:"جزيئات برق", cmd:"/execute at @p run particle minecraft:electric_spark ~ ~1 ~ 0.5 0.5 0.5 0.1 30", ver:"java"},
  {cat:"beauty", icon:"🌸", name:"بتلات ورد", desc:"بتلات ورد متطايرة", cmd:"/execute at @p run particle minecraft:spore_blossom_air ~ ~1 ~ 1 1 1 0.1 20", ver:"java"},
  {cat:"beauty", icon:"🎨", name:"دخان ملون", desc:"دخان بجميع الألوان (يتطلب datapack)", cmd:"/execute at @p run particle minecraft:redstone ~ ~1 ~ 0 0 0 0 1 1 0 0.5 0 1", ver:"java", tip:"الأرقام الأخيرة تحدد اللون (أحمر أخضر أزرق)"}
];

// ===== الفئة 2: بناء إبداعي =====
window._MC_COMMANDS = window._MC_COMMANDS.concat([
  {cat:"build", icon:"🏗️", name:"منصة طيران", desc:"منصة كبيرة تحت اللاعب", cmd:"/fill ~-5 ~-1 ~-5 ~5 ~-1 ~5 stone", ver:"all"},
  {cat:"build", icon:"🎨", name:"لوحة ألوان", desc:"لوحة ألوان من 10 ألوان", cmd:"/fill ~-5 ~ ~ 10 1 1", ver:"all", tip:"عدل الأرقام لتغيير اللوحة"},
  {cat:"build", icon:"🏰", name:"برج دائري", desc:"يصنع برج دائري (استخدم /fill مع خطوات)", cmd:"/execute at @p run fill ~-5 ~ ~-5 ~5 ~+10 ~5 stone", ver:"java"},
  {cat:"build", icon:"🌉", name:"جسر سريع", desc:"جسر سريع للأمام", cmd:"/fill ~ ~-1 ~ ~ ~-1 ~30 stone", ver:"all"},
  {cat:"build", icon:"🧱", name:"جدار عملاق", desc:"جدار عملاق أمام اللاعب", cmd:"/fill ~-10 ~ ~10 ~10 ~20 ~10 stone", ver:"all"},
  {cat:"build", icon:"🎭", name:"تمثال بسيط", desc:"تمثال بسيط من 3 بلوكات", cmd:"/setblock ~ ~ ~ stone", ver:"all", tip:"كرر الأمر مع تغيير البلوكات"},
  {cat:"build", icon:"🏠", name:"بيت صغير", desc:"بيت صغير 5×5", cmd:"/fill ~-2 ~ ~-2 ~2 ~3 ~2 wooden_planks", ver:"all"},
  {cat:"build", icon:"🌈", name:"قوس قزح", desc:"قوس قزح من 7 ألوان", cmd:"/fill ~-3 ~ ~ ~3 ~3 ~ ~ ~", ver:"java", tip:"غيّر البلوكات لكل لون"},
  {cat:"build", icon:"⚪", name:"كرة ثلاثية", desc:"كرة صغيرة من البلوكات", cmd:"/fill ~-3 ~-3 ~-3 ~3 ~3 ~3 stone", ver:"all", tip:"استخدم /fill مع البعد الثاني"},
  {cat:"build", icon:"🔷", name:"منحوتة هندسية", desc:"مكعب سداسي", cmd:"/fill ~-2 ~ ~-2 ~2 ~2 ~2 diamond_block", ver:"all"},
  {cat:"build", icon:"🛤️", name:"طريق طويل", desc:"طريق من البلوكات السوداء", cmd:"/fill ~ ~-1 ~ ~ ~-1 ~50 coal_block", ver:"all"},
  {cat:"build", icon:"🌉", name:"جسر معلق", desc:"جسر في السماء", cmd:"/fill ~-2 ~10 ~ ~2 ~10 ~30 glass", ver:"all"},
  {cat:"build", icon:"🏔️", name:"جبل صغير", desc:"جبل صغير أمامك", cmd:"/fill ~ ~ ~ ~ ~5 ~30 stone", ver:"all"},
  {cat:"build", icon:"🌟", name:"منصة مضيئة", desc:"منصة مضيئة", cmd:"/fill ~-3 ~-1 ~-3 ~3 ~-1 ~3 sea_lantern", ver:"all"},
  {cat:"build", icon:"🌊", name:"بحيرة صغيرة", desc:"بحيرة صغيرة أمامك", cmd:"/fill ~ ~-1 ~ ~ ~-1 ~20 water", ver:"all"}
]);

// ===== الفئة 3: حركة وطيران =====
window._MC_COMMANDS = window._MC_COMMANDS.concat([
  {cat:"move", icon:"🦅", name:"طيران سريع", desc:"طيران سريع لمدة 10 دقائق", cmd:"/effect @p speed 600 3", ver:"all"},
  {cat:"move", icon:"🚀", name:"قفزة خارقة", desc:"قفزة عالية لمدة 5 دقائق", cmd:"/effect @p jump_boost 300 4", ver:"all"},
  {cat:"move", icon:"💨", name:"سرعة البرق", desc:"سرعة خارقة", cmd:"/effect @p speed 600 10", ver:"all"},
  {cat:"move", icon:"🪶", name:"خفيف كالريشة", desc:"لا تتأثر بالسقوط", cmd:"/effect @p slow_falling 9999 0", ver:"all"},
  {cat:"move", icon:"🧗", name:"تسلق الجدران", desc:"تسلق الجدران (Need jump boost)", cmd:"/effect @p jump_boost 9999 5", ver:"all"},
  {cat:"move", icon:"🌀", name:"تنقل فوري", desc:"تنقل للمكان الذي تنظر إليه", cmd:"/tp @p ~ ~ ~", ver:"java", tip:"استخدم مع /execute at @p anchored eyes positioned ^ ^ ^10 run tp @p ~ ~ ~"},
  {cat:"move", icon:"🕊️", name:"طيران حر", desc:"طيران بدون طيران", cmd:"/effect @p levitation 200 0", ver:"java"},
  {cat:"move", icon:"🏊", name:"سباحة سريعة", desc:"سباحة سريعة", cmd:"/effect @p dolphins_grace 9999 0", ver:"java"},
  {cat:"move", icon:"🦅", name:"طيران سريع إضافي", desc:"طيران فائق السرعة", cmd:"/effect @p speed 9999 5", ver:"all"},
  {cat:"move", icon:"🌪️", name:"قفز عالي جداً", desc:"قفز عالي جداً", cmd:"/effect @p jump_boost 9999 10", ver:"all"}
]);

// ===== الفئة 4: شخصيات ومخلوقات =====
window._MC_COMMANDS = window._MC_COMMANDS.concat([
  {cat:"mobs", icon:"🐉", name:"تنين إندر ضخم", desc:"تنين إندر عملاق", cmd:"/summon ender_dragon ~ ~2 ~ {Size:5}", ver:"java"},
  {cat:"mobs", icon:"👻", name:"شبح حارس", desc:"شبح يحرس المنطقة", cmd:"/summon vex ~ ~2 ~ {NoGravity:1b}", ver:"java"},
  {cat:"mobs", icon:"🐺", name:"جيش ذئاب", desc:"جيش من الذئاب الموالية", cmd:"/summon wolf ~ ~ ~ {Tame:1b,CollarColor:14b}", ver:"java", tip:"كرر الأمر 10 مرات"},
  {cat:"mobs", icon:"🦇", name:"سرب خفافيش", desc:"سرب خفافيش", cmd:"/summon bat ~ ~2 ~ {Silent:1b}", ver:"java"},
  {cat:"mobs", icon:"🐉", name:"زومبي عملاق", desc:"زومبي عملاق", cmd:"/summon zombie ~ ~ ~ {Size:5}", ver:"java"},
  {cat:"mobs", icon:"👻", name:"غول", desc:"غول (Ghast) صغير", cmd:"/summon ghast ~ ~5 ~ {ExplosionPower:3}", ver:"java"},
  {cat:"mobs", icon:"🐉", name:"شخصية NPC", desc:"شخصية NPC (تاجر)", cmd:"/summon villager ~ ~ ~ {VillagerData:{profession:wandering_trader}}", ver:"java"},
  {cat:"mobs", icon:"🧙", name:"ساحر شرير", desc:"ساحر شرير", cmd:"/summon evoker ~ ~ ~ {PersistenceRequired:1b}", ver:"java"},
  {cat:"mobs", icon:"👹", name:"شيطان", desc:"شيطان (Wither)", cmd:"/summon wither ~ ~5 ~", ver:"java"},
  {cat:"mobs", icon:"🐲", name:"تنين ناري", desc:"تنين ناري صغير", cmd:"/summon fireball ~ ~2 ~ {power:[1.0,1.0,1.0]}", ver:"java"},
  {cat:"mobs", icon:"🦁", name:"أسد", desc:"أسد ضخم", cmd:"/summon lion ~ ~ ~", ver:"bedrock"},
  {cat:"mobs", icon:"🐘", name:"فيل", desc:"فيل", cmd:"/summon elephant ~ ~ ~", ver:"bedrock"},
  {cat:"mobs", icon:"🦅", name:"نسر", desc:"نسر", cmd:"/summon eagle ~ ~2 ~", ver:"bedrock"},
  {cat:"mobs", icon:"🐺", name:"ذئب سريع", desc:"ذئب بسرعة البرق", cmd:"/summon wolf ~ ~ ~ {Attributes:[{Name:generic.movement_speed,Base:0.5}]}", ver:"java"},
  {cat:"mobs", icon:"👤", name:"شخصية لاعب", desc:"شخصية لاعب افتراضي", cmd:"/summon player ~ ~ ~ {Name:'\"شخصية\"'}", ver:"java"}
]);

// ===== الفئة 5: بيئة وعالم =====
window._MC_COMMANDS = window._MC_COMMANDS.concat([
  {cat:"world", icon:"☀️", name:"نهار دائم", desc:"نهار دائم في العالم", cmd:"/gamerule doDaylightCycle false\n/time set day", ver:"all"},
  {cat:"world", icon:"🌙", name:"ليل دائم", desc:"ليل دائم", cmd:"/gamerule doDaylightCycle false\n/time set midnight", ver:"all"},
  {cat:"world", icon:"🌧️", name:"مطر دائم", desc:"مطر دائم", cmd:"/weather rain 1000000", ver:"all"},
  {cat:"world", icon:"⛈️", name:"رعد دائم", desc:"رعد دائم", cmd:"/weather thunder 1000000", ver:"all"},
  {cat:"world", icon:"☀️", name:"صافي دائم", desc:"طقس صافي دائم", cmd:"/weather clear 1000000", ver:"all"},
  {cat:"world", icon:"🌊", name:"ماء لا نهائي", desc:"ماء لا نهائي (يتطلب خدعة)", cmd:"/fill ~-10 ~ ~-10 ~10 ~ ~10 water", ver:"all"},
  {cat:"world", icon:"🔥", name:"حرارة قصوى", desc:"حرارة قصوى", cmd:"/weather clear", ver:"all"},
  {cat:"world", icon:"❄️", name:"ثلج دائم", desc:"ثلج دائم", cmd:"/weather snow 1000000", ver:"bedrock"},
  {cat:"world", icon:"🌊", name:"محيط", desc:"محيط", cmd:"/fill ~-50 ~-5 ~-50 ~50 ~-5 ~50 water", ver:"all"},
  {cat:"world", icon:"🔥", name:"حريق", desc:"حريق دائم", cmd:"/gamerule doFireTick true", ver:"all"},
  {cat:"world", icon:"☠️", name:"وضع صعب", desc:"صعوبة قصوى", cmd:"/difficulty hard", ver:"all"},
  {cat:"world", icon:"🌱", name:"نمو سريع", desc:"نمو سريع للنباتات", cmd:"/gamerule randomTickSpeed 100", ver:"all"},
  {cat:"world", icon:"🌊", name:"عالم مغمور", desc:"عالم مغمور بالماء", cmd:"/fill ~-30 ~ ~-30 ~30 ~30 ~30 water", ver:"all"},
  {cat:"world", icon:"🧊", name:"تجمد العالم", desc:"تجمد العالم", cmd:"/fill ~-30 ~ ~-30 ~30 ~30 ~30 ice", ver:"all"},
  {cat:"world", icon:"🌋", name:"حمم", desc:"بحيرة حمم", cmd:"/fill ~-10 ~-1 ~-10 ~10 ~-1 ~10 lava", ver:"all"}
]);

// ===== الفئة 6: أدوات سحرية =====
window._MC_COMMANDS = window._MC_COMMANDS.concat([
  {cat:"tools", icon:"⚔️", name:"سيف الموت", desc:"سيف يقتل بضربة واحدة", cmd:"/give @p diamond_sword{Enchantments:[{id:sharpness,lvl:255}]}", ver:"java"},
  {cat:"tools", icon:"🏹", name:"قوس لانهائي", desc:"قوس بلا حدود", cmd:"/give @p bow{Enchantments:[{id:infinity,lvl:1}]}", ver:"java"},
  {cat:"tools", icon:"🛡️", name:"درع لا يُخترق", desc:"درع قوي", cmd:"/give @p diamond_chestplate{Enchantments:[{id:protection,lvl:255}]}", ver:"java"},
  {cat:"tools", icon:"⛏️", name:"فأس البرق", desc:"فأس يقطع بسرعة", cmd:"/give @p diamond_axe{Enchantments:[{id:efficiency,lvl:255}]}", ver:"java"},
  {cat:"tools", icon:"🎣", name:"قضيب الصيد السحري", desc:"قضيب صيد قوي", cmd:"/give @p fishing_rod{Enchantments:[{id:luck_of_the_sea,lvl:255}]}", ver:"java"},
  {cat:"tools", icon:"🏹", name:"قوس النار", desc:"قوس يطلق نار", cmd:"/give @p bow{Enchantments:[{id:flame,lvl:1}]}", ver:"java"},
  {cat:"tools", icon:"🎁", name:"صندوق هدايا", desc:"صندوق هدايا", cmd:"/give @p chest{display:{Name:'{\"text\":\"🎁 هدية\"}'}}", ver:"java"},
  {cat:"tools", icon:"🧪", name:"جرعة سحرية", desc:"جرعة سحرية", cmd:"/give @p potion{Potion:\"minecraft:healing\"}", ver:"java"},
  {cat:"tools", icon:"🪄", name:"عصا سحرية", desc:"عصا سحرية (سيف)", cmd:"/give @p stick{display:{Name:'{\"text\":\"🪄 عصا سحرية\"}'},Enchantments:[{id:sharpness,lvl:10}]}", ver:"java"},
  {cat:"tools", icon:"💎", name:"درع ألماس", desc:"درع ألماس", cmd:"/give @p diamond_chestplate{Enchantments:[{id:protection,lvl:10}]}", ver:"java"}
,
// ===== أوامر Bedrock إضافية =====
  {cat:"beauty", icon:"🎨", name:"دخان Bedrock", desc:"جزيئات دخان", cmd:"/particle minecraft:basic_smoke_particle ~ ~1 ~ 0.5 0.5 0.5 0.1 30", ver:"bedrock"},
  {cat:"beauty", icon:"💫", name:"نجوم Bedrock", desc:"جزيئات نجوم", cmd:"/particle minecraft:endrod ~ ~1 ~ 0.5 0.5 0.5 0.1 50", ver:"bedrock"},
  {cat:"beauty", icon:"💧", name:"ماء Bedrock", desc:"جزيئات ماء", cmd:"/particle minecraft:water_splash_particle ~ ~ ~ 1 0.5 1 0.1 30", ver:"bedrock"},
  {cat:"build", icon:"🏠", name:"منصة Bedrock", desc:"منصة تحت اللاعب", cmd:"/fill ~-5 ~-1 ~-5 ~5 ~-1 ~5 stone", ver:"bedrock"},
  {cat:"build", icon:"🌈", name:"لوحة ألوان Bedrock", desc:"لوحة ألوان", cmd:"/fill ~-3 ~ ~ ~3 ~3 ~ concrete", ver:"bedrock"},
  {cat:"move", icon:"🚀", name:"طيران Bedrock", desc:"طيران سريع", cmd:"/effect @p speed 600 3", ver:"bedrock"},
  {cat:"move", icon:"💨", name:"سرعة Bedrock", desc:"سرعة خارقة", cmd:"/effect @p speed 600 10", ver:"bedrock"},
  {cat:"move", icon:"🦅", name:"قفزة Bedrock", desc:"قفزة عالية", cmd:"/effect @p jump_boost 600 4", ver:"bedrock"},
  {cat:"mobs", icon:"🐉", name:"تنين Bedrock", desc:"تنين إندر", cmd:"/summon ender_dragon ~ ~2 ~", ver:"bedrock"},
  {cat:"mobs", icon:"👻", name:"شبح Bedrock", desc:"شبح يحرس", cmd:"/summon vex ~ ~2 ~", ver:"bedrock"},
  {cat:"mobs", icon:"🐺", name:"جيش ذئاب Bedrock", desc:"ذئاب موالية", cmd:"/summon wolf ~ ~ ~", ver:"bedrock"},
  {cat:"mobs", icon:"🐲", name:"زومبي Bedrock", desc:"زومبي", cmd:"/summon zombie ~ ~ ~", ver:"bedrock"},
  {cat:"world", icon:"☀️", name:"نهار Bedrock", desc:"نهار دائم", cmd:"/gamerule doDaylightCycle false\n/time set day", ver:"bedrock"},
  {cat:"world", icon:"🌙", name:"ليل Bedrock", desc:"ليل دائم", cmd:"/gamerule doDaylightCycle false\n/time set midnight", ver:"bedrock"},
  {cat:"world", icon:"🌧️", name:"مطر Bedrock", desc:"مطر دائم", cmd:"/weather rain 1000000", ver:"bedrock"},
  {cat:"tools", icon:"⚔️", name:"سيف Bedrock", desc:"سيف قوي", cmd:"/give @p diamond_sword 1 0", ver:"bedrock"},
  {cat:"tools", icon:"🛡️", name:"درع Bedrock", desc:"درع ألماس", cmd:"/give @p diamond_chestplate 1 0", ver:"bedrock"},
  {cat:"tools", icon:"🏹", name:"قوس Bedrock", desc:"قوس قوي", cmd:"/give @p bow 1 0", ver:"bedrock"}
]);

// ===== الواجهة والمنطق =====
function mcBuild(){
  var s=document.getElementById("sec-mc-commands");
  if(!s||s.dataset.built)return;
  s.dataset.built="1";
  s.innerHTML='<div class="tool-box"><div id="mcc-app"></div></div>';
  mcHome();
}

var mcState={cat:"all",search:"",ver:"all"};

window.mcHome=function(){
  var app=document.getElementById("mcc-app");if(!app)return;
  var h='<h2 style="margin-bottom:6px">🎮 مكتبة أوامر ماينكرافت</h2>';
  h+='<p style="color:#9ca3af;font-size:.85rem;margin-bottom:12px">'+window._MC_COMMANDS.length+' أمر إبداعي نادر — انسخ واضغط.</p>';
  h+='<input type="text" id="mcc-search" placeholder="🔍 ابحث (سيف، طيران، جزيئات...)" style="margin-bottom:10px" oninput="mcFilter()" value="'+mcState.search+'">';
  h+='<div class="tabs" style="display:flex;gap:6px;overflow-x:auto;margin-bottom:8px">';
  h+='<button class="tab '+(mcState.ver==="all"?"active":"")+'" onclick="mcVer(\'all\')">📱 كل الإصدارات</button>';
  h+='<button class="tab '+(mcState.ver==="java"?"active":"")+'" onclick="mcVer(\'java\')">☕ Java</button>';
  h+='<button class="tab '+(mcState.ver==="bedrock"?"active":"")+'" onclick="mcVer(\'bedrock\')">📱 Bedrock</button>';
  h+='</div>';
  h+='<div class="tabs" style="display:flex;gap:6px;overflow-x:auto;margin-bottom:12px">';
  h+='<button class="tab '+(mcState.cat==="all"?"active":"")+'" onclick="mcCat(\'all\')">🌟 الكل</button>';
  for(var k in window._MC_CATS){
    var c=window._MC_CATS[k];
    h+='<button class="tab '+(mcState.cat===k?"active":"")+'" onclick="mcCat(\''+k+'\')">'+c.icon+' '+c.title+'</button>';
  }
  h+='</div>';
  h+='<div style="display:flex;gap:8px;margin-bottom:12px"><button class="btn btn-purple" style="flex:1;font-size:.82rem" onclick="mcCmdBlockHelp()">📖 شرح Command Block</button><button class="btn btn-orange" style="flex:1;font-size:.82rem" onclick="mcProCommands()">⭐ أوامر احترافية</button></div>';
  h+='<div id="mcc-list"></div>';
  app.innerHTML=h;
  mcRenderList();
};

window.mcCat=function(k){mcState.cat=k;mcHome();};
window.mcVer=function(v){mcState.ver=v;mcHome();};
window.mcFilter=function(){mcState.search=(document.getElementById("mcc-search").value||"").toLowerCase();mcRenderList();};

window.mcRenderList=function(){
  var list=document.getElementById("mcc-list");if(!list)return;
  var arr=window._MC_COMMANDS.filter(function(c){
    if(mcState.cat!=="all"&&c.cat!==mcState.cat)return false;
    if(mcState.ver!=="all"&&c.ver!==mcState.ver&&c.ver!=="all")return false;
    if(mcState.search&&!(c.name+" "+c.desc).toLowerCase().includes(mcState.search))return false;
    return true;
  });
  if(!arr.length){list.innerHTML='<p style="color:#9ca3af;text-align:center;padding:20px">لا توجد أوامر مطابقة.</p>';return;}
  list.innerHTML=arr.map(function(c,i){
    var cat=window._MC_CATS[c.cat];
    var verTag=c.ver==="bedrock"?'<span style="background:#3b82f6;color:#fff;padding:2px 6px;border-radius:6px;font-size:.65rem">Bedrock</span>':'<span style="background:#8b5cf6;color:#fff;padding:2px 6px;border-radius:6px;font-size:.65rem">Java</span>';
    if(c.ver==="all")verTag='<span style="background:#10b981;color:#fff;padding:2px 6px;border-radius:6px;font-size:.65rem">الكل</span>';
    return '<div style="background:#070a12;border:1px solid '+cat.color+'55;border-radius:14px;padding:14px;margin-bottom:10px">'
      +'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">'
      +'<div><span style="font-size:1.2rem">'+c.icon+'</span> <strong style="color:'+cat.color+';font-size:.95rem">'+c.name+'</strong></div>'
      +verTag+'</div>'
      +'<p style="color:#9ca3af;font-size:.82rem;margin-bottom:10px">'+c.desc+'</p>'
      +'<div style="background:#111827;border-radius:8px;padding:10px;margin-bottom:8px;direction:ltr;text-align:left"><code style="color:#34d399;font-size:.78rem;font-family:monospace;word-break:break-all;white-space:pre-wrap">'+c.cmd+'</code></div>'
      +'<button class="btn btn-green" style="width:100%;padding:8px;font-size:.82rem" data-cmd="'+encodeURIComponent(c.cmd)+'" onclick="mcCopy(this.dataset.cmd)">📋 نسخ الأمر</button>'
      +(c.tip?'<p style="color:#fbbf24;font-size:.75rem;margin-top:8px">💡 '+c.tip+'</p>':'')
      +'</div>';
  }).join("");
};

window.mcCopy=function(enc){
  var txt=decodeURIComponent(enc);
  navigator.clipboard.writeText(txt).then(function(){
    if(window.showToast)window.showToast("✅ تم نسخ الأمر!","success");else alert("✅ تم نسخ الأمر!");
  }).catch(function(){alert("❌ تعذر النسخ");});
};

window.addEventListener("load",function(){setTimeout(mcBuild,1000);});
})();

// ===== قسم شرح Command Block (إضافي داخل نفس البطاقة) =====
window._MC_CMDBLOCK_HELP = [
  {icon:"📦", title:"1. احصل على Command Block", desc:"افتح اللعبة واكتب: /give @p command_block", img:"https://minecraft.wiki/images/Command_Block_JE1_BE1.png"},
  {icon:"🔧", title:"2. ضعه على الأرض", desc:"اضغط عليه بزر الفأرة الأيمن (يمين) لفتح الإعدادات", img:"https://minecraft.wiki/images/Command_Block_Interface_JE1.png"},
  {icon:"💻", title:"3. الصق الأمر", desc:"في خانة 'Command Input' الصق الأمر الذي نسخته من موقعنا", img:"https://minecraft.wiki/images/Command_Block_Interface_JE1.png"},
  {icon:"⚡", title:"4. نوع الأمر", desc:"'Impulse' = مرة واحدة، 'Chain' = متسلسل، 'Repeat' = يتكرر تلقائياً", img:""},
  {icon:"🔘", title:"5. زر التشغيل", desc:"ضع زراً بجانب الـ Command Block (مثل: /setblock ~ ~ ~ stone_button) ثم اضغطه لتشغيل الأمر", img:""},
  {icon:"🤖", title:"6. الأتمتة", desc:"استخدم 'Redstone' لتشغيل الأمر تلقائياً كلما حصل شيء", img:"https://minecraft.wiki/images/Redstone_Dust_JE2_BE2.png"}
];
console.log("✅ Command Block help added");

// ===== أوامر احترافية طويلة (NBT) =====
window._MC_PRO_COMMANDS = [
  {cat:"tools", icon:"⚔️", name:"سيف الشبح (يقتل بضربة)", desc:"سيف مع Sharpness 255 + Fire Aspect 2 + Knockback 2", cmd:"/give @p netherite_sword{Enchantments:[{id:sharpness,lvl:255},{id:fire_aspect,lvl:2},{id:knockback,lvl:2}],display:{Name:'{\"text\":\"⚔️ سيف الشبح\",\"color\":\"dark_red\",\"bold\":true}'}}", ver:"java"},
  {cat:"tools", icon:"🛡️", name:"درع الأسطورة", desc:"درع نذريت مع Protection 255 + Unbreaking 255", cmd:"/give @p netherite_chestplate{Enchantments:[{id:protection,lvl:255},{id:unbreaking,lvl:255}],display:{Name:'{\"text\":\"🛡️ درع الأسطورة\",\"color\":\"gold\"}'}}", ver:"java"},
  {cat:"tools", icon:"⛏️", name:"فأس التنين", desc:"فأس نذريت مع Efficiency 255 + Fortune 3", cmd:"/give @p netherite_pickaxe{Enchantments:[{id:efficiency,lvl:255},{id:fortune,lvl:3}],display:{Name:'{\"text\":\"⛏️ فأس التنين\",\"color\":\"dark_purple\"}'}}", ver:"java"},
  {cat:"tools", icon:"🏹", name:"قوس النهاية", desc:"قوس مع Power 255 + Infinity", cmd:"/give @p bow{Enchantments:[{id:power,lvl:255},{id:infinity,lvl:1}],display:{Name:'{\"text\":\"🏹 قوس النهاية\",\"color\":\"aqua\"}'}}", ver:"java"},
  {cat:"tools", icon:"🧪", name:"جرعة الخلود", desc:"جرعة مقاومة + شفاء + قوة", cmd:"/give @p splash_potion{Potion:\"minecraft:strong_healing\",CustomPotionEffects:[{Id:1,Amplifier:2,Duration:6000},{Id:5,Amplifier:2,Duration:6000}]}", ver:"java"},
  {cat:"mobs", icon:"🐉", name:"تنين النهاية الأسود", desc:"تنين إندر ضخم مع صحة خارقة", cmd:"/summon ender_dragon ~ ~5 ~ {Size:5,Attributes:[{Name:generic.max_health,Base:500}],PersistenceRequired:1b}", ver:"java"},
  {cat:"mobs", icon:"👹", name:"الويذر الأسود", desc:"ويذر مع صحة 600", cmd:"/summon wither ~ ~5 ~ {Attributes:[{Name:generic.max_health,Base:600}],PersistenceRequired:1b}", ver:"java"},
  {cat:"mobs", icon:"🦁", name:"أسد أسطوري (Bedrock)", desc:"أسد مع صحة 100", cmd:"/summon wolf ~ ~ ~ {Attributes:[{Name:generic.max_health,Base:100}],Health:100s}", ver:"bedrock"},
  {cat:"beauty", icon:"🌟", name:"مطر النجوم", desc:"جزيئات نجوم تنزل من السماء", cmd:"/execute at @p run particle minecraft:end_rod ~ ~10 ~ 5 10 5 0.05 500", ver:"java"},
  {cat:"beauty", icon:"🌈", name:"قوس قزح كامل", desc:"جزيئات ملونة على شكل قوس", cmd:"/execute at @p run particle minecraft:redstone ~ ~1 ~ 3 2 3 0 500", ver:"java"},
  {cat:"build", icon:"🏰", name:"قلعة سريعة", desc:"قلعة 20×20 مع جدران", cmd:"/fill ~-10 ~ ~-10 ~10 ~10 ~10 stone\n/fill ~-8 ~1 ~-8 ~8 ~9 ~8 air", ver:"all"},
  {cat:"build", icon:"🌉", name:"جسر معلق طويل", desc:"جسر معلق 50 بلوك", cmd:"/fill ~ ~15 ~ ~ ~15 ~50 glass", ver:"all"}
];
console.log("✅ Pro commands added:", window._MC_PRO_COMMANDS.length);

// ندمج الأوامر الاحترافية مع القائمة الرئيسية
window.addEventListener("load", function(){
  setTimeout(function(){
    if(window._MC_COMMANDS && window._MC_PRO_COMMANDS){
      // ندمجهم مع القائمة الرئيسية (بدون تكرار)
      var existing = window._MC_COMMANDS.map(function(c){return c.name;});
      window._MC_PRO_COMMANDS.forEach(function(c){
        if(existing.indexOf(c.name) === -1) window._MC_COMMANDS.push(c);
      });
    }
  }, 1000);
});
