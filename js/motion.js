(function(){
console.log("✅ motion.js loaded");

// ========== 1) Toggle Squash (ضغطة مطاطية على كل الأزرار) ==========
function addSquash(){
  document.addEventListener("pointerdown", function(e){
    var t = e.target.closest(".btn, .home-btn, .tab, .menu-card, button");
    if (!t) return;
    t.style.transform = "scale(0.94)";
    t.style.transition = "transform 0.12s ease";
  }, {passive:true});
  document.addEventListener("pointerup", function(e){
    var t = e.target.closest(".btn, .home-btn, .tab, .menu-card, button");
    if (!t) return;
    setTimeout(function(){ t.style.transform = ""; }, 20);
  }, {passive:true});
  document.addEventListener("pointercancel", function(e){
    var t = e.target.closest(".btn, .home-btn, .tab, .menu-card, button");
    if (t) t.style.transform = "";
  }, {passive:true});
}

// ========== 2) Tab Pill Glide (التبويب النشط يتحرك بسلاسة) ==========
function enhanceTabs(){
  document.querySelectorAll(".tabs").forEach(function(tabs){
    if (tabs.dataset.enhanced) return;
    tabs.dataset.enhanced = "1";
    // نضيف indicator
    var pill = document.createElement("div");
    pill.className = "tab-pill";
    tabs.style.position = "relative";
    tabs.appendChild(pill);
    function movePill(){
      var active = tabs.querySelector(".tab.active");
      if (!active) { pill.style.opacity = 0; return; }
      var r = active.getBoundingClientRect();
      var pr = tabs.getBoundingClientRect();
      pill.style.opacity = 1;
      pill.style.width = r.width + "px";
      pill.style.height = r.height + "px";
      pill.style.left = (r.left - pr.left + tabs.scrollLeft) + "px";
      pill.style.top = (r.top - pr.top) + "px";
    }
    movePill();
    new MutationObserver(movePill).observe(tabs, {childList:true, subtree:true, attributes:true, attributeFilter:["class"]});
    tabs.addEventListener("scroll", movePill);
    window.addEventListener("resize", movePill);
  });
}

// ========== 3) Search Expand (حقل البحث يتوسع عند التركيز) ==========
function enhanceSearch(){
  document.querySelectorAll("input[type='text'], input[type='search']").forEach(function(inp){
    if (inp.dataset.expand) return;
    inp.dataset.expand = "1";
    inp.style.transition = "transform 0.25s cubic-bezier(0.22,1,0.36,1), box-shadow 0.25s";
    inp.addEventListener("focus", function(){
      inp.style.transform = "scale(1.02)";
      inp.style.boxShadow = "0 0 0 3px rgba(96,165,250,0.25), 0 6px 20px rgba(59,130,246,0.2)";
    });
    inp.addEventListener("blur", function(){
      inp.style.transform = "";
      inp.style.boxShadow = "";
    });
  });
}

// ========== 4) Magnetic Button (الزر ينجذب للفأرة - للكمبيوتر فقط) ==========
function addMagnetic(){
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  document.addEventListener("pointermove", function(e){
    var t = e.target.closest(".btn");
    if (!t) return;
    var r = t.getBoundingClientRect();
    var cx = r.left + r.width/2;
    var cy = r.top + r.height/2;
    var dx = e.clientX - cx;
    var dy = e.clientY - cy;
    var dist = Math.sqrt(dx*dx+dy*dy);
    if (dist < 60) {
      t.style.transition = "transform 0.15s ease";
      t.style.transform = "translate(" + (dx*0.15) + "px," + (dy*0.15) + "px)";
    }
  }, {passive:true});
  document.addEventListener("pointerleave", function(e){
    var t = e.target.closest(".btn");
    if (t) t.style.transform = "";
  });
}

// ========== 5) Liquid Heart (قلب سائل ينبض عند الإعجاب) ==========
function addLiquidHeart(){
  // نستهدف أزرار الإعجاب (❤️) في الاعترافات
  document.addEventListener("click", function(e){
    var t = e.target.closest("button");
    if (!t) return;
    if (!/❤️/.test(t.textContent)) return;
    // نضيف موجة
    var wave = document.createElement("span");
    wave.className = "liquid-heart-wave";
    wave.textContent = "❤️";
    var r = t.getBoundingClientRect();
    wave.style.left = (r.left + r.width/2) + "px";
    wave.style.top = (r.top + r.height/2) + "px";
    document.body.appendChild(wave);
    setTimeout(function(){ wave.remove(); }, 1000);
  });
}

// ========== 6) Origin-aware Menu (القوائم تظهر من مكانها) ==========
function enhanceModals(){
  document.addEventListener("click", function(e){
    var t = e.target.closest(".btn, .home-btn");
    if (!t) return;
    // نخزن مكان الضغط لتستخدمه النوافذ المنبثقة
    window._lastClickOrigin = {x: e.clientX, y: e.clientY};
  }, true);
}

// ========== 7) Velocity Tilt (العنصر يميل عند السحب - للجوال) ==========
function addTilt(){
  // للجوال: نحسب سرعة السحب ونميل البطاقات
  var lastX = 0, lastY = 0, lastT = 0;
  document.addEventListener("touchmove", function(e){
    if (e.touches.length !== 1) return;
    var x = e.touches[0].clientX;
    var y = e.touches[0].clientY;
    var t = Date.now();
    if (lastT) {
      var vx = (x - lastX) / (t - lastT);
      var vy = (y - lastY) / (t - lastT);
      var target = e.target.closest(".menu-card, .tool-box");
      if (target && Math.abs(vx) > 0.5) {
        var angle = Math.max(-4, Math.min(4, vx * 3));
        target.style.transition = "transform 0.15s ease";
        target.style.transform = "perspective(600px) rotateY(" + angle + "deg)";
        setTimeout(function(){ target.style.transform = ""; }, 200);
      }
    }
    lastX = x; lastY = y; lastT = t;
  }, {passive:true});
}

// ========== 8) Hold to Confirm (زر يحتاج ضغطة مطولة) ==========
function enhanceDangerButtons(){
  // نضيف على أزرار الحذف
  document.addEventListener("pointerdown", function(e){
    var t = e.target.closest("button");
    if (!t) return;
    if (!/حذف|❌|🗑️/.test(t.textContent)) return;
    t._holdTimer = setTimeout(function(){
      if (navigator.vibrate) navigator.vibrate(20);
      t.style.background = "#10b981";
      t.textContent = "✅ تم";
    }, 1500);
  }, {passive:true});
  document.addEventListener("pointerup", function(e){
    var t = e.target.closest("button");
    if (t && t._holdTimer) { clearTimeout(t._holdTimer); t._holdTimer = null; }
  }, {passive:true});
  document.addEventListener("pointercancel", function(e){
    var t = e.target.closest("button");
    if (t && t._holdTimer) { clearTimeout(t._holdTimer); t._holdTimer = null; }
  }, {passive:true});
}

// ========== 9) Skeleton Loading (placeholder أثناء الانتظار) ==========
function showSkeleton(){
  if (document.getElementById("ahmad-skeleton")) return;
  var sk = document.createElement("div");
  sk.id = "ahmad-skeleton";
  sk.innerHTML = '<div class="sk-row"></div><div class="sk-row"></div><div class="sk-row"></div>';
  sk.style.cssText = "position:fixed;inset:0;background:rgba(7,10,18,0.92);z-index:99998;padding:20px;padding-top:90px;";
  document.body.appendChild(sk);
  setTimeout(function(){ sk.remove(); }, 1200);
}

// ========== CSS مؤقت ==========
function addStyles(){
  if (document.getElementById("motion-styles")) return;
  var st = document.createElement("style");
  st.id = "motion-styles";
  st.textContent = `
    .tab-pill {
      position: absolute;
      border-radius: 12px;
      background: linear-gradient(135deg, #3b82f6, #8b5cf6);
      box-shadow: 0 4px 14px rgba(59,130,246,0.4);
      transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
      z-index: 0;
      pointer-events: none;
      opacity: 0;
    }
    .tabs .tab { position: relative; z-index: 1; }
    .liquid-heart-wave {
      position: fixed;
      pointer-events: none;
      font-size: 1.5rem;
      z-index: 99997;
      animation: heartWave 0.9s ease-out forwards;
    }
    @keyframes heartWave {
      0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
      100% { transform: translate(-50%, -200%) scale(2.5); opacity: 0; }
    }
    .sk-row {
      height: 60px;
      background: linear-gradient(90deg, rgba(31,41,55,0.4) 0%, rgba(59,130,246,0.2) 50%, rgba(31,41,55,0.4) 100%);
      background-size: 200% 100%;
      animation: skShimmer 1.5s infinite;
      border-radius: 12px;
      margin-bottom: 12px;
    }
    @keyframes skShimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }
    @media (prefers-reduced-motion: reduce) {
      * { animation: none !important; transition: none !important; }
    }
  `;
  document.head.appendChild(st);
}

// ========== تشغيل كل شيء ==========
window.addEventListener("load", function(){
  addStyles();
  addSquash();
  enhanceSearch();
  addMagnetic();
  addLiquidHeart();
  enhanceModals();
  addTilt();
  enhanceDangerButtons();
  // التبويبات بعد ما تنبني
  setTimeout(enhanceTabs, 1500);
  setInterval(enhanceTabs, 3000); // نراقب التبويبات الجديدة (الأقسام تبنى ديناميكياً)
  console.log("✅ motion interactions active");
});
})();
