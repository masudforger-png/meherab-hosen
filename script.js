(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Preloader
  const pre = $("#preloader");
  const hide = () => { if (pre) { pre.classList.add("done"); setTimeout(() => pre.remove(), 800); } };
  addEventListener("load", hide, { once: true }); setTimeout(hide, 2400);

  // Nav
  const toggle = $("#menuToggle"), nav = $("#nav");
  if (toggle) toggle.addEventListener("click", () => nav.classList.toggle("open"));
  $$("#nav a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

  // Scroll: one rAF-throttled passive listener, transform-only progress bar (60fps)
  const prog = $("#progress"), back = $("#backTop");
  let ticking = false;
  const update = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (prog) prog.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    if (back) back.classList.toggle("show", scrollY > 600);
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
  if (back) back.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  const yr = $("#year"); if (yr) yr.textContent = new Date().getFullYear();

  // Reveal on scroll
  const reveals = $$(".card, .glass.group, .glass.panel, .map-card, .radar-card, .console, .globe-frame, .form, .head");
  reveals.forEach(el => el.classList.add("reveal"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    reveals.forEach(el => io.observe(el));
  } else reveals.forEach(el => el.classList.add("in"));

  // Scan percentage readout synced to the 4.2s beam
  const pct = $("#scanPct"), t0 = performance.now();
  if (pct) {
    const tick = now => {
      const p = ((now - t0) % 4200) / 4200;
      pct.textContent = String(Math.round(p * 100)).padStart(2, "0") + "%";
      requestAnimationFrame(tick);
    };
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) requestAnimationFrame(tick);
  }

  // Demo signal value
  const sig = $("#signalValue"), meter = $("#signalMeter");
  setInterval(() => {
    if (document.hidden) return;
    const v = (97 + Math.random() * 2.9).toFixed(1);
    if (sig) sig.innerHTML = `${v}<span>%</span>`;
    if (meter) meter.style.setProperty("--w", v + "%");
  }, 1800);

  // Radar sound (only after user click)
  let ctx = null, on = false, timer = null;
  const sBtn = $("#soundToggle"), sNote = $("#soundNote");
  const ping = () => {
    if (!ctx || ctx.state !== "running") return;
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
    o.type = "sine"; o.frequency.setValueAtTime(880, t); o.frequency.exponentialRampToValueAtTime(520, t + .16);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.07, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + .22);
    o.connect(g); g.connect(ctx.destination); o.start(); o.stop(t + .23);
  };
  if (sBtn) sBtn.addEventListener("click", async () => {
    try {
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") await ctx.resume();
      on = !on;
      if (on) { ping(); timer = setInterval(ping, 1450); sBtn.textContent = "Disable signal sound"; sNote.textContent = "Audio on · click to disable"; }
      else { clearInterval(timer); sBtn.textContent = "Enable signal sound"; sNote.textContent = "Audio off · you control it"; }
    } catch { sNote.textContent = "Audio is not available in this browser"; }
  });

  // 3D Earth — renders only while visible, capped pixel ratio
  const canvas = $("#globeCanvas");
  const fallback = () => { if (canvas) canvas.style.background = "radial-gradient(circle,#2a4fa8,#07101e 65%)"; };
  if (canvas && window.THREE) {
    try {
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.6));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(35, 1, .1, 100);
      let zoom = 5.3; camera.position.z = zoom;
      const group = new THREE.Group(); scene.add(group);
      scene.add(new THREE.AmbientLight(0x9acfff, 1.2));
      const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(4, 2, 5); scene.add(key);
      const red = new THREE.PointLight(0xff2d55, 2.4, 14); red.position.set(-4, -1, -3); scene.add(red);
      const blue = new THREE.PointLight(0x2f7bff, 2.4, 14); blue.position.set(4, 2, -3); scene.add(blue);

      const tl = new THREE.TextureLoader();
      const tex = tl.load("https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg"); tex.colorSpace = THREE.SRGBColorSpace;
      group.add(new THREE.Mesh(new THREE.SphereGeometry(1.48, 72, 72), new THREE.MeshPhongMaterial({ map: tex, shininess: 14, specular: new THREE.Color(0x315b80) })));
      const cl = tl.load("https://threejs.org/examples/textures/planets/earth_clouds_1024.png");
      group.add(new THREE.Mesh(new THREE.SphereGeometry(1.505, 48, 48), new THREE.MeshPhongMaterial({ map: cl, transparent: true, opacity: .22, depthWrite: false })));
      group.add(new THREE.Mesh(new THREE.SphereGeometry(1.58, 48, 48), new THREE.MeshBasicMaterial({ color: 0x4f8bff, transparent: true, opacity: .14, side: THREE.BackSide })));
      const ringCols = [0xff2d55, 0x5ef0ff, 0x8b5cff];
      ringCols.forEach((c, i) => {
        const r = new THREE.Mesh(new THREE.TorusGeometry(1.95 + i * .16, .004, 8, 160), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .6 - i * .1 }));
        r.rotation.x = Math.PI / (2.1 + i * .7); r.rotation.y = i * .8; group.add(r);
      });
      const mg = new THREE.SphereGeometry(.035, 10, 10);
      for (let i = 0; i < 7; i++) {
        const m = new THREE.Mesh(mg, new THREE.MeshBasicMaterial({ color: i % 2 ? 0xff5c7c : 0x73efff })), a = i / 7 * Math.PI * 2;
        m.position.set(Math.cos(a) * 2.02, Math.sin(a * .7) * .35, Math.sin(a) * 2.02); group.add(m);
      }

      const resize = () => {
        const r = canvas.getBoundingClientRect(), w = Math.max(1, r.width), h = Math.max(1, r.height);
        renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
      };
      new ResizeObserver(resize).observe(canvas); resize();

      let drag = false, prev = { x: 0, y: 0 }, tx = 0, ty = 0, auto = true, visible = false, raf = 0;
      const lat = $("#latValue"), lon = $("#lonValue");
      canvas.addEventListener("pointerdown", e => { drag = true; prev = { x: e.clientX, y: e.clientY }; canvas.setPointerCapture?.(e.pointerId); });
      canvas.addEventListener("pointermove", e => {
        if (!drag) return;
        ty += (e.clientX - prev.x) * .006; tx = Math.max(-.65, Math.min(.65, tx + (e.clientY - prev.y) * .004));
        prev = { x: e.clientX, y: e.clientY };
        if (lat) lat.textContent = (tx * 45).toFixed(3); if (lon) lon.textContent = ((ty * 57.3) % 180).toFixed(3);
      });
      const up = () => { drag = false; };
      canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
      canvas.addEventListener("wheel", e => { e.preventDefault(); zoom = Math.max(4.2, Math.min(7.5, zoom + e.deltaY * .003)); }, { passive: false });

      const loop = () => {
        raf = requestAnimationFrame(loop);
        if (auto && !drag) ty += .0014;
        group.rotation.y += (ty - group.rotation.y) * .06;
        group.rotation.x += (tx - group.rotation.x) * .06;
        camera.position.z += (zoom - camera.position.z) * .1;
        renderer.render(scene, camera);
      };
      const setVisible = v => { if (v && !raf) loop(); else if (!v && raf) { cancelAnimationFrame(raf); raf = 0; } };
      new IntersectionObserver(es => setVisible(es[0].isIntersecting && !document.hidden)).observe(canvas);
      document.addEventListener("visibilitychange", () => { if (document.hidden) setVisible(false); });

      const rb = $("#rotateToggle"), xb = $("#resetGlobe");
      if (rb) rb.addEventListener("click", () => { auto = !auto; rb.textContent = auto ? "Pause rotation" : "Resume rotation"; });
      if (xb) xb.addEventListener("click", () => { tx = ty = 0; zoom = 5.3; auto = true; if (rb) rb.textContent = "Pause rotation"; });
    } catch (e) { console.warn("3D Earth failed:", e); fallback(); }
  } else fallback();

  // Contact form (local preview only)
  const form = $("#contactForm"), status = $("#formStatus");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const d = new FormData(form);
    status.textContent = `Preview ready for ${String(d.get("name")).trim()} (${String(d.get("email")).trim()}). Connect a form service or backend to actually send messages.`;
  });
})();
          
