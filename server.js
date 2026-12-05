// ================== server.js ==================
const express = require('express');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const app = express();
const PORT = 3000;

const DB_FILE = path.join(__dirname, 'messages.json');
const DEV_PASSWORD = 'braa2027';
const CREDIT = '𝖇𝖗𝖆𝖆';

// ========== قاعدة بيانات ==========
function loadDB() {
  try { if (fs.existsSync(DB_FILE)) return JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); }
  catch (e) {}
  return { messages: {} };
}
function saveDB(db) {
  try { fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2)); }
  catch (e) { console.error('فشل حفظ DB:', e.message); }
}
let db = loadDB();

function genCode(len) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = ''; const bytes = crypto.randomBytes(len);
  for (let i = 0; i < len; i++) out += chars[bytes[i] % chars.length];
  return out;
}

// ========== البحث عن الملفات ==========
function findFile(keywords, extensions) {
  const files = fs.readdirSync(__dirname);
  for (const file of files) {
    const lower = file.toLowerCase();
    if (keywords.some(k => lower.includes(k)) && extensions.some(e => lower.endsWith(e))) return file;
  }
  return null;
}
const imageFile = findFile(['197b8ab8','friends','photo'], ['.jpg','.jpeg','.png','.webp'])
               || findFile(['197b8ab8'], ['.jpg','.jpeg','.png']);
const musicFile = fs.readdirSync(__dirname).find(f => f.toLowerCase().includes('4_5999088548140029933') || (f.endsWith('.mp3') && !f.toLowerCase().includes('48b68bfa'))) || null;
const wrongSoundFile = fs.readdirSync(__dirname).find(f => f.toLowerCase().includes('48b68bfa')) || null;

console.log('\n🔍 الملفات:');
console.log('   📸 الصورة:', imageFile || '❌');
console.log('   🎵 الموسيقى:', musicFile || '❌');
console.log('   ❌ صوت الخطأ:', wrongSoundFile || '❌');
console.log('   📨 الرسائل:', Object.keys(db.messages).length);

// ========== تقديم الملفات ==========
app.get('/image', (req, res) => {
  if (!imageFile) return res.status(404).send('مش موجودة');
  res.sendFile(path.join(__dirname, imageFile));
});
app.get('/music', (req, res) => {
  if (!musicFile) return res.status(404).send('مش موجودة');
  res.sendFile(path.join(__dirname, musicFile));
});
app.get('/wrong-sound', (req, res) => {
  if (!wrongSoundFile) return res.status(404).send('مش موجود');
  res.sendFile(path.join(__dirname, wrongSoundFile));
});

app.use(express.json());

// ========== شريط السوشيال (مشترك) ==========
const socialBar = `
<div style="display:flex;justify-content:center;gap:12px;margin-top:20px;flex-wrap:wrap">
  <a href="https://wa.me/201025322981" target="_blank" style="text-decoration:none;font-size:26px;background:#25D366;width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,.2)">💬</a>
  <a href="https://t.me/HasheeshatAlKaref" target="_blank" style="text-decoration:none;font-size:26px;background:#0088cc;width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,.2)">✈️</a>
  <a href="https://www.tiktok.com/@soldierbraa" target="_blank" style="text-decoration:none;font-size:26px;background:#000;width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,.2);color:#fff">🎵</a>
</div>
<div style="text-align:center;margin-top:15px;font-size:16px;color:#c2185b;font-weight:900;letter-spacing:2px">${CREDIT}</div>
`;

