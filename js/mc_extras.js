(function(){
console.log("✅ mc_extras.js loaded");

// ===== شرح Command Block =====
window.mcCmdBlockHelp = function(){
  var app = document.getElementById("mcc-app"); if (!app) return;
  var items = [
    {icon:"📦", t:"1. احصل على Command Block", d:"اكتب في الشات: /give @p command_block"},
    {icon:"🔧", t:"2. ضعه على الأرض", d:"اضغط عليه بزر الفأرة الأيمن (Right-Click)"},
    {icon:"💻", t:"3. الصق الأمر", d:"في خانة Command Input الصق الأمر من موقعنا"},
    {icon:"⚡", t:"4. نوع الأمر", d:"Impulse=مرة، Chain=متسلسل، Repeat=يتكرر تلقائياً"},
    {icon:"🔘", t:"5. زر التشغيل", d:"/setblock ~ ~ ~ stone_button واضغطه"},
    {icon:"🤖", t:"6. الأتمتة", d:"استخدم Redstone لتشغيل الأمر تلقائياً"}
  ];
  var h = '<button class="btn" style="background:#374151;padding:6px 12px;font-size:.8rem;margin-bottom:12px" onclick="mcHome()">← رجوع</button>';
  h += '<h2 style="margin-bottom:6px">📖 كيف تستخدم Command Block</h2>';
  h += '<p style="color:#9ca3af;font-size:.85rem;margin-bottom:14px">خطوات سهلة لتشغيل أي أمر داخل ماينكرافت.</p>';
  items.forEach(function(it){
    h += '<div style="background:#070a12;border:1px solid #1f2937;border-radius:14px;padding:14px;margin-bottom:10px">';
    h += '<div style="display:flex;align-items:center;gap:8px;margin-bottom:6px"><span style="font-size:1.4rem">'+it.icon+'</span><strong style="color:#60a5fa;font-size:.9rem">'+it.t+'</strong></div>';
    h += '<p style="color:#cbd5e1;font-size:.83rem;line-height:1.6">'+it.d+'</p></div>';
  });
  h += '<div style="text-align:center;margin-top:14px"><img src="https://minecraft.wiki/images/Command_Block_JE1_BE1.png" style="width:100%;max-width:220px;border-radius:10px;background:#fff;padding:6px"></div>';
  app.innerHTML = h;
};

// ===== الأوامر الاحترافية =====
window._MC_PRO_COMMANDS = [
  {cat:"tools", icon:"⚔️", name:"سيف الشبح", desc:"سيف يقتل بضربة واحدة (Sharpness 255)", cmd:"/give @p netherite_sword{Enchantments:[{id:sharpness,lvl:255},{id:fire_aspect,lvl:2},{id:knockback,lvl:2}],display:{Name:'{\"text\":\"⚔️ سيف الشبح\",\"color\":\"dark_red\"}'}}", ver:"java"},
  {cat:"tools", icon:"🛡️", name:"درع الأسطورة", desc:"درع نذريت محصن", cmd:"/give @p netherite_chestplate{Enchantments:[{id:protection,lvl:255},{id:unbreaking,lvl:255}],display:{Name:'{\"text\":\"🛡️ درع الأسطورة\"}'}}", ver:"java"},
  {cat:"tools", icon:"⛏️", name:"فأس التنين", desc:"فأس يقطع أسرع", cmd:"/give @p netherite_pickaxe{Enchantments:[{id:efficiency,lvl:255},{id:fortune,lvl:3}],display:{Name:'{\"text\":\"⛏️ فأس التنين\"}'}}", ver:"java"},
  {cat:"tools", icon:"🏹", name:"قوس النهاية", desc:"قوس لا نهائي", cmd:"/give @p bow{Enchantments:[{id:power,lvl:255},{id:infinity,lvl:1}],display:{Name:'{\"text\":\"🏹 قوس النهاية\"}'}}", ver:"java"},
  {cat:"mobs", icon:"🐉", name:"تنين النهاية الأسود", desc:"تنين إندر ضخم", cmd:"/summon ender_dragon ~ ~5 ~ {Size:5,Attributes:[{Name:generic.max_health,Base:500}],PersistenceRequired:1b}", ver:"java"},
  {cat:"mobs", icon:"👹", name:"الويذر الأسود", desc:"ويذر بصحة 600", cmd:"/summon wither ~ ~5 ~ {Attributes:[{Name:generic.max_health,Base:600}],PersistenceRequired:1b}", ver:"java"},
  {cat:"beauty", icon:"🌟", name:"مطر النجوم", desc:"جزيئات نجوم تنزل", cmd:"/execute at @p run particle minecraft:end_rod ~ ~10 ~ 5 10 5 0.05 500", ver:"java"},
  {cat:"beauty", icon:"🌈", name:"قوس قزح", desc:"جزيئات ملونة", cmd:"/execute at @p run particle minecraft:redstone ~ ~1 ~ 3 2 3 0 500", ver:"java"},
  {cat:"build", icon:"🏰", name:"قلعة سريعة", desc:"قلعة 20×20", cmd:"/fill ~-10 ~ ~-10 ~10 ~10 ~10 stone\n/fill ~-8 ~1 ~-8 ~8 ~9 ~8 air", ver:"all"},
  {cat:"build", icon:"🌉", name:"جسر معلق طويل", desc:"جسر معلق 50 بلوك", cmd:"/fill ~ ~15 ~ ~ ~15 ~50 glass", ver:"all"},
  {cat:"world", icon:"☀️", name:"نهار أبدي", desc:"نهار دائم", cmd:"/gamerule doDaylightCycle false\n/time set day", ver:"all"},
  {cat:"world", icon:"🌙", name:"ليل أبدي", desc:"ليل دائم", cmd:"/gamerule doDaylightCycle false\n/time set midnight", ver:"all"}
];

window.mcProCommands = function(){
  var list = window._MC_PRO_COMMANDS || [];
  if (!list.length) { alert("لا توجد أوامر احترافية حالياً."); return; }
  var app = document.getElementById("mcc-app"); if (!app) return;
  var h = '<button class="btn" style="background:#374151;padding:6px 12px;font-size:.8rem;margin-bottom:12px" onclick="mcHome()">← رجوع</button>';
  h += '<h2 style="margin-bottom:6px">⭐ أوامر احترافية طويلة</h2>';
  h += '<p style="color:#9ca3af;font-size:.85rem;margin-bottom:14px">'+list.length+' أمر متقدم بـ NBT</p>';
  list.forEach(function(c){
    var verTag = c.ver === "bedrock"
      ? '<span style="background:#3b82f6;color:#fff;padding:2px 6px;border-radius:6px;font-size:.65rem">Bedrock</span>'
      : '<span style="background:#8b5cf6;color:#fff;padding:2px 6px;border-radius:6px;font-size:.65rem">Java</span>';
    if (c.ver === "all") verTag = '<span style="background:#10b981;color:#fff;padding:2px 6px;border-radius:6px;font-size:.65rem">الكل</span>';
    h += '<div style="background:#070a12;border:1px solid #8b5cf655;border-radius:14px;padding:14px;margin-bottom:10px">';
    h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><div><span style="font-size:1.2rem">'+c.icon+'</span> <strong style="color:#8b5cf6;font-size:.92rem">'+c.name+'</strong></div>'+verTag+'</div>';
    h += '<p style="color:#9ca3af;font-size:.82rem;margin-bottom:10px">'+c.desc+'</p>';
    h += '<div style="background:#111827;border-radius:8px;padding:10px;margin-bottom:8px;direction:ltr;text-align:left"><code style="color:#34d399;font-size:.75rem;font-family:monospace;word-break:break-all;white-space:pre-wrap">'+c.cmd+'</code></div>';
    h += '<button class="btn btn-green" style="width:100%;padding:8px;font-size:.82rem" data-cmd="'+encodeURIComponent(c.cmd)+'" onclick="mcCopy(this.dataset.cmd)">📋 نسخ</button>';
    h += '</div>';
  });
  app.innerHTML = h;
};
})();
