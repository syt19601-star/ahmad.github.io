/* ===== لعبة برا السالفة أونلاين ===== */
(function () {
  function uid() { return window.getPlayerId ? window.getPlayerId() : (window.currentUser ? window.currentUser.uid : "guest"); }
  function nick() { return window.getNick ? window.getNick() : (window.currentUser ? (localStorage.getItem("ahmad_nick_" + window.currentUser.uid) || window.currentUser.displayName || "عضو") : "زائر"); }
  function toast(m, t = "info") { if (window.showToast) window.showToast(m, t); else alert(m); }
  async function fs() { return await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js"); }
  function rand4() { return Math.floor(1000 + Math.random() * 9000).toString(); }
  function esc(s) { return (s || "").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  const spyWords = {
    food: ["شاورما", "بيتزا", "منسف", "برغر", "كبة", "فلافل"],
    animals: ["أسد", "فيل", "زرافة", "قرش", "بطريق", "نمر"],
    countries: ["سوريا", "مصر", "اليابان", "البرازيل", "إيطاليا", "تركيا"],
    games: ["ببجي", "فري فاير", "ماينكرافت", "فيفا", "فورتنايت", "جاتا"],
    jobs: ["طبيب", "مهندس", "مبرمج", "طيار", "معلم", "محامي"]
  };
  let curSpyCode = null, spyUnsub = null;

  function buildSpySection() {
    const sec = document.getElementById("sec-spy");
    if (!sec || sec.dataset.built === "1") return;
    sec.dataset.built = "1";
    sec.innerHTML = `
      <h2>🕵️‍♂️ لعبة برا السالفة أونلاين</h2>
      <p style="color:#9ca3af;margin-bottom:12px;">واحد منكم ما بيعرف الكلمة السرية! اسألوا بعض واكشفوه قبل ما يخمّن الكلمة!</p>
      <div id="spy-lobby">
        <select id="spy-cat" style="margin-bottom:10px;">
          <option value="food">🍔 أكلات ومشروبات</option>
          <option value="animals">🦁 حيوانات</option>
          <option value="countries">🌍 دول ومدن</option>
          <option value="games">🎮 ألعاب فيديو</option>
          <option value="jobs">👨‍⚕️ مهن ووظائف</option>
        </select>
        <button class="btn btn-orange" style="width:100%;margin-bottom:12px;" onclick="createSpyRoom()">➕ إنشاء غرفة</button>
        <div style="background:#070a12;padding:14px;border-radius:14px;border:1px solid #1f2937;">
          <div style="display:flex;gap:8px;">
            <input type="number" id="spy-code-in" placeholder="رمز الغرفة (4 أرقام)" style="margin:0;">
            <button class="btn btn-green" onclick="joinSpyRoom()">دخول</button>
          </div>
        </div>
      </div>
      <div id="spy-room-view" style="display:none;"></div>`;
  }

  window.createSpyRoom = async function () {
    if (!window.currentUser) return toast("🔵 سجّل دخولك أولاً!", "warning");
    const code = rand4();
    const { doc, setDoc } = await fs();
    await setDoc(doc(window.db, "spy_rooms", code), {
      code, host: uid(), cat: document.getElementById("spy-cat").value, phase: "lobby",
      players: [{ uid: uid(), name: nick() }], spyUid: "", word: "", options: [], votes: {}, messages: []
    });
    listenSpy(code);
  };

  window.joinSpyRoom = async function () {
    if (!window.currentUser) return toast("🔵 سجّل دخولك أولاً!", "warning");
    const inp = document.getElementById("spy-code-in");
    const code = inp ? inp.value.trim() : "";
    if (!code) return toast("اكتب رمز الغرفة!", "warning");
    const { doc, getDoc, updateDoc } = await fs();
    const r = doc(window.db, "spy_rooms", code);
    const s = await getDoc(r);
    if (!s.exists()) return toast("الغرفة غير موجودة!", "error");
    const d = s.data();
    if (!(d.players || []).some(p => p.uid === uid())) {
      await updateDoc(r, { players: [...(d.players || []), { uid: uid(), name: nick() }] });
    }
    listenSpy(code);
  };

  function listenSpy(code) {
    curSpyCode = code;
    document.getElementById("spy-lobby").style.display = "none";
    document.getElementById("spy-room-view").style.display = "block";
    if (spyUnsub) { try { spyUnsub(); } catch (e) {} }
    fs().then(({ doc, onSnapshot }) => {
      spyUnsub = onSnapshot(doc(window.db, "spy_rooms", code), (snap) => {
        if (snap.exists()) renderSpy(snap.data());
      });
    });
  }

  function renderSpy(room) {
    const rv = document.getElementById("spy-room-view");
    if (!rv) return;
    const isHost = room.host === uid();
    const isSpy = room.spyUid === uid();
    const chat = `<div style="margin-top:12px;background:#070a12;padding:12px;border-radius:14px;border:1px solid #1f2937;"><h4>💬 نقاش الغرفة:</h4><div id="spy-chat-log" style="height:110px;overflow-y:auto;margin:8px 0;">${(room.messages || []).map(m => `<p style="font-size:0.82rem;"><strong>${esc(m.s)}:</strong> ${esc(m.t)}</p>`).join("")}</div><div style="display:flex;gap:6px;"><input type="text" id="spy-chat-in" placeholder="اكتب..." style="margin:0;" onkeypress="if(event.key==='Enter') sendSpyChat()"><button class="btn btn-green" onclick="sendSpyChat()">إرسال</button></div></div>`;

    if (room.phase === "lobby") {
      rv.innerHTML = `<div style="background:#070a12;padding:20px;border-radius:16px;text-align:center;border:1px solid #1f2937;"><p style="color:#9ca3af;">رمز الغرفة:</p><h1 style="font-size:2.6rem;color:#f59e0b;margin:8px 0;letter-spacing:4px;">${room.code}</h1><p style="margin:10px 0;line-height:1.7;">اللاعبون (${(room.players || []).length}):<br>${(room.players || []).map(p => esc(p.name)).join(" • ")}</p>${isHost ? `<button class="btn btn-green" onclick="startSpyGame()">ابدأ 🚀</button>` : `<p style="color:#60a5fa;">بانتظار صاحب الغرفة...</p>`}</div>${chat}`;
      return;
    }
    if (room.phase === "playing") {
      const banner = isSpy
        ? `<div style="background:#450a0a;padding:15px;border-radius:14px;margin-bottom:10px;text-align:center;"><h2 style="color:#f87171;">🕵️‍♂️ أنت برا السالفة!</h2></div>`
        : `<div style="background:#064e3b;padding:15px;border-radius:14px;margin-bottom:10px;text-align:center;"><p style="color:#a7f3d0;">الكلمة السرية:</p><h1 style="color:#fff;">${esc(room.word)}</h1></div>`;
      rv.innerHTML = banner + `<div style="background:#070a12;padding:14px;border-radius:14px;border:1px solid #1f2937;">${(room.players || []).filter(p => p.uid !== uid()).map(p => `<button class="btn btn-red" style="width:100%;margin-bottom:6px;" onclick="voteSpy('${p.uid}')">تصويت ضد: ${esc(p.name)}</button>`).join("")}${isHost ? `<button class="btn btn-purple" style="width:100%;margin-top:8px;" onclick="revealSpyStage()">فرصة الجاسوس 🔍</button>` : ""}</div>${chat}`;
      return;
    }
    if (room.phase === "guess") {
      rv.innerHTML = `<div style="background:#070a12;padding:20px;border-radius:16px;text-align:center;border:1px solid #1f2937;"><h3>فرصة الجاسوس لتخمين الكلمة:</h3><div style="margin-top:12px;">${isSpy ? (room.options || []).map(o => `<button class="btn" style="width:100%;margin-bottom:6px;background:#1f2937;" onclick="spyFinalGuess('${esc(o)}')">${esc(o)}</button>`).join("") : `<p style="color:#9ca3af;">بانتظار تخمين الجاسوس...</p>`}</div></div>`;
      return;
    }
    rv.innerHTML = `<div style="background:#070a12;padding:20px;border-radius:16px;text-align:center;border:1px solid #1f2937;"><h2 style="color:#34d399;">${esc(room.endMsg || "انتهت الجولة")}</h2><p style="margin:10px 0;">الكلمة: <strong>${esc(room.word)}</strong></p><button class="btn" onclick="location.reload()">خروج</button></div>`;
  }

  window.sendSpyChat = async function () {
    const i = document.getElementById("spy-chat-in"); if (!i) return;
    const t = i.value.trim(); if (!t) return; i.value = "";
    const { doc, getDoc, updateDoc } = await fs();
    const r = doc(window.db, "spy_rooms", curSpyCode);
    const s = await getDoc(r);
    await updateDoc(r, { messages: [...(s.data().messages || []), { s: nick(), t }] });
  };

  window.startSpyGame = async function () {
    const { doc, getDoc, updateDoc } = await fs();
    const r = doc(window.db, "spy_rooms", curSpyCode);
    const s = await getDoc(r), d = s.data();
    if ((d.players || []).length < 3) return toast("تحتاج 3 لاعبين على الأقل!", "warning");
    const words = [...(spyWords[d.cat] || spyWords.food)].sort(() => Math.random() - 0.5);
    const spyPlayer = d.players[Math.floor(Math.random() * d.players.length)];
    await updateDoc(r, { phase: "playing", spyUid: spyPlayer.uid, word: words[0], options: words.slice(0, 4).sort(() => Math.random() - 0.5), votes: {} });
  };

  window.voteSpy = async function (u) {
    const { doc, getDoc, updateDoc } = await fs();
    const r = doc(window.db, "spy_rooms", curSpyCode);
    const s = await getDoc(r), v = s.data().votes || {};
    v[uid()] = u; await updateDoc(r, { votes: v });
    toast("✅ تم التصويت!", "success");
  };

  window.revealSpyStage = async function () {
    const { doc, getDoc, updateDoc } = await fs();
    const r = doc(window.db, "spy_rooms", curSpyCode);
    const s = await getDoc(r), d = s.data();
    const cnt = {};
    Object.values(d.votes || {}).forEach(u => cnt[u] = (cnt[u] || 0) + 1);
    const top = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0];
    if (top === d.spyUid) await updateDoc(r, { phase: "guess" });
    else await updateDoc(r, { phase: "ended", endMsg: "🎉 الجاسوس نجا! تم اتهام شخص بريء." });
  };

  window.spyFinalGuess = async function (word) {
    const { doc, getDoc, updateDoc } = await fs();
    const r = doc(window.db, "spy_rooms", curSpyCode);
    const s = await getDoc(r), d = s.data();
    if (word === d.word) await updateDoc(r, { phase: "ended", endMsg: "🕵️‍♂️ الجاسوس عرف الكلمة وفاز!" });
    else await updateDoc(r, { phase: "ended", endMsg: "🎉 المواطنون كشفوا الجاسوس وفازوا!" });
  };

  window.addEventListener("load", () => setTimeout(buildSpySection, 1000));
  console.log("✅ spy.js جاهز");
})();

  function renderSpy(room) {
    const rv = document.getElementById("spy-room-view");
    if (!rv) return;
    const isHost = room.host === uid();
    const isSpy = room.spyUid === uid();
    const chat = `<div style="margin-top:12px;background:#070a12;padding:12px;border-radius:14px;border:1px solid #1f2937;"><h4>💬 نقاش الغرفة:</h4><div id="spy-chat-log" style="height:110px;overflow-y:auto;margin:8px 0;">${(room.messages || []).map(m => `<p style="font-size:0.82rem;"><strong>${esc(m.s)}:</strong> ${esc(m.t)}</p>`).join("")}</div><div style="display:flex;gap:6px;"><input type="text" id="spy-chat-in" placeholder="اكتب..." style="margin:0;" onkeypress="if(event.key==='Enter') sendSpyChat()"><button class="btn btn-green" onclick="sendSpyChat()">إرسال</button></div></div>`;

    if (room.phase === "lobby") {
      rv.innerHTML = `<div style="background:#070a12;padding:20px;border-radius:16px;text-align:center;border:1px solid #1f2937;"><p style="color:#9ca3af;">رمز الغرفة:</p><h1 style="font-size:2.6rem;color:#f59e0b;margin:8px 0;letter-spacing:4px;">${room.code}</h1><p style="margin:10px 0;line-height:1.7;">اللاعبون (${(room.players || []).length}):<br>${(room.players || []).map(p => esc(p.name)).join(" • ")}</p>${isHost ? `<button class="btn btn-green" onclick="startSpyGame()">ابدأ 🚀</button>` : `<p style="color:#60a5fa;">بانتظار صاحب الغرفة...</p>`}</div>${chat}`;
      return;
    }
    if (room.phase === "playing") {
      const banner = isSpy
        ? `<div style="background:#450a0a;padding:15px;border-radius:14px;margin-bottom:10px;text-align:center;"><h2 style="color:#f87171;">🕵️‍♂️ أنت برا السالفة!</h2></div>`
        : `<div style="background:#064e3b;padding:15px;border-radius:14px;margin-bottom:10px;text-align:center;"><p style="color:#a7f3d0;">الكلمة السرية:</p><h1 style="color:#fff;">${esc(room.word)}</h1></div>`;
      rv.innerHTML = banner + `<div style="background:#070a12;padding:14px;border-radius:14px;border:1px solid #1f2937;">${(room.players || []).filter(p => p.uid !== uid()).map(p => `<button class="btn btn-red" style="width:100%;margin-bottom:6px;" onclick="voteSpy('${p.uid}')">تصويت ضد: ${esc(p.name)}</button>`).join("")}${isHost ? `<button class="btn btn-purple" style="width:100%;margin-top:8px;" onclick="revealSpyStage()">فرصة الجاسوس 🔍</button>` : ""}</div>${chat}`;
      return;
    }
    if (room.phase === "guess") {
      rv.innerHTML = `<div style="background:#070a12;padding:20px;border-radius:16px;text-align:center;border:1px solid #1f2937;"><h3>فرصة الجاسوس لتخمين الكلمة:</h3><div style="margin-top:12px;">${isSpy ? (room.options || []).map(o => `<button class="btn" style="width:100%;margin-bottom:6px;background:#1f2937;" onclick="spyFinalGuess('${esc(o)}')">${esc(o)}</button>`).join("") : `<p style="color:#9ca3af;">بانتظار تخمين الجاسوس...</p>`}</div></div>`;
      return;
    }
    rv.innerHTML = `<div style="background:#070a12;padding:20px;border-radius:16px;text-align:center;border:1px solid #1f2937;"><h2 style="color:#34d399;">${esc(room.endMsg || "انتهت الجولة")}</h2><p style="margin:10px 0;">الكلمة: <strong>${esc(room.word)}</strong></p><button class="btn" onclick="location.reload()">خروج</button></div>`;
  }

  window.sendSpyChat = async function () {
    const i = document.getElementById("spy-chat-in"); if (!i) return;
    const t = i.value.trim(); if (!t) return; i.value = "";
    const { doc, getDoc, updateDoc } = await fs();
    const r = doc(window.db, "spy_rooms", curSpyCode);
    const s = await getDoc(r);
    await updateDoc(r, { messages: [...(s.data().messages || []), { s: nick(), t }] });
  };

  window.startSpyGame = async function () {
    const { doc, getDoc, updateDoc } = await fs();
    const r = doc(window.db, "spy_rooms", curSpyCode);
    const s = await getDoc(r), d = s.data();
    if ((d.players || []).length < 3) return toast("تحتاج 3 لاعبين على الأقل!", "warning");
    const words = [...(spyWords[d.cat] || spyWords.food)].sort(() => Math.random() - 0.5);
    const spyPlayer = d.players[Math.floor(Math.random() * d.players.length)];
    await updateDoc(r, { phase: "playing", spyUid: spyPlayer.uid, word: words[0], options: words.slice(0, 4).sort(() => Math.random() - 0.5), votes: {} });
  };

  window.voteSpy = async function (u) {
    const { doc, getDoc, updateDoc } = await fs();
    const r = doc(window.db, "spy_rooms", curSpyCode);
    const s = await getDoc(r), v = s.data().votes || {};
    v[uid()] = u; await updateDoc(r, { votes: v });
    toast("✅ تم التصويت!", "success");
  };

  window.revealSpyStage = async function () {
    const { doc, getDoc, updateDoc } = await fs();
    const r = doc(window.db, "spy_rooms", curSpyCode);
    const s = await getDoc(r), d = s.data();
    const cnt = {};
    Object.values(d.votes || {}).forEach(u => cnt[u] = (cnt[u] || 0) + 1);
    const top = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0];
    if (top === d.spyUid) await updateDoc(r, { phase: "guess" });
    else await updateDoc(r, { phase: "ended", endMsg: "🎉 الجاسوس نجا! تم اتهام شخص بريء." });
  };

  window.spyFinalGuess = async function (word) {
    const { doc, getDoc, updateDoc } = await fs();
    const r = doc(window.db, "spy_rooms", curSpyCode);
    const s = await getDoc(r), d = s.data();
    if (word === d.word) await updateDoc(r, { phase: "ended", endMsg: "🕵️‍♂️ الجاسوس عرف الكلمة وفاز!" });
    else await updateDoc(r, { phase: "ended", endMsg: "🎉 المواطنون كشفوا الجاسوس وفازوا!" });
  };

  window.addEventListener("load", () => setTimeout(buildSpySection, 1000));
  console.log("✅ spy.js جاهز");
})();