// ========== الصفحة الرئيسية ==========
const mainPage = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Happy 2027</title>
<style>
  *{margin:0;padding:0;box-sizing:border-box;font-family:'Segoe UI',Tahoma,sans-serif}
  body{min-height:100vh;background:linear-gradient(135deg,#ffd6e8,#ff9fcb,#ffb8dc);
    display:flex;flex-direction:column;align-items:center;justify-content:center;
    padding:20px;overflow-x:hidden}
  .container{max-width:700px;width:100%;background:rgba(255,255,255,.92);
    border-radius:25px;padding:30px 25px;box-shadow:0 20px 50px rgba(200,60,120,.4);
    text-align:center;animation:pop .8s ease}
  @keyframes pop{from{transform:scale(.9);opacity:0}to{transform:scale(1);opacity:1}}
  .main-img{width:100%;max-height:280px;object-fit:cover;border-radius:20px;
    border:5px solid #fff;box-shadow:0 10px 30px rgba(200,60,120,.3);
    margin-bottom:25px;display:block}
  h1{color:#c2185b;font-size:clamp(22px,5vw,34px);margin-bottom:10px;text-shadow:0 0 15px #ff8fc0}
  .sub{color:#d81b60;font-size:15px;margin-bottom:25px}
  .btn{display:block;width:100%;padding:18px;border:none;border-radius:18px;
    background:linear-gradient(135deg,#ff5fa2,#c2185b);color:#fff;font-size:18px;
    font-weight:900;cursor:pointer;transition:transform .2s;margin-bottom:15px;
    box-shadow:0 8px 20px rgba(200,60,120,.4);text-decoration:none;text-align:center}
  .btn:hover{transform:scale(1.03)}
  .btn.secondary{background:linear-gradient(135deg,#ff8fc0,#ff5fa2)}
  .credit{margin-top:20px;font-size:15px;color:#c2185b;font-weight:900;
    padding:12px;background:rgba(255,255,255,.7);border-radius:15px;
    border:2px dashed #ff5fa2;letter-spacing:1px}
</style>
</head>
<body>
<div class="container">
  <img src="/image" alt="أصدقاء" class="main-img" onerror="this.style.display='none'">
  <h1>💖 Happy 2027 💖</h1>
  <p class="sub">اختار حاجة من دول 👇</p>
  <a href="/create" class="btn">✍️ اكتب رسالة وابعتها لحد</a>
  <a href="/view" class="btn secondary">📩 عندي لينك رسالة</a>
  ${socialBar}
</div>
</body>
</html>`;

app.get('/', (req, res) => res.send(mainPage));

// ========== صفحة إنشاء رسالة ==========
const createPage = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>اكتب رسالتك</title>
<style>
  *{margin:0;padding:0;box-sizing:border-box;font-family:'Segoe UI',Tahoma,sans-serif}
  body{min-height:100vh;background:linear-gradient(135deg,#ffd6e8,#ff9fcb,#ffb8dc);
    display:flex;align-items:center;justify-content:center;padding:20px}
  .container{max-width:700px;width:100%;background:rgba(255,255,255,.95);
    border-radius:25px;padding:30px 25px;box-shadow:0 20px 50px rgba(200,60,120,.4)}
  h1{color:#c2185b;font-size:24px;margin-bottom:8px;text-align:center}
  .sub{color:#d81b60;font-size:14px;margin-bottom:20px;text-align:center}
  label{display:block;color:#c2185b;font-weight:bold;font-size:15px;margin-bottom:8px}
  input,textarea{width:100%;padding:14px;border-radius:14px;border:3px solid #ff8fc0;
    outline:none;font-size:16px;background:#fff7fb;color:#7a1f4a;margin-bottom:18px;font-family:inherit}
  input:focus,textarea:focus{border-color:#c2185b;box-shadow:0 0 15px #ff8fc0}
  textarea{min-height:150px;resize:vertical;line-height:1.7}
  .btn{width:100%;padding:16px;border:none;border-radius:14px;
    background:linear-gradient(135deg,#ff5fa2,#c2185b);color:#fff;font-size:18px;
    font-weight:900;cursor:pointer;transition:transform .2s;box-shadow:0 8px 20px rgba(200,60,120,.4)}
  .btn:hover{transform:scale(1.03)}
  .btn:disabled{opacity:.6;cursor:not-allowed}
  .error{color:#e91e63;font-size:14px;margin-top:10px;font-weight:bold;text-align:center}
  .result{margin-top:20px;padding:20px;background:#fff0f6;border-radius:15px;
    border:2px dashed #ff5fa2;display:none}
  .result.show{display:block}
  .result h3{color:#c2185b;margin-bottom:15px;text-align:center}
  .link-box{background:#fff;padding:12px;border-radius:10px;word-break:break-all;
    font-size:13px;color:#7a1f4a;margin-bottom:10px;border:2px solid #ff8fc0;font-family:monospace}
  .pass-box{background:#fff;padding:15px;border-radius:10px;text-align:center;
    font-size:22px;font-weight:900;color:#c2185b;letter-spacing:2px;
    margin-bottom:15px;border:2px solid #ff8fc0}
  .copy-btn{padding:10px 20px;border:none;border-radius:10px;background:#c2185b;
    color:#fff;font-weight:bold;cursor:pointer;margin:5px;font-size:14px}
  .copy-btn:hover{background:#a01548}
  .back{display:block;text-align:center;margin-top:15px;color:#c2185b;text-decoration:none;font-weight:bold}
  .hint{font-size:12px;color:#d81b60;margin-top:-12px;margin-bottom:15px}
</style>
</head>
<body>
<div class="container">
  <h1>✍️ اكتب رسالتك</h1>
  <p class="sub">هتاخد لينك + الباسورد اللي إنت هتختاره</p>
  <div id="formArea">
    <label>اسمك:</label>
    <input type="text" id="sender" placeholder="مثال: براء" maxlength="30">
    <label>اسم الشخص اللي هتبعتله:</label>
    <input type="text" id="receiver" placeholder="مثال: روني" maxlength="30">
    <label>الرسالة:</label>
    <textarea id="msg" placeholder="اكتب رسالتك من القلب..."></textarea>
    <label>اختار الباسورد:</label>
    <input type="text" id="password" placeholder="مثال: RONY2027" maxlength="20">
    <p class="hint">⚠️ الباسورد ده هتبعته للشخص اللي عايزه يقرأ الرسالة</p>
    <button class="btn" id="submitBtn" onclick="submitMessage()">🔒 إنشاء اللينك</button>
    <div class="error" id="err"></div>
  </div>
  <div class="result" id="result">
    <h3>✅ تم إنشاء رسالتك!</h3>
    <p style="color:#7a1f4a;margin-bottom:8px;font-weight:bold">🔗 اللينك:</p>
    <div class="link-box" id="linkOut"></div>
    <button class="copy-btn" onclick="copyLink()">📋 انسخ اللينك</button>
    <p style="color:#7a1f4a;margin:15px 0 8px;font-weight:bold">🔑 الباسورد:</p>
    <div class="pass-box" id="passOut"></div>
    <button class="copy-btn" onclick="copyPass()">📋 انسخ الباسورد</button>
    <p style="color:#d81b60;font-size:13px;margin-top:15px;line-height:1.8">ابعت اللينك والباسورد للشخص اللي عايزه.<br>مش هيظهروا تاني — احفظهم!</p>
  </div>
  <a href="/" class="back">← رجوع للرئيسية</a>
  ${socialBar}
</div>
<script>
  var currentLink = ''; var currentPass = '';
  async function submitMessage(){
    var sender = document.getElementById('sender').value.trim();
    var receiver = document.getElementById('receiver').value.trim();
    var msg = document.getElementById('msg').value.trim();
    var password = document.getElementById('password').value.trim();
    var err = document.getElementById('err'); var btn = document.getElementById('submitBtn');
    if(!sender || !receiver || !msg || !password){ err.textContent = '❌ املأ كل الحقول'; return; }
    if(msg.length < 10){ err.textContent = '❌ الرسالة قصيرة جداً'; return; }
    if(password.length < 4){ err.textContent = '❌ الباسورد قصير جداً'; return; }
    btn.disabled = true; btn.textContent = '⏳ جاري الإنشاء...'; err.textContent = '';
    try {
      var r = await fetch('/api/create', {method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({sender:sender, receiver:receiver, msg:msg, password:password})});
      var d = await r.json();
      if(d.ok){
        currentLink = d.link; currentPass = d.password;
        document.getElementById('linkOut').textContent = d.link;
        document.getElementById('passOut').textContent = d.password;
        document.getElementById('formArea').style.display = 'none';
        document.getElementById('result').classList.add('show');
      } else {
        err.textContent = '❌ ' + (d.error || 'فشل');
        btn.disabled = false; btn.textContent = '🔒 إنشاء اللينك';
      }
    } catch(e) { err.textContent = '❌ فشل الاتصال'; btn.disabled = false; btn.textContent = '🔒 إنشاء اللينك'; }
  }
  function copyLink(){ navigator.clipboard.writeText(currentLink); alert('✅ اتنسخ'); }
  function copyPass(){ navigator.clipboard.writeText(currentPass); alert('✅ اتنسخ'); }
</script>
</body>
</html>`;

app.get('/create', (req, res) => res.send(createPage));

// ========== API إنشاء ==========
app.post('/api/create', (req, res) => {
  const { sender, receiver, msg, password } = req.body || {};
  if (!sender || !receiver || !msg || !password) return res.json({ ok: false, error: 'بيانات ناقصة' });
  if (msg.length < 10) return res.json({ ok: false, error: 'الرسالة قصيرة' });
  if (msg.length > 5000) return res.json({ ok: false, error: 'الرسالة طويلة' });
  if (password.length < 4 || password.length > 20) return res.json({ ok: false, error: 'الباسورد 4-20 حرف' });
  const code = genCode(8);
  db.messages[code] = { sender: sender.slice(0,30), receiver: receiver.slice(0,30),
    msg: msg.slice(0,5000), password: password, created: Date.now() };
  saveDB(db);
  const host = req.headers.host;
  const proto = req.headers['x-forwarded-proto'] || 'http';
  res.json({ ok: true, link: proto + '://' + host + '/m/' + code, password: password });
});

// ========== صفحة "عندي لينك" ==========
const viewPage = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>عندي رسالة</title>
<style>
  *{margin:0;padding:0;box-sizing:border-box;font-family:'Segoe UI',Tahoma,sans-serif}
  body{min-height:100vh;background:linear-gradient(135deg,#ffd6e8,#ff9fcb,#ffb8dc);
    display:flex;align-items:center;justify-content:center;padding:20px}
  .container{max-width:500px;width:100%;background:rgba(255,255,255,.95);
    border-radius:25px;padding:35px 25px;box-shadow:0 20px 50px rgba(200,60,120,.4);text-align:center}
  h1{color:#c2185b;font-size:24px;margin-bottom:10px}
  .sub{color:#d81b60;font-size:14px;margin-bottom:25px}
  .link-input{width:100%;padding:14px;border-radius:14px;border:3px solid #ff8fc0;
    outline:none;font-size:14px;text-align:center;background:#fff7fb;color:#7a1f4a;
    margin-bottom:18px;font-family:monospace}
  .link-input:focus{border-color:#c2185b;box-shadow:0 0 15px #ff8fc0}
  .btn{width:100%;padding:16px;border:none;border-radius:14px;
    background:linear-gradient(135deg,#ff5fa2,#c2185b);color:#fff;font-size:18px;
    font-weight:900;cursor:pointer;transition:transform .2s;box-shadow:0 8px 20px rgba(200,60,120,.4)}
  .btn:hover{transform:scale(1.03)}
  .error{color:#e91e63;font-size:14px;margin-top:12px;font-weight:bold;min-height:20px}
  .back{display:block;text-align:center;margin-top:20px;color:#c2185b;text-decoration:none;font-weight:bold}
</style>
</head>
<body>
<div class="container">
  <h1>📩 عندك لينك رسالة؟</h1>
  <p class="sub">الصق اللينك اللي وصلك</p>
  <input type="text" class="link-input" id="link" placeholder="https://.../m/XXXXXXXX">
  <button class="btn" onclick="goToLink()">➡️ افتح الرسالة</button>
  <div class="error" id="err"></div>
  ${socialBar}
  <a href="/" class="back">← رجوع للرئيسية</a>
</div>
<script>
  function goToLink(){
    var raw = document.getElementById('link').value.trim();
    var err = document.getElementById('err');
    if(!raw){ err.textContent = '❌ الصق اللينك'; return; }
    var m = raw.match(/\\/m\\/([A-Z0-9]+)/i);
    if(m){ window.location.href = '/m/' + m[1].toUpperCase(); }
    else if(/^[A-Z0-9]{8}$/i.test(raw)){ window.location.href = '/m/' + raw.toUpperCase(); }
    else { err.textContent = '❌ اللينك مش صحيح'; }
  }
</script>
</body>
</html>`;

app.get('/view', (req, res) => res.send(viewPage));

// ========== صفحة الباسورد ==========
const showPage = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>رسالة محمية</title>
<style>
  *{margin:0;padding:0;box-sizing:border-box;font-family:'Segoe UI',Tahoma,sans-serif}
  body{min-height:100vh;background:linear-gradient(135deg,#ffe0ec,#ff9fcb,#ffb8dc);
    display:flex;align-items:center;justify-content:center;padding:20px}
  .container{max-width:500px;width:100%;background:rgba(255,255,255,.95);
    border-radius:25px;padding:35px 25px;box-shadow:0 20px 50px rgba(200,60,120,.4);
    text-align:center}
  h1{color:#c2185b;font-size:24px;margin-bottom:10px}
  .sub{color:#d81b60;font-size:14px;margin-bottom:25px}
  input{width:100%;padding:16px;border-radius:14px;border:3px solid #ff8fc0;
    outline:none;font-size:20px;text-align:center;background:#fff7fb;color:#c2185b;
    margin-bottom:18px;font-weight:bold;letter-spacing:3px}
  input:focus{border-color:#c2185b;box-shadow:0 0 15px #ff8fc0}
  .btn{width:100%;padding:16px;border:none;border-radius:14px;
    background:linear-gradient(135deg,#ff5fa2,#c2185b);color:#fff;font-size:18px;
    font-weight:900;cursor:pointer;transition:transform .2s;box-shadow:0 8px 20px rgba(200,60,120,.4)}
  .btn:hover{transform:scale(1.03)}
  .error{color:#e91e63;font-size:14px;margin-top:12px;font-weight:bold;min-height:20px}
  .back{display:block;text-align:center;margin-top:20px;color:#c2185b;text-decoration:none;font-weight:bold}
  audio{display:none}
</style>
</head>
<body>
<div class="container">
  <h1>🔒 رسالة محمية</h1>
  <p class="sub">اكتب الباسورد اللي وصلك</p>
  <input type="text" id="pass" placeholder="الباسورد" maxlength="20" autocomplete="off">
  <button class="btn" onclick="checkPass()">🔓 افتح الرسالة</button>
  <div class="error" id="err"></div>
  ${socialBar}
  <a href="/" class="back">← رجوع للرئيسية</a>
</div>
<audio id="wrongSound" preload="auto"><source src="/wrong-sound" type="audio/mpeg"></audio>
<script>
  var CODE = '__CODE__';
  var wrongPlayed = false;
  async function checkPass(){
    var pass = document.getElementById('pass').value.trim();
    var err = document.getElementById('err');
    if(!pass){ err.textContent = '❌ اكتب الباسورد'; return; }
    var r = await fetch('/api/check-pass', {method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({code: CODE, password: pass})});
    var d = await r.json();
    if(d.ok){
      window.location.href = '/gift/' + CODE;
    } else {
      err.textContent = '❌ الباسورد غلط';
      document.getElementById('pass').value = '';
      if(!wrongPlayed){
        var s = document.getElementById('wrongSound');
        s.volume = 0.9;
        s.play().catch(function(){});
        wrongPlayed = true;
        setTimeout(function(){wrongPlayed = false;}, 3000);
      }
    }
  }
  document.getElementById('pass').addEventListener('keypress',function(e){ if(e.key==='Enter') checkPass(); });
</script>
</body>
</html>`;

// ========== صفحة الهدية (بعد الباسورد الصح) ==========
const giftPage = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>هديتك 💖</title>
<style>
  *{margin:0;padding:0;box-sizing:border-box;font-family:'Segoe UI',Tahoma,sans-serif}
  body{min-height:100vh;overflow-x:hidden;position:relative;
    background:linear-gradient(135deg,#ffe0ec 0%,#ff9fcb 50%,#ffb8dc 100%);
    display:flex;align-items:center;justify-content:center;flex-direction:column;padding:20px}
  .petal{position:fixed;top:-60px;z-index:1;animation:fall linear infinite;pointer-events:none;user-select:none}
  @keyframes fall{0%{transform:translateY(-60px) rotate(0);opacity:1}100%{transform:translateY(110vh) rotate(360deg);opacity:.9}}
  #giftScreen{position:fixed;inset:0;z-index:100;display:flex;flex-direction:column;
    align-items:center;justify-content:center;background:linear-gradient(135deg,#ffd6e8,#ff9fcb,#ffb8dc);transition:opacity .8s}
  #giftScreen.hide{opacity:0;pointer-events:none}
  .gift-box{font-size:140px;cursor:pointer;animation:giftBounce 1.2s ease-in-out infinite;
    filter:drop-shadow(0 15px 30px rgba(200,60,120,.5));transition:transform .3s}
  .gift-box:hover{transform:scale(1.15) rotate(-5deg)}
  @keyframes giftBounce{0%,100%{transform:translateY(0) rotate(0)}25%{transform:translateY(-20px) rotate(-5deg)}75%{transform:translateY(-10px) rotate(5deg)}}
  .gift-text{color:#c2185b;font-size:clamp(22px,6vw,36px);font-weight:900;margin-top:30px;
    text-align:center;text-shadow:0 0 20px #ff8fc0,2px 2px 0 #fff;animation:glow 1.5s ease-in-out infinite alternate}
  @keyframes glow{from{text-shadow:0 0 15px #ff5fa2,2px 2px 0 #fff}to{text-shadow:0 0 35px #ff2e7e,2px 2px 0 #fff}}
  .tap-hint{color:#d81b60;font-size:16px;margin-top:15px;animation:blink 1.5s infinite}
  @keyframes blink{0%,100%{opacity:1}50%{opacity:.4}}
  #explosion{position:fixed;inset:0;z-index:150;pointer-events:none;display:none}
  #explosion.active{display:block}
  .spark{position:absolute;width:20px;height:20px;border-radius:50%;animation:explode 1.5s ease-out forwards}
  @keyframes explode{0%{transform:translate(0,0) scale(1);opacity:1}100%{transform:translate(var(--tx),var(--ty)) scale(0);opacity:0}}
  #messageScreen{position:relative;z-index:10;max-width:800px;width:100%;
    background:rgba(255,255,255,.95);border-radius:30px;padding:45px 35px;
    box-shadow:0 25px 60px rgba(200,60,120,.45);border:4px solid #ffd6e8;
    display:none;animation:cardIn 1s ease}
  #messageScreen.show{display:block}
  @keyframes cardIn{from{transform:scale(.7);opacity:0}to{transform:scale(1);opacity:1}}
  .year-badge{font-size:clamp(40px,10vw,80px);font-weight:900;color:#fff;text-align:center;
    margin-bottom:15px;text-shadow:0 0 30px #ff2e7e,0 0 60px #ff5fa2,4px 4px 0 #c2185b;
    letter-spacing:3px;animation:glow 2s ease-in-out infinite alternate}
  .title{font-size:clamp(22px,5vw,34px);font-weight:900;color:#c2185b;text-align:center;
    margin-bottom:25px;text-shadow:0 0 15px #ff8fc0;font-family:'Amiri',serif}
  .message-text{font-size:clamp(17px,3.5vw,22px);line-height:2.4;color:#7a1f4a;
    text-align:center;font-weight:700;min-height:100px;
    font-family:'Amiri','Scheherazade New','Aref Ruqaa',serif;
    background:linear-gradient(135deg,#fff0f6,#ffe0ec);padding:25px 20px;
    border-radius:20px;border:2px dashed #ff8fc0;box-shadow:inset 0 0 20px rgba(255,143,192,.2)}
  .message-text .word{display:inline-block;opacity:0;animation:wordIn .5s ease forwards;text-shadow:0 1px 2px rgba(200,60,120,.15)}
  @keyframes wordIn{from{opacity:0;transform:translateY(15px) scale(.9)}to{opacity:1;transform:translateY(0) scale(1)}}
  .signature{margin-top:35px;text-align:center;font-size:clamp(18px,4vw,24px);
    font-weight:900;color:#d81b60;line-height:1.8;opacity:0;animation:wordIn 1s ease .5s forwards;font-family:'Amiri',serif}
  .signature .name{display:block;font-size:1.4em;color:#c2185b;text-shadow:0 0 20px #ff8fc0;
    letter-spacing:2px;font-family:'Aref Ruqaa','Amiri',serif}
  .heart-big{font-size:60px;text-align:center;margin-top:20px;animation:beat 1s infinite;display:block}
  @keyframes beat{0%,100%{transform:scale(1)}50%{transform:scale(1.3)}}
  .music-btn{position:fixed;bottom:20px;left:20px;z-index:200;background:rgba(255,255,255,.95);
    border:4px solid #c2185b;border-radius:50%;width:65px;height:65px;font-size:28px;cursor:pointer;
    box-shadow:0 8px 20px rgba(200,60,120,.5);transition:transform .2s;animation:pulseBtn 2s infinite}
  @keyframes pulseBtn{0%,100%{box-shadow:0 8px 20px rgba(200,60,120,.5)}50%{box-shadow:0 8px 35px rgba(255,46,126,.9)}}
  .music-btn:hover{transform:scale(1.15)}
</style>
</head>
<body>
<div id="giftScreen">
  <div class="gift-box" onclick="openGift()">🎁</div>
  <div class="gift-text">دوس على هديتك</div>
  <div class="tap-hint">👆 اضغط على العلبة</div>
</div>
<div id="explosion"></div>
<div id="messageScreen">
  <div class="year-badge">2027</div>
  <div class="title">💖 إلى __RECEIVER__ 💖</div>
  <div class="message-text" id="msgText"></div>
  <div class="signature">من<span class="name">__SENDER__ ❤️</span></div>
  <span class="heart-big">💖</span>
</div>
<button class="music-btn" id="musicBtn" onclick="toggleMusic()">🎵</button>
<audio id="bgMusic" loop preload="auto"><source src="/music" type="audio/mpeg"></audio>
<script>
  var MSG = __MESSAGE__;
  var petals=['🌹','🌸','🌺','💐','🌷','💖','🌼','🌻','🌿','💕'];
  function spawnPetals(n){
    for(var i=0;i<n;i++){
      var p=document.createElement('div');p.className='petal';
      p.textContent=petals[Math.floor(Math.random()*petals.length)];
      p.style.left=Math.random()*100+'vw';
      p.style.animationDuration=(4+Math.random()*7)+'s';
      p.style.animationDelay=(Math.random()*5)+'s';
      p.style.fontSize=(16+Math.random()*30)+'px';
      document.body.appendChild(p);
    }
  }
  spawnPetals(40); setInterval(function(){spawnPetals(15);},7000);
  var music=document.getElementById('bgMusic');
  var btn=document.getElementById('musicBtn');
  var playing=false;
  function playMusic(){ music.volume=0.8; music.play().then(function(){playing=true;btn.textContent='🎵';}).catch(function(){}); }
  function toggleMusic(){ if(playing){music.pause();btn.textContent='🔇';playing=false;} else{playMusic();} }
  function playBoom(){
    try {
      var ctx = new (window.AudioContext || window.webkitAudioContext)();
      var duration = 2.5; var bufferSize = ctx.sampleRate * duration;
      var buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      var data = buffer.getChannelData(0);
      for(var i=0;i<bufferSize;i++){ var t=i/bufferSize; var env=Math.exp(-t*4); data[i]=(Math.random()*2-1)*env*0.8; }
      var src=ctx.createBufferSource(); src.buffer=buffer;
      var gain=ctx.createGain(); gain.gain.value=1.0;
      var filter=ctx.createBiquadFilter(); filter.type='lowpass'; filter.frequency.value=800;
      src.connect(filter); filter.connect(gain); gain.connect(ctx.destination); src.start();
    } catch(e) {}
  }
  function openGift(){
    document.getElementById('giftScreen').classList.add('hide');
    playBoom(); playMusic(); triggerExplosion();
    setTimeout(function(){ document.getElementById('messageScreen').classList.add('show'); typeMessage(); },1000);
  }
  function triggerExplosion(){
    var exp=document.getElementById('explosion'); exp.classList.add('active');
    var colors=['#ff2e7e','#ff5fa2','#ff8fc0','#c2185b','#ffd6e8','#fff','#ffb6d5','#ffe600','#ff4500','#ff8c00'];
    var cx=window.innerWidth/2; var cy=window.innerHeight/2;
    for(var i=0;i<120;i++){
      var spark=document.createElement('div'); spark.className='spark';
      var angle=(Math.PI*2*i)/120; var distance=250+Math.random()*400;
      spark.style.setProperty('--tx',(Math.cos(angle)*distance)+'px');
      spark.style.setProperty('--ty',(Math.sin(angle)*distance)+'px');
      spark.style.left=cx+'px'; spark.style.top=cy+'px';
      spark.style.background=colors[Math.floor(Math.random()*colors.length)];
      spark.style.width=(12+Math.random()*25)+'px'; spark.style.height=spark.style.width;
      spark.style.boxShadow='0 0 25px currentColor'; exp.appendChild(spark);
      (function(s){setTimeout(function(){s.remove();},1800);})(spark);
    }
    for(var j=0;j<40;j++){
      var petal=document.createElement('div');
      petal.textContent=petals[Math.floor(Math.random()*petals.length)];
      petal.style.position='absolute'; petal.style.left=cx+'px'; petal.style.top=cy+'px';
      petal.style.fontSize=(25+Math.random()*35)+'px'; petal.style.zIndex='160';
      petal.style.transition='transform 1.8s ease-out, opacity 1.8s'; exp.appendChild(petal);
      (function(pt){
        var a=Math.random()*Math.PI*2; var d=180+Math.random()*400;
        setTimeout(function(){ pt.style.transform='translate('+(Math.cos(a)*d)+'px, '+(Math.sin(a)*d)+'px) rotate('+(Math.random()*720)+'deg)'; pt.style.opacity='0'; },10);
        setTimeout(function(){pt.remove();},1900);
      })(petal);
    }
    setTimeout(function(){ exp.classList.remove('active'); exp.innerHTML=''; },2200);
  }
  function typeMessage(){
    var el=document.getElementById('msgText'); var words=MSG.split(' '); el.innerHTML='';
    words.forEach(function(word,i){
      var span=document.createElement('span'); span.className='word';
      span.textContent=word+' '; span.style.animationDelay=(i*0.08)+'s'; el.appendChild(span);
    });
  }
</script>
</body>
</html>`;

// ========== مسارات العرض ==========
app.get('/m/:code', (req, res) => {
  const code = req.params.code.toUpperCase();
  const m = db.messages[code];
  if (!m) return res.status(404).send('الرسالة مش موجودة');
  res.send(showPage.replace('__CODE__', code));
});

app.get('/gift/:code', (req, res) => {
  const code = req.params.code.toUpperCase();
  const m = db.messages[code];
  if (!m) return res.status(404).send('الرسالة مش موجودة');
  let html = giftPage
    .replace('__RECEIVER__', m.receiver)
    .replace('__SENDER__', m.sender)
    .replace('__MESSAGE__', JSON.stringify(m.msg));
  res.send(html);
});

// ========== API تحقق ==========
app.post('/api/check-pass', (req, res) => {
  const { code, password } = req.body || {};
  if (!code || !password) return res.json({ ok: false });
  const m = db.messages[code.toUpperCase()];
  if (!m) return res.json({ ok: false });
  if (m.password === password) {
    return res.json({ ok: true, data: { sender: m.sender, receiver: m.receiver, msg: m.msg } });
  }
  res.json({ ok: false });
});

// ========== إعدادات المطور ==========
app.get('/dev', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>إعدادات المطور</title>
<style>
  *{margin:0;padding:0;box-sizing:border-box;font-family:'Segoe UI',Tahoma,sans-serif}
  body{min-height:100vh;background:linear-gradient(135deg,#ffd6e8,#ff9fcb,#ffb8dc);
    display:flex;align-items:center;justify-content:center;padding:20px}
  .container{max-width:500px;width:100%;background:rgba(255,255,255,.95);
    border-radius:25px;padding:35px 25px;box-shadow:0 20px 50px rgba(200,60,120,.4);text-align:center}
  h1{color:#c2185b;font-size:24px;margin-bottom:20px}
  input{width:100%;padding:16px;border-radius:14px;border:3px solid #ff8fc0;outline:none;
    font-size:18px;text-align:center;background:#fff7fb;color:#c2185b;margin-bottom:18px;font-weight:bold}
  input:focus{border-color:#c2185b;box-shadow:0 0 15px #ff8fc0}
  .btn{width:100%;padding:16px;border:none;border-radius:14px;
    background:linear-gradient(135deg,#ff5fa2,#c2185b);color:#fff;font-size:18px;
    font-weight:900;cursor:pointer;box-shadow:0 8px 20px rgba(200,60,120,.4)}
  .error{color:#e91e63;font-size:14px;margin-top:12px;font-weight:bold;min-height:20px}
  .panel{margin-top:20px;padding:20px;background:#fff0f6;border-radius:15px;border:2px dashed #ff5fa2;display:none;text-align:right}
  .panel.show{display:block}
  .panel h3{color:#c2185b;margin-bottom:15px;text-align:center}
  .stat{background:#fff;padding:12px;border-radius:10px;margin-bottom:10px;font-weight:bold;color:#7a1f4a}
</style></head>
<body>
<div class="container">
  <h1>⚙️ إعدادات المطور</h1>
  <div id="gateArea">
    <input type="password" id="devPass" placeholder="كلمة سر المطور">
    <button class="btn" onclick="checkDev()">🔓 دخول</button>
    <div class="error" id="err"></div>
  </div>
  <div class="panel" id="panel">
    <h3>✅ مرحباً يا مطور</h3>
    <div class="stat">📨 إجمالي الرسائل: <span id="totalMsgs">0</span></div>
    <div class="stat">🎵 الموسيقى: <span id="musicStatus">...</span></div>
    <div class="stat">📸 الصورة: <span id="imgStatus">...</span></div>
    <div class="stat">❌ صوت الخطأ: <span id="wrongStatus">...</span></div>
    <p style="color:#d81b60;font-size:13px;margin-top:15px;text-align:center">لتعديل الموقع، عدّل server.js وارفعه على GitHub</p>
  </div>
</div>
<script>
  async function checkDev(){
    var pass = document.getElementById('devPass').value.trim();
    var err = document.getElementById('err');
    if(pass !== '${DEV_PASSWORD}'){ err.textContent = '❌ كلمة السر غلط'; return; }
    var r = await fetch('/api/dev-stats');
    var d = await r.json();
    document.getElementById('gateArea').style.display = 'none';
    document.getElementById('panel').classList.add('show');
    document.getElementById('totalMsgs').textContent = d.total;
    document.getElementById('musicStatus').textContent = d.music ? '✅ موجود' : '❌ ناقص';
    document.getElementById('imgStatus').textContent = d.image ? '✅ موجود' : '❌ ناقص';
    document.getElementById('wrongStatus').textContent = d.wrongSound ? '✅ موجود' : '❌ ناقص';
  }
</script>
</body></html>`);
});

app.get('/api/dev-stats', (req, res) => {
  res.json({
    total: Object.keys(db.messages).length,
    music: !!musicFile,
    image: !!imageFile,
    wrongSound: !!wrongSoundFile
  });
});

// ========== تشغيل ==========
app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n✅ السيرفر شغال: http://localhost:${PORT}`);
  console.log(`📨 الرسائل: ${Object.keys(db.messages).length}`);
  console.log(`⚙️ إعدادات المطور: /dev (كلمة السر: ${DEV_PASSWORD})`);
});
