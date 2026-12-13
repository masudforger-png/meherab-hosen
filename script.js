document.documentElement.classList.add('js');
// ===== Theme toggle (remembered) =====
const root = document.documentElement;
const themeBtn = document.getElementById('themeBtn');
function setTheme(t){
  root.dataset.theme = t;
  themeBtn.textContent = t === 'dark' ? '☀️' : '🌙';
  try{ localStorage.setItem('theme', t); }catch(e){}
}
let saved = 'dark';
try{ saved = localStorage.getItem('theme') || 'dark'; }catch(e){}
setTheme(saved);
themeBtn.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

// ===== Mobile menu =====
const menu = document.getElementById('menu');
const menuBtn = document.getElementById('menuBtn');
menuBtn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false);
}));

// ===== Active link on scroll =====
const links = [...menu.querySelectorAll('a')];
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

// ===== Glowing particles =====
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let W, H, pts = [];
function resize(){
  W = canvas.width = innerWidth; H = canvas.height = innerHeight;
  pts = Array.from({length: Math.min(70, Math.floor(W / 18))}, () => ({
    x: Math.random() * W, y: Math.random() * H,
    r: Math.random() * 1.8 + .6,
    vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
    c: Math.random() > .5 ? '145,94,255' : '0,212,255'
  }));
}
function draw(){
  ctx.clearRect(0, 0, W, H);
  pts.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > W) p.vx *= -1;
    if (p.y < 0 || p.y > H) p.vy *= -1;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7);
    ctx.fillStyle = `rgba(${p.c},.85)`; ctx.shadowColor = `rgb(${p.c})`; ctx.shadowBlur = 10;
    ctx.fill();
  });
  requestAnimationFrame(draw);
}
addEventListener('resize', resize);
resize();
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) draw();

// ===== step 2 =====
const sleep = ms => new Promise(r => setTimeout(r, ms));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
async function typeInto(el, text, speed = 28){
  el.textContent = '';
  if (reduce) { el.textContent = text; return; }
  for (const ch of text) { el.textContent += ch; await sleep(speed); }
}

// Name: chat-style typing
const nameEl = document.getElementById('nameType');
typeInto(nameEl, nameEl.textContent, 90);

// Scan status text
const scanStatus = document.getElementById('scanStatus');
let ok = false;
setInterval(() => {
  ok = !ok;
  scanStatus.textContent = ok ? 'IDENTITY VERIFIED ✓' : 'SCANNING…';
  scanStatus.classList.toggle('ok', ok);
}, 3200);

// Scroll reveal
const rv = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('show'); rv.unobserve(e.target); }
}), { threshold: .15 });
document.querySelectorAll('.reveal').forEach(el => rv.observe(el));

// Skill chips stagger
document.querySelectorAll('.chips').forEach(ul =>
  [...ul.children].forEach((li, i) => li.style.transitionDelay = (i * 0.02) + 's'));

// About: chat typing (starts when visible, runs once)
const chatBody = document.getElementById('chatBody');
const dots = document.getElementById('dots');
const msgs = [...chatBody.querySelectorAll('.msg')];
const texts = msgs.map(m => m.textContent);
async function runChat(){
  for (let i = 0; i < msgs.length; i++) {
    dots.classList.add('on'); await sleep(reduce ? 0 : 700);
    dots.classList.remove('on');
    const m = msgs[i];
    m.style.display = 'block'; m.classList.add('typing');
    await typeInto(m, texts[i], 22);
    m.classList.remove('typing');
  }
}
msgs.forEach(m => m.textContent = '');
const chatIO = new IntersectionObserver(es => {
  if (es[0].isIntersecting) { chatIO.disconnect(); runChat(); }
}, { threshold: .3 });
chatIO.observe(chatBody);

// ===== step 3: AI robot (speaks English) =====
const OWNER_NAME = '[YOUR NAME]'; // <- put your real name here
const spokenName = OWNER_NAME.startsWith('[') ? 'my creator' : OWNER_NAME;
const strip = t => t.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu, '').trim();

// Edit what the robot says here
const lines = n => [
  "Hello! 👋 Welcome to my portfolio. I'm the AI assistant here.",
  `Let me tell you a little about ${n}.`,
  `${n} is a Software Engineer, Web Developer, Data Analyst and AI Engineer.`,
  `With 1 to 2 years of experience, ${n} works across web development, software engineering, data analysis and AI.`,
  "Scroll down to explore the skills and projects. Enjoy!"
];

const bot = document.getElementById('bot');
const bubble = document.getElementById('bubble');
const bubbleText = document.getElementById('bubbleText');
const voiceBtn = document.getElementById('voiceBtn');
const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
let runId = 0, voiceOn = false, muted = false, started = false;

function syncVoiceBtn(){ voiceBtn.textContent = voiceOn ? '🔊' : '🔇'; }

async function typeBubble(text, id){
  bubbleText.textContent = '';
  if (reduce) { bubbleText.textContent = text; return; }
  for (const ch of text) {
    if (id !== runId) return;
    bubbleText.textContent += ch;
    await sleep(32);
  }
}
function speak(text, id){
  if (!voiceOn || !synth) return Promise.resolve();
  return new Promise(res => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US'; u.rate = 1; u.pitch = 1.1;
    const v = synth.getVoices().find(v => v.lang.startsWith('en'));
    if (v) u.voice = v;
    u.onend = u.onerror = res;
    synth.speak(u);
  });
}
async function runRobot(){
  const id = ++runId;
  if (synth) synth.cancel();
  bubble.classList.remove('hide');
  const show = lines(OWNER_NAME);
  const say = lines(spokenName).map(strip);
  for (let i = 0; i < show.length; i++) {
    if (id !== runId) return;
    bot.classList.add('talking');
    await Promise.all([typeBubble(show[i], id), speak(say[i], id)]);
    if (id !== runId) return;
    bot.classList.remove('talking');
    await sleep(reduce ? 0 : 500);
  }
}
function stopRobot(){ runId++; if (synth) synth.cancel(); bot.classList.remove('talking'); }

voiceBtn.addEventListener('click', () => {
  started = true; voiceOn = !voiceOn; muted = !voiceOn; syncVoiceBtn();
  if (voiceOn) runRobot(); else if (synth) synth.cancel();
});
document.getElementById('replayBtn').addEventListener('click', () => { started = true; runRobot(); });
document.getElementById('closeBtn').addEventListener('click', () => { stopRobot(); bubble.classList.add('hide'); });
bot.addEventListener('click', () => { started = true; runRobot(); });
bot.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bot.click(); } });

// Browsers only allow speech after a user action: first tap/click/key turns the voice on
function firstGesture(e){
  if (started || e.target.closest('.robot')) return;
  started = true;
  removeEventListener('pointerdown', firstGesture); removeEventListener('keydown', firstGesture);
  if (!muted && synth) { voiceOn = true; syncVoiceBtn(); runRobot(); }
}
addEventListener('pointerdown', firstGesture);
addEventListener('keydown', firstGesture);

syncVoiceBtn();
setTimeout(runRobot, 1500);   // starts silently with text; voice begins after the first tap
