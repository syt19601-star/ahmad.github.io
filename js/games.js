/* ===== الألعاب البسيطة + الاسم المستعار ===== */

// 1) الاسم المستعار
window.getNick = function () {
  if (!window.currentUser) return "زائر";
  return localStorage.getItem("ahmad_nick_" + window.currentUser.uid) || "عضو";
};

window.saveNick = function () {
  const v = document.getElementById("nick-in").value.trim();
  if (!v) return alert("اكتب اسماً أولاً!");
  if (!window.currentUser) return alert("سجّل دخول أولاً!");
  localStorage.setItem("ahmad_nick_" + window.currentUser.uid, v);
  alert("✅ تم حفظ اسمك المستعار: " + v);
};

// 2) صراحة وتحدي
const truths = [
  "شو أكثر شي تخاف منه؟",
  "شو أكبر كذبة قلتها؟",
  "مين آخر شخص زعلته؟",
  "شو حلمك اللي ما قلته لأحد؟"
];
const dares = [
  "غني مقطع أغنية بصوت عالي!",
  "ارقص 15 ثانية بدون موسيقى!",
  "قل (خميس خمسة خمش) 5 مرات!",
  "اعمل أضحك وجه 10 ثواني!"
];

window.getChallenge = function (type) {
  const arr = type === "truth" ? truths : dares;
  const txt = arr[Math.floor(Math.random() * arr.length)];
  document.getElementById("td-res").style.display = "block";
  document.getElementById("td-type").innerText = type === "truth" ? "🗣️ صراحة" : "⚡ تحدي";
  document.getElementById("td-text").innerText = txt;
};

// 3) قرعة الأصحاب
window.spinWheel = function () {
  const list = document.getElementById("wheel-names").value.split("\n").map(x => x.trim()).filter(Boolean);
  if (list.length === 0) return alert("اكتب أسماء أولاً!");
  const winner = list[Math.floor(Math.random() * list.length)];
  document.getElementById("wheel-res").style.display = "block";
  document.getElementById("winner-name").innerText = winner;
};

// 4) X-O
let xoTurn = "X";
let xoBoard = Array(9).fill("");
let xoScoreX = 0, xoScoreO = 0;

window.renderXO = function () {
  const b = document.getElementById("xo-board");
  if (!b) return;
  b.innerHTML = xoBoard.map((v, i) => `<div class="xo-cell" onclick="playXO(${i})">${v}</div>`).join('');
  document.getElementById("xo-turn").innerText = xoTurn;
  document.getElementById("sc-x").innerText = xoScoreX;
  document.getElementById("sc-o").innerText = xoScoreO;
};

window.playXO = function (i) {
  if (xoBoard[i]) return;
  xoBoard[i] = xoTurn;
  const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const win = wins.find(w => w.every(k => xoBoard[k] === xoTurn));
  if (win) {
    document.getElementById("xo-status").innerText = `🎉 فاز اللاعب ${xoTurn}!`;
    if (xoTurn === "X") xoScoreX++; else xoScoreO++;
    renderXO();
    return;
  }
  if (!xoBoard.includes("")) {
    document.getElementById("xo-status").innerText = "🤝 تعادل!";
    return;
  }
  xoTurn = xoTurn === "X" ? "O" : "X";
  renderXO();
};

window.resetXO = function () {
  xoBoard = Array(9).fill("");
  xoTurn = "X";
  document.getElementById("xo-status").innerText = "";
  renderXO();
};

console.log("✅ games.js جاهز");

// رسم البورد تلقائياً عند فتح تبويب X-O
document.addEventListener("click", function(e) {
  if (e.target && e.target.textContent && e.target.textContent.includes("X-O")) {
    setTimeout(() => { if (typeof window.renderXO === "function") window.renderXO(); }, 50);
  }
});
window.addEventListener("load", function() {
  setTimeout(function() {
    if (document.getElementById("xo-board") && typeof window.renderXO === "function") {
      window.renderXO();
    }
  }, 300);
});
