(function(){
const BASE="https://ahmad1058483-ahmad-vocal.hf.space";


async function callHF(endpoint, file, isVideo) {
  const BASE_URL = "https://ahmad1058483-ahmad-vocal.hf.space";
  const TIMEOUT_MS = isVideo ? 300000 : 180000; // 5 دقائق للفيديو، 3 للأغنية

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    // 1) رفع الملف
    const fd = new FormData();
    fd.append("files", file);
    const up = await fetch(BASE_URL + "/gradio_api/upload", {
      method: "POST", body: fd, signal: controller.signal
    });
    if (!up.ok) throw new Error("فشل رفع الملف");
    const serverPath = (await up.json())[0];

    const fileObj = { path: serverPath, orig_name: file.name, meta: { _type: "gradio.FileData" } };
    const payload = JSON.stringify({ data: isVideo ? [fileObj] : [fileObj] });

    // 2) بدء المعالجة
    const call = await fetch(BASE_URL + "/gradio_api/call/" + endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      signal: controller.signal
    });
    if (!call.ok) throw new Error("المساحة مشغولة أو متوقفة");
    const { event_id } = await call.json();

    // 3) استقبال النتيجة عبر EventSource
    return await new Promise((resolve, reject) => {
      const es = new EventSource(BASE_URL + "/gradio_api/call/" + endpoint + "/" + event_id);
      let lastData = null;

      es.addEventListener("data", (e) => {
        try {
          const j = JSON.parse(e.data);
          if (Array.isArray(j) && j.length > 0) lastData = j;
        } catch (err) {}
      });

      es.addEventListener("error", () => {
        es.close();
        if (lastData) {
          const first = lastData[0];
          const url = first.url || (first.path ? BASE_URL + "/gradio_api/file=" + first.path : null)
                   || (first.video?.url) || (first.video?.path ? BASE_URL + "/gradio_api/file=" + first.video.path : null);
          if (url) resolve(url);
          else reject(new Error("الملف الناتج غير معروف"));
        } else {
          reject(new Error("حدث خطأ أثناء المعالجة (تأكد أن المساحة Running)"));
        }
      });

      es.addEventListener("close", () => {
        es.close();
        if (lastData) {
          const first = lastData[0];
          const url = first.url || (first.path ? BASE_URL + "/gradio_api/file=" + first.path : null)
                   || (first.video?.url) || (first.video?.path ? BASE_URL + "/gradio_api/file=" + first.video.path : null);
          if (url) resolve(url);
          else reject(new Error("الملف الناتج غير معروف"));
        } else {
          reject(new Error("انتهى البث بدون نتيجة"));
        }
      });
    });
  } catch (e) {
    if (e.name === "AbortError") throw new Error("انتهت المهلة (" + Math.round(TIMEOUT_MS/1000) + " ثانية). جرّب فيديو أقصر أو تحقق من حالة المساحة.");
    throw e;
  } finally {
    clearTimeout(timer);
  }
}

