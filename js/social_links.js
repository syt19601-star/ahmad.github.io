(function(){
const TEMPLATES = {
  wa: [
    {t:"👋 ترحيب", m:"أهلاً بك! كيف يمكنني مساعدتك؟"},
    {t:"💰 الأسعار", m:"مرحباً، ممكن أعرف الأسعار والتفاصيل؟"},
    {t:"📦 طلب", m:"مرحباً، بدي أطلب من عندكم. ممكن التفاصيل؟"},
    {t:"❓ استفسار", m:"مرحباً، عندي سؤال وأتمنى الإجابة عليه."},
    {t:"🛠️ دعم فني", m:"مرحباً، عندي مشكلة تقنية أحتاج مساعدة."}
  ],
  tg: [
    {t:"👋 ترحيب", m:"أهلاً، وصلت من الموقع!"},
    {t:"💰 الأسعار", m:"مرحباً، ممكن أعرف الأسعار؟"},
    {t:"📦 طلب", m:"بدي أطلب من عندكم، شو الخطوات؟"},
    {t:"❓ استفسار", m:"عندي سؤال..."}
  ],
  ig: [
    {t:"👋 ترحيب", m:"أهلاً! وصلت من الموقع 👋"},
    {t:"💰 الأسعار", m:"مرحباً، ممكن أعرف الأسعار؟"},
    {t:"📸 متابعة", m:"مرحباً، أعجبني حسابكم وتابعتكم!"},
    {t:"🤝 تعاون", m:"عندي فرصة تعاون، ممكن نتواصل؟"}
  ],
  fb: [
    {t:"👋 ترحيب", m:"أهلاً! وصلت من الموقع 👋"},
    {t:"💰 الأسعار", m:"مرحباً، ممكن أعرف الأسعار؟"},
    {t:"📦 طلب", m:"مرحباً، بدي أطلب من عندكم."},
    {t:"❓ استفسار", m:"عندي سؤال..."}
  ]
};

window._SL = {wa:"", tg:"", ig:"", fb:"", tab:"wa"};
function A(s){return (s||"").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
window._slAttr = A;

window.slOpen = function(){
  const a = document.getElementById("eng-app"); // نستخدم نمط مماثل
  const s = document.getElementById("sec-social");
  if(!s) return;
  if(!s.dataset.built){
    s.dataset.built="1";
    s.innerHTML='<div class="tool-box"><div id="sl-app"></div></div>';
  }
  slRender();
};

window.slRender = function(){
  const app = document.getElementById("sl-app");
  if(!app) return;
  const c = window._SL;
  const tabs = [
    {id:"wa", icon:"💬", label:"واتساب"},
    {id:"tg", icon:"✈️", label:"تلغرام"},
    {id:"ig", icon:"📸", label:"إنستغرام"},
    {id:"fb", icon:"👥", label:"فيسبوك"}
  ];
  const placeholders = {
    wa:"رقم الهاتف مع رمز الدولة (مثال: 963912345678)",
    tg:"اسم المستخدم بدون @ (مثال: ahmad)",
    ig:"اسم المستخدم بدون @ (مثال: ahmad)",
    fb:"اسم الصفحة أو رقم ID"
  };

  let h = '<h2 style="margin-bottom:6px">📱 تواصل اجتماعي</h2>';
  h += '<p style="color:#9ca3af;font-size:.85rem;margin-bottom:14px">اختر المنصة، اكتب الرقم/اليوزر، اختر قالب الرسالة، ثم افتح التطبيق مباشرة.</p>';

  // التبويبات
  h += '<div class="tabs" style="display:flex;gap:6px;overflow-x:auto;margin-bottom:14px">';
  tabs.forEach(function(t){
    h += '<button class="tab '+(c.tab===t.id?'active':'')+'" onclick="slSetTab(\''+t.id+'\')">'+t.icon+' '+t.label+'</button>';
  });
  h += '</div>';

  // المحتوى
  const cur = c.tab;
  const val = c[cur] || "";
  h += '<input type="text" id="sl-input" value="'+A(val)+'" placeholder="'+placeholders[cur]+'" oninput="window._SL[\''+cur+'\']=this.value;slUpdatePreview()">';

  // القوالب
  h += '<div style="margin-top:10px;margin-bottom:12px">';
  h += '<p style="color:#9ca3af;font-size:.8rem;margin-bottom:6px">اختر رسالة جاهزة:</p>';
  h += '<div style="display:flex;flex-wrap:wrap;gap:6px">';
  TEMPLATES[cur].forEach(function(tpl){
    h += '<button class="btn" style="background:#1f2937;padding:6px 10px;font-size:.78rem" onclick="slUseTpl(\''+cur+'\',\''+tpl.t.replace(/\'/g,"")+'\')">'+A(tpl.t)+'</button>';
  });
  h += '</div>';
  h += '</div>';

  // الرسالة
  h += '<textarea id="sl-msg" rows="3" placeholder="اكتب رسالتك..." style="margin-bottom:10px">'+A(window._SL.msg||"")+'</textarea>';

  // الأزرار
  h += '<div style="display:flex;gap:8px;margin-bottom:12px">';
  h += '<button class="btn btn-green" style="flex:1" onclick="slOpenLink()">🔗 فتح التطبيق</button>';
  h += '<button class="btn" style="flex:1;background:#374151" onclick="slCopyLink()">📋 نسخ الرابط</button>';
  h += '</div>';

  // المعاينة
  h += '<div id="sl-preview" style="background:#070a12;border:1px dashed #1f2937;border-radius:10px;padding:10px;margin-bottom:10px;font-size:.78rem;color:#9ca3af;word-break:break-all;direction:ltr;text-align:left"></div>';

  // QR
  h += '<div style="text-align:center"><canvas id="sl-qr" style="background:#fff;padding:8px;border-radius:10px"></canvas></div>';

  app.innerHTML = h;
  slUpdatePreview();
};

window.slSetTab = function(t){ window._SL.tab = t; window._SL.msg = ""; slRender(); };

window.slUseTpl = function(platform, tplTitle){
  // نبحث عن القالب
  const tpls = TEMPLATES[platform] || [];
  const tpl = tpls.find(function(t){ return t.t === tplTitle; });
  if(tpl) window._SL.msg = tpl.m;
  const ta = document.getElementById("sl-msg");
  if(ta) ta.value = window._SL.msg || "";
  slUpdatePreview();
};

window.slBuildLink = function(){
  const c = window._SL;
  const p = c.tab;
  const v = (c[p] || "").trim();
  const msg = (c.msg || "").trim();
  if(!v){
    const labels = {wa:"الرقم", tg:"اليوزر", ig:"اليوزر", fb:"الصفحة"};
    alert("❌ اكتب "+labels[p]+" أولاً!");
    return null;
  }
  let url = "";
  if(p === "wa"){
    const clean = v.replace(/[^0-9]/g, "");
    url = "https://wa.me/" + clean + (msg ? "?text=" + encodeURIComponent(msg) : "");
  } else if(p === "tg"){
    const clean = v.replace(/^@/, "");
    url = "https://t.me/" + clean;
    // تلغرام ما يدعم نص رسالة عبر الرابط، فقط فتح المحادثة
  } else if(p === "ig"){
    const clean = v.replace(/^@/, "");
    url = "https://instagram.com/" + clean;
  } else if(p === "fb"){
    const clean = v.replace(/^@/, "");
    url = /^[0-9]+$/.test(clean) ? "https://facebook.com/profile.php?id=" + clean : "https://facebook.com/" + clean;
  }
  return url;
};

window.slUpdatePreview = function(){
  const pv = document.getElementById("sl-preview");
  if(!pv) return;
  const url = slBuildLink();
  pv.innerText = url || "— املأ البيانات أولاً —";
  // QR
  const qr = document.getElementById("sl-qr");
  if(qr && window.QRious && url){
    try { new QRious({ element: qr, value: url, size: 180, level: "M" }); } catch(e){}
  }
};

window.slOpenLink = function(){
  const url = slBuildLink();
  if(!url) return;
  window.open(url, "_blank");
};

window.slCopyLink = function(){
  const url = slBuildLink();
  if(!url) return;
  navigator.clipboard.writeText(url).then(function(){
    if(window.showToast) window.showToast("✅ تم نسخ الرابط!", "success");
    else alert("✅ تم نسخ الرابط!");
  }).catch(function(){
    alert("❌ تعذر النسخ: " + url);
  });
};

// المراقبة عند التحميل
window.addEventListener("load", function(){
  setTimeout(function(){
    const sec = document.getElementById("sec-social");
    if(sec) slOpen();
  }, 1000);
});
})();
