/* ============================================
   نظام الإشعارات الذكي - موقع أحمد
   - Toast داخلي
   - إشعار نظام حقيقي (Notification API)
   - زر 🔔 بالهيدر
   - مراقبة رسائل "صارحني" (messages) من Firebase
   ============================================ */

(function () {

  // ===== 1) حقن تنسيق Toast =====
  const style = document.createElement("style");
  style.innerText = `
    @keyframes toastSlide {
      from { opacity: 0; transform: translateY(-20px) scale(0.95); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    #toast-container {
      position: fixed;
      top: 70px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 999999;
      display: flex;
      flex-direction: column;
      gap: 10px;
      align-items: center;
      width: 90%;
      max-width: 400px;
      pointer-events: none;
    }
    .ahmad-toast {
      width: 100%;
      padding: 13px 18px;
      border-radius: 14px;
      color: #fff;
      font-weight: 700;
      font-size: 0.92rem;
      direction: rtl;
      text-align: right;
      box-shadow: 0 8px 25px rgba(0,0,0,0.45);
      animation: toastSlide 0.3s ease;
      pointer-events: auto;
      cursor: pointer;
      line-height: 1.5;
    }
  `;
  document.head.appendChild(style);

  function getToastContainer() {
    let c = document.getElementById("toast-container");
    if (!c) {
      c = document.createElement("div");
      c.id = "toast-container";
      document.body.appendChild(c);
    }
    return c;
  }

  // ===== 2) Toast منبثق =====
  window.showToast = function (msg, type = "info", duration = 4500) {
    const colors = {
      info: "#3b82f6",
      success: "#10b981",
      warning: "#f59e0b",
      error: "#ef4444",
      pink: "#ec4899",
      purple: "#8b5cf6"
    };
    const c = getToastContainer();
    const t = document.createElement("div");
    t.className = "ahmad-toast";
    t.style.background = colors[type] || colors.info;
    t.innerText = msg;
    t.onclick = () => t.remove();
    c.appendChild(t);
    setTimeout(() => {
      t.style.transition = "opacity 0.4s";
      t.style.opacity = "0";
      setTimeout(() => t.remove(), 400);
    }, duration);
  };

  // ===== 3) إشعار نظام حقيقي فوق الشاشة =====
  window.sendSystemNotif = function (title, body) {
    if (!("Notification" in window)) return;
    if (Notification.permission !== "granted") return;
    try {
      const n = new Notification(title, {
        body: body,
        icon: "icon-512.png",
        badge: "icon-512.png",
        dir: "rtl",
        lang: "ar",
        tag: "ahmad-" + Date.now()
      });
      n.onclick = () => {
        window.focus();
        n.close();
      };
      setTimeout(() => n.close(), 8000);
    } catch (e) {
      console.warn("System notif failed:", e);
    }
  };

  // ===== 4) طلب إذن الإشعارات =====
  window.requestNotifPermission = async function () {
    if (!("Notification" in window)) {
      window.showToast("⚠️ متصفحك لا يدعم الإشعارات، استخدم Chrome.", "warning");
      return false;
    }
    if (Notification.permission === "granted") {
      window.showToast("✅ الإشعارات مفعلة مسبقاً!", "success");
      window.sendSystemNotif("⚡ موقع أحمد", "تجربة إشعار: كل شي شغال! 🎉");
      return true;
    }
    if (Notification.permission === "denied") {
      alert("⚠️ الإشعارات محظورة من إعدادات المتصفح. افتح إعدادات الموقع واسمح بالإشعارات.");
      return false;
    }
    const perm = await Notification.requestPermission();
    if (perm === "granted") {
      window.showToast("🎉 تم تفعيل الإشعارات بنجاح!", "success");
      window.sendSystemNotif("⚡ موقع أحمد", "أهلاً بك! رح يوصلك إشعار لأي رسالة جديدة.");
      return true;
    } else {
      window.showToast("❌ لم يتم السماح بالإشعارات", "error");
      return false;
    }
  };

  // ===== 5) زر 🔔 بالهيدر =====
  function addBellButton() {
    const header = document.querySelector("header");
    if (!header) return;
    if (document.getElementById("notif-bell-btn")) return;

    // نضيفه داخل مجموعة أزرار الهيدر إذا موجودة، وإلا بالهيدر مباشرة
    const btnsWrap = header.querySelector(".hdr-btns") || header;
    const btn = document.createElement("button");
    btn.id = "notif-bell-btn";
    btn.className = "home-btn";
    btn.style.cssText = "padding:5px 9px;font-size:0.8rem;";
    btn.title = "الإشعارات";

    const updateUI = () => {
      if (!("Notification" in window)) {
        btn.innerText = "🔕";
        btn.title = "المتصفح لا يدعم الإشعارات";
        return;
      }
      if (Notification.permission === "granted") {
        btn.innerText = "🔔";
        btn.style.borderColor = "#10b981";
        btn.style.color = "#34d399";
        btn.title = "الإشعارات مفعلة ✅ (اضغط لإشعار تجريبي)";
      } else if (Notification.permission === "denied") {
        btn.innerText = "🔕";
        btn.style.borderColor = "#ef4444";
        btn.style.color = "#ef4444";
        btn.title = "الإشعارات محظورة";
      } else {
        btn.innerText = "🔔";
        btn.title = "اضغط لتفعيل الإشعارات";
      }
    };

    updateUI();

    btn.onclick = async () => {
      if ("Notification" in window && Notification.permission === "granted") {
        window.showToast("🔔 تجربة إشعار: وصلك إشعار تجريبي!", "info");
        window.sendSystemNotif("⚡ موقع أحمد", "هاي تجربة إشعار من الموقع 🎉");
        return;
      }
      await window.requestNotifPermission();
      updateUI();
    };

    // نحطه جنب زر الثيم إذا موجود
    const themeBtn = document.getElementById("theme-btn");
    if (themeBtn && themeBtn.parentElement) {
      themeBtn.parentElement.insertBefore(btn, themeBtn);
    } else {
      btnsWrap.appendChild(btn);
    }
  }

  // ===== 6) مراقبة رسائل Firebase (messages) =====
  let unsubMessages = null;
  let currentUidWatched = null;

  async function startMessagesListener(user) {
    if (!user || !window.db) return;
    if (currentUidWatched === user.uid) return; // موصول أصلاً
    currentUidWatched = user.uid;

    if (unsubMessages) {
      try { unsubMessages(); } catch (e) {}
      unsubMessages = null;
    }

    try {
      const { collection, query, where, onSnapshot } = await import(
        "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js"
      );
      const q = query(collection(window.db, "messages"), where("toUid", "==", user.uid));
      let firstLoad = true;
      unsubMessages = onSnapshot(q, (snap) => {
        if (firstLoad) {
          firstLoad = false;
          localStorage.setItem("ahmad_last_msg_count", String(snap.size));
          return;
        }
        const nowCount = snap.size;
        const lastCount = parseInt(localStorage.getItem("ahmad_last_msg_count") || "0");
        if (nowCount > lastCount) {
          const diff = nowCount - lastCount;
          window.showToast(`📩 وصلك ${diff} رسالة مجهولة جديدة!`, "purple");
          window.sendSystemNotif("📩 رسالة مجهولة جديدة!", `وصلك ${diff} رسالة على صارحني`);
        }
        localStorage.setItem("ahmad_last_msg_count", String(nowCount));
      });
    } catch (e) {
      console.warn("Messages listener error:", e);
    }
  }

  // ننتظر Firebase يجهز
  function watchAuth() {
    if (typeof window.auth === "undefined") {
      setTimeout(watchAuth, 500);
      return;
    }
    import("https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js").then(({ onAuthStateChanged }) => {
      onAuthStateChanged(window.auth, (user) => {
        if (user) {
          startMessagesListener(user);
        } else {
          currentUidWatched = null;
          if (unsubMessages) {
            try { unsubMessages(); } catch (e) {}
            unsubMessages = null;
          }
        }
      });
    }).catch(err => console.warn("Auth watch error:", err));
  }

  // ===== تشغيل عند تحميل الصفحة =====
  window.addEventListener("load", () => {
    setTimeout(addBellButton, 300);
    setTimeout(watchAuth, 1000);
  });

  console.log("✅ notifications.js جاهز");
})();
