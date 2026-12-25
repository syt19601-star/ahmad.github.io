(function(){
async function fs(){ return await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js"); }
function toast(m,t="info"){ if(window.showToast) window.showToast(m,t); else alert(m); }

window.sendNglAnon = async function (toUid) {
  const txtEl = document.getElementById("ngl-anon-text");
  const txt = txtEl.value.trim();
  if (!txt) return toast("اكتب رسالتك أولاً!", "warning");
  txtEl.value = "";
  const params = new URLSearchParams(location.search);
  const unameParam = params.get("uname") || "صديقك";
  try {
    const { collection, addDoc, serverTimestamp } = await fs();
    await addDoc(collection(window.db, "messages"), { toUid, text: txt, time: serverTimestamp() });
    // ✅ تنظيف الرابط من ?to= عشان ما ترجع واجهة الإرسال عند التحديث
    try { history.replaceState(null, "", location.pathname); } catch(e) {}
    const sec = document.getElementById("sec-ngl");
    sec.innerHTML = `
      <div style="max-width:480px;margin:20px auto;text-align:center;padding:22px;background:#070a12;border:1px solid #10b981;border-radius:20px;">
        <div style="font-size:3rem;">✅</div>
        <h2 style="color:#34d399;margin:10px 0;">تم إرسال رسالتك المجهولة!</h2>
        <p style="color:#9ca3af;margin-bottom:18px;">وصلت رسالتك إلى <strong style="color:#fbbf24;">${unameParam}</strong> بسرية تامة.</p>
        <button class="btn btn-purple" style="width:100%;margin-bottom:8px;" onclick="nglGoHome()">🏠 ادخل موقع أحمد الرئيسي</button>
        <button class="btn" style="width:100%;background:#1f2937;" onclick="nglSendAgain('${toUid}','${encodeURIComponent(unameParam)}')">أرسل رسالة أخرى 💌</button>
      </div>`;
    toast("✅ تم إرسال رسالتك المجهولة!", "success");
  } catch (e) {
    alert("خطأ في الإرسال: " + e.message);
  }
};

window.nglGoHome = function(){
  // يروح للرابط النظيف (بدون ?to=)
  location.href = location.pathname;
};

window.nglSendAgain = function(toUid, unameEnc){
  const uname = decodeURIComponent(unameEnc || "صديقك");
  const sec = document.getElementById("sec-ngl");
  if(!sec) return;
  sec.innerHTML = `
    <div style="max-width:480px;margin:10px auto;text-align:center;padding:8px;">
      <div style="background:linear-gradient(135deg,#1e1b4b,#312e81);border:1px solid #4f46e5;border-radius:24px;padding:26px 18px;box-shadow:0 10px 30px rgba(0,0,0,0.45);">
        <div style="font-size:2.6rem;margin-bottom:8px;">💌</div>
        <h2 style="font-size:1.45rem;color:#fff;margin-bottom:6px;font-weight:900;">صارحني</h2>
        <p style="color:#c7d2fe;font-size:0.95rem;margin-bottom:18px;line-height:1.6;">
          أرسل رسالة مجهولة إلى <strong style="color:#fbbf24;">${uname}</strong><br>
          <span style="font-size:0.8rem;color:#a5b4fc;">🕵️ لن يعرف أحد من أنت!</span>
        </p>
        <textarea id="ngl-anon-text" rows="4" maxlength="500" placeholder="اكتب رسالتك السرية هنا..." oninput="document.getElementById('ngl-counter').innerText=this.value.length+' / 500'"
          style="background:rgba(15,23,42,0.85);border:1px solid #4f46e5;border-radius:16px;padding:14px;color:#fff;width:100%;font-size:1rem;resize:none;margin-bottom:6px;outline:none;"></textarea>
        <div id="ngl-counter" style="text-align:left;font-size:0.75rem;color:#818cf8;margin-bottom:14px;direction:ltr;">0 / 500</div>
        <button class="btn" style="width:100%;background:linear-gradient(90deg,#ec4899,#8b5cf6);padding:14px;font-size:1.05rem;border-radius:16px;font-weight:800;border:none;cursor:pointer;" onclick="sendNglAnon('${toUid}')">إرسال مجهول 🕵️</button>
      </div>
    </div>`;
};
})();
