// نسخة احتياطية للتنقل إذا core.js فشل
window.openSection = function(id) {
  document.querySelectorAll(".sec-view").forEach(v => v.style.display = "none");
  const hv = document.getElementById("home-view");
  if (hv) hv.style.display = "none";
  const target = document.getElementById(id);
  if (target) {
    target.style.display = "block";
    window.scrollTo({top:0, behavior:"smooth"});
  }
};
window.goHome = function() {
  document.querySelectorAll(".sec-view").forEach(v => v.style.display = "none");
  const hv = document.getElementById("home-view");
  if (hv) hv.style.display = "block";
};
console.log("✅ fix_nav.js جاهز");
