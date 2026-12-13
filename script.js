(() => {
  "use strict";
  const $ = (s, root=document) => root.querySelector(s);

  // Preloader always exits, even if an external library or image fails.
  const preloader = $("#preloader");
  const hideLoader = () => { if (preloader) { preloader.classList.add("done"); setTimeout(() => preloader.remove(), 800); } };
  window.addEventListener("load", hideLoader, { once:true });
  setTimeout(hideLoader, 2600);

  // Navigation
  const menuToggle = $("#menuToggle"), navigation = $("#navigation");
  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => navigation.classList.toggle("open"));
    navigation.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navigation.classList.remove("open")));
  }

  // Scroll progress and back-to-top
  const progress = $("#scrollProgress"), backTop = $("#backTop");
  const updateScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.width = `${max > 0 ? scrollY / max * 100 : 0}%`;
    if (backTop) backTop.classList.toggle("show", scrollY > 500);
  };
  addEventListener("scroll", updateScroll, { passive:true }); updateScroll();
  if (backTop) backTop.addEventListener("click", () => scrollTo({top:0, behavior:"smooth"}));
  const year = $("#year"); if (year) year.textContent = new Date().getFullYear();

  // Signal display is intentionally illustrative.
  const signal = $("#signalValue"), meter = $("#signalMeter");
  setInterval(() => {
    const value = (97 + Math.random() * 2.9).toFixed(1);
    if (signal) signal.innerHTML = `${value}<span>%</span>`;
    if (meter) meter.style.width = `${value}%`;
  }, 1800);

  // Radar audio: browser audio is created only after a direct user gesture.
  let audioContext = null, soundOn = false, soundTimer = null;
  const soundButton = $("#soundToggle"), soundNote = $("#soundNote");
  function playPing() {
    if (!audioContext || audioContext.state !== "running") return;
    const osc = audioContext.createOscillator(), gain = audioContext.createGain();
    osc.type = "sine"; osc.frequency.setValueAtTime(880, audioContext.currentTime);
    osc.frequency.exponentialRampToValueAtTime(520, audioContext.currentTime + .16);
    gain.gain.setValueAtTime(.0001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(.07, audioContext.currentTime + .015);
    gain.gain.exponentialRampToValueAtTime(.0001, audioContext.currentTime + .22);
    osc.connect(gain); gain.connect(audioContext.destination);
    osc.start(); osc.stop(audioContext.currentTime + .23);
  }
  if (soundButton) soundButton.addEventListener("click", async () => {
    try {
      if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
      if (audioContext.state === "suspended") await audioContext.resume();
      soundOn = !soundOn;
      if (soundOn) {
        playPing(); soundTimer = setInterval(playPing, 1450);
        soundButton.textContent = "Ⅱ DISABLE SIGNAL SOUND";
        if (soundNote) soundNote.textContent = "AUDIO ON · CLICK TO DISABLE";
      } else {
        clearInterval(soundTimer); soundButton.textContent = "▶ ENABLE SIGNAL SOUND";
        if (soundNote) soundNote.textContent = "AUDIO OFF · USER CONTROLLED";
      }
    } catch (e) {
      if (soundNote) soundNote.textContent = "AUDIO NOT AVAILABLE IN THIS BROWSER";
    }
  });

  // Three.js Earth. If CDN or texture is unavailable, show a CSS fallback rather than blocking the page.
  const canvas = $("#globeCanvas");
  if (canvas && window.THREE) {
    let renderer, scene, camera, earthGroup, earth, animationId;
    let isDragging = false, previous = {x:0,y:0}, targetX = 0, targetY = 0;
    let autoRotate = true, zoom = 5.3;
    const lat = $("#latValue"), lon = $("#lonValue");
    try {
      renderer = new THREE.WebGLRenderer({canvas, alpha:true, antialias:true});
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.8));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(35, 1, .1, 100);
      camera.position.z = zoom;
      earthGroup = new THREE.Group(); scene.add(earthGroup);

      scene.add(new THREE.AmbientLight(0x9acfff, 1.25));
      const keyLight = new THREE.DirectionalLight(0xffffff, 2.2); keyLight.position.set(4,2,5); scene.add(keyLight);
      const blueLight = new THREE.PointLight(0x168cff, 2.2, 12); blueLight.position.set(-4,-1,-3); scene.add(blueLight);

      const textureLoader = new THREE.TextureLoader();
      const earthTexture = textureLoader.load("https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg");
      earthTexture.colorSpace = THREE.SRGBColorSpace;
      const earthGeo = new THREE.SphereGeometry(1.48, 96, 96);
      const earthMat = new THREE.MeshPhongMaterial({map:earthTexture, shininess:12, specular:new THREE.Color(0x315b80)});
      earth = new THREE.Mesh(earthGeo, earthMat); earthGroup.add(earth);

      const cloudTexture = textureLoader.load("https://threejs.org/examples/textures/planets/earth_clouds_1024.png");
      const cloudMat = new THREE.MeshPhongMaterial({map:cloudTexture, transparent:true, opacity:.22, depthWrite:false});
      const clouds = new THREE.Mesh(new THREE.SphereGeometry(1.505, 72, 72), cloudMat); earthGroup.add(clouds);

      const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(1.57, 64, 64),
        new THREE.MeshBasicMaterial({color:0x258fff, transparent:true, opacity:.13, side:THREE.BackSide}));
      earthGroup.add(atmosphere);

      // Orbit rings
      for (let i=0;i<3;i++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.95 + i*.16, .0035, 8, 180),
          new THREE.MeshBasicMaterial({color:i===1?0x55eaff:0x287bce, transparent:true, opacity:.52-i*.1}));
        ring.rotation.x = Math.PI/(2.1+i*.7); ring.rotation.y = i*.8; earthGroup.add(ring);
      }
      // Small orbit markers
      const markerGeo = new THREE.SphereGeometry(.035, 12, 12);
      for (let i=0;i<7;i++) {
        const marker = new THREE.Mesh(markerGeo, new THREE.MeshBasicMaterial({color:0x73efff}));
        const a = i/7*Math.PI*2;
        marker.position.set(Math.cos(a)*2.02, Math.sin(a*.7)*.35, Math.sin(a)*2.02);
        earthGroup.add(marker);
      }

      const resize = () => {
        const rect = canvas.getBoundingClientRect();
        const w = Math.max(1, rect.width), h = Math.max(1, rect.height);
        renderer.setSize(w, h, false); camera.aspect = w/h; camera.updateProjectionMatrix();
      };
      const observer = new ResizeObserver(resize); observer.observe(canvas); resize();

      const pointerDown = e => { isDragging=true; previous={x:e.clientX,y:e.clientY}; canvas.setPointerCapture?.(e.pointerId); };
      const pointerMove = e => {
        if (!isDragging) return;
        targetY += (e.clientX-previous.x)*.006;
        targetX += (e.clientY-previous.y)*.004;
        targetX = Math.max(-.65, Math.min(.65, targetX));
        previous={x:e.clientX,y:e.clientY};
        if (lat) lat.textContent = (targetX*45).toFixed(3);
        if (lon) lon.textContent = ((targetY*57.3)%180).toFixed(3);
      };
      const pointerUp = () => { isDragging=false; };
      canvas.addEventListener("pointerdown", pointerDown);
      canvas.addEventListener("pointermove", pointerMove);
      canvas.addEventListener("pointerup", pointerUp);
      canvas.addEventListener("pointercancel", pointerUp);
      canvas.addEventListener("wheel", e => { e.preventDefault(); zoom=Math.max(4.2,Math.min(7.5,zoom+e.deltaY*.003)); }, {passive:false});

      const animate = () => {
        animationId = requestAnimationFrame(animate);
        if (autoRotate && !isDragging) targetY += .0012;
        earthGroup.rotation.y += (targetY-earthGroup.rotation.y)*.035;
        earthGroup.rotation.x += (targetX-earthGroup.rotation.x)*.035;
        camera.position.z += (zoom-camera.position.z)*.08;
        renderer.render(scene,camera);
      };
      animate();

      const rotateBtn = $("#rotateToggle"), resetBtn = $("#resetGlobe");
      if (rotateBtn) rotateBtn.addEventListener("click", () => {
        autoRotate=!autoRotate; rotateBtn.textContent=autoRotate?"Ⅱ PAUSE ROTATION":"▶ RESUME ROTATION";
      });
      if (resetBtn) resetBtn.addEventListener("click", () => {
        targetX=0; targetY=0; zoom=5.3; autoRotate=true;
        if (rotateBtn) rotateBtn.textContent="Ⅱ PAUSE ROTATION";
      });
      addEventListener("pagehide", () => { cancelAnimationFrame(animationId); observer.disconnect(); renderer.dispose(); }, {once:true});
    } catch (err) {
      console.warn("3D Earth could not initialize:", err);
      canvas.style.background = "radial-gradient(circle, #174f78, #06111e 65%)";
    }
  } else if (canvas) {
    canvas.style.background = "radial-gradient(circle, #174f78, #06111e 65%)";
    const ctx = canvas.getContext("2d");
    if (ctx) { ctx.fillStyle="#62e6ff"; ctx.font="16px sans-serif"; ctx.textAlign="center"; ctx.fillText("3D Earth requires WebGL / Three.js",canvas.width/2,canvas.height/2); }
  }

  // Contact form: local preview only; no backend or message transmission.
  const form = $("#contactForm"), formStatus = $("#formStatus");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (formStatus) formStatus.textContent = `Message preview ready for ${name} (${email}). Subject: ${subject}. Connect a secure backend or form service to actually send messages.`;
    // Do not store or transmit form contents from this front-end demo.
    console.info("Contact form validated locally. No message was sent.");
  });
})();
