/* ===== تحدي المعلومات السريع ===== */
(function () {
  const bank = [
    { q: "ما هي عاصمة سوريا؟", opts: ["دمشق", "حلب", "حمص", "اللاذقية"], a: 0 },
    { q: "كم عدد أيام السنة الكبيسة؟", opts: ["365", "366", "364", "367"], a: 1 },
    { q: "ما هو أكبر كوكب في المجموعة الشمسية؟", opts: ["الأرض", "زحل", "المشتري", "المريخ"], a: 2 },
    { q: "كم يساوي 12 × 12؟", opts: ["124", "144", "132", "148"], a: 1 },
    { q: "من مؤلف رواية (مئة عام من العزلة)؟", opts: ["نجيب محفوظ", "غابرييل غارسيا ماركيز", "شكسبير", "تولستوي"], a: 1 },
    { q: "ما هو أسرع حيوان بري؟", opts: ["الأسد", "الفهد", "الحصان", "الغزال"], a: 1 },
    { q: "كم عدد ألوان قوس قزح؟", opts: ["5", "6", "7", "8"], a: 2 },
    { q: "أي بحر يفصل بين آسيا وأفريقيا؟", opts: ["البحر الأحمر", "البحر الأبيض", "بحر العرب", "البحر الأسود"], a: 0 },
    { q: "ما هو العنصر الأكثر وفرة في الغلاف الجوي؟", opts: ["الأكسجين", "النيتروجين", "ثاني أكسيد الكربون", "الهيدروجين"], a: 1 },
    { q: "من هو مخترع المصباح الكهربائي؟", opts: ["أينشتاين", "إديسون", "نيوتن", "غراهام بيل"], a: 1 },
    { q: "كم يساوي جذر 81؟", opts: ["7", "8", "9", "10"], a: 2 },
    { q: "ما هي أصغر دولة في العالم؟", opts: ["موناكو", "الفاتيكان", "مالطا", "البحرين"], a: 1 },
    { q: "ما هو الحيوان الذي يمتلك 3 قلوب؟", opts: ["الأخطبوط", "الحوت", "النملة", "الدلفين"], a: 0 },
    { q: "كم عدد قارات العالم؟", opts: ["5", "6", "7", "8"], a: 2 },
    { q: "ما هي العملة اليابانية؟", opts: ["اليوان", "الين", "الوون", "الدولار"], a: 1 }
  ];

  let quizQs = [];
  let qIdx = 0;
  let score = 0;
  let timer = null;
  let timeLeft = 10;

  function uid() { return window.currentUser ? window.currentUser.uid : "guest"; }
  function nick() {
    if (window.currentUser) return localStorage.getItem("ahmad_nick_" + window.currentUser.uid) || window.currentUser.displayName || "عضو";
    return "زائر";
  }
  async function fs() { return await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js"); }

  function buildQuizSection() {
    const sec = document.getElementById("sec-quiz");
    if (!sec || sec.dataset.built === "1") return;
    sec.dataset.built = "1";
    sec.innerHTML = `
      <h2>🧠 تحدي المعلومات السريع</h2>
      <p style="color:#9ca3af;margin-bottom:12px;">أجب عن 7 أسئلة بأسرع وقت وسجّل نتيجتك في لوحة المتصدرين!</p>
      <div id="qz-start" style="text-align:center;">
        <button class="btn btn-green" style="padding:12px 28px;font-size:1.05rem;" onclick="startQuiz()">ابدأ التحدي الآن 🚀</button>
      </div>
      <div id="qz-play" style="display:none;">
        <div style="display:flex;justify-content:space-between;margin-bottom:10px;color:#fbbf24;font-weight:bold;">
          <span id="qz-progress">السؤال 1/7</span>
          <span>⏱️ <strong id="qz-timer">10</strong>s | النقاط: <strong id="qz-score">0</strong></span>
        </div>
        <div style="background:#070a12;padding:18px;border-radius:14px;border:1px solid #1f2937;margin-bottom:12px;">
          <h3 id="qz-q" style="line-height:1.5;"></h3>
        </div>
        <div id="qz-opts" style="display:flex;flex-direction:column;gap:8px;"></div>
      </div>
      <h3 style="margin:20px 0 10px;">🏆 أذكى 5 لاعبين:</h3>
      <div id="qz-board"><p style="color:#9ca3af;font-size:0.85rem;">جاري التحميل...</p></div>
    `;
  }

  window.startQuiz = function () {
    quizQs = [...bank].sort(() => Math.random() - 0.5).slice(0, 7);
    qIdx = 0; score = 0;
    document.getElementById("qz-start").style.display = "none";
    document.getElementById("qz-play").style.display = "block";
    showQuestion();
  };

  function showQuestion() {
    clearInterval(timer);
    const item = quizQs[qIdx];
    document.getElementById("qz-progress").innerText = `السؤال ${qIdx + 1}/7`;
    document.getElementById("qz-score").innerText = score;
    document.getElementById("qz-q").innerText = item.q;
    const optsBox = document.getElementById("qz-opts");
    optsBox.innerHTML = item.opts.map((o, i) => `<button class="btn" style="background:#1f2937;text-align:right;" onclick="answerQuiz(${i})">${o}</button>`).join("");
    timeLeft = 10;
    document.getElementById("qz-timer").innerText = timeLeft;
    timer = setInterval(() => {
      timeLeft--;
      const el = document.getElementById("qz-timer");
      if (el) el.innerText = timeLeft;
      if (timeLeft <= 0) {
        clearInterval(timer);
        nextQuizQ();
      }
    }, 1000);
  }

  window.answerQuiz = function (i) {
    clearInterval(timer);
    const item = quizQs[qIdx];
    if (i === item.a) score += 10;
    document.getElementById("qz-score").innerText = score;
    nextQuizQ();
  };

  function nextQuizQ() {
    qIdx++;
    if (qIdx >= quizQs.length) return finishQuiz();
    setTimeout(showQuestion, 300);
  }

  async function finishQuiz() {
    document.getElementById("qz-play").style.display = "none";
    document.getElementById("qz-start").style.display = "block";
    document.getElementById("qz-start").innerHTML = `<h3 style="color:#34d399;margin-bottom:12px;">🎉 نتيجتك: ${score} / 70</h3><button class="btn btn-green" onclick="startQuiz()">إعادة المحاولة 🔄</button>`;
    if (window.db && window.currentUser) {
      try {
        const { collection, addDoc, serverTimestamp } = await fs();
        await addDoc(collection(window.db, "quiz_scores"), { name: nick(), score, uid: uid(), time: serverTimestamp() });
        loadQuizBoard();
      } catch (e) {}
    }
  }

  window.loadQuizBoard = async function () {
    const box = document.getElementById("qz-board");
    if (!box || !window.db) return;
    try {
      const { collection, getDocs } = await fs();
      const s = await getDocs(collection(window.db, "quiz_scores"));
      let a = []; s.forEach(d => a.push(d.data()));
      a.sort((x, y) => (y.score || 0) - (x.score || 0));
      a = a.slice(0, 5);
      if (!a.length) { box.innerHTML = "<p style='color:#9ca3af;'>لا توجد نتائج بعد.</p>"; return; }
      box.innerHTML = a.map((x, i) => `<div class="msg-item"><span>#${i + 1} ${x.name || "زائر"}</span><strong style="color:#34d399;">${x.score || 0}</strong></div>`).join("");
    } catch (e) {}
  };

  window.addEventListener("load", () => {
    setTimeout(() => { buildQuizSection(); if (window.db) loadQuizBoard(); }, 800);
  });

  console.log("✅ quiz.js جاهز");
})();
