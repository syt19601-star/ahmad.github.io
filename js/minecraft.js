(function(){
  var root = window.MC = window.MC || {};
  root.RECIPES = [
    {t:"🔨 Crafting Table", r:"4 Wood Planks (2×2)"},
    {t:"🔥 Furnace", r:"8 Cobblestone (3×3)"},
    {t:"🛏️ Bed", r:"3 Wool + 3 Planks"},
    {t:"⚔️ Iron Sword", r:"2 Iron Ingot + 1 Stick"},
    {t:"⛏️ Iron Pickaxe", r:"3 Iron Ingot + 2 Sticks"},
    {t:"🛡️ Iron Armor", r:"24 Iron Ingot"},
    {t:"🏹 Bow", r:"3 Sticks + 3 String"},
    {t:"🧨 TNT", r:"5 Gunpowder + 4 Sand"},
    {t:"📦 Chest", r:"8 Wood Planks (3×3)"},
    {t:"⚔️ Diamond Sword", r:"2 Diamond + 1 Stick"},
    {t:"🛡️ Diamond Armor", r:"24 Diamond"},
    {t:"🎯 Enchanting Table", r:"4 Obsidian + 2 Diamond + 1 Book"}
  ];
  root.MOBS = [
    {n:"Zombie", hp:20, dmg:3, drop:"Rotten Flesh, Iron Ingot"},
    {n:"Skeleton", hp:20, dmg:4, drop:"Bone, Arrow, Bow"},
    {n:"Creeper", hp:20, dmg:25, drop:"Gunpowder"},
    {n:"Spider", hp:16, dmg:2, drop:"String, Spider Eye"},
    {n:"Enderman", hp:40, dmg:7, drop:"Ender Pearl"},
    {n:"Witch", hp:26, dmg:6, drop:"Redstone, Glowstone"},
    {n:"Blaze", hp:20, dmg:6, drop:"Blaze Rod"},
    {n:"Ghast", hp:10, dmg:17, drop:"Ghast Tear"},
    {n:"Piglin", hp:16, dmg:5, drop:"Gold, Crying Obsidian"}
  ];

  root.build = function(){
    var s = document.getElementById("sec-minecraft");
    if (!s) return;
    s.innerHTML = '<div class="tool-box"><div id="mc-app"></div></div>';
    root.home();
  };

  root.home = function(){
    var app = document.getElementById("mc-app"); if (!app) return;
    var h = '<h2 style="margin-bottom:6px">⛏️ أدوات ماينكرافت</h2>';
    h += '<p style="color:#9ca3af;font-size:.85rem;margin-bottom:14px">كل ما يحتاجه لاعب Minecraft في مكان واحد.</p>';
    h += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">';
    h += '<div onclick="MC.recipes()" style="background:linear-gradient(135deg,#10b981,#059669);border-radius:14px;padding:16px;cursor:pointer;text-align:center;color:#fff"><div style="font-size:2rem">📖</div><h3 style="font-size:.9rem;margin:6px 0">وصفات Crafting</h3><p style="font-size:.72rem;opacity:.9">12 وصفة أساسية</p></div>';
    h += '<div onclick="MC.calc()" style="background:linear-gradient(135deg,#3b82f6,#1e40af);border-radius:14px;padding:16px;cursor:pointer;text-align:center;color:#fff"><div style="font-size:2rem">🧮</div><h3 style="font-size:.9rem;margin:6px 0">حاسبة البناء</h3><p style="font-size:.72rem;opacity:.9">كم بلوك تحتاج؟</p></div>';
    h += '<div onclick="MC.mobs()" style="background:linear-gradient(135deg,#ef4444,#991b1b);border-radius:14px;padding:16px;cursor:pointer;text-align:center;color:#fff"><div style="font-size:2rem">👹</div><h3 style="font-size:.9rem;margin:6px 0">جدول الموبات</h3><p style="font-size:.72rem;opacity:.9">HP، ضرر، دروب</p></div>';
    h += '<div onclick="MC.cmd()" style="background:linear-gradient(135deg,#8b5cf6,#6d28d9);border-radius:14px;padding:16px;cursor:pointer;text-align:center;color:#fff"><div style="font-size:2rem">⌨️</div><h3 style="font-size:.9rem;margin:6px 0">مولّد أوامر</h3><p style="font-size:.72rem;opacity:.9">tp / give / summon</p></div>';
    h += '</div>';
    app.innerHTML = h;
  };

  root.recipes = function(){
    var app = document.getElementById("mc-app"); if (!app) return;
    var h = '<button class="btn" style="background:#374151;padding:6px 12px;font-size:.8rem;margin-bottom:12px" onclick="MC.home()">← رجوع</button>';
    h += '<h2 style="margin-bottom:12px">📖 وصفات Crafting</h2><div style="display:flex;flex-direction:column;gap:8px">';
    root.RECIPES.forEach(function(r){
      h += '<div style="background:#070a12;border:1px solid #1f2937;border-radius:12px;padding:12px"><h3 style="color:#60a5fa;font-size:.92rem;margin-bottom:4px">'+r.t+'</h3><p style="color:#9ca3af;font-size:.82rem">'+r.r+'</p></div>';
    });
    h += '</div>'; app.innerHTML = h;
  };

  root.mobs = function(){
    var app = document.getElementById("mc-app"); if (!app) return;
    var h = '<button class="btn" style="background:#374151;padding:6px 12px;font-size:.8rem;margin-bottom:12px" onclick="MC.home()">← رجوع</button>';
    h += '<h2 style="margin-bottom:12px">👹 جدول الموبات</h2><div style="display:flex;flex-direction:column;gap:8px">';
    root.MOBS.forEach(function(m){
      h += '<div style="background:#070a12;border:1px solid #1f2937;border-radius:12px;padding:12px"><h3 style="color:#ef4444;font-size:.92rem;margin-bottom:6px">'+m.n+'</h3><div style="display:flex;gap:10px;font-size:.78rem"><span style="color:#34d399">❤️ HP: '+m.hp+'</span><span style="color:#fbbf24">⚔️ الضرر: '+m.dmg+'</span></div><p style="color:#9ca3af;font-size:.78rem;margin-top:4px">📦 الدروب: '+m.drop+'</p></div>';
    });
    h += '</div>'; app.innerHTML = h;
  };

  root.calc = function(){
    var app = document.getElementById("mc-app"); if (!app) return;
    var h = '<button class="btn" style="background:#374151;padding:6px 12px;font-size:.8rem;margin-bottom:12px" onclick="MC.home()">← رجوع</button>';
    h += '<h2 style="margin-bottom:12px">🧮 حاسبة البناء</h2>';
    h += '<input type="number" id="mc-w" placeholder="العرض (W)">';
    h += '<input type="number" id="mc-l" placeholder="الطول (L)">';
    h += '<input type="number" id="mc-h" placeholder="الارتفاع (H)">';
    h += '<button class="btn btn-green" style="width:100%;margin-bottom:12px" onclick="MC.calcRun()">احسب</button>';
    h += '<div id="mc-calc-res"></div>';
    app.innerHTML = h;
  };

  root.calcRun = function(){
    var w = parseFloat(document.getElementById("mc-w").value)||0;
    var l = parseFloat(document.getElementById("mc-l").value)||0;
    var h = parseFloat(document.getElementById("mc-h").value)||0;
    if(w<=0||l<=0||h<=0) return alert("أدخل الأبعاد أولاً!");
    var fc = Math.ceil(w*l), wc = Math.ceil((2*w+2*l)*h), rf = Math.ceil(w*l*1.1);
    document.getElementById("mc-calc-res").innerHTML =
      '<div style="background:#070a12;border:1px solid #10b981;border-radius:14px;padding:14px"><h3 style="color:#34d399;margin-bottom:10px">📊 النتيجة</h3>'+
      '<div style="display:flex;flex-direction:column;gap:8px">'+
      '<div style="display:flex;justify-content:space-between"><span>🟫 الأرضية:</span><strong style="color:#60a5fa">'+fc+' بلوك</strong></div>'+
      '<div style="display:flex;justify-content:space-between"><span>🧱 الجدران:</span><strong style="color:#60a5fa">'+wc+' بلوك</strong></div>'+
      '<div style="display:flex;justify-content:space-between"><span>🏠 السقف:</span><strong style="color:#60a5fa">'+rf+' بلوك</strong></div>'+
      '<div style="display:flex;justify-content:space-between;border-top:1px solid #1f2937;padding-top:8px;margin-top:8px"><span style="color:#fbbf24">📦 الإجمالي:</span><strong style="color:#fbbf24;font-size:1.1rem">'+(fc+wc+rf)+' بلوك</strong></div>'+
      '</div></div>';
  };

  window.addEventListener("load", function(){
    setTimeout(root.build, 600);
    setTimeout(function(){ if(!document.getElementById("mc-app")) root.build(); }, 1800);
  });
  setInterval(function(){ if(document.getElementById("sec-minecraft") && document.getElementById("sec-minecraft").style.display === "block" && !document.getElementById("mc-app")) root.build(); }, 1500);
})();
