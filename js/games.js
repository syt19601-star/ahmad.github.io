/* ===== الألعاب البسيطة ===== */

// 1) صراحة وتحدي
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

// 2) قرعة الأصحاب
window.spinWheel = function () {
  const list = document.getElementById("wheel-names").value.split("\n").map(x => x.trim()).filter(Boolean);
  if (list.length === 0) return alert("اكتب أسماء أولاً!");
  const winner = list[Math.floor(Math.random() * list.length)];
  document.getElementById("wheel-res").style.display = "block";
  document.getElementById("winner-name").innerText = winner;
};

// 3) X-O
let xoTurn = "X";
let xoBoard = Array(9).fill("");
let xoScoreX = 0, xoScoreO = 0;

window.renderXO = function () {
  const b = document.getElementById("xo-board");
  if (!b) return;
  b.innerHTML = xoBoard.map((v, i) => `
    <div class="xo-cell" onclick="playXO(${i})"
      style="aspect-ratio:1; min-height:75px; background:#070a12; border:2px solid #1f2937; border-radius:14px; display:flex; align-items:center; justify-content:center; font-size:2.2rem; font-weight:800; color:#f9fafb; cursor:pointer; user-select:none;">
      ${v || "&nbsp;"}
    </div>
  `).join('');
  const t = document.getElementById("xo-turn");
  const sx = document.getElementById("sc-x");
  const so = document.getElementById("sc-o");
  if (t) t.innerText = xoTurn;
  if (sx) sx.innerText = xoScoreX;
  if (so) so.innerText = xoScoreO;
};

window.playXO = function (i) {
  if (xoBoard[i]) return;
  xoBoard[i] = xoTurn;
  const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const win = wins.find(w => w.every(k => xoBoard[k] === xoTurn));
  const status = document.getElementById("xo-status");
  if (win) {
    if (status) status.innerText = `🎉 فاز اللاعب ${xoTurn}!`;
    if (xoTurn === "X") xoScoreX++; else xoScoreO++;
    renderXO();
    return;
  }
  if (!xoBoard.includes("")) {
    if (status) status.innerText = "🤝 تعادل!";
    return;
  }
  xoTurn = xoTurn === "X" ? "O" : "X";
  renderXO();
};

window.resetXO = function () {
  xoBoard = Array(9).fill("");
  xoTurn = "X";
  const status = document.getElementById("xo-status");
  if (status) status.innerText = "";
  renderXO();
};

// استدعاء renderXO عند فتح تبويب X-O أو تحميل الصفحة
window.showGame = function (id, btn) {
  document.querySelectorAll("#sec-games .tool-box").forEach(b => b.style.display = "none");
  const box = document.getElementById(id);
  if (box) box.style.display = "block";
  document.querySelectorAll("#sec-games .tabs .tab").forEach(t => t.classList.remove("active"));
  if (btn) btn.classList.add("active");
  if (id === "g-xo") renderXO();
};

window.addEventListener("load", () => {
  setTimeout(() => {
    if (document.getElementById("xo-board")) renderXO();
  }, 500);
});

console.log("✅ games.js جاهز");