function build(){
  const a=document.getElementById("sec-vocal");
  if(a&&a.dataset.b!=="1"){
    a.dataset.b="1";
    a.innerHTML=`<div class="tool-box"><h2>🎤 إزالة الموسيقى وعزل الصوت (AI)</h2>
    <p style="color:#9ca3af;margin-bottom:10px">ارفع أغنية وسيفصل الصوت عن الموسيقى بنفس الاسم + 🎵❌</p>
    <input type="file" id="vc-file" accept="audio/*">
    <button id="vc-btn" class="btn btn-green" style="width:100%" onclick="processVocalRemover()">🚀 ابدأ إزالة الموسيقى</button>
    <div id="vc-prog" style="display:none;margin-top:12px;text-align:center;background:#070a12;padding:12px;border-radius:12px;">
      <p id="vc-st" style="color:#60a5fa;font-weight:700;margin-bottom:8px">جاري الرفع...</p>
      <div style="height:12px;background:#1f2937;border-radius:10px;overflow:hidden"><div id="vc-bar" style="width:5%;height:100%;background:linear-gradient(90deg,#3b82f6,#10b981)"></div></div>
    </div>
    <div id="vc-res" style="display:none;margin-top:12px;text-align:center;background:#064e3b;padding:14px;border-radius:12px;">
      <h3 style="color:#34d399;margin-bottom:8px">✅ تم إزالة الموسيقى!</h3>
      <audio id="vc-audio" controls style="width:100%;margin-bottom:8px"></audio>
      <a id="vc-dl" class="btn btn-green" style="display:inline-block;width:100%;text-decoration:none">⬇️ تحميل</a>
    </div></div>`;
  }
  const v=document.getElementById("sec-vidvocal");
  if(v&&v.dataset.b!=="1"){
    v.dataset.b="1";
    v.innerHTML=`<div class="tool-box"><h2>🎬 إزالة الموسيقى من الفيديو (AI)</h2>
    <p style="color:#9ca3af;margin-bottom:10px">ارفع مقطع فيديو وسيفصل الصوت عن الموسيقى ويعيده بنفس الاسم + 🎵❌</p>
    <input type="file" id="vv-file" accept="video/*">
    <button id="vv-btn" class="btn btn-orange" style="width:100%" onclick="processVideoRemover()">🚀 ابدأ تنظيف الفيديو</button>
    <div id="vv-prog" style="display:none;margin-top:12px;text-align:center;background:#070a12;padding:12px;border-radius:12px;">
      <p id="vv-st" style="color:#fbbf24;font-weight:700;margin-bottom:8px">جاري الرفع...</p>
      <div style="height:12px;background:#1f2937;border-radius:10px;overflow:hidden"><div id="vv-bar" style="width:5%;height:100%;background:linear-gradient(90deg,#f59e0b,#10b981)"></div></div>
    </div>
    <div id="vv-res" style="display:none;margin-top:12px;text-align:center;background:#064e3b;padding:14px;border-radius:12px;">
      <h3 style="color:#34d399;margin-bottom:8px">✅ تمت إزالة الموسيقى من الفيديو!</h3>
      <video id="vv-video" controls style="width:100%;max-height:260px;border-radius:10px;margin-bottom:8px;background:#000"></video>
      <a id="vv-dl" class="btn btn-green" target="_blank" style="display:inline-block;width:100%;text-decoration:none">⬇️ تحميل الفيديو</a>
    </div></div>`;
  }
}
window.processVocalRemover=async()=>{
  const f=document.getElementById("vc-file").files[0];if(!f)return alert("اختر أغنية أولاً!");
  const btn=document.getElementById("vc-btn"),pr=document.getElementById("vc-prog"),rs=document.getElementById("vc-res"),bar=document.getElementById("vc-bar"),st=document.getElementById("vc-st");
  btn.disabled=true;pr.style.display="block";rs.style.display="none";let p=10;bar.style.width="10%";
  const iv=setInterval(()=>{if(p<92){p+=2;bar.style.width=p+"%";st.innerText="🤖 جاري المعالجة... "+p+"%";}},1000);
  try{
    st.innerText="⏫ جاري رفع الأغنية...";
    const url=await callHF("remove_music",f,false);
    clearInterval(iv);bar.style.width="100%";
    const base=f.name.includes(".")?f.name.slice(0,f.name.lastIndexOf(".")):f.name,out=base+" 🎵❌.mp3";
    document.getElementById("vc-audio").src=url;
    const dl=document.getElementById("vc-dl");dl.href=url;dl.download=out;dl.innerText="⬇️ تحميل ("+out+")";
    pr.style.display="none";rs.style.display="block";
  }catch(e){clearInterval(iv);pr.style.display="none";alert("⚠️ "+e.message);}
  btn.disabled=false;
};
window.processVideoRemover=async()=>{
  const f=document.getElementById("vv-file").files[0];if(!f)return alert("اختر فيديو أولاً!");
  const btn=document.getElementById("vv-btn"),pr=document.getElementById("vv-prog"),rs=document.getElementById("vv-res"),bar=document.getElementById("vv-bar"),st=document.getElementById("vv-st");
  btn.disabled=true;pr.style.display="block";rs.style.display="none";let p=10;bar.style.width="10%";
  const iv=setInterval(()=>{if(p<92){p+=2;bar.style.width=p+"%";st.innerText="🎬 جاري المعالجة... "+p+"%";}},1200);
  try{
    st.innerText="⏫ جاري رفع الفيديو...";
    const url=await callHF("remove_video_music",f,true);
    clearInterval(iv);bar.style.width="100%";
    const base=f.name.includes(".")?f.name.slice(0,f.name.lastIndexOf(".")):f.name,out=base+" 🎵❌.mp4";
    document.getElementById("vv-video").src=url;
    const dl=document.getElementById("vv-dl");dl.href=url;dl.download=out;dl.innerText="⬇️ تحميل ("+out+")";
    pr.style.display="none";rs.style.display="block";
  }catch(e){clearInterval(iv);pr.style.display="none";alert("⚠️ "+e.message);}
  btn.disabled=false;
};
window.addEventListener("load",()=>setTimeout(build,1100));
})();
