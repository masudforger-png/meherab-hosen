/* ===== MEHERAB HOSEN PORTFOLIO — script.js ===== */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---- Loader (never gets stuck) ---- */
  const loader = $('#loader');
  const hideLoader = () => {
    if (!loader || loader.dataset.done) return;
    loader.dataset.done = '1';
    loader.classList.add('hide');
    setTimeout(() => loader.remove(), 800);
  };
  window.addEventListener('load', () => setTimeout(hideLoader, 900));
  setTimeout(hideLoader, 2200);

  /* ---- Year ---- */
  const yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();

  /* ---- Typing effect ---- */
  const roles = ['Software Engineer', 'Web Developer', 'AI Engineer', 'Data Analyst'];
  const typed = $('#typingText');
  if (typed) {
    let r = 0, c = 0, del = false;
    (function type() {
      const word = roles[r];
      typed.textContent = word.slice(0, c);
      if (!del && c < word.length) c++;
      else if (!del) { del = true; return setTimeout(type, 1400); }
      else if (c > 0) c--;
      else { del = false; r = (r + 1) % roles.length; }
      setTimeout(type, del ? 45 : 90);
    })();
  }

  /* ---- Mobile menu ---- */
  const toggle = $('#menuToggle'), nav = $('#nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.textContent = open ? '✕' : '☰';
    });
    $$('a', nav).forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open'); toggle.textContent = '☰';
    }));
  }

  /* ---- Header shadow ---- */
  const header = $('.header');
  const onScroll = () => header && header.classList.toggle('scrolled', scrollY > 20);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---- Active nav link on scroll ---- */
  if ('IntersectionObserver' in window) {
    const links = $$('.nav a');
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(s => spy.observe(s));

    /* ---- Reveal on scroll ---- */
    const items = $$('.section-heading,.about-card,.neon-card,.experience-card,.contact-card');
    items.forEach((el, i) => { el.classList.add('reveal'); el.style.transitionDelay = (i % 4) * 70 + 'ms'; });
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: .12 });
    items.forEach(el => io.observe(el));
    setTimeout(() => items.forEach(el => el.classList.add('in')), 6000); // failsafe
  }

  /* ---- Card glow follows pointer + cursor glow ---- */
  document.addEventListener('pointermove', e => {
    const card = e.target.closest && e.target.closest('.neon-card');
    if (card) {
      const b = card.getBoundingClientRect();
      card.style.setProperty('--mx', e.clientX - b.left + 'px');
      card.style.setProperty('--my', e.clientY - b.top + 'px');
    }
    const g = $('.cursor-glow');
    if (g) { g.style.left = e.clientX + 'px'; g.style.top = e.clientY + 'px'; }
  });

  /* ---- Profile image fallback ---- */
  const img = $('#profileImage');
  if (img) {
    const fail = () => img.closest('.image-inner').classList.add('no-img');
    img.addEventListener('error', fail);
    if (img.complete && img.naturalWidth === 0) fail();
  }

  /* ---- Social links (empty ones are dimmed) ---- */
  $$('.social-icon').forEach(a => {
    const link = a.dataset.link || a.getAttribute('href');
    if (link) a.setAttribute('href', link);
    else { a.classList.add('empty'); a.addEventListener('click', e => e.preventDefault()); }
  });

  /* ---- Toast + contact form ---- */
  function toast(msg) {
    let t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 3200);
  }
  const form = $('#contactForm');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    toast('MESSAGE SENT ✔ THANK YOU!');
    form.reset();
  });
})();


/* ===== ROBOTIC AI BACKGROUND + ROBOT + SOUNDS ===== */
/* ROBOTIC AI BACKGROUND — neural network + data pulses + robot mascot + robotic sounds
   Usage: <script src="./robotic-bg.js"><\/script> just before </body> */
