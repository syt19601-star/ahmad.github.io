/* ===== لعبة المافيا أونلاين ===== */
(function () {
  function uid() { return window.getPlayerId ? window.getPlayerId() : (window.currentUser ? window.currentUser.uid : "guest"); }
  function nick() { return window.getNick ? window.getNick() : (window.currentUser ? (localStorage.getItem("ahmad_nick_" + window.currentUser.uid) || window.currentUser.displayName || "عضو") : "زائر"); }
  function toast(m, t = "info") { if (window.showToast) window.showToast(m, t); else alert(m); }
  async function fs() { return await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js"); }
  function rand4() { return Math.floor(1000 + Math.random() * 9000).toString(); }
  function esc(s) { return (s || "").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function roleAr(r) { return r === "mafia" ? "🔫 مافيا" : r === "doctor" ? "💉 طبيب" : r === "detective" ? "🔍 محقق" : "🧑‍🌾 مواطن"; }

  let curMafiaCode = null, mafiaUnsub = null;

  function buildMafiaSection() {
    const sec = document.getElementById("sec-mafia");
    if (!sec || sec.dataset.built === "1") return;
    sec.dataset.built = "1";
    sec.innerHTML = `
      <h2>🕵️ لعبة المافيا أونلاين</h2>
      <p style="color:#9ca3af;margin-bottom:12px;">أنشئ غرفة، شارك الرمز مع أصحابك، وابدأ اللعبة (3 لاعبين على الأقل)!</p>
      <div id="mf-lobby">
        <button class="btn btn-red" style="width:100%;margin-bottom:12px;" onclick="createMafiaRoom()">➕ إنشاء غرفة جديدة</button>
        <div style="background:#070a12;padding:14px;border-radius:14px;border:1px solid #1f2937;">
          <div style="display:flex;gap:8px;">
            <input type="number" id="mf-code-in" placeholder="رمز الغرفة (4 أرقام)" style="margin:0;">
            <button class="btn btn-green" onclick="joinMafiaRoom()">دخول</button>
          </div>
        </div>
      </div>
      <div id="mf-room-view" style="display:none;"></div>
      <div id="mf-chat-wrap" style="display:none;margin-top:14px;background:#070a12;padding:14px;border-radius:14px;border:1px solid #1f2937;">
        <h4 id="mf-chat-title" style="margin-bottom:8px;color:#60a5fa;">💬 نقاش الغرفة</h4>
        <div id="mf-chat-box" style="height:160px;overflow-y:auto;padding:8px;border-radius:10px;margin-bottom:8px;display:flex;flex-direction:column;gap:6px;background:#111827;"></div>
        <div id="mf-chat-controls" style="display:flex;gap:6px;">
          <input type="text" id="mf-chat-in" placeholder="اكتب رأيك..." style="margin:0;" onkeypress="if(event.key==='Enter') sendMafiaChat()">
          <button class="btn btn-green" onclick="sendMafiaChat()">إرسال</button>
        </div>
      </div>
    `;
  }

  window.createMafiaRoom = async function () {
    if (!window.currentUser) return toast("🔵 سجّل دخولك أولاً!", "warning");
    const code = rand4();
    const { doc, setDoc } = await fs();
    await setDoc(doc(window.db, "mafia_rooms", code), {
      code, host: uid(), phase: "lobby",
      players: [{ uid: uid(), name: nick(), role: "", alive: true }],
      messages: [], nightActions: {}, dayVotes: {}, lastLog: "بانتظار اللاعبين..."
    });
    listenMafia(code);
  };

  window.joinMafiaRoom = async function () {
    if (!window.currentUser) return toast("🔵 سجّل دخولك أولاً!", "warning");
    const inp = document.getElementById("mf-code-in");
    const code = inp ? inp.value.trim() : "";
    if (!code) return toast("اكتب رمز الغرفة!", "warning");
    const { doc, getDoc, updateDoc } = await fs();
    const r = doc(window.db, "mafia_rooms", code);
    const s = await getDoc(r);
    if (!s.exists()) return toast("الغرفة غير موجودة!", "error");
    const d = s.data();
    if (!(d.players || []).some(p => p.uid === uid())) {
      await updateDoc(r, { players: [...(d.players || []), { uid: uid(), name: nick(), role: "", alive: true }] });
    }
    listenMafia(code);
  };

  function listenMafia(code) {
    curMafiaCode = code;
    document.getElementById("mf-lobby").style.display = "none";
    document.getElementById("mf-room-view").style.display = "block";
    if (mafiaUnsub) { try { mafiaUnsub(); } catch (e) {} }
    fs().then(({ doc, onSnapshot }) => {
      mafiaUnsub = onSnapshot(doc(window.db, "mafia_rooms", code), (snap) => {
        if (snap.exists()) renderMafia(snap.data());
      });
    });
  }

  function renderMafia(room) {
    const rv = document.getElementById("mf-room-view");
    if (!rv) return;
    const me = (room.players || []).find(p => p.uid === uid());
    const isHost = room.host === uid();
    const chatWrap = document.getElementById("mf-chat-wrap");
    const chatBox = document.getElementById("mf-chat-box");
    const chatTitle = document.getElementById("mf-chat-title");
    const chatCtrl = document.getElementById("mf-chat-controls");

    if (chatWrap && me) {
      chatWrap.style.display = "block";
      const msgs = (room.messages || []).filter(m => m.ch === "day" || (m.ch === "mafia" && me.role === "mafia"));
      chatBox.innerHTML = msgs.map(m => `<div style="background:${m.ch === "mafia" ? "#3f1515" : "#1f2937"};padding:6px 10px;border-radius:8px;font-size:0.82rem;"><strong>${esc(m.s)}:</strong> ${esc(m.t)}</div>`).join("");
      chatBox.scrollTop = chatBox.scrollHeight;
      if (room.phase === "ended" || !me.alive) {
        chatCtrl.style.display = "none"; chatTitle.innerText = "💬 الشات مغلق";
      } else if (room.phase === "night") {
        chatCtrl.style.display = me.role === "mafia" ? "flex" : "none";
        chatTitle.innerText = me.role === "mafia" ? "🔫 شات المافيا السري" : "🌙 المدينة نائمة";
      } else {
        chatCtrl.style.display = "flex"; chatTitle.innerText = "☀️ نقاش النهار";
      }
    }

    if (room.phase === "lobby") {
      rv.innerHTML = `<div style="background:#070a12;padding:20px;border-radius:16px;text-align:center;border:1px solid #1f2937;"><p style="color:#9ca3af;">رمز الغرفة:</p><h1 style="font-size:2.6rem;color:#ef4444;margin:8px 0;letter-spacing:4px;">${room.code}</h1><p style="margin-bottom:12px;line-height:1.7;">اللاعبون (${(room.players || []).length}):<br>${(room.players || []).map(p => esc(p.name)).join(" • ")}</p>${isHost ? `<button class="btn btn-green" onclick="startMafia()">ابدأ اللعبة 🚀</button>` : `<p style="color:#60a5fa;">بانتظار صاحب الغرفة...</p>`}</div>`;
      return;
    }

    if (room.phase === "ended") {
      rv.innerHTML = `<div style="background:#070a12;padding:20px;border-radius:16px;text-align:center;border:1px solid #1f2937;"><h2 style="color:#34d399;">${esc(room.lastLog)}</h2><div style="margin:14px 0;line-height:1.8;">${(room.players || []).map(p => `<p>${esc(p.name)}: ${roleAr(p.role)}</p>`).join("")}</div><button class="btn" onclick="location.reload()">خروج</button></div>`;
      return;
    }

    const alive = (room.players || []).filter(p => p.alive);
    const head = `<div style="background:#1e293b;padding:12px;border-radius:12px;margin-bottom:12px;"><p>دورك: <strong>${roleAr(me.role)}</strong> • ${me.alive ? "حي ❤️" : "مُقصى 💀"}</p><p style="color:#fbbf24;margin-top:5px;">📢 ${esc(room.lastLog)}</p></div>`;

    if (room.phase === "night") {
      let act = `<p style="color:#9ca3af;">الليل حلّ... انتظر انتهاء المهام 🌙</p>`;
      if (me.alive && ["mafia", "doctor", "detective"].includes(me.role)) {
        const done = room.nightActions && room.nightActions[uid()];
        if (done) act = `<p style="color:#34d399;">✓ تم تسجيل اختيارك!</p>`;
        else {
          const targets = alive.filter(p => me.role === "doctor" || p.uid !== uid());
          act = targets.map(p => `<button class="btn" style="width:100%;margin-bottom:6px;background:#1f2937;" onclick="nightAct('${p.uid}')">${esc(p.name)}</button>`).join("");
        }
      }
      rv.innerHTML = head + `<div style="background:#050811;padding:15px;border-radius:14px;border:1px solid #1f2937;"><h3 style="color:#60a5fa;margin-bottom:10px;">🌙 مرحلة الليل</h3>${act}${isHost ? `<button class="btn btn-orange" style="width:100%;margin-top:10px;" onclick="endNight()">إنهاء الليل ☀️</button>` : ""}</div>`;
    } else {
      const voted = room.dayVotes && room.dayVotes[uid()];
      let vHtml = "";
      if (!me.alive) vHtml = `<p style="color:#9ca3af;">أنت خارج اللعبة</p>`;
      else if (voted) vHtml = `<p style="color:#34d399;">✓ تم التصويت</p>`;
      else vHtml = alive.filter(p => p.uid !== uid()).map(p => `<button class="btn btn-red" style="width:100%;margin-bottom:6px;" onclick="dayVote('${p.uid}')">طرد: ${esc(p.name)}</button>`).join("");
      rv.innerHTML = head + `<div style="background:#17150b;padding:15px;border-radius:14px;border:1px solid #1f2937;"><h3 style="color:#fbbf24;margin-bottom:10px;">☀️ مرحلة النهار</h3>${vHtml}${isHost ? `<button class="btn btn-purple" style="width:100%;margin-top:10px;" onclick="endDay()">فرز الأصوات 🌙</button>` : ""}</div>`;
    }
  }

  window.sendMafiaChat = async function () {
    const i = document.getElementById("mf-chat-in");
    if (!i) return;
    const t = i.value.trim(); if (!t) return; i.value = "";
    const { doc, getDoc, updateDoc } = await fs();
    const r = doc(window.db, "mafia_rooms", curMafiaCode);
    const s = await getDoc(r), d = s.data();
    const me = (d.players || []).find(p => p.uid === uid());
    if (!me) return;
    await updateDoc(r, { messages: [...(d.messages || []), { s: me.name, t, ch: d.phase === "night" ? "mafia" : "day" }] });
  };

  window.startMafia = async function () {
    const { doc, getDoc, updateDoc } = await fs();
    const r = doc(window.db, "mafia_rooms", curMafiaCode);
    const s = await getDoc(r), d = s.data();
    const pls = [...(d.players || [])];
    if (pls.length < 3) return toast("تحتاج 3 لاعبين على الأقل!", "warning");
    const roles = ["mafia", "doctor", "detective"];
    while (roles.length < pls.length) roles.push("citizen");
    roles.sort(() => Math.random() - 0.5);
    pls.forEach((p, i) => p.role = roles[i]);
    await updateDoc(r, { players: pls, phase: "night", nightActions: {}, dayVotes: {}, lastLog: "حل الليل الأول!" });
  };

  window.nightAct = async function (tid) {
    const { doc, getDoc, updateDoc } = await fs();
    const r = doc(window.db, "mafia_rooms", curMafiaCode);
    const s = await getDoc(r), d = s.data();
    const me = (d.players || []).find(p => p.uid === uid());
    if (!me) return;
    if (me.role === "detective") {
      const tg = (d.players || []).find(p => p.uid === tid);
      alert(`${tg.name} هو ${tg.role === "mafia" ? "مافيا 🔫" : "بريء 🧑‍🌾"}`);
    }
    const a = d.nightActions || {};
    a[uid()] = { role: me.role, target: tid };
    await updateDoc(r, { nightActions: a });
  };

  window.endNight = async function () {
    const { doc, getDoc, updateDoc } = await fs();
    const r = doc(window.db, "mafia_rooms", curMafiaCode);
    const s = await getDoc(r), d = s.data();
    const acts = Object.values(d.nightActions || {});
    const k = acts.find(a => a.role === "mafia"), sv = acts.find(a => a.role === "doctor");
    let log = "لم يُقتل أحد ☀️";
    if (k) {
      if (sv && sv.target === k.target) log = "💉 أنقذ الطبيب الضحية!";
      else { const v = (d.players || []).find(p => p.uid === k.target); if (v) { v.alive = false; log = `💀 اغتيل ${v.name}!`; } }
    }
    const m = (d.players || []).filter(p => p.alive && p.role === "mafia").length;
    const g = (d.players || []).filter(p => p.alive && p.role !== "mafia").length;
    const w = m === 0 ? "🎉 فاز المواطنون!" : m >= g ? "🔫 فازت المافيا!" : null;
    await updateDoc(r, { players: d.players, phase: w ? "ended" : "day", dayVotes: {}, lastLog: w || log });
  };

  window.dayVote = async function (tid) {
    const { doc, getDoc, updateDoc } = await fs();
    const r = doc(window.db, "mafia_rooms", curMafiaCode);
    const s = await getDoc(r), v = s.data().dayVotes || {};
    v[uid()] = tid;
    await updateDoc(r, { dayVotes: v });
  };

  window.endDay = async function () {
    const { doc, getDoc, updateDoc } = await fs();
    const r = doc(window.db, "mafia_rooms", curMafiaCode);
    const s = await getDoc(r), d = s.data();
    const cnt = {};
    Object.values(d.dayVotes || {}).forEach(u => cnt[u] = (cnt[u] || 0) + 1);
    const top = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0];
    let log = "لم يُطرد أحد.";
    if (top) { const ex = (d.players || []).find(p => p.uid === top); if (ex) { ex.alive = false; log = `⚖️ طُرد ${ex.name} (${roleAr(ex.role)})!`; } }
    const m = (d.players || []).filter(p => p.alive && p.role === "mafia").length;
    const g = (d.players || []).filter(p => p.alive && p.role !== "mafia").length;
    const w = m === 0 ? "🎉 فاز المواطنون!" : m >= g ? "🔫 فازت المافيا!" : null;
    await updateDoc(r, { players: d.players, phase: w ? "ended" : "night", nightActions: {}, lastLog: w || log });
  };

  window.addEventListener("load", () => setTimeout(buildMafiaSection, 900));
  console.log("✅ mafia.js جاهز");
})();
