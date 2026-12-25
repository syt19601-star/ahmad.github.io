/* ===== المرحلة 5: عجلة الحظ + مقياس الحب + الكبسولة + رادار الإعجاب ===== */

(function () {

  // 1) ===== عجلة الحظ وصناديق التحديات (بطاقة 30) =====
  const challenges = [
    "🎤 غني مقطع من أغنية مشهورة بصوت عالٍ!",
    "💃 ارقص 15 ثانية بدون موسيقى!",
    "📱 أرسل رسالة غريبة لآخر شخص راسلته!",
    "🤪 اعمل أضحك وجه لمدة 10 ثوانٍ!",
    "🗣️ قل: (شنو شو صار) 5 مرات بسرعة!",
    "👀 انظر في عيون اللي جنبك 10 ثواني بدون تضحك!",
    "🎭 مثّل شخصية مشهورة وخلي الباقين يخمنون!",
    "📸 التقط سيلفي بأغرب تعبير وجه!",
    "🔤 اذكر 5 أسماء تبدأ بحرف (م) بسرعة!",
    "🎬 مثّل مشهد من فيلم مشهور خلال 10 ثواني!",
    "💬 قل شيئاً لم تقله لأحد من قبل!",
    "🏃 اقفز 10 قفزات بسرعة!",
    "✍️ اكتب اسمك باليد اليسرى!",
    "🎵 غني أغنية أطفال بصوت جدي!",
    "🤫 ابقَ صامتاً دقيقة كاملة مهما فعلوا!",
    "👅 قل: (خميس خمسة خمش) 5 مرات!",
    "🤝 اقفل عينيك ودع صديقك يقودك 5 خطوات!",
    "📝 اعترف بشيء محرج صار معك!",
    "🕺 ارقص أغنية شعبية 20 ثانية!",
    "🎁 تحدٍ حر: اختر تحدياً لنفسك ونفذه الآن!",
    "❓ شو أكثر شي تخاف منه؟ جاوب بصراحة!",
    "❓ شو أول انطباع عن الشخص اللي على يمينك؟",
    "❓ لو خيروك تعيش بدون إنترنت سنة أو بدون موبايل سنة؟",
    "❓ شو أكثر شي يضحكك؟"
  ];

  function buildWheelSection() {
    const sec = document.getElementById("sec-wheel");
    if (!sec || sec.dataset.built === "1") return;
    sec.dataset.built = "1";
    sec.innerHTML = `
      <h2>🎡 عجلة الحظ وصناديق التحديات</h2>
      <p style="color:#9ca3af;margin-bottom:12px;">أدر العجلة لاختيار كلمة أو تحدي عشوائي، أو افتح صناديق التحديات!</p>
      <div style="display:flex;gap:8px;margin-bottom:12px;">
        <input type="text" id="wh-custom-in" placeholder="أضف كلمة أو اسماً للعجلة..." style="margin:0;">
        <button class="btn btn-orange" onclick="addWheelItem()">إضافة ➕</button>
      </div>
      <div style="text-align:center;margin:14px 0;">
        <div id="wh-display" style="background:linear-gradient(135deg,#1e3a8a,#701a75);border:3px solid #fbbf24;border-radius:20px;padding:24px;font-size:1.3rem;font-weight:900;color:#fff;margin-bottom:12px;">🎡 اضغط تدوير العجلة!</div>
        <button class="btn btn-green" style="width:100%;font-size:1.05rem;" onclick="spinCustomWheel()">تدوير العجلة الآن 🔄</button>
      </div>
      <h3 style="margin:18px 0 10px;">🎁 صناديق التحديات الغامضة (اختر صندوقاً):</h3>
      <div id="mystery-boxes" style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;"></div>
    `;
    const boxes = document.getElementById("mystery-boxes");
    for (let i = 0; i < 9; i++) {
      const b = document.createElement("button");
      b.className = "btn btn-orange";
      b.style.cssText = "padding:18px 8px;font-size:1.4rem;";
      b.innerText = "🎁";
      b.onclick = () => openMysteryBox(i);
      boxes.appendChild(b);
    }
  }

  window.addWheelItem = function () {
    const inp = document.getElementById("wh-custom-in");
    if (!inp) return;
    const v = inp.value.trim();
    if (!v) return alert("اكتب كلمة أو اسماً أولاً!");
    let items = JSON.parse(localStorage.getItem("ahmad_wheel_items") || "[]");
    items.push(v);
    localStorage.setItem("ahmad_wheel_items", JSON.stringify(items));
    inp.value = "";
    alert("✅ تمت الإضافة للعجلة: " + v);
  };

  let spinning = false;
  window.spinCustomWheel = function () {
    if (spinning) return;
    spinning = true;
    const disp = document.getElementById("wh-display");
    if (!disp) { spinning = false; return; }
    const custom = JSON.parse(localStorage.getItem("ahmad_wheel_items") || "[]");
    const defaults = ["😂😂","👑","🔥","💣","🎯","⭐","🎁","🤡","😎","💘"];
    const pool = custom.length ? custom : defaults;
    let ticks = 0;
    const iv = setInterval(() => {
      disp.innerText = "🎡 " + pool[Math.floor(Math.random() * pool.length)];
      ticks++;
      if (ticks >= 20) {
        clearInterval(iv);
        const winner = pool[Math.floor(Math.random() * pool.length)];
        disp.innerText = "🎉 الفائز: " + winner;
        disp.style.transform = "scale(1.08)";
        setTimeout(() => disp.style.transform = "scale(1)", 350);
        spinning = false;
      }
    }, 80);
  };

  window.openMysteryBox = function (i) {
    const ch = challenges[i % challenges.length];
    const m = document.createElement("div");
    m.style.cssText = "position:fixed;inset:0;background:rgba(5,7,12,0.95);z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px;text-align:center;";
    m.innerHTML = `
      <div style="background:#111827;border:2px solid #f59e0b;border-radius:20px;padding:24px;max-width:380px;width:100%;">
        <div style="font-size:2.5rem;margin-bottom:8px;">🎁</div>
        <h2 style="color:#fbbf24;margin-bottom:10px;">تحدي الصندوق!</h2>
        <p style="color:#fff;font-size:1.05rem;line-height:1.7;margin-bottom:18px;">${ch}</p>
        <button class="btn btn-green" style="width:100%;" onclick="this.closest('div').parentElement.remove()">تم ✓</button>
      </div>`;
    document.body.appendChild(m);
  };

  // 2) ===== مقياس الحب والتوافق (بطاقة 4) =====
  function buildLoveSection() {
    const sec = document.getElementById("sec-love");
    if (!sec || sec.dataset.built === "1") return;
    sec.dataset.built = "1";
    sec.innerHTML = `
      <h2>❤️ مقياس الحب والتوافق</h2>
      <p style="color:#9ca3af;margin-bottom:12px;">اكتب اسمين لاكتشاف نسبة التوافق والانسجام!</p>
      <input type="text" id="lv-1" placeholder="الاسم الأول">
      <input type="text" id="lv-2" placeholder="الاسم الثاني">
      <button class="btn btn-pink" onclick="calcLove()">احسب نسبة الحب 💘</button>
      <div id="lv-res" style="display:none;margin-top:16px;padding:16px;background:#070a12;border:1px dashed #1f2937;border-radius:14px;text-align:center;">
        <h2 id="lv-pct" style="font-size:2.6rem;color:#f472b6;"></h2>
        <p id="lv-msg" style="color:#fff;font-size:1.05rem;margin-top:8px;font-weight:bold;"></p>
      </div>
    `;
  }

  window.calcLove = function () {
    const a = (document.getElementById("lv-1").value || "").trim().toLowerCase();
    const b = (document.getElementById("lv-2").value || "").trim().toLowerCase();
    if (!a || !b) return alert("اكتب الاسمين أولاً!");
    let sum = 0;
    const str = [a, b].sort().join("+");
    for (let i = 0; i < str.length; i++) sum += str.charCodeAt(i) * (i + 7);
    const pct = 40 + (sum % 61); // بين 40 و 100
    let msg = "صداقة رائعة 👍";
    if (pct >= 90) msg = "توافق أسطوري! 💍❤️";
    else if (pct >= 75) msg = "انسجام رائع جداً! 😍";
    else if (pct >= 60) msg = "فيه كيمياء حلوة! ✨";
    document.getElementById("lv-res").style.display = "block";
    document.getElementById("lv-pct").innerText = pct + "%";
    document.getElementById("lv-msg").innerText = msg;
  };

  // 3) ===== كبسولة الزمن (بطاقة 18) =====
  function buildCapsuleSection() {
    const sec = document.getElementById("sec-capsule");
    if (!sec || sec.dataset.built === "1") return;
    sec.dataset.built = "1";
    sec.innerHTML = `
      <h2>⏳ كبسولة الزمن (رسالة للمستقبل)</h2>
      <p style="color:#9ca3af;margin-bottom:12px;">اكتب رسالة لنفسك واختر تاريخ فتحها؛ لن تفتح إلا في موعدها!</p>
      <textarea id="cap-msg" rows="3" placeholder="اكتب رسالتك للمستقبل هنا..."></textarea>
      <label style="display:block;font-size:0.85rem;color:#9ca3af;margin-bottom:6px;">📅 تاريخ فتح الكبسولة:</label>
      <input type="date" id="cap-date">
      <button class="btn btn-purple" onclick="saveCapsule()">إغلاق وحفظ الكبسولة 🔒</button>
      <h3 style="margin:18px 0 10px;">📦 كبسولاتك المحفوظة:</h3>
      <div id="cap-list"></div>
    `;
    renderCapsules();
  }

  window.saveCapsule = function () {
    const msg = document.getElementById("cap-msg").value.trim();
    const date = document.getElementById("cap-date").value;
    if (!msg || !date) return alert("اكتب الرسالة واختر التاريخ!");
    let list = JSON.parse(localStorage.getItem("ahmad_capsules") || "[]");
    list.push({ msg, date, created: Date.now() });
    localStorage.setItem("ahmad_capsules", JSON.stringify(list));
    document.getElementById("cap-msg").value = "";
    document.getElementById("cap-date").value = "";
    alert("🔒 تم حفظ الكبسولة بنجاح!");
    renderCapsules();
  };

  function renderCapsules() {
    const box = document.getElementById("cap-list");
    if (!box) return;
    const list = JSON.parse(localStorage.getItem("ahmad_capsules") || "[]");
    if (!list.length) {
      box.innerHTML = '<p style="color:#9ca3af;font-size:0.88rem;">لا توجد كبسولات محفوظة بعد.</p>';
      return;
    }
    const today = new Date().toISOString().split("T")[0];
    box.innerHTML = list.map((c, idx) => {
      const unlocked = today >= c.date;
      return `
        <div style="background:#070a12;border:1px solid #1f2937;border-radius:12px;padding:12px;margin-bottom:8px;">
          <div style="display:flex;justify-content:space-between;font-size:0.8rem;color:#fbbf24;margin-bottom:6px;">
            <span>📅 تفتح في: ${c.date}</span>
            <span>${unlocked ? "🔓 مفتوحة" : "🔒 مقفلة"}</span>
          </div>
          <p style="color:${unlocked ? "#fff" : "#6b7280"};font-size:0.95rem;">${unlocked ? c.msg : "••• الكبسولة مقفلة حتى يحين موعدها •••"}</p>
          <button class="btn btn-red" style="padding:4px 10px;font-size:0.78rem;margin-top:8px;" onclick="deleteCapsule(${idx})">حذف</button>
        </div>
      `;
    }).join("");
  }

  window.deleteCapsule = function (idx) {
    let list = JSON.parse(localStorage.getItem("ahmad_capsules") || "[]");
    list.splice(idx, 1);
    localStorage.setItem("ahmad_capsules", JSON.stringify(list));
    renderCapsules();
  };

  // 4) ===== رادار الإعجاب السري (بطاقة 3) =====
  function buildCrushSection() {
    const sec = document.getElementById("sec-crush");
    if (!sec || sec.dataset.built === "1") return;
    sec.dataset.built = "1";
    sec.innerHTML = `
      <h2>💘 رادار الإعجاب السري</h2>
      <p style="color:#9ca3af;margin-bottom:12px;">اكتب يوزر الإنستا الخاص بك ويوزر من تحب؛ لن ينكشف اسمك إلا إذا دخل وكتب يوزرك أيضاً!</p>
      <input type="text" id="cr-me" placeholder="يوزر الإنستا الخاص بك">
      <input type="text" id="cr-target" placeholder="يوزر الشخص الذي تحبه">
      <input type="text" id="cr-hint" placeholder="تلميح سري يظهر له">
      <button class="btn btn-pink" onclick="makeCrushLink()">إنشاء رابط التطابق السري</button>
      <div id="cr-res" style="display:none;margin-top:14px;padding:14px;background:#070a12;border:1px dashed #1f2937;border-radius:14px;text-align:center;">
        <p id="cr-link" style="word-break:break-all;color:#f472b6;font-size:0.85rem;direction:ltr;margin-bottom:10px;"></p>
        <button class="btn btn-green" onclick="copyCrush()">نسخ الرابط السري</button>
      </div>
    `;
  }

  window.makeCrushLink = function () {
    const me = (document.getElementById("cr-me").value || "").trim().replace(/^@/, "");
    const target = (document.getElementById("cr-target").value || "").trim().replace(/^@/, "");
    const hint = (document.getElementById("cr-hint").value || "").trim();
    if (!me || !target) return alert("اكتب اليوزرين أولاً!");
    const base = location.origin + location.pathname;
    const url = `${base}?crush_to=${encodeURIComponent(target)}&crush_from=${encodeURIComponent(me)}&hint=${encodeURIComponent(hint)}`;
    document.getElementById("cr-link").innerText = url;
    document.getElementById("cr-res").style.display = "block";
  };

  window.copyCrush = function () {
    const txt = document.getElementById("cr-link").innerText;
    navigator.clipboard.writeText(txt).then(() => alert("✅ تم نسخ الرابط!"));
  };

  // ===== تشغيل بناء الأقسام عند تحميل الصفحة =====
  window.addEventListener("load", () => {
    setTimeout(() => {
      buildWheelSection();
      buildLoveSection();
      buildCapsuleSection();
      buildCrushSection();
    }, 300);
  });

  console.log("✅ fun.js جاهز");
})();
