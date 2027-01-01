(function(){
console.log("✅ motion2.js loaded");

// ========== 1) Hold to Confirm المحسّن (شريط تقدّم مرئي) ==========
function addHoldConfirm(){
  // نضيف CSS
  if (!document.getElementById("hold-css")) {
    var st = document.createElement("style");
    st.id = "hold-css";
    st.textContent = `
      .hold-btn { position: relative; overflow: hidden; }
      .hold-progress {
        position: absolute; inset: 0; background: rgba(16,185,129,0.4);
        transform-origin: left; transform: scaleX(0);
        transition: transform 0.05s linear;
        pointer-events: none; z-index: 0;
      }
      .hold-btn > * { position: relative; z-index: 1; }
      .hold-btn.hold-active { box-shadow: 0 0 0 3px rgba(16,185,129,0.5) !important; }
    `;
    document.head.appendChild(st);
  }

  document.addEventListener("pointerdown", function(e){
    var t = e.target.closest("button");
    if (!t) return;
    if (!/حذف|إرسال|❌|🗑️/.test(t.textContent)) return;
    if (t.dataset.holding) return;
    t.dataset.holding = "1";
    t.classList.add("hold-btn", "hold-active");

    // نضيف شريط التقدم
    var bar = document.createElement("span");
    bar.className = "hold-progress";
    t.appendChild(bar);
    var startT = Date.now();
    var dur = 1200;
    function anim(){
      var p = Math.min(1, (Date.now() - startT) / dur);
      bar.style.transform = "scaleX(" + p + ")";
      if (p < 1 && t.dataset.holding) requestAnimationFrame(anim);
    }
    anim();

    t._holdTimer = setTimeout(function(){
      if (!t.dataset.holding) return;
      t.dataset.holding = "";
      if (navigator.vibrate) navigator.vibrate(30);
      // ينفذ الضغط الفعلي
      t.click();
      // ننظف
      setTimeout(function(){
        t.classList.remove("hold-active");
        if (bar.parentNode) bar.parentNode.removeChild(bar);
      }, 300);
    }, dur);
  }, {passive:true});

  function cancel(e){
    var t = e.target.closest("button");
    if (!t || !t.dataset.holding) return;
    t.dataset.holding = "";
    t.classList.remove("hold-active");
    if (t._holdTimer) { clearTimeout(t._holdTimer); t._holdTimer = null; }
    var bar = t.querySelector(".hold-progress");
    if (bar) bar.remove();
  }
  document.addEventListener("pointerup", cancel, {passive:true});
  document.addEventListener("pointercancel", cancel, {passive:true});
  document.addEventListener("pointerleave", cancel, {passive:true});
}

// ========== 2) Ripple Effect (موجة عند الضغط على الأزرار) ==========
function addRipple(){
  if (!document.getElementById("ripple-css")) {
    var st = document.createElement("style");
    st.id = "ripple-css";
    st.textContent = `
      .ripple-btn { position: relative; overflow: hidden; }
      .ripple-wave {
        position: absolute; border-radius: 50%;
        background: rgba(255,255,255,0.5);
        transform: scale(0); animation: rippleAnim 0.6s ease-out;
        pointer-events: none;
      }
      @keyframes rippleAnim {
        0% { transform: scale(0); opacity: 1; }
        100% { transform: scale(4); opacity: 0; }
      }
    `;
    document.head.appendChild(st);
  }
  document.addEventListener("pointerdown", function(e){
    var t = e.target.closest(".btn, .home-btn, .tab");
    if (!t) return;
    var r = t.getBoundingClientRect();
    var wave = document.createElement("span");
    wave.className = "ripple-wave";
    var size = Math.max(r.width, r.height);
    wave.style.width = wave.style.height = size + "px";
    wave.style.left = (e.clientX - r.left - size/2) + "px";
    wave.style.top = (e.clientY - r.top - size/2) + "px";
    t.classList.add("ripple-btn");
    t.appendChild(wave);
    setTimeout(function(){ wave.remove(); }, 650);
  }, {passive:true});
}

// ========== 3) Glow Effect (توهج عند التمرير/التركيز) ==========
function addGlow(){
  document.addEventListener("pointerenter", function(e){
    var t = e.target.closest(".menu-card, .tool-box");
    if (!t) return;
    t.style.transition = "box-shadow 0.3s, transform 0.3s";
    t.style.boxShadow = "0 0 0 1px rgba(96,165,250,0.5), 0 12px 40px rgba(59,130,246,0.35), inset 0 1px 1px rgba(255,255,255,0.2)";
  }, true);
  document.addEventListener("pointerleave", function(e){
    var t = e.target.closest(".menu-card, .tool-box");
    if (!t) return;
    t.style.boxShadow = "";
  }, true);
}

// ========== 4) Bounce on Success (ارتداد عند النجاح) ==========
function addBounce(){
  if (!document.getElementById("bounce-css")) {
    var st = document.createElement("style");
    st.id = "bounce-css";
    st.textContent = `
      .bounce-success {
        animation: bounceAnim 0.6s ease;
      }
      @keyframes bounceAnim {
        0% { transform: scale(1); }
        30% { transform: scale(1.08); }
        50% { transform: scale(0.96); }
        70% { transform: scale(1.04); }
        100% { transform: scale(1); }
      }
    `;
    document.head.appendChild(st);
  }
  // نراقب رسائل showToast (إذا موجودة)
  var origToast = window.showToast;
  if (origToast && !window._bouncePatched) {
    window._bouncePatched = true;
    window.showToast = function(msg, type, dur){
      if (type === "success") {
        var t = document.querySelector(".menu-card, .tool-box, #sec-tools .tool-box");
        if (t) { t.classList.add("bounce-success"); setTimeout(function(){ t.classList.remove("bounce-success"); }, 700); }
      }
      return origToast.apply(this, arguments);
    };
  }
}

// ========== 5) Parallax (خلفية النجوم تتحرك مع سكرول/لمس) ==========
function addParallax(){
  var lastY = 0;
  document.addEventListener("scroll", function(){
    var y = window.scrollY || document.documentElement.scrollTop;
    var diff = y - lastY;
    if (Math.abs(diff) < 2) return;
    lastY = y;
    document.body.style.backgroundPositionY = (y * 0.3) + "px";
  }, {passive:true});
  // على الجوال: parallax مع لمس
  document.addEventListener("touchmove", function(e){
    if (e.touches.length !== 1) return;
    var y = e.touches[0].clientY;
    document.body.style.backgroundPositionY = ((window.innerHeight - y) * 0.05) + "px";
  }, {passive:true});
}

// ========== 6) Long-press menu (قائمة سياق عند ضغط مطول) ==========
function addLongPressMenu(){
  var pressTimer = null;
  document.addEventListener("touchstart", function(e){
    var t = e.target.closest(".menu-card");
    if (!t) return;
    pressTimer = setTimeout(function(){
      if (navigator.vibrate) navigator.vibrate(20);
      // نضيف تأثير نبض
      t.style.transform = "scale(1.05)";
      t.style.boxShadow = "0 0 0 2px #3b82f6, 0 12px 40px rgba(59,130,246,0.5)";
      setTimeout(function(){ t.style.transform = ""; t.style.boxShadow = ""; }, 800);
    }, 600);
  }, {passive:true});
  document.addEventListener("touchend", function(){ clearTimeout(pressTimer); }, {passive:true});
  document.addEventListener("touchmove", function(){ clearTimeout(pressTimer); }, {passive:true});
}

// ========== 7) Text Shimmer (لمعة على العناوين) ==========
function addShimmer(){
  if (!document.getElementById("shimmer-css")) {
    var st = document.createElement("style");
    st.id = "shimmer-css";
    st.textContent = `
      .shimmer-text {
        background: linear-gradient(90deg, currentColor 0%, #60a5fa 25%, #c084fc 50%, #f472b6 75%, currentColor 100%);
        background-size: 200% 100%;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        animation: shimmerAnim 4s linear infinite;
      }
      @keyframes shimmerAnim {
        0% { background-position: 200% 0; }
        100% { background-position: -200% 0; }
      }
    `;
    document.head.appendChild(st);
  }
  // نطبّق على h2 الرئيسية
  document.querySelectorAll(".hero-title, .sec-view h2").forEach(function(h){
    if (!h.classList.contains("shimmer-text")) h.classList.add("shimmer-text");
  });
}

// ========== 8) Confetti (احتفال عند إنجاز مهم) ==========
function addConfetti(){
  window.ahmadConfetti = function(){
    for (var i = 0; i < 30; i++) {
      var c = document.createElement("div");
      c.style.cssText = "position:fixed;width:8px;height:8px;z-index:99999;pointer-events:none;border-radius:2px;left:" + Math.random()*100 + "vw;top:-10px;background:" + ["#3b82f6","#8b5cf6","#ec4899","#fbbf24","#10b981"][Math.floor(Math.random()*5)];
      document.body.appendChild(c);
      var dur = 1500 + Math.random() * 1500;
      c.animate([
        { transform: "translateY(0) rotate(0deg)", opacity: 1 },
        { transform: "translateY(" + (window.innerHeight + 50) + "px) rotate(" + (Math.random()*720) + "deg)", opacity: 0 }
      ], { duration: dur, easing: "ease-in" });
      setTimeout(function(el){ return function(){ el.remove(); }; }(c), dur);
    }
  };
}

// تشغيل الكل
window.addEventListener("load", function(){
  setTimeout(function(){
    addHoldConfirm();
    addRipple();
    addGlow();
    addBounce();
    addParallax();
    addLongPressMenu();
    addShimmer();
    addConfetti();
    console.log("✅ Motion2: 8 interactions active");
  }, 500);
});
})();
