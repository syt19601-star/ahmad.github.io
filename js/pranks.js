(function(){
const T=[["hack","💻 شاشة التهكير"],["run","🏃‍♂️ الزر الهارب"],["flip","🔄 الشاشة المقلوبة"],["bat","🪫 البطارية 1%"],["crack","💥 كسر الشاشة"],["virus","🚨 فيروس"]];
function build(){
  const s=document.getElementById("sec-games");
  if(!s||s.dataset.prankBuilt==="1")return;
  s.dataset.prankBuilt="1";
  const tabs=s.querySelector(".tabs");if(!tabs)return;
  const b=document.createElement("button");b.className="tab";b.textContent="🎭 صانع المقالب";
  b.onclick=function(){window.showGame("g-prank",this);};
  tabs.insertBefore(b,tabs.firstChild);
  const d=document.createElement("div");d.id="g-prank";d.className="tool-box";d.style.display="none";
  d.innerHTML=`<h3 style="margin-bottom:10px">🎭 صانع المقالب</h3>
    <select id="pr-type">${T.map(x=>`<option value="${x[0]}">${x[1]}</option>`).join("")}</select>
    <input id="pr-name" placeholder="الاسم الذي سيظهر للضحية (اسمك مثلاً)">
    <input id="pr-q" placeholder="السؤال (للزر الهارب) مثال: رح تعزمني؟">
    <select id="pr-esc" style="margin-bottom:10px"><option value="no">🚫 زر "لا" يهرب</option><option value="yes">✅ زر "نعم" يهرب</option></select>
    <input id="pr-msg" placeholder="رسالتك بعد المقلب">
    <button class="btn btn-red" onclick="makePrank()">إنشاء رابط المقلب</button>
    <div id="pr-res" style="display:none;margin-top:12px;padding:12px;background:#070a12;border:1px dashed #1f2937;border-radius:14px;text-align:center">
      <p id="pr-link" style="word-break:break-all;color:#f87171;font-size:0.8rem;direction:ltr;margin-bottom:10px"></p>
      <button class="btn btn-green" onclick="copyPrank()">نسخ الرابط</button>
    </div>`;
  s.appendChild(d);
}
window.makePrank=function(){
  const t=document.getElementById("pr-type").value;
  const n=document.getElementById("pr-name").value.trim()||"صديقي";
  const q=document.getElementById("pr-q").value.trim()||"هل تعطيني 10$؟";
  const esc=document.getElementById("pr-esc").value;
  const m=document.getElementById("pr-msg").value.trim()||"تعيش وتاكل غيرها 😂";
  const base=location.origin+location.pathname.replace(/index\.html$/,"");
  document.getElementById("pr-link").innerText=`${base}?prank=${t}&name=${encodeURIComponent(n)}&q=${encodeURIComponent(q)}&esc=${esc}&msg=${encodeURIComponent(m)}`;
  document.getElementById("pr-res").style.display="block";
};
window.copyPrank=function(){
  navigator.clipboard.writeText(document.getElementById("pr-link").innerText)
    .then(()=>window.showToast?window.showToast("✅ تم النسخ!","success"):alert("تم"));
};
function reveal(ov,name,msg){
  ov.style.background="linear-gradient(135deg,#1e1b4b,#312e81)";
  ov.innerHTML=`<div style="font-size:5rem">😂</div>
    <h1 style="color:#fbbf24;margin:10px 0">مقلب من ${name}!</h1>
    <p style="font-size:1.1rem;line-height:1.7;margin-bottom:20px">${msg}</p>
    <button onclick="location.href=location.pathname" style="padding:12px 28px;background:#3b82f6;color:#fff;border:none;border-radius:14px;font-size:1rem;font-weight:700;cursor:pointer">ادخل موقع أحمد ⚡</button>`;
}
function runPrank(t,name,msg,q,esc){
  const ov=document.createElement("div");
  ov.className="prank-ov";
  ov.style.cssText="position:fixed;inset:0;background:#000;z-index:99999;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;text-align:center;font-family:system-ui,sans-serif;overflow:hidden;direction:rtl;";
  document.body.appendChild(ov);
  document.body.style.overflow="hidden";
  if(t==="run")prankRun(ov,name,msg,q,esc);else({hack:prankHack,flip:prankFlip,bat:prankBat,crack:prankCrack,virus:prankVirus})[t](ov,name,msg);
}
function prankHack(ov,name,msg){
  let code="";
  for(let i=0;i<30;i++)code+=`<div style="color:#0f0;font-size:0.72rem;font-family:monospace">> _${Math.random().toString(36).substring(2,8)}.exe [${Math.floor(Math.random()*100)}%]</div>`;
  ov.innerHTML=`<div style="background:#000;padding:15px;border:2px solid #0f0;border-radius:10px;max-width:340px;width:100%;height:65%;overflow:hidden"><div style="text-align:left;direction:ltr">${code}</div></div>
    <h2 style="color:#f00;margin-top:15px;font-size:1.3rem">💀 جهازك مخترق!</h2>
    <p style="color:#0f0;font-size:0.85rem;margin-top:5px">${name} يتحكم بجهازك!</p>`;
  setTimeout(()=>reveal(ov,name,msg),3500);
}
function prankRun(ov,name,msg,q,esc){
  const question=q||"هل تعطيني 10$؟",escapeYes=esc==="yes";
  ov.innerHTML=`<h1 style="font-size:1.3rem;margin-bottom:30px;padding:0 10px;max-width:340px">🔔 صديقك ${name} يسألك:<br>${question}</h1>
    <div style="display:flex;gap:20px;justify-content:center;width:100%;height:200px;position:relative">
      <button id="pr-yes" style="padding:15px 30px;background:#10b981;color:#fff;border:none;border-radius:12px;font-size:1.1rem;font-weight:700;cursor:pointer">نعم أكيد!</button>
      <button id="pr-no" style="padding:15px 30px;background:#ef4444;color:#fff;border:none;border-radius:12px;font-size:1.1rem;font-weight:700;cursor:pointer">لا</button>
    </div>`;
  const escapeBtn=document.getElementById(escapeYes?"pr-yes":"pr-no"),normalBtn=document.getElementById(escapeYes?"pr-no":"pr-yes");const dod=(e)=>{e.preventDefault();escapeBtn.style.position="fixed";escapeBtn.style.left=Math.random()*(window.innerWidth-100)+"px";escapeBtn.style.top=(Math.random()*400+150)+"px";};
  escapeBtn.onmouseover=dod;escapeBtn.onclick=dod;escapeBtn.ontouchstart=dod;
  normalBtn.onclick=()=>reveal(ov,name,msg);
}
function prankFlip(ov,name,msg){
  document.body.style.transform="rotate(180deg)";document.body.style.transition="transform 0.5s";
  ov.style.background="#0f172a";
  ov.innerHTML=`<div style="transform:rotate(180deg)"><h1>🔄 شاشتك مقلوبة!</h1><p style="color:#9ca3af;margin-top:20px">مقلب من ${name}</p></div>`;
  setTimeout(()=>{document.body.style.transform="";reveal(ov,name,msg);},4000);
}
function prankBat(ov,name,msg){
  let p=100;
  ov.innerHTML=`<div style="font-size:5rem" id="bt">🔋</div><h1 style="color:#f00;margin-top:15px">البطارية <span id="bp">100</span>%</h1><p style="color:#fbbf24;margin-top:10px">جاري الإغلاق...</p>`;
  const t=setInterval(()=>{p-=15;if(p<=0){clearInterval(t);ov.innerHTML=`<h1 style="color:#f00">⚡ انطفأ الجهاز!</h1>`;setTimeout(()=>reveal(ov,name,msg),1000);return;}document.getElementById("bp").innerText=p;document.getElementById("bt").innerText=p>50?"🔋":p>20?"🪫":"🔴";},350);
}
function prankCrack(ov,name,msg){
  ov.style.background="#0f172a";
  ov.innerHTML=`<svg viewBox="0 0 400 600" style="position:absolute;inset:0;width:100%;height:100%"><g stroke="#fff" stroke-width="2" fill="none"><path d="M200,300 L100,50 M200,300 L50,200 M200,300 L350,80 M200,300 L380,250 M200,300 L150,550 M200,300 L330,520 M200,300 L80,450 M200,300 L300,200"/></g></svg><h2 style="color:#f00;position:relative;z-index:2">💥 الشاشة مكسورة!</h2>`;
  setTimeout(()=>reveal(ov,name,msg),3000);
}
function prankVirus(ov,name,msg){
  ov.innerHTML=`<div id="vs" style="color:#0f0;font-family:monospace;font-size:0.85rem;text-align:left;direction:ltr;width:100%;max-width:340px;padding:20px"></div>`;
  const files=["صور.jpg","واتساب.zip","محادثات.txt","فيديوهات.mp4","عمل.pdf","كلمات.key"];let i=0;
  const t=setInterval(()=>{if(i>=files.length){clearInterval(t);reveal(ov,name,msg);return;}document.getElementById("vs").innerHTML+=`<div style="color:#f00">🔒 ENCRYPTING: ${files[i]}</div>`;i++;},500);
}
(function(){
  const p=new URLSearchParams(location.search),t=p.get("prank");
  if(t){
    const n=p.get("name")||"صديقي",m=p.get("msg")||"تعجبك؟ 😂",q=p.get("q")||"هل تعطيني 10$؟",esc=p.get("esc")||"no";
    const fire=()=>{try{runPrank(t,n,m,q,esc);}catch(e){setTimeout(()=>runPrank(t,n,m,q,esc),80);}};
    if(document.body){setTimeout(fire,20);}
    else{document.addEventListener("DOMContentLoaded",()=>setTimeout(fire,20));}
  } else {
    window.addEventListener("load",()=>setTimeout(build,1200));
  }
})();
})();
