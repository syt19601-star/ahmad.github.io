// التنقل والأساسيات فقط
window.goHome = function () {
  document.querySelectorAll(".sec-view").forEach(v => v.style.display = "none");
  document.getElementById("home-view").style.display = "block";
  window.scrollTo({top:0, behavior:"smooth"});
};

window.openSection = function (id) {
  document.querySelectorAll(".sec-view").forEach(v => v.style.display = "none");
  document.getElementById("home-view").style.display = "none";
  const s = document.getElementById(id);
  if (s) s.style.display = "block";
  window.scrollTo({top:0, behavior:"smooth"});
};

window.setCat = function (cat, btn) {
  document.querySelectorAll(".home-tabs .tab").forEach(t => t.classList.remove("active"));
  if (btn) btn.classList.add("active");
  document.querySelectorAll(".menu-card").forEach(c => {
    c.style.display = (cat === "all" || c.dataset.cat === cat) ? "block" : "none";
  });
};

window.filterCards = function () {
  const q = (document.getElementById("home-search").value || "").toLowerCase();
  document.querySelectorAll(".menu-card").forEach(c => {
    c.style.display = c.innerText.toLowerCase().includes(q) ? "block" : "none";
  });
};

window.toggleTheme = function () {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");
  localStorage.setItem("ahmad_theme", isLight ? "light" : "dark");
  document.getElementById("theme-btn").innerText = isLight ? "🌙" : "☀️";
};
if (localStorage.getItem("ahmad_theme") === "light") document.body.classList.add("light-mode");

window.toggleAuth = function () {
  if (window.currentUser) {
    if (confirm("هل تريد الخروج؟")) window.logoutGoogle();
  } else {
    window.loginGoogle();
  }
};

console.log("✅ core.js جاهز");

window.showTool = function (id, btn) {
  document.querySelectorAll('#sec-tools .tool-box').forEach(b => b.style.display = 'none');
  const box = document.getElementById(id);
  if (box) { box.style.display = 'block'; box.classList.add('active'); }
  document.querySelectorAll('#sec-tools .tabs .tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
};

// تبديل الأدوات داخل صندوق الأدوات
window.showTool = function (id, btn) {
  document.querySelectorAll('#sec-tools .tool-box').forEach(b => {
    b.style.display = 'none';
    b.classList.remove('active');
  });
  const box = document.getElementById(id);
  if (box) {
    box.style.display = 'block';
    box.classList.add('active');
  }
  document.querySelectorAll('#sec-tools .tabs .tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
};
