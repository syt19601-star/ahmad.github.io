/* ===== المرحلة 6ب: الأقسام الاجتماعية ===== */
(function () {
  function uid() {
    if (window.currentUser && window.currentUser.uid) return window.currentUser.uid;
    let g = localStorage.getItem("ahmad_guest_id");
    if (!g) { g = "guest_" + Math.random().toString(36).slice(2, 10); localStorage.setItem("ahmad_guest_id", g); }
    return g;
  }
  window.getPlayerId = uid;

  function nick() {
    if (window.currentUser) return localStorage.getItem("ahmad_nick_" + window.currentUser.uid) || window.currentUser.displayName || "عضو";
    return "زائر";
  }
  function toast(msg, type = "info") { if (window.showToast) window.showToast(msg, type); else alert(msg); }
  function requireLogin() {
    if (!window.currentUser) { toast("🔵 سجّل دخولك أولاً!", "warning"); if (window.loginGoogle) window.loginGoogle(); return false; }
    return true;
  }
  async function fs() { return await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js"); }
  function fmtTime(t) {
    if (!t) return "";
    try { const d = t.seconds ? new Date(t.seconds * 1000) : new Date(t); return d.toLocaleString("ar-EG", { hour: "2-digit", minute: "2-digit", day: "numeric", month: "short" }); }
    catch (e) { return ""; }
  }

  // 1) صارحني
  let nglUnsub = null;

  function buildNglSection() {
    const sec = document.getElementById("sec-ngl");
    if (!sec || sec.dataset.built === "1") return;
    sec.dataset.built = "1";
    const params = new URLSearchParams(location.search);
    const toParam = params.get("to");
    const unameParam = params.get("uname") || "صديقك";

    if (toParam) {
      // ===== وضع الإرسال فقط (نظيف مثل NGL) =====
      sec.innerHTML = `
        <div style="max-width:480px;margin:10px auto;text-align:center;padding:8px;">
          <div style="background:linear-gradient(135deg,#1e1b4b,#312e81);border:1px solid #4f46e5;border-radius:24px;padding:26px 18px;box-shadow:0 10px 30px rgba(0,0,0,0.45);">
            <div style="font-size:2.6rem;margin-bottom:8px;">💌</div>
            <h2 style="font-size:1.45rem;color:#fff;margin-bottom:6px;font-weight:900;">صارحني</h2>
            <p style="color:#c7d2fe;font-size:0.95rem;margin-bottom:18px;line-height:1.6;">
              أرسل رسالة مجهولة إلى <strong style="color:#fbbf24;">${unameParam}</strong><br>
              <span style="font-size:0.8rem;color:#a5b4fc;">🕵️ لن يعرف أحد من أنت!</span>
            </p>
            <textarea id="ngl-anon-text" rows="4" maxlength="500" placeholder="اكتب رسالتك السرية هنا..." oninput="document.getElementById('ngl-counter').innerText=this.value.length+' / 500'"
              style="background:rgba(15,23,42,0.85);border:1px solid #4f46e5;border-radius:16px;padding:14px;color:#fff;width:100%;font-size:1rem;resize:none;margin-bottom:6px;outline:none;"></textarea>
            <div id="ngl-counter" style="text-align:left;font-size:0.75rem;color:#818cf8;margin-bottom:14px;direction:ltr;">0 / 500</div>
            <button class="btn" style="width:100%;background:linear-gradient(90deg,#ec4899,#8b5cf6);padding:14px;font-size:1.05rem;border-radius:16px;font-weight:800;border:none;cursor:pointer;" onclick="sendNglAnon('${toParam}')">إرسال مجهول 🕵️</button>
          </div>
          <div style="margin-top:16px;">
            <a href="${location.origin}${location.pathname.replace(/index\.html$/, '')}" style="color:#9ca3af;font-size:0.82rem;text-decoration:none;">✨ بدك تستقبل رسائل مجهولة مثلك؟ اصنع رابطك من الموقع!</a>
          </div>
        </div>`;
      return;
    }

    // ===== وضع صاحب الحساب (بدون ?to=) =====
    sec.innerHTML = `
      <h2>📩 صارحني - رسائل مجهولة</h2>
      <div id="ngl-logged-out" style="text-align:center;padding:15px 0;">
        <button class="btn" style="background:#fff;color:#000;" onclick="window.loginGoogle && window.loginGoogle()">🔵 سجّل دخولك للحصول على رابطك</button>
      </div>
      <div id="ngl-logged-in" style="display:none;">
        <div style="margin:10px 0;padding:14px;background:#070a12;border:1px dashed #1f2937;border-radius:14px;text-align:center;">
          <p style="color:#9ca3af;font-size:0.85rem;margin-bottom:6px;">رابطك الخاص للستوري:</p>
          <p id="ngl-my-url" style="word-break:break-all;color:#a78bfa;font-size:0.82rem;direction:ltr;margin-bottom:10px;"></p>
          <button class="btn btn-purple" onclick="copyNglUrl()">نسخ رابط الستوري</button>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <h3>📥 صندوق الرسائل:</h3>
          <button class="btn" style="padding:5px 10px;font-size:0.8rem;" onclick="window.startNglListener()">تحديث 🔄</button>
        </div>
        <div id="ngl-messages-list"></div>
      </div>`;
  }

  window.copyNglUrl = function () {
    navigator.clipboard.writeText(document.getElementById("ngl-my-url").innerText).then(() => toast("✅ تم نسخ الرابط!", "success"));
  };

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
      const sec = document.getElementById("sec-ngl");
      sec.innerHTML = `
        <div style="max-width:480px;margin:20px auto;text-align:center;padding:20px;background:#070a12;border:1px solid #10b981;border-radius:20px;">
          <div style="font-size:3rem;">✅</div>
          <h2 style="color:#34d399;margin:10px 0;">تم إرسال رسالتك المجهولة!</h2>
          <p style="color:#9ca3af;margin-bottom:18px;">وصلت رسالتك إلى <strong style="color:#fbbf24;">${unameParam}</strong> بسرية تامة.</p>
          <button class="btn btn-purple" onclick="location.reload()">أرسل رسالة أخرى 💌</button>
        </div>`;
      toast("✅ تم إرسال رسالتك المجهولة!", "success");
    } catch (e) {
      alert("خطأ في الإرسال: " + e.message);
    }
  };

  window.startNglListener = function () {
    if (!window.currentUser || !window.db) return;
    const uidNow = window.currentUser.uid;
    document.getElementById("ngl-logged-out").style.display = "none";
    document.getElementById("ngl-logged-in").style.display = "block";
    const base = location.origin + location.pathname.replace(/index\.html$/, "");
    document.getElementById("ngl-my-url").innerText = `${base}?to=${uidNow}&uname=${encodeURIComponent(nick())}`;
    if (nglUnsub) { try { nglUnsub(); } catch (e) {} }
    fs().then(({ collection, query, where, onSnapshot }) => {
      const q = query(collection(window.db, "messages"), where("toUid", "==", uidNow));
      nglUnsub = onSnapshot(q, (snap) => {
        const listEl = document.getElementById("ngl-messages-list");
        if (!listEl) return;
        if (snap.empty) { listEl.innerHTML = "<p style='color:#9ca3af;text-align:center;'>لا توجد رسائل بعد..</p>"; return; }
        let items = []; snap.forEach(d => items.push({ id: d.id, ...d.data() }));
        items.sort((a, b) => (b.time?.seconds || 0) - (a.time?.seconds || 0));
        listEl.innerHTML = items.map(m => `<div class="msg-item"><div style="flex:1;"><p style="color:#fff;">« ${m.text} »</p><span style="font-size:0.75rem;color:#9ca3af;">🕵️ ${fmtTime(m.time)}</span></div><button class="btn btn-red" style="padding:5px 10px;font-size:0.8rem;" onclick="delNglMsg('${m.id}')">حذف</button></div>`).join("");
      });
    });
  };
  window.delNglMsg = async function (id) {
    const { doc, deleteDoc } = await fs();
    await deleteDoc(doc(window.db, "messages", id));
    toast("🗑️ تم حذف الرسالة", "info");
  };

  // 2) مستشار القرارات
  function buildPollSection() {
    const sec = document.getElementById("sec-poll");
    if (!sec || sec.dataset.built === "1") return;
    sec.dataset.built = "1";
    sec.innerHTML = `
      <h2>🗳️ مستشار القرارات</h2>
      <div id="poll-logged-out" style="text-align:center;padding:10px;margin-bottom:12px;background:#070a12;border-radius:12px;">
        <button class="btn" style="background:#fff;color:#000;" onclick="window.loginGoogle && window.loginGoogle()">🔵 سجّل دخولك</button>
      </div>
      <div id="poll-creator" style="display:none;background:#070a12;padding:14px;border-radius:14px;border:1px solid #1f2937;margin-bottom:16px;">
        <input type="text" id="poll-q" placeholder="اكتب سؤالك...">
        <div id="poll-opts-list"><input type="text" class="p-opt" placeholder="الخيار الأول"><input type="text" class="p-opt" placeholder="الخيار الثاني"></div>
        <div style="display:flex;gap:8px;"><button class="btn" style="background:#374151;" onclick="addPollOpt()">+ خيار</button><button class="btn btn-purple" onclick="createPoll()">نشر 🚀</button></div>
      </div>
      <div style="display:flex;justify-content:space-between;margin-bottom:10px;"><h3>📊 الاستطلاعات:</h3><button class="btn" style="padding:5px 10px;font-size:0.8rem;" onclick="loadPolls()">تحديث 🔄</button></div>
      <div id="polls-feed"></div>`;
  }
  window.addPollOpt = function () {
    const l = document.getElementById("poll-opts-list");
    if (l.children.length >= 8) return;
    const i = document.createElement("input"); i.className = "p-opt"; i.placeholder = "خيار إضافي"; l.appendChild(i);
  };
  window.createPoll = async function () {
    if (!requireLogin()) return;
    const q = document.getElementById("poll-q").value.trim();
    const opts = Array.from(document.querySelectorAll(".p-opt")).map(i => i.value.trim()).filter(Boolean);
    if (!q || opts.length < 2) return toast("اكتب السؤال وخيارين!", "warning");
    const { collection, addDoc, serverTimestamp } = await fs();
    await addDoc(collection(window.db, "polls"), { ownerUid: uid(), ownerName: nick(), question: q, options: opts.map(o => ({ text: o, votes: 0 })), voters: [], time: serverTimestamp() });
    document.getElementById("poll-q").value = "";
    document.querySelectorAll(".p-opt").forEach((el, i) => { if (i >= 2) el.remove(); else el.value = ""; });
    toast("✅ تم النشر!", "success"); loadPolls();
  };
  window.loadPolls = async function () {
    const feed = document.getElementById("polls-feed");
    if (!feed || !window.db) return;
    const { collection, getDocs } = await fs();
    const snap = await getDocs(collection(window.db, "polls"));
    if (snap.empty) { feed.innerHTML = "<p style='color:#9ca3af;text-align:center;'>لا توجد استطلاعات..</p>"; return; }
    let arr = []; snap.forEach(d => arr.push({ id: d.id, ...d.data() }));
    arr.sort((a, b) => (b.time?.seconds || 0) - (a.time?.seconds || 0));
    feed.innerHTML = arr.map(p => {
      const tot = p.options.reduce((s, o) => s + (o.votes || 0), 0);
      const isOwn = window.currentUser && p.ownerUid === uid();
      const optsHtml = p.options.map((o, idx) => {
        const pct = tot > 0 ? Math.round(((o.votes || 0) / tot) * 100) : 0;
        return `<div onclick="votePoll('${p.id}',${idx})" style="position:relative;background:#1f2937;border-radius:10px;padding:10px;margin-bottom:6px;cursor:pointer;overflow:hidden;"><div style="position:absolute;top:0;bottom:0;right:0;width:${pct}%;background:rgba(59,130,246,0.3);"></div><div style="position:relative;display:flex;justify-content:space-between;"><span>${o.text}</span><strong>${pct}% (${o.votes || 0})</strong></div></div>`;
      }).join("");
      return `<div style="background:#070a12;border:1px solid #1f2937;border-radius:14px;padding:15px;margin-bottom:12px;"><div style="display:flex;justify-content:space-between;margin-bottom:8px;"><span style="font-size:0.8rem;color:#a78bfa;">${p.ownerName}</span>${isOwn ? `<button class="btn btn-red" style="padding:4px 8px;font-size:0.75rem;" onclick="delPoll('${p.id}')">حذف</button>` : ""}</div><h3 style="margin-bottom:10px;">${p.question}</h3>${optsHtml}</div>`;
    }).join("");
  };
  window.votePoll = async function (id, idx) {
    const { doc, getDoc, updateDoc } = await fs();
    const r = doc(window.db, "polls", id), s = await getDoc(r); if (!s.exists()) return;
    let d = s.data(), voters = d.voters || [], u = uid();
    if (voters.includes(u)) return toast("صوّتت مسبقاً!", "warning");
    d.options[idx].votes = (d.options[idx].votes || 0) + 1;
    await updateDoc(r, { options: d.options, voters: [...voters, u] }); loadPolls();
  };
  window.delPoll = async function (id) { const { doc, deleteDoc } = await fs(); await deleteDoc(doc(window.db, "polls", id)); loadPolls(); };

  // 3) حائط الاعترافات
  function buildConfessSection() {
    const sec = document.getElementById("sec-confess");
    if (!sec || sec.dataset.built === "1") return;
    sec.dataset.built = "1";
    sec.innerHTML = `
      <h2>📢 حائط الاعترافات العامة</h2>
      <p style="color:#9ca3af;margin-bottom:12px;">اكتب اعترافك بدون ظهور اسمك!</p>
      <textarea id="cf-txt" rows="3" placeholder="اكتب اعترافك السري..."></textarea>
      <button class="btn btn-pink" onclick="postConfess()">نشر 🕵️</button>
      <div style="display:flex;justify-content:space-between;margin:18px 0 10px;"><h3>📜 أحدث الاعترافات:</h3><button class="btn" style="padding:5px 10px;font-size:0.8rem;" onclick="loadConfess()">تحديث 🔄</button></div>
      <div id="cf-feed"></div>`;
  }
  window.postConfess = async function () {
    const t = document.getElementById("cf-txt").value.trim();
    if (!t) return toast("اكتب اعترافك!", "warning");
    document.getElementById("cf-txt").value = "";
    const { collection, addDoc, serverTimestamp } = await fs();
    await addDoc(collection(window.db, "confessions"), { text: t, likes: 0, time: serverTimestamp() });
    toast("✅ تم نشر اعترافك!", "success"); loadConfess();
  };
  window.loadConfess = async function () {
    const f = document.getElementById("cf-feed"); if (!f || !window.db) return;
    const { collection, getDocs } = await fs();
    const s = await getDocs(collection(window.db, "confessions"));
    let a = []; s.forEach(d => a.push({ id: d.id, ...d.data() }));
    a.sort((x, y) => (y.time?.seconds || 0) - (x.time?.seconds || 0));
    if (!a.length) { f.innerHTML = "<p style='color:#9ca3af;text-align:center;'>لا توجد اعترافات..</p>"; return; }
    f.innerHTML = a.map(c => `<div class="msg-item"><div style="flex:1;"><p>« ${c.text} »</p><span style="font-size:0.75rem;color:#9ca3af;">${fmtTime(c.time)}</span></div><button class="btn btn-pink" style="padding:6px 12px;" onclick="likeConfess('${c.id}',${c.likes || 0})">❤️ ${c.likes || 0}</button></div>`).join("");
  };
  window.likeConfess = async function (id, c) {
    const { doc, updateDoc } = await fs();
    await updateDoc(doc(window.db, "confessions", id), { likes: (c || 0) + 1 }); loadConfess();
  };

  // 4) بنك الأفكار
  function buildIdeasSection() {
    const sec = document.getElementById("sec-ideas");
    if (!sec || sec.dataset.built === "1") return;
    sec.dataset.built = "1";
    sec.innerHTML = `
      <h2>💡 بنك الأفكار</h2>
      <input type="text" id="id-title" placeholder="عنوان الفكرة...">
      <textarea id="id-desc" rows="2" placeholder="شرح الفكرة..."></textarea>
      <button class="btn btn-orange" onclick="postIdea()">نشر الفكرة 💡</button>
      <div style="display:flex;justify-content:space-between;margin:18px 0 10px;"><h3>🚀 الأفكار:</h3><button class="btn" style="padding:5px 10px;font-size:0.8rem;" onclick="loadIdeas()">تحديث 🔄</button></div>
      <div id="id-feed"></div>`;
  }
  window.postIdea = async function () {
    if (!requireLogin()) return;
    const t = document.getElementById("id-title").value.trim(), d = document.getElementById("id-desc").value.trim();
    if (!t) return toast("اكتب عنوان الفكرة!", "warning");
    document.getElementById("id-title").value = ""; document.getElementById("id-desc").value = "";
    const { collection, addDoc, serverTimestamp } = await fs();
    await addDoc(collection(window.db, "ideas"), { title: t, desc: d, author: nick(), votes: 1, voters: [uid()], time: serverTimestamp() });
    toast("✅ تم نشر الفكرة!", "success"); loadIdeas();
  };
  window.loadIdeas = async function () {
    const f = document.getElementById("id-feed"); if (!f || !window.db) return;
    const { collection, getDocs } = await fs();
    const s = await getDocs(collection(window.db, "ideas"));
    let a = []; s.forEach(d => a.push({ id: d.id, ...d.data() }));
    a.sort((x, y) => (y.votes || 0) - (x.votes || 0));
    if (!a.length) { f.innerHTML = "<p style='color:#9ca3af;text-align:center;'>لا توجد أفكار..</p>"; return; }
    f.innerHTML = a.map(i => `<div class="msg-item"><div style="flex:1;"><strong style="color:#fbbf24;">${i.title}</strong><p style="font-size:0.85rem;color:#cbd5e1;">${i.desc || ""}</p><span style="font-size:0.72rem;color:#9ca3af;">بواسطة: ${i.author || "زائر"}</span></div><button class="btn btn-green" style="padding:6px 10px;" onclick="voteIdea('${i.id}')">⬆️ ${i.votes || 0}</button></div>`).join("");
  };
  window.voteIdea = async function (id) {
    const { doc, getDoc, updateDoc } = await fs();
    const r = doc(window.db, "ideas", id), s = await getDoc(r); if (!s.exists()) return;
    let d = s.data(), voters = d.voters || [];
    if (voters.includes(uid())) return toast("صوّتت مسبقاً!", "warning");
    await updateDoc(r, { votes: (d.votes || 0) + 1, voters: [...voters, uid()] }); loadIdeas();
  };

  // 5) محكمة الأصحاب
  function buildCourtSection() {
    const sec = document.getElementById("sec-court");
    if (!sec || sec.dataset.built === "1") return;
    sec.dataset.built = "1";
    sec.innerHTML = `
      <h2>⚖️ محكمة الأصحاب</h2>
      <div style="background:#070a12;padding:14px;border-radius:14px;border:1px solid #1f2937;margin-bottom:16px;">
        <textarea id="ct-story" rows="3" placeholder="اشرح الموقف..."></textarea>
        <button class="btn btn-purple" onclick="postCase()">رفع القضية ⚖️</button>
      </div>
      <div style="display:flex;justify-content:space-between;margin-bottom:10px;"><h3>📜 القضايا:</h3><button class="btn" style="padding:5px 10px;font-size:0.8rem;" onclick="loadCases()">تحديث 🔄</button></div>
      <div id="ct-feed"></div>`;
  }
  window.postCase = async function () {
    const story = document.getElementById("ct-story").value.trim();
    if (!story) return toast("اكتب القضية!", "warning");
    document.getElementById("ct-story").value = "";
    const { collection, addDoc, serverTimestamp } = await fs();
    await addDoc(collection(window.db, "court_cases"), { story, withVotes: 0, againstVotes: 0, voters: {}, time: serverTimestamp() });
    toast("⚖️ تم رفع القضية!", "success"); loadCases();
  };
  window.loadCases = async function () {
    const f = document.getElementById("ct-feed"); if (!f || !window.db) return;
    const { collection, getDocs } = await fs();
    const s = await getDocs(collection(window.db, "court_cases"));
    let a = []; s.forEach(d => a.push({ id: d.id, ...d.data() }));
    a.sort((x, y) => (y.time?.seconds || 0) - (x.time?.seconds || 0));
    if (!a.length) { f.innerHTML = "<p style='color:#9ca3af;text-align:center;'>لا توجد قضايا..</p>"; return; }
    f.innerHTML = a.map(c => {
      const w = c.withVotes || 0, ag = c.againstVotes || 0, tot = w + ag;
      const wp = tot ? Math.round((w / tot) * 100) : 50, ap = tot ? 100 - wp : 50;
      return `<div style="background:#070a12;border:1px solid #1f2937;border-radius:14px;padding:14px;margin-bottom:12px;"><p style="color:#fff;line-height:1.6;margin-bottom:10px;">📜 ${c.story}</p><div style="display:flex;gap:8px;"><button class="btn btn-green" style="flex:1;" onclick="voteCase('${c.id}','with')">✅ مع الحق (${wp}%)</button><button class="btn btn-red" style="flex:1;" onclick="voteCase('${c.id}','against')">❌ ضده (${ap}%)</button></div></div>`;
    }).join("");
  };
  window.voteCase = async function (id, side) {
    const { doc, getDoc, updateDoc } = await fs();
    const r = doc(window.db, "court_cases", id), s = await getDoc(r); if (!s.exists()) return;
    let d = s.data(), voters = d.voters || {};
    if (voters[uid()]) return toast("صوّتت مسبقاً!", "warning");
    voters[uid()] = side;
    if (side === "with") d.withVotes = (d.withVotes || 0) + 1; else d.againstVotes = (d.againstVotes || 0) + 1;
    await updateDoc(r, { withVotes: d.withVotes, againstVotes: d.againstVotes, voters }); loadCases();
  };

  // 6) لو خيروك
  function buildWyrSection() {
    const sec = document.getElementById("sec-wyr");
    if (!sec || sec.dataset.built === "1") return;
    sec.dataset.built = "1";
    sec.innerHTML = `
      <h2>🎲 لو خيروك</h2>
      <div style="background:#070a12;padding:14px;border-radius:14px;border:1px solid #1f2937;margin-bottom:16px;">
        <input type="text" id="wyr-a" placeholder="الخيار الأول...">
        <input type="text" id="wyr-b" placeholder="الخيار الثاني...">
        <button class="btn btn-orange" onclick="postWyr()">نشر 🎲</button>
      </div>
      <div style="display:flex;justify-content:space-between;margin-bottom:10px;"><h3>🔥 المواقف:</h3><button class="btn" style="padding:5px 10px;font-size:0.8rem;" onclick="loadWyr()">تحديث 🔄</button></div>
      <div id="wyr-feed"></div>`;
  }
  window.postWyr = async function () {
    const a = document.getElementById("wyr-a").value.trim(), b = document.getElementById("wyr-b").value.trim();
    if (!a || !b) return toast("اكتب الخيارين!", "warning");
    document.getElementById("wyr-a").value = ""; document.getElementById("wyr-b").value = "";
    const { collection, addDoc, serverTimestamp } = await fs();
    await addDoc(collection(window.db, "wyr"), { a, b, aVotes: 0, bVotes: 0, voters: {}, time: serverTimestamp() });
    toast("✅ تم النشر!", "success"); loadWyr();
  };
  window.loadWyr = async function () {
    const f = document.getElementById("wyr-feed"); if (!f || !window.db) return;
    const { collection, getDocs } = await fs();
    const s = await getDocs(collection(window.db, "wyr"));
    let arr = []; s.forEach(d => arr.push({ id: d.id, ...d.data() }));
    arr.sort((x, y) => (y.time?.seconds || 0) - (x.time?.seconds || 0));
    if (!arr.length) { f.innerHTML = "<p style='color:#9ca3af;text-align:center;'>لا توجد أسئلة..</p>"; return; }
    f.innerHTML = arr.map(w => {
      const av = w.aVotes || 0, bv = w.bVotes || 0, tot = av + bv;
      const ap = tot ? Math.round((av / tot) * 100) : 50, bp = tot ? 100 - ap : 50;
      return `<div style="background:#070a12;border:1px solid #1f2937;border-radius:14px;padding:14px;margin-bottom:12px;"><div onclick="voteWyr('${w.id}','a')" style="background:#1f2937;border-radius:10px;padding:10px;margin-bottom:6px;cursor:pointer;"><div style="display:flex;justify-content:space-between;"><span>A: ${w.a}</span><strong>${ap}% (${av})</strong></div></div><div onclick="voteWyr('${w.id}','b')" style="background:#1f2937;border-radius:10px;padding:10px;cursor:pointer;"><div style="display:flex;justify-content:space-between;"><span>B: ${w.b}</span><strong>${bp}% (${bv})</strong></div></div></div>`;
    }).join("");
  };
  window.voteWyr = async function (id, side) {
    const { doc, getDoc, updateDoc } = await fs();
    const r = doc(window.db, "wyr", id), s = await getDoc(r); if (!s.exists()) return;
    let d = s.data(), voters = d.voters || {};
    if (voters[uid()]) return toast("صوّتت مسبقاً!", "warning");
    voters[uid()] = side;
    if (side === "a") d.aVotes = (d.aVotes || 0) + 1; else d.bVotes = (d.bVotes || 0) + 1;
    await updateDoc(r, { aVotes: d.aVotes, bVotes: d.bVotes, voters }); loadWyr();
  };

  // تشغيل
  function bootSocial() {
    buildNglSection(); buildPollSection(); buildConfessSection();
    buildIdeasSection(); buildCourtSection(); buildWyrSection();
    if (window.db) { loadPolls(); loadConfess(); loadIdeas(); loadCases(); loadWyr(); }
    function syncAuthUI() {
      const logged = !!window.currentUser;
      const nglOut = document.getElementById("ngl-logged-out"), nglIn = document.getElementById("ngl-logged-in");
      const pollOut = document.getElementById("poll-logged-out"), pollCre = document.getElementById("poll-creator");
      const toP = new URLSearchParams(location.search).get("to");
      if (nglOut && nglIn) {
        if (toP) { nglOut.style.display = "none"; nglIn.style.display = "none"; }
        else { nglOut.style.display = logged ? "none" : "block"; nglIn.style.display = logged ? "block" : "none"; if (logged) window.startNglListener(); }
      }
      if (pollOut && pollCre) { pollOut.style.display = logged ? "none" : "block"; pollCre.style.display = logged ? "block" : "none"; }
    }
    syncAuthUI(); setInterval(syncAuthUI, 2000);
  }
  window.addEventListener("load", () => setTimeout(bootSocial, 600));
  window.addEventListener("load", () => {
    const params = new URLSearchParams(location.search);
    if (params.get("to")) setTimeout(() => { if (window.openSection) window.openSection("sec-ngl"); }, 800);
  });
  console.log("✅ social.js جاهز");
})();
