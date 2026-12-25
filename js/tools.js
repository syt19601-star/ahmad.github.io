/* ===== صندوق الأدوات الذكية ===== */

window.makeFancy = function() {
  const t = document.getElementById('fancy-in').value.trim();
  const l = document.getElementById('fancy-list');
  if (!t) { l.innerHTML = ''; return; }
  const styles = [
    `✧༺${t}༻✧`, `★彡[${t}]彡★`, `👑『${t}』👑`,
    `⚡ ${t.split('').join(' ')} ⚡`, `꧁༒☬${t}☬༒꧂`,
    `✿ ${t} ✿`, `♡ ${t} ♡`, `⚔️ ${t} ⚔️`
  ];
  l.innerHTML = styles.map(s => `<div class="fancy-item"><span>${s}</span><button class="btn btn-green" onclick="copyText('${s.replace(/'/g,"\\'")}', this)">نسخ</button></div>`).join('');
};

window.addGpaRow = function() {
  const div = document.createElement('div');
  div.className = 'row-inputs';
  div.style.cssText = 'display:flex;gap:8px;margin-bottom:8px;';
  div.innerHTML = '<input type="number" class="g-mark" placeholder="العلامة"><input type="number" class="g-hour" placeholder="الساعات" value="3">';
  document.getElementById('gpa-rows').appendChild(div);
};

window.calcGPA = function() {
  const marks = document.querySelectorAll('.g-mark');
  const hours = document.querySelectorAll('.g-hour');
  let tp = 0, th = 0;
  marks.forEach((m, i) => {
    const mv = parseFloat(m.value), hv = parseFloat(hours[i].value);
    if (!isNaN(mv) && !isNaN(hv) && hv > 0) { tp += mv * hv; th += hv; }
  });
  if (th === 0) return alert('أدخل علامات وساعات صحيحة!');
  const avg = (tp / th).toFixed(2);
  const res = document.getElementById('gpa-res');
  res.style.display = 'block';
  document.getElementById('gpa-val').innerText = avg + '%';
  document.getElementById('gpa-grade').innerText = avg >= 90 ? 'ممتاز 🌟' : avg >= 80 ? 'جيد جداً 👏' : avg >= 70 ? 'جيد 👍' : 'يحتاج تحسين 💪';
};

window.calcSplit = function() {
  const tot = parseFloat(document.getElementById('sp-total').value);
  const ppl = parseInt(document.getElementById('sp-people').value);
  if (!tot || !ppl || ppl <= 0) return alert('أدخل مبلغاً وعدداً صحيحاً!');
  document.getElementById('sp-each').innerText = (tot / ppl).toFixed(2) + ' $';
  document.getElementById('sp-res').style.display = 'block';
};

window.makeWA = function() {
  const num = document.getElementById('wa-num').value.replace(/[^0-9]/g, '');
  const msg = document.getElementById('wa-msg').value.trim();
  if (!num) return alert('أدخل رقم الهاتف!');
  const url = 'https://wa.me/' + num + (msg ? '?text=' + encodeURIComponent(msg) : '');
  document.getElementById('wa-link').innerText = url;
  document.getElementById('wa-open').href = url;
  document.getElementById('wa-res').style.display = 'block';
};

window.makeQR = function() {
  const txt = document.getElementById('qr-input').value.trim();
  if (!txt) return alert('اكتب نصاً أولاً!');
  const canvas = document.getElementById('qr-canvas');
  if (typeof QRious !== 'undefined') {
    new QRious({ element: canvas, value: txt, size: 220 });
    document.getElementById('qr-res').style.display = 'block';
  } else {
    alert('مكتبة QR لم تُحمّل بعد.');
  }
};

window.downloadQR = function() {
  const c = document.getElementById('qr-canvas');
  const a = document.createElement('a');
  a.href = c.toDataURL('image/png');
  a.download = 'qrcode.png';
  a.click();
};

window.makePass = function() {
  const len = parseInt(document.getElementById('pass-len').value);
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%&*';
  let p = '';
  for (let i = 0; i < len; i++) p += chars[Math.floor(Math.random() * chars.length)];
  document.getElementById('pass-val').innerText = p;
  document.getElementById('pass-res').style.display = 'block';
};

window.countText = function() {
  const t = document.getElementById('txt-area').value;
  const words = t.trim() ? t.trim().split(/\s+/).length : 0;
  const chars = t.length;
  const mins = Math.ceil(words / 200);
  document.getElementById('c-words').innerText = words;
  document.getElementById('c-chars').innerText = chars;
  document.getElementById('c-time').innerText = mins;
};

window.copyText = async function (txt, btn) {
  try { await navigator.clipboard.writeText(txt); if(btn) btn.innerText = '✓'; }
  catch(e) {}
};

console.log("✅ tools.js جاهز");
