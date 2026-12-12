/* ===== AI UPDATE: neural bg + sound + robot (English) + scan ===== */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. AI NEURAL BACKGROUND */
  const cv = document.createElement('canvas');
  cv.id = 'aiBg';
  document.body.prepend(cv);
  const g = cv.getContext('2d');
  let W, H, pts = [];
  const mouse = { x: -999, y: -999 };

  function resize() {
    W = cv.width = innerWidth;
    H = cv.height = innerHeight;
    const n = Math.min(110, Math.floor((W * H) / 14000));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .45, vy: (Math.random() - .5) * .45,
      r: Math.random() * 1.6 + .6, c: Math.random() > .75 ? '255,43,214' : '0,240,255'
    }));
  }
  addEventListener('resize', resize);
  addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  resize();

  function draw() {
    g.clearRect(0, 0, W, H);
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      if (!reduce) { p.x += p.vx; p.y += p.vy; }
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.283);
      g.fillStyle = `rgba(${p.c},.85)`; g.shadowColor = `rgb(${p.c})`; g.shadowBlur = 8; g.fill();
      g.shadowBlur = 0;
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 130) {
          g.strokeStyle = `rgba(0,240,255,${(1 - d / 130) * .22})`;
          g.lineWidth = 1; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke();
        }
      }
      const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (dm < 170) {
        g.strokeStyle = `rgba(255,43,214,${(1 - dm / 170) * .5})`;
        g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(mouse.x, mouse.y); g.stroke();
      }
    }
    if (!reduce) requestAnimationFrame(draw);
  }
  draw();

  /* 2. SOUND (default OFF) */
  let soundOn = false, ac, master, hum = [];
  const btn = document.createElement('button');
  btn.className = 'sound-btn';
  btn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i><span>SOUND OFF</span>';
  document.body.appendChild(btn);

  function startAudio() {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    master = ac.createGain(); master.gain.value = 0; master.connect(ac.destination);
    master.gain.linearRampToValueAtTime(.05, ac.currentTime + 1.2);
    hum = [55, 82.5, 110].map((f, i) => {
      const o = ac.createOscillator(); o.type = i ? 'sine' : 'triangle'; o.frequency.value = f;
      o.detune.value = i * 4; o.connect(master); o.start(); return o;
    });
  }
  function stopAudio() {
    if (!master) return;
    master.gain.linearRampToValueAtTime(0, ac.currentTime + .4);
    const h = hum; setTimeout(() => h.forEach(o => o.stop()), 500);
  }
  function blip(freq = 880, dur = .08) {
    if (!soundOn || !ac) return;
    const o = ac.createOscillator(), v = ac.createGain();
    o.type = 'sine'; o.frequency.value = freq;
    v.gain.setValueAtTime(.05, ac.currentTime);
    v.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + dur);
    o.connect(v); v.connect(ac.destination); o.start(); o.stop(ac.currentTime + dur);
  }
  btn.onclick = () => {
    soundOn = !soundOn;
    btn.classList.toggle('on', soundOn);
    btn.innerHTML = soundOn
      ? '<i class="fa-solid fa-volume-high"></i><span>SOUND ON</span>'
      : '<i class="fa-solid fa-volume-xmark"></i><span>SOUND OFF</span>';
    if (soundOn) { startAudio(); blip(1100); } else { stopAudio(); speechSynthesis.cancel(); }
  };

  /* 3. SCAN EFFECT ON PROFILE IMAGE */
  const ring = document.querySelector('.image-ring');
  if (ring) {
    ['tl', 'tr', 'bl', 'br'].forEach(c => {
      const s = document.createElement('span'); s.className = 'scan-corner ' + c; ring.appendChild(s);
    });
    const lb = document.createElement('div'); lb.className = 'scan-label'; ring.appendChild(lb);
    let pct = 0;
    setInterval(() => {
      pct += 3; if (pct > 100) pct = 0;
      lb.textContent = pct < 100 ? `SCANNING... ${pct}%` : 'IDENTITY VERIFIED ✓';
      if (pct === 100) blip(1300, .15);
    }, 100);
  }

  /* 4. ROBOT (English) */
  const lines = [
    "Hi! I'm <b>MF-Bot</b>, the guardian of this portfolio.",
    "This is <b>Meherab Hosen</b>, a software engineer.",
    "He builds modern websites and powerful web solutions.",
    "He also works as a web developer, data analyst and AI engineer.",
    "Scroll down to see his skills, projects and experience.",
    "Want to work together? Use the contact section!"
  ];
  const wrap = document.createElement('div');
  wrap.className = 'robot-wrap';
  wrap.innerHTML = `
    <div class="robot-bubble" id="rBubble"></div>
    <div class="robot" id="robot" title="Click me">
      <span class="robot-min" id="rMin">–</span>
      <svg viewBox="0 0 96 112">
        <line x1="48" y1="4" x2="48" y2="16" stroke="#00f0ff" stroke-width="2"/>
        <circle class="ant" cx="48" cy="5" r="4" fill="#ff2bd6"/>
        <rect x="14" y="16" width="68" height="52" rx="16" fill="#0a1226" stroke="#00f0ff" stroke-width="2"/>
        <rect x="22" y="26" width="52" height="30" rx="10" fill="#02040e" stroke="rgba(0,240,255,.4)"/>
        <g class="blink"><circle cx="37" cy="40" r="7" fill="#00f0ff" opacity=".25"/><circle id="eyeL" cx="37" cy="40" r="4" fill="#00f0ff"/></g>
        <g class="blink"><circle cx="59" cy="40" r="7" fill="#ff2bd6" opacity=".25"/><circle id="eyeR" cx="59" cy="40" r="4" fill="#ff2bd6"/></g>
        <rect class="mouth" x="41" y="48" width="14" height="2.5" rx="1.2" fill="#00f0ff"/>
        <rect x="6" y="30" width="8" height="20" rx="4" fill="#0a1226" stroke="#ff2bd6"/>
        <rect x="82" y="30" width="8" height="20" rx="4" fill="#0a1226" stroke="#ff2bd6"/>
        <rect x="26" y="72" width="44" height="34" rx="12" fill="#0a1226" stroke="#8a5cff" stroke-width="2"/>
        <circle cx="48" cy="89" r="6" fill="none" stroke="#00f0ff" stroke-width="2"/>
        <circle cx="48" cy="89" r="2" fill="#ff2bd6"/>
      </svg>
    </div>`;
  document.body.appendChild(wrap);

  const bubble = wrap.querySelector('#rBubble'), robot = wrap.querySelector('#robot');
  const eL = wrap.querySelector('#eyeL'), eR = wrap.querySelector('#eyeR');
  let idx = 0, typing = null, timer = null, muted = false;

  addEventListener('pointermove', e => {
    const r = robot.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    const a = Math.atan2(dy, dx), m = 2.5;
    eL.style.transform = eR.style.transform = `translate(${Math.cos(a) * m}px,${Math.sin(a) * m}px)`;
  });

  function say(html) {
    clearInterval(typing);
    bubble.classList.remove('hide');
    const plain = html.replace(/<[^>]+>/g, '');
    let i = 0;
    robot.classList.add('talking');
    typing = setInterval(() => {
      i++;
      bubble.textContent = plain.slice(0, i);
      if (i % 3 === 0) blip(600 + Math.random() * 400, .04);
      if (i >= plain.length) {
        clearInterval(typing); bubble.innerHTML = html;
        if (!soundOn) robot.classList.remove('talking');
      }
    }, 35);
    if (soundOn && 'speechSynthesis' in window) {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(plain);
      u.lang = 'en-US'; u.pitch = 1.25; u.rate = 1;
      const v = speechSynthesis.getVoices().find(x => /^en/i.test(x.lang)); if (v) u.voice = v;
      u.onend = () => robot.classList.remove('talking');
      speechSynthesis.speak(u);
    }
  }

  function next() {
    if (muted) return;
    say(lines[idx]); idx = (idx + 1) % lines.length;
    timer = setTimeout(next, 7500);
  }

  robot.addEventListener('click', e => {
    if (e.target.id === 'rMin') return;
    clearTimeout(timer); muted = false; next();
  });
  wrap.querySelector('#rMin').onclick = e => {
    e.stopPropagation();
    muted = !muted;
    clearTimeout(timer); speechSynthesis.cancel(); clearInterval(typing);
    robot.classList.remove('talking');
    bubble.classList.toggle('hide', muted);
    e.target.textContent = muted ? '+' : '–';
    if (!muted) next();
  };

  setTimeout(next, 3800);
})();