(() => {
  'use strict';

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CYAN = '0,240,255';
  const PINK = '255,43,214';

  /* ---------- CSS ---------- */
  const style = document.createElement('style');
  style.textContent = `
    #aiCanvas{position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}
    main{position:relative;z-index:1}
    .robot-bot{position:fixed;right:18px;bottom:18px;width:92px;z-index:50;cursor:pointer;
      filter:drop-shadow(0 0 10px rgba(${CYAN},.55));animation:botFloat 4s ease-in-out infinite;
      -webkit-tap-highlight-color:transparent}
    .robot-bot svg{width:100%;height:auto;display:block}
    .robot-bot .bubble{position:absolute;right:100%;bottom:70%;margin-right:8px;white-space:nowrap;
      font:600 12px 'Orbitron',monospace;letter-spacing:1px;color:#00f0ff;background:rgba(5,5,16,.9);
      border:1px solid rgba(${CYAN},.6);border-radius:8px;padding:6px 10px;opacity:0;
      transform:translateY(6px);transition:.25s;pointer-events:none}
    .robot-bot .bubble.show{opacity:1;transform:none}
    .bot-eye{transform-box:fill-box;transform-origin:center;animation:botBlink 5s infinite}
    .bot-ant{animation:antPulse 1.2s ease-in-out infinite}
    @keyframes botFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
    @keyframes botBlink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}
    @keyframes antPulse{0%,100%{opacity:1}50%{opacity:.25}}
    .sound-toggle{position:fixed;left:18px;bottom:18px;z-index:50;font:600 11px 'Orbitron',monospace;
      letter-spacing:1.5px;color:#00f0ff;background:rgba(5,5,16,.85);border:1px solid rgba(${CYAN},.55);
      border-radius:999px;padding:9px 14px;cursor:pointer;box-shadow:0 0 14px rgba(${CYAN},.25)}
    .sound-toggle.off{color:#7a7f99;border-color:rgba(122,127,153,.5);box-shadow:none}
    @media(max-width:600px){.robot-bot{width:70px;right:10px;bottom:10px}
      .sound-toggle{left:10px;bottom:10px;font-size:10px;padding:8px 11px}}
  `;
  document.head.appendChild(style);

  /* ---------- CANVAS: NEURAL NETWORK ---------- */
  const canvas = document.createElement('canvas');
  canvas.id = 'aiCanvas';
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d');

  let W = 0, H = 0, DPR = 1, nodes = [], pulses = [], rings = [];
  const mouse = { x: -999, y: -999 };
  const LABELS = ['NEURAL_NET', 'LLM', 'RAG', 'GPU 87%', 'AGENT', 'PROMPT', 'TENSOR', 'API/200', 'CORE_01', 'DATA'];

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    canvas.width = W * DPR; canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const count = Math.max(28, Math.min(85, Math.floor((W * H) / 16000)));
    nodes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
      r: Math.random() * 1.6 + 1,
      label: i % 9 === 0 ? LABELS[(i / 9 | 0) % LABELS.length] : null
    }));
    pulses = [];
  }
  addEventListener('resize', resize);
  addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });

  const LINK = () => (W < 600 ? 110 : 150);

  function spawnPulse() {
    const a = nodes[Math.random() * nodes.length | 0];
    let best = null, bd = LINK();
    for (const b of nodes) {
      if (b === a) continue;
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < bd && Math.random() < .5) { bd = d; best = b; }
    }
    if (best) pulses.push({ a, b: best, t: 0, s: .015 + Math.random() * .02, hops: 3 });
  }

  let scanY = 0, last = 0, spawnTimer = 0, running = true;

  function frame(ts) {
    if (!running) return;
    const dt = Math.min(ts - last, 50); last = ts;
    ctx.clearRect(0, 0, W, H);
    const L = LINK();

    // move nodes
    for (const n of nodes) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
    }

    // links
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < L) {
          ctx.strokeStyle = `rgba(${CYAN},${(1 - d / L) * .22})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      // mouse links (pink)
      const m = nodes[i], md = Math.hypot(m.x - mouse.x, m.y - mouse.y);
      if (md < L * 1.4) {
        ctx.strokeStyle = `rgba(${PINK},${(1 - md / (L * 1.4)) * .55})`;
        ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
    }

    // nodes + HUD labels
    ctx.font = '10px monospace';
    for (const n of nodes) {
      ctx.fillStyle = `rgba(${CYAN},.85)`;
      ctx.shadowColor = `rgba(${CYAN},1)`; ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, 6.283); ctx.fill();
      ctx.shadowBlur = 0;
      if (n.label) {
        ctx.fillStyle = `rgba(${CYAN},.4)`;
        ctx.strokeStyle = `rgba(${CYAN},.25)`;
        ctx.strokeRect(n.x + 6, n.y - 14, ctx.measureText(n.label).width + 8, 14);
        ctx.fillText(n.label, n.x + 10, n.y - 4);
      }
    }

    // data pulses travelling along links
    spawnTimer += dt;
    if (spawnTimer > 260 && pulses.length < 18) { spawnTimer = 0; spawnPulse(); }
    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i];
      p.t += p.s;
      const x = p.a.x + (p.b.x - p.a.x) * p.t, y = p.a.y + (p.b.y - p.a.y) * p.t;
      ctx.fillStyle = `rgba(${PINK},1)`;
      ctx.shadowColor = `rgba(${PINK},1)`; ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.arc(x, y, 2.4, 0, 6.283); ctx.fill();
      ctx.shadowBlur = 0;
      if (p.t >= 1) {
        pulses.splice(i, 1);
        if (p.hops > 0) {
          let best = null, bd = L;
          for (const n of nodes) {
            if (n === p.b || n === p.a) continue;
            const d = Math.hypot(p.b.x - n.x, p.b.y - n.y);
            if (d < bd && Math.random() < .6) { bd = d; best = n; }
          }
          if (best) pulses.push({ a: p.b, b: best, t: 0, s: p.s, hops: p.hops - 1 });
        }
      }
    }

    // click ripple rings
    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i]; r.r += 2.6; r.a -= .02;
      if (r.a <= 0) { rings.splice(i, 1); continue; }
      ctx.strokeStyle = `rgba(${CYAN},${r.a})`;
      ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, 6.283); ctx.stroke();
      ctx.strokeStyle = `rgba(${PINK},${r.a * .6})`;
      ctx.beginPath(); ctx.arc(r.x, r.y, r.r * .6, 0, 6.283); ctx.stroke();
    }

    // scan line
    scanY = (scanY + .6) % (H + 120);
    const g = ctx.createLinearGradient(0, scanY - 60, 0, scanY);
    g.addColorStop(0, `rgba(${CYAN},0)`); g.addColorStop(1, `rgba(${CYAN},.07)`);
    ctx.fillStyle = g; ctx.fillRect(0, scanY - 60, W, 60);

    requestAnimationFrame(frame);
  }

  resize();
  if (!reduce) requestAnimationFrame(frame);
  document.addEventListener('visibilitychange', () => {
    running = !document.hidden;
    if (running && !reduce) { last = performance.now(); requestAnimationFrame(frame); }
  });

  /* ---------- ROBOT MASCOT ---------- */
  const bot = document.createElement('div');
  bot.className = 'robot-bot';
  bot.setAttribute('aria-label', 'AI robot assistant');
  bot.innerHTML = `
    <div class="bubble" id="botBubble">SYSTEM ONLINE</div>
    <svg viewBox="0 0 120 130" xmlns="http://www.w3.org/2000/svg">
      <line x1="60" y1="8" x2="60" y2="26" stroke="#00f0ff" stroke-width="3"/>
      <circle class="bot-ant" cx="60" cy="8" r="5" fill="#ff2bd6"/>
      <rect x="14" y="48" width="9" height="26" rx="3" fill="#0a1a2e" stroke="#00f0ff" stroke-width="2"/>
      <rect x="97" y="48" width="9" height="26" rx="3" fill="#0a1a2e" stroke="#00f0ff" stroke-width="2"/>
      <rect x="22" y="26" width="76" height="68" rx="16" fill="#071225" stroke="#00f0ff" stroke-width="3"/>
      <rect x="32" y="40" width="56" height="30" rx="10" fill="#02060f" stroke="rgba(0,240,255,.5)" stroke-width="1.5"/>
      <g id="botEyes">
        <g class="bot-eye"><circle cx="46" cy="55" r="8" fill="#00f0ff"/><circle class="pupil" cx="46" cy="55" r="3" fill="#02060f"/></g>
        <g class="bot-eye"><circle cx="74" cy="55" r="8" fill="#00f0ff"/><circle class="pupil" cx="74" cy="55" r="3" fill="#02060f"/></g>
      </g>
      <g stroke="#00f0ff" stroke-width="2" stroke-linecap="round">
        <line x1="44" y1="80" x2="44" y2="88"/><line x1="52" y1="80" x2="52" y2="88"/>
        <line x1="60" y1="80" x2="60" y2="88"/><line x1="68" y1="80" x2="68" y2="88"/>
        <line x1="76" y1="80" x2="76" y2="88"/>
      </g>
      <rect x="42" y="96" width="36" height="10" rx="3" fill="#0a1a2e" stroke="#00f0ff" stroke-width="2"/>
      <rect x="28" y="106" width="64" height="20" rx="8" fill="#071225" stroke="#00f0ff" stroke-width="2.5"/>
      <circle cx="46" cy="116" r="3" fill="#ff2bd6"/><circle cx="60" cy="116" r="3" fill="#00f0ff"/><circle cx="74" cy="116" r="3" fill="#00f0ff"/>
    </svg>`;
  document.body.appendChild(bot);

  const pupils = bot.querySelectorAll('.pupil');
  addEventListener('pointermove', e => {
    const r = bot.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    const d = Math.hypot(dx, dy) || 1, k = Math.min(d / 200, 1) * 3.5;
    pupils.forEach(p => p.setAttribute('transform', `translate(${(dx / d) * k},${(dy / d) * k})`));
  });

  const bubble = bot.querySelector('#botBubble');
  let bubbleTimer;
  const SAYS = ['SYSTEM ONLINE', 'BEEP BOOP', 'SCANNING...', 'HELLO HUMAN', 'AI CORE ACTIVE', 'HIRE MEHERAB'];
  function say(text) {
    bubble.textContent = text; bubble.classList.add('show');
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => bubble.classList.remove('show'), 2200);
  }

  /* ---------- ROBOTIC SOUNDS (Web Audio, no files needed) ---------- */
  let AC = null, soundOn = true;
  try { soundOn = localStorage.getItem('robotSound') !== 'off'; } catch (e) {}

  function audio() {
    if (!AC) { const C = window.AudioContext || window.webkitAudioContext; if (C) AC = new C(); }
    if (AC && AC.state === 'suspended') AC.resume();
    return AC;
  }

  function tone(freq, dur, type = 'square', vol = .05, slideTo = null, delay = 0) {
    if (!soundOn) return; const a = audio(); if (!a) return;
    const t = a.currentTime + delay;
    const o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g).connect(a.destination);
    o.start(t); o.stop(t + dur + .02);
  }

  function noise(dur = .03, vol = .04) {
    if (!soundOn) return; const a = audio(); if (!a) return;
    const len = Math.max(1, a.sampleRate * dur | 0);
    const buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const s = a.createBufferSource(), g = a.createGain(), f = a.createBiquadFilter();
    f.type = 'highpass'; f.frequency.value = 2500; g.gain.value = vol;
    s.buffer = buf; s.connect(f).connect(g).connect(a.destination); s.start();
  }

  const sfx = {
    click() { tone(1800, .05, 'square', .05, 500); noise(.025, .05); tone(220, .08, 'sawtooth', .03, 110, .02); },
    tick()  { tone(2400, .02, 'square', .025, 1800); },
    hover() { tone(1200 + Math.random() * 400, .03, 'sine', .02); },
    boot()  { [440, 660, 880, 1320].forEach((f, i) => tone(f, .09, 'square', .04, f * 1.2, i * .09)); noise(.06, .03); },
    chirp() { tone(900, .08, 'square', .05, 1500); tone(1500, .08, 'square', .05, 700, .1); tone(1100, .12, 'sawtooth', .04, 1800, .2); }
  };

  /* sound toggle button */
  const btn = document.createElement('button');
  btn.className = 'sound-toggle' + (soundOn ? '' : ' off');
  btn.setAttribute('aria-label', 'Toggle robotic sounds');
  const label = () => (btn.textContent = soundOn ? '◉ SOUND: ON' : '○ SOUND: OFF');
  label();
  btn.addEventListener('click', e => {
    e.stopPropagation();
    soundOn = !soundOn;
    try { localStorage.setItem('robotSound', soundOn ? 'on' : 'off'); } catch (err) {}
    btn.classList.toggle('off', !soundOn); label();
    if (soundOn) sfx.boot();
  });
  document.body.appendChild(btn);

  /* events */
  let booted = false, lastHover = 0;
  const CLICKABLE = 'a,button,.btn,.neon-card,.floating-tag,.social-icon';

  document.addEventListener('pointerdown', e => {
    audio();
    rings.push({ x: e.clientX, y: e.clientY, r: 4, a: .7 });
    if (!booted) { booted = true; sfx.boot(); return; }
    if (e.target.closest('.sound-toggle')) return;
    if (e.target.closest('.robot-bot')) return;
    e.target.closest(CLICKABLE) ? sfx.click() : sfx.tick();
  });

  document.addEventListener('pointerover', e => {
    const t = e.target.closest && e.target.closest('.nav a,.btn,.neon-card,.social-icon,.logo');
    const now = performance.now();
    if (t && now - lastHover > 120) { lastHover = now; sfx.hover(); }
  });

  bot.addEventListener('click', () => {
    sfx.chirp();
    say(SAYS[Math.random() * SAYS.length | 0]);
  });

  setTimeout(() => say('SYSTEM ONLINE'), 1800);
})();

