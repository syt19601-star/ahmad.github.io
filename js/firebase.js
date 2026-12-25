// Firebase Config - نفس إعدادات موقعك القديم
const firebaseConfig = {
  apiKey: "AIzaSyClCOAR9fVEpYdXAzKDEkun276I1xWJtxk",
  authDomain: "ahmadweb-e127e.firebaseapp.com",
  projectId: "ahmadweb-e127e",
  storageBucket: "ahmadweb-e127e.firebasestorage.app",
  messagingSenderId: "1005706225680",
  appId: "1:1005706225680:web:252b145ebe5e0ede9b0295"
};

// تحميل Firebase من CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();

// نجعلها متاحة للاستخدام في ملفات أخرى
window.firebaseApp = app;
window.auth = auth;
window.db = db;
window.provider = provider;
window.currentUser = null;

// تسجيل الدخول
window.loginGoogle = async function () {
  try {
    await signInWithPopup(auth, provider);
  } catch (e) {
    alert("تعذر تسجيل الدخول: " + e.message);
  }
};

// الخروج
window.logoutGoogle = async function () {
  try { await signOut(auth); } catch (e) {}
};

// مراقبة حالة الدخول
onAuthStateChanged(auth, (user) => {
  window.currentUser = user;
  const btn = document.getElementById("auth-btn");
  const nameEl = document.getElementById("user-display");
  
  if (user) {
    if (btn) btn.innerText = "🚪 خروج";
    if (nameEl) nameEl.innerText = user.displayName || user.email;
  } else {
    if (btn) btn.innerText = "🔵 دخول";
    if (nameEl) nameEl.innerText = "";
  }
});

console.log("✅ firebase.js جاهز");
