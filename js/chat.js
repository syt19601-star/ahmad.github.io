/* ===== الدردشة الحية ===== */
(function () {
  let chatUnsub = null;
  let replyToObj = null;

  function uid() {
    if (window.currentUser && window.currentUser.uid) return window.currentUser.uid;
    let g = localStorage.getItem("ahmad_guest_id");
    if (!g) { g = "guest_" + Math.random().toString(36).slice(2, 10); localStorage.setItem("ahmad_guest_id", g); }
    return g;
  }
  function nick() {
    if (window.currentUser) return localStorage.getItem("ahmad_nick_" + window.currentUser.uid) || window.currentUser.displayName || "عضو";
    return "زائر";
  }
  function toast(m, t = "info") { if (window.showToast) window.showToast(m, t); else alert(m); }
  async function fs() { return await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js"); }

  function buildChatSection() {
    const sec = document.getElementById("sec-chat");
    if (!sec || sec.dataset.built === "1") return;
    sec.dataset.built = "1";

    sec.innerHTML = `
      <div style="background:#111827;border:1px solid #1f2937;border-radius:18px;padding:18px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
          <h2 style="font-size:1.2rem;margin:0;">💬 غرفة الدردشة الحية</h2>
          <div id="chat-nick-box" style="display:none;gap:6px;">
            <input type="text" id="chat-nick" placeholder="اسم مستعار..." style="width:130px;padding:6px 10px;margin:0;font-size:0.82rem;display:inline-block;">
            <button class="btn" style="padding:6px 10px;font-size:0.78rem;" onclick="saveChatNick()">حفظ</button>
          </div>
        </div>

        <div id="chat-logged-out" style="text-align:center;padding:18px 0;">
          <button class="btn" style="background:#fff;color:#000;" onclick="window.loginGoogle && window.loginGoogle()">🔵 سجّل دخولك للمشاركة</button>
        </div>

        <div id="chat-logged-in" style="display:none;">
          <div id="chat-box" style="height:340px;overflow-y:auto;background:#070a12;border:1px solid #1f2937;border-radius:14px;padding:12px;margin-bottom:10px;display:flex;flex-direction:column;gap:10px;"></div>
          <div id="reply-preview" style="display:none;background:#1e293b;padding:7px 12px;border-radius:10px;margin-bottom:8px;justify-content:space-between;align-items:center;border-right:3px solid #3b82f6;">
            <span id="reply-txt" style="font-size:0.8rem;color:#cbd5e1;"></span>
            <span style="cursor:pointer;color:#ef4444;padding:0 6px;" onclick="cancelChatReply()">✖</span>
          </div>
          <div style="display:flex;gap:6px;padding-bottom:8px;overflow-x:auto;">
            <button class="tab" style="padding:5px 10px;" onclick="addChatEmoji('😂')">😂</button>
            <button class="tab" style="padding:5px 10px;" onclick="addChatEmoji('❤️')">❤️</button>
            <button class="tab" style="padding:5px 10px;" onclick="addChatEmoji('🔥')">🔥</button>
            <button class="tab" style="padding:5px 10px;" onclick="addChatEmoji('👑')">👑</button>
            <button class="tab" style="padding:5px 10px;" onclick="addChatEmoji('😎')">😎</button>
            <button class="tab" style="padding:5px 10px;" onclick="addChatEmoji('💔')">💔</button>
          </div>
          <div style="display:flex;gap:8px;">
            <input type="text" id="chat-input" placeholder="اكتب رسالتك..." style="margin:0;" onkeypress="if(event.key==='Enter') sendChatMsg()">
            <button class="btn btn-green" onclick="sendChatMsg()">إرسال</button>
          </div>
        </div>
      </div>`;
  }

  window.saveChatNick = function () {
    const v = (document.getElementById("chat-nick").value || "").trim();
    if (!v) return toast("اكتب لقباً أولاً!", "warning");
    if (!window.currentUser) return;
    localStorage.setItem("ahmad_nick_" + window.currentUser.uid, v);
    toast("✅ تم حفظ اسمك المستعار: " + v, "success");
  };

  window.addChatEmoji = function (em) {
    const inp = document.getElementById("chat-input");
    if (inp) { inp.value += em; inp.focus(); }
  };

  window.setChatReply = function (name, text) {
    replyToObj = { name, text: (text || "").substring(0, 40) };
    const rp = document.getElementById("reply-preview");
    const rt = document.getElementById("reply-txt");
    if (rp && rt) { rt.innerText = `رد على ${name}: "${replyToObj.text}"`; rp.style.display = "flex"; }
  };

  window.cancelChatReply = function () {
    replyToObj = null;
    const rp = document.getElementById("reply-preview");
    if (rp) rp.style.display = "none";
  };

  window.startChatListener = function () {
    if (!window.db) return;
    if (chatUnsub) { try { chatUnsub(); } catch (e) {} chatUnsub = null; }
    fs().then(({ collection, query, orderBy, limit, onSnapshot }) => {
      const q = query(collection(window.db, "live_chat"), orderBy("time", "asc"), limit(50));
      let first = true;
      chatUnsub = onSnapshot(q, (snap) => {
        const box = document.getElementById("chat-box");
        if (!box) return;
        box.innerHTML = "";
        snap.forEach(d => {
          const m = d.data();
          const isMe = window.currentUser && m.uid === uid();
          const reacts = m.reacts || {};
          const rHtml = ["❤️","😂","🔥","👍"].map(em => {
            const arr = reacts[em] || [];
            return `<span onclick="toggleChatReact('${d.id}','${em}')" style="cursor:pointer;background:rgba(255,255,255,0.07);padding:2px 6px;border-radius:8px;font-size:0.75rem;">${em}${arr.length ? " " + arr.length : ""}</span>`;
          }).join(" ");
          const repHtml = m.replyTo ? `<div style="background:rgba(0,0,0,0.3);border-right:2px solid #60a5fa;padding:4px 8px;border-radius:6px;font-size:0.76rem;color:#cbd5e1;margin-bottom:5px;"><strong>${m.replyTo.name}:</strong> ${m.replyTo.text}</div>` : "";
          const div = document.createElement("div");
          div.style.cssText = `background:${isMe ? "#1e3a8a" : "#1f2937"};padding:10px 14px;border-radius:16px;max-width:88%;align-self:${isMe ? "flex-start" : "flex-end"};text-align:right;`;
          const safeName = (m.name || "زائر").replace(/'/g, "");
          const safeText = (m.text || "").replace(/'/g, "").substring(0, 60);
          div.innerHTML = `
            <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">
              <strong style="font-size:0.8rem;color:#93c5fd;">${m.name || "زائر"}</strong>
              <span style="cursor:pointer;color:#34d399;font-size:0.75rem;margin-right:auto;" onclick="setChatReply('${safeName}','${safeText}')">رد</span>
              ${isMe ? `<span style="cursor:pointer;color:#f87171;font-size:0.75rem;margin-right:6px;" onclick="delChatMsg('${d.id}')">حذف</span>` : ""}
            </div>
            ${repHtml}
            <p style="font-size:0.95rem;color:#fff;margin-bottom:6px;word-break:break-word;">${m.text || ""}</p>
            <div style="display:flex;gap:4px;flex-wrap:wrap;">${rHtml}</div>`;
          box.appendChild(div);
        });
        box.scrollTop = box.scrollHeight;
        if (!first && snap.size > 0) {
          const lastDoc = snap.docs[snap.size - 1].data();
          if (window.currentUser && lastDoc.uid !== uid()) {
            toast("💬 رسالة جديدة في الدردشة!", "info");
          }
        }
        first = false;
      });
    });
  };

  window.sendChatMsg = async function () {
    if (!window.currentUser) return toast("سجّل دخول أولاً!", "warning");
    const inp = document.getElementById("chat-input");
    const txt = inp.value.trim();
    if (!txt) return;
    inp.value = "";
    const { collection, addDoc, serverTimestamp } = await fs();
    const payload = { uid: uid(), name: nick(), text: txt, reacts: {}, time: serverTimestamp() };
    if (replyToObj) { payload.replyTo = replyToObj; window.cancelChatReply(); }
    await addDoc(collection(window.db, "live_chat"), payload);
  };

  window.toggleChatReact = async function (id, em) {
    if (!window.currentUser) return;
    const { doc, getDoc, updateDoc } = await fs();
    const r = doc(window.db, "live_chat", id);
    const s = await getDoc(r);
    if (!s.exists()) return;
    const rc = s.data().reacts || {};
    const arr = rc[em] || [];
    const u = uid();
    rc[em] = arr.includes(u) ? arr.filter(x => x !== u) : [...arr, u];
    await updateDoc(r, { reacts: rc });
  };

  window.delChatMsg = async function (id) {
    const { doc, deleteDoc } = await fs();
    await deleteDoc(doc(window.db, "live_chat", id));
  };

  function syncChatAuth() {
    const logged = !!window.currentUser;
    const out = document.getElementById("chat-logged-out");
    const inn = document.getElementById("chat-logged-in");
    const nbox = document.getElementById("chat-nick-box");
    if (!out || !inn) return;
    out.style.display = logged ? "none" : "block";
    inn.style.display = logged ? "block" : "none";
    if (nbox) nbox.style.display = logged ? "flex" : "none";
    if (logged) {
      const nInp = document.getElementById("chat-nick");
      if (nInp && !nInp.value) nInp.value = nick();
      window.startChatListener();
    }
  }

  window.addEventListener("load", () => {
    setTimeout(() => {
      buildChatSection();
      syncChatAuth();
      setInterval(syncChatAuth, 2500);
    }, 700);
  });

  console.log("✅ chat.js جاهز");
})();
