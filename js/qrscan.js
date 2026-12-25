(function(){
function build(){
  const sec=document.getElementById("sec-tools");
  if(!sec||sec.dataset.qrscan)return;
  sec.dataset.qrscan="1";
  const tabs=sec.querySelector(".tabs");
  const btn=document.createElement("button");
  btn.className="tab";btn.textContent="📷 قارئ باركود";
  btn.onclick=()=>window.showTool&&window.showTool("t-scan",btn);
  if(tabs)tabs.appendChild(btn);
  const box=document.createElement("div");
  box.id="t-scan";box.className="tool-box";box.style.display="none";
  box.innerHTML=`<h3>📷 قارئ الباركود / QR</h3>
  <p style="color:#9ca3af;font-size:.85rem">وجّه الكاميرا نحو الباركود، أو ارفع صورة تحتوي باركود.</p>
  <div id="qrscan-reader" style="width:100%;max-width:320px;margin:0 auto 10px;border-radius:14px;overflow:hidden;background:#000;"></div>
  <div style="display:flex;gap:8px;margin-bottom:10px">
    <button class="btn btn-green" style="flex:1" onclick="startQrScan()">▶️ تشغيل الكاميرا</button>
    <button class="btn btn-red" style="flex:1" onclick="stopQrScan()">⏹️ إيقاف</button>
  </div>
  <label style="display:block;font-size:.8rem;color:#fbbf24;margin-bottom:5px">🖼️ أو ارفع صورة باركود:</label>
  <input type="file" id="qrscan-file" accept="image/*" onchange="scanQrFile(this)">
  <div id="qrscan-res" style="display:none;margin-top:12px;background:#064e3b;border:1px solid #10b981;border-radius:12px;padding:12px;text-align:center">
    <p style="color:#34d399;font-size:.8rem;margin-bottom:6px">✅ تم قراءة الباركود:</p>
    <p id="qrscan-text" style="word-break:break-all;color:#fff;font-size:.95rem;direction:ltr;margin-bottom:10px"></p>
    <button class="btn btn-green" onclick="copyQrText()">نسخ</button>
    <a id="qrscan-open" href="#" target="_blank" class="btn" style="text-decoration:none;background:#3b82f6;margin-right:6px">فتح الرابط</a>
  </div>`;
  sec.appendChild(box);
}
window.addEventListener("load",()=>setTimeout(build,1400));
function loadLib(cb){
  if(window.Html5Qrcode)return cb();
  const s=document.createElement("script");
  s.src="https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js";
  s.onload=cb;s.onerror=()=>alert("فشل تحميل مكتبة قارئ الباركود");
  document.head.appendChild(s);
}
let qrInst=null;
window.startQrScan=function(){
  loadLib(()=>{
    if(qrInst)return;
    qrInst=new Html5Qrcode("qrscan-reader");
    qrInst.start(
      {facingMode:"environment"},
      {fps:10,qrbox:{width:220,height:220}},
      txt=>{onQrResult(txt);},
      ()=>{}
    ).catch(e=>alert("تعذر تشغيل الكاميرا: "+e));
  });
};
window.stopQrScan=function(){
  if(qrInst){qrInst.stop().then(()=>{try{qrInst.clear()}catch(e){}qrInst=null}).catch(()=>qrInst=null);}
};
function onQrResult(txt){
  const res=document.getElementById("qrscan-res");
  document.getElementById("qrscan-text").innerText=txt;
  const a=document.getElementById("qrscan-open");
  if(/^https?:\/\//i.test(txt)){a.href=txt;a.style.display="inline-block";}else{a.style.display="none";}
  res.style.display="block";
  if(window.showToast)window.showToast("✅ تم قراءة الباركود!","success");
}
window.copyQrText=function(){
  navigator.clipboard.writeText(document.getElementById("qrscan-text").innerText).then(()=>alert("✅ تم نسخ النص!"));
};
window.scanQrFile=function(inp){
  const f=inp.files&&inp.files[0];if(!f)return;
  loadLib(()=>{
    let tmp=document.getElementById("qrscan-tmp");
    if(!tmp){tmp=document.createElement("div");tmp.id="qrscan-tmp";tmp.style.display="none";document.body.appendChild(tmp);}
    const inst=new Html5Qrcode("qrscan-tmp",false);
    inst.scanFile(f,false).then(txt=>onQrResult(txt)).catch(()=>alert("ما قدرنا نقرأ باركود من الصورة.")).finally(()=>{try{inst.clear()}catch(e){}});
  });
};
})();
