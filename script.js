/* =========================================
   GHOST PROTOCOL — COMPLETE JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    // =====================================
    // 01. PRELOADER
    // =====================================

    const preloader = document.getElementById("preloader");

    let preloaderClosed = false;

    function hidePreloader() {

        if (preloaderClosed) return;

        preloaderClosed = true;

        if (preloader) {

            preloader.classList.add("hide");

            setTimeout(() => {
                preloader.remove();
            }, 700);

        }

    }

    window.addEventListener("load", hidePreloader, { once: true });

    // Fallback: prevent infinite loading.
    setTimeout(hidePreloader, 2800);


    // =====================================
    // 02. MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navigation.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

        navigation.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navigation.classList.remove("active");
                menuToggle.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

        window.addEventListener("resize", () => {

            if (window.innerWidth > 700) {

                navigation.classList.remove("active");
                menuToggle.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

            }

        });

    }


    // =====================================
    // 03. TYPING ANIMATION
    // =====================================

    const typingText = document.getElementById("typingText");

    if (typingText) {

        const words = [
            "WEB DEVELOPER",
            "TECH ENTHUSIAST",
            "DIGITAL CREATOR",
            "FUTURE ENGINEER",
            "INNOVATION EXPLORER"
        ];

        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {

            const currentWord = words[wordIndex];

            typingText.textContent =
                currentWord.substring(0, charIndex);

            let delay = deleting ? 45 : 90;

            if (!deleting) {

                charIndex++;

                if (charIndex > currentWord.length) {

                    deleting = true;

                    delay = 1200;

                }

            } else {

                charIndex--;

                if (charIndex < 0) {

                    charIndex = 0;
                    deleting = false;

                    wordIndex = (wordIndex + 1) % words.length;

                }

            }

            setTimeout(typeEffect, delay);

        }

        typeEffect();

    }


    // =====================================
    // 04. DIGITAL CLOCK
    // =====================================

    const clock = document.getElementById("clock");

    function updateClock() {

        if (!clock) return;

        try {

            clock.textContent = new Intl.DateTimeFormat(
                "en-GB",
                {
                    timeZone: "Asia/Dhaka",
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                    hour12: false
                }
            ).format(new Date());

        } catch (error) {

            clock.textContent = new Date().toLocaleTimeString();

        }

    }

    updateClock();

    setInterval(updateClock, 1000);


    // =====================================
    // 05. COUNTER ANIMATION
    // =====================================

    const counters = document.querySelectorAll(".counter");

    if ("IntersectionObserver" in window) {

        const counterObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const counter = entry.target;

                const target = Number(counter.dataset.target);

                if (!Number.isFinite(target)) return;

                let current = 0;

                const increment = Math.max(
                    1,
                    Math.ceil(target / 60)
                );

                const timer = setInterval(() => {

                    current += increment;

                    if (current >= target) {

                        current = target;

                        clearInterval(timer);

                    }

                    counter.textContent = current;

                }, 25);

                counterObserver.unobserve(counter);

            });

        }, {
            threshold: 0.3
        });

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });

    } else {

        counters.forEach(counter => {
            counter.textContent = counter.dataset.target || "0";
        });

    }


    // =====================================
    // 06. HUD DEMO DATA
    // =====================================

    const signalValue = document.getElementById("signalValue");

    const coordinates = document.getElementById("coordinates");

    function updateHUD() {

        if (signalValue) {

            signalValue.textContent =
                (97 + Math.random() * 2.9).toFixed(1) + "%";

        }

        if (coordinates) {

            const x = (Math.random() * 90).toFixed(3);
            const y = (Math.random() * 90).toFixed(3);

            coordinates.textContent = x + " / " + y;

        }

    }

    updateHUD();

    setInterval(updateHUD, 2500);


    // =====================================
    // 07. PARTICLE NETWORK
    // =====================================

    const particleCanvas = document.getElementById("particleCanvas");

    if (particleCanvas) {

        const ctx = particleCanvas.getContext("2d");

        if (ctx) {

            let particles = [];
            let particleFrame = null;

            let canvasWidth = 0;
            let canvasHeight = 0;

            const mobileMode = window.matchMedia(
                "(max-width: 700px)"
            ).matches;

            const particleCount = mobileMode ? 28 : 65;

            const connectionDistance = mobileMode ? 85 : 125;

            let lastParticleFrame = 0;

            function resizeParticleCanvas() {

                canvasWidth = window.innerWidth;
                canvasHeight = window.innerHeight;

                const dpr = Math.min(
                    window.devicePixelRatio || 1,
                    1.5
                );

                particleCanvas.width = canvasWidth * dpr;
                particleCanvas.height = canvasHeight * dpr;

                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

                createParticles();

            }

            function createParticles() {

                particles = [];

                for (let i = 0; i < particleCount; i++) {

                    particles.push({

                        x: Math.random() * canvasWidth,
                        y: Math.random() * canvasHeight,

                        vx: (Math.random() - 0.5) * 0.35,
                        vy: (Math.random() - 0.5) * 0.35,

                        size: Math.random() * 1.5 + 0.5

                    });

                }

            }

            function drawParticles(timestamp) {

                if (document.hidden) return;

                // Limit animation frequency for better performance.
                if (timestamp - lastParticleFrame < 30) {

                    particleFrame =
                        requestAnimationFrame(drawParticles);

                    return;

                }

                lastParticleFrame = timestamp;

                ctx.clearRect(
                    0,
                    0,
                    canvasWidth,
                    canvasHeight
                );

                // Move and draw particles.

                for (let i = 0; i < particles.length; i++) {

                    const particle = particles[i];

                    particle.x += particle.vx;
                    particle.y += particle.vy;

                    if (particle.x <= 0 || particle.x >= canvasWidth) {
                        particle.vx *= -1;
                    }

                    if (particle.y <= 0 || particle.y >= canvasHeight) {
                        particle.vy *= -1;
                    }

                    ctx.beginPath();

                    ctx.arc(
                        particle.x,
                        particle.y,
                        particle.size,
                        0,
                        Math.PI * 2
                    );

                    ctx.fillStyle = "#00d9ff";
                    ctx.fill();

                }

                // Connect nearby particles.

                for (let i = 0; i < particles.length; i++) {

                    for (let j = i + 1; j < particles.length; j++) {

                        const dx = particles[i].x - particles[j].x;
                        const dy = particles[i].y - particles[j].y;

                        const distance = Math.sqrt(
                            dx * dx + dy * dy
                        );

                        if (distance < connectionDistance) {

                            const opacity =
                                1 - distance / connectionDistance;

                            ctx.beginPath();

                            ctx.moveTo(
                                particles[i].x,
                                particles[i].y
                            );

                            ctx.lineTo(
                                particles[j].x,
                                particles[j].y
                            );

                            ctx.strokeStyle =
                                `rgba(0,217,255,${opacity * 0.35})`;

                            ctx.lineWidth = 0.6;

                            ctx.stroke();

                        }

                    }

                }

                particleFrame =
                    requestAnimationFrame(drawParticles);

            }

            resizeParticleCanvas();

            if (!document.hidden) {

                particleFrame =
                    requestAnimationFrame(drawParticles);

            }

            window.addEventListener(
                "resize",
                resizeParticleCanvas,
                { passive: true }
            );

            document.addEventListener("visibilitychange", () => {

                cancelAnimationFrame(particleFrame);

                if (!document.hidden) {

                    particleFrame =
                        requestAnimationFrame(drawParticles);

                }

            });

        }

    }


    // =====================================
    // 08. THREE.JS HOLOGRAPHIC GLOBE
    // =====================================

    const globeCanvas = document.getElementById("globeCanvas");

    if (globeCanvas && window.THREE) {

        try {

            const THREE = window.THREE;

            const scene = new THREE.Scene();

            const camera = new THREE.PerspectiveCamera(
                45,
                1,
                0.1,
                100
            );

            camera.position.z = 6;

            const renderer = new THREE.WebGLRenderer({

                canvas: globeCanvas,
                alpha: true,
                antialias: true

            });

            renderer.setPixelRatio(
                Math.min(window.devicePixelRatio || 1, 1.5)
            );

            const globeGroup = new THREE.Group();

            scene.add(globeGroup);

            // MAIN WIREFRAME GLOBE

            const globeGeometry = new THREE.SphereGeometry(
                1.45,
                32,
                32
            );

            const globeMaterial = new THREE.MeshBasicMaterial({

                color: 0x00d9ff,
                wireframe: true,
                transparent: true,
                opacity: 0.72

            });

            const globe = new THREE.Mesh(
                globeGeometry,
                globeMaterial
            );

            globeGroup.add(globe);

            // INNER GLOBE

            const innerGeometry = new THREE.SphereGeometry(
                1.3,
                24,
                24
            );

            const innerMaterial = new THREE.MeshBasicMaterial({

                color: 0x0875aa,
                transparent: true,
                opacity: 0.09

            });

            const innerGlobe = new THREE.Mesh(
                innerGeometry,
                innerMaterial
            );

            globeGroup.add(innerGlobe);

            // ORBITAL RINGS

            const orbitRings = [];

            for (let i = 0; i < 3; i++) {

                const ringGeometry = new THREE.TorusGeometry(
                    1.85 + i * 0.22,
                    0.008,
                    8,
                    100
                );

                const ringMaterial = new THREE.MeshBasicMaterial({

                    color: 0x00d9ff,
                    transparent: true,
                    opacity: 0.42

                });

                const ring = new THREE.Mesh(
                    ringGeometry,
                    ringMaterial
                );

                ring.rotation.x = Math.PI / 2 + i * 0.55;

                ring.rotation.y = i * 0.35;

                globeGroup.add(ring);

                orbitRings.push(ring);

            }

            // FLOATING PARTICLES

            const particleCount3D = 350;

            const particlePositions = new Float32Array(
                particleCount3D * 3
            );

            for (let i = 0; i < particleCount3D; i++) {

                particlePositions[i * 3] =
                    (Math.random() - 0.5) * 9;

                particlePositions[i * 3 + 1] =
                    (Math.random() - 0.5) * 9;

                particlePositions[i * 3 + 2] =
                    (Math.random() - 0.5) * 9;

            }

            const particleGeometry3D = new THREE.BufferGeometry();

            particleGeometry3D.setAttribute(
                "position",
                new THREE.BufferAttribute(
                    particlePositions,
                    3
                )
            );

            const particleMaterial3D = new THREE.PointsMaterial({

                color: 0x00d9ff,
                size: 0.025,
                transparent: true,
                opacity: 0.7

            });

            const particles3D = new THREE.Points(
                particleGeometry3D,
                particleMaterial3D
            );

            scene.add(particles3D);

            // POINTER INTERACTION

            let targetRotationX = 0;
            let targetRotationY = 0;

            let currentRotationX = 0;
            let currentRotationY = 0;

            globeCanvas.addEventListener("pointermove", event => {

                const rect = globeCanvas.getBoundingClientRect();

                const normalizedX =
                    (event.clientX - rect.left) / rect.width;

                const normalizedY =
                    (event.clientY - rect.top) / rect.height;

                targetRotationY = (normalizedX - 0.5) * 0.7;

                targetRotationX = (normalizedY - 0.5) * 0.45;

            }, { passive: true });

            globeCanvas.addEventListener("pointerleave", () => {

                targetRotationX = 0;
                targetRotationY = 0;

            });

            // RESPONSIVE RESIZE

            function resizeGlobe() {

                const width = globeCanvas.clientWidth;
                const height = globeCanvas.clientHeight;

                if (!width || !height) return;

                camera.aspect = width / height;

                camera.updateProjectionMatrix();

                renderer.setSize(width, height, false);

            }

            if ("ResizeObserver" in window) {

                const globeObserver = new ResizeObserver(resizeGlobe);

                globeObserver.observe(globeCanvas);

            } else {

                window.addEventListener("resize", resizeGlobe);

            }

            resizeGlobe();

            // ANIMATION

            let globeFrame = null;
            let globeActive = true;

            function animateGlobe() {

                if (!globeActive || document.hidden) return;

                globeFrame = requestAnimationFrame(animateGlobe);

                // Independent globe spin and pointer rotation.

                currentRotationX +=
                    (targetRotationX - currentRotationX) * 0.025;

                currentRotationY +=
                    (targetRotationY - currentRotationY) * 0.025;

                globeGroup.rotation.x = currentRotationX;

                globeGroup.rotation.y += 0.0015;

                globeGroup.rotation.y +=
                    (currentRotationY - globeGroup.rotation.y) * 0.015;

                globe.rotation.y += 0.001;

                innerGlobe.rotation.y -= 0.0007;

                orbitRings.forEach((ring, index) => {

                    ring.rotation.z += 0.0005 * (index + 1);

                });

                particles3D.rotation.y += 0.0002;

                renderer.render(scene, camera);

            }

            function startGlobe() {

                if (globeActive && !document.hidden) {

                    cancelAnimationFrame(globeFrame);

                    animateGlobe();

                }

            }

            function stopGlobe() {

                cancelAnimationFrame(globeFrame);

            }

            document.addEventListener("visibilitychange", () => {

                if (document.hidden) {

                    stopGlobe();

                } else {

                    startGlobe();

                }

            });

            startGlobe();

        } catch (error) {

            console.error("GHOST PROTOCOL 3D ERROR:", error);

        }

    } else if (globeCanvas) {

        console.warn("Three.js library is unavailable.");

    }


    // =====================================
    // 09. GSAP SCROLL ANIMATIONS
    // =====================================

    if (window.gsap && window.ScrollTrigger) {

        try {

            gsap.registerPlugin(ScrollTrigger);

            const animatedElements = gsap.utils.toArray(
                ".section-heading, .skill-card, .project-card, .stat-card, .about-content, .contact-layout"
            );

            animatedElements.forEach(element => {

                gsap.from(element, {

                    opacity: 0,
                    y: 35,
                    duration: 0.8,
                    ease: "power2.out",

                    scrollTrigger: {

                        trigger: element,
                        start: "top 88%",
                        once: true

                    }

                });

            });

        } catch (error) {

            console.warn("GSAP animation unavailable:", error);

        }

    }


    // =====================================
    // 10. CONTACT FORM VALIDATION
    // =====================================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            const name = document.getElementById("name");
            const email = document.getElementById("email");
            const subject = document.getElementById("subject");
            const message = document.getElementById("message");

            const status = document.getElementById("formStatus");

            if (!name || !email || !subject || !message || !status) {
                return;
            }

            if (!contactForm.reportValidity()) return;

            status.textContent =
                "Message validated. An email service is not connected yet.";

            console.log("GHOST PROTOCOL CONTACT FORM:", {

                name: name.value.trim(),
                email: email.value.trim(),
                subject: subject.value.trim(),
                message: message.value.trim()

            });

        });

    }


    // =====================================
    // 11. SCROLL PROGRESS
    // =====================================

    const progressBar = document.getElementById("scrollProgress");

    const backTop = document.getElementById("backTop");

    let scrollTicking = false;

    function updateScrollUI() {

        const scrollTop = window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        if (progressBar) {

            const progress = scrollHeight > 0
                ? (scrollTop / scrollHeight) * 100
                : 0;

            progressBar.style.width = progress + "%";

        }

        if (backTop) {

            backTop.classList.toggle(
                "visible",
                scrollTop > 450
            );

        }

        scrollTicking = false;

    }

    window.addEventListener("scroll", () => {

        if (!scrollTicking) {

            requestAnimationFrame(updateScrollUI);

            scrollTicking = true;

        }

    }, { passive: true });

    updateScrollUI();


    // =====================================
    // 12. BACK TO TOP
    // =====================================

    if (backTop) {

        backTop.addEventListener("click", () => {

            window.scrollTo({

                top: 0,
                behavior: "smooth"

            });

        });

    }


    // =====================================
    // 13. SYSTEM READY
    // =====================================

    console.log(
        "%c GHOST PROTOCOL ONLINE ",
        "background:#00d9ff;color:#00121c;font-weight:bold;padding:10px;"
    );

    console.log("All available interface systems initialized.");

});
