document.addEventListener("DOMContentLoaded", function () {

    "use strict";

    // ==================================
    // 01. PRELOADER FIX
    // ==================================

    let preloaderHidden = false;

    function hidePreloader() {

        if (preloaderHidden) return;

        preloaderHidden = true;

        const preloader = document.getElementById("preloader");

        if (preloader) {

            preloader.classList.add("hide");

            setTimeout(() => {
                preloader.style.display = "none";
            }, 600);

        }

    }

    window.addEventListener("load", hidePreloader);

    // Fallback: Never stay loading forever.
    setTimeout(hidePreloader, 2500);


    // ==================================
    // 02. MOBILE NAVIGATION
    // ==================================

    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", function () {

            navigation.classList.toggle("active");

        });

        navigation.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {
                navigation.classList.remove("active");
            });

        });

    }


    // ==================================
    // 03. TYPING ANIMATION
    // ==================================

    const typingText = document.getElementById("typingText");

    if (typingText) {

        const words = [
            "WEB DEVELOPER",
            "TECH ENTHUSIAST",
            "DIGITAL CREATOR",
            "FUTURE ENGINEER"
        ];

        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {

            const currentWord = words[wordIndex];

            typingText.textContent = currentWord.substring(
                0,
                charIndex
            );

            if (!deleting) {

                charIndex++;

                if (charIndex > currentWord.length) {

                    deleting = true;

                    setTimeout(typeEffect, 1000);

                    return;

                }

            } else {

                charIndex--;

                if (charIndex < 0) {

                    deleting = false;
                    charIndex = 0;

                    wordIndex = (wordIndex + 1) % words.length;

                }

            }

            setTimeout(typeEffect, deleting ? 45 : 90);

        }

        typeEffect();

    }


    // ==================================
    // 04. DIGITAL CLOCK
    // ==================================

    const clock = document.getElementById("clock");

    function updateClock() {

        if (!clock) return;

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

    }

    updateClock();

    setInterval(updateClock, 1000);


    // ==================================
    // 05. COUNTER ANIMATION
    // ==================================

    const counters = document.querySelectorAll(".counter");

    const counterObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const counter = entry.target;
            const target = Number(counter.dataset.target);

            if (!Number.isFinite(target)) return;

            let current = 0;

            const increment = Math.max(1, Math.ceil(target / 70));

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

    });

    counters.forEach(counter => counterObserver.observe(counter));


    // ==================================
    // 06. HUD DEMO ANIMATION
    // ==================================

    const signalValue = document.getElementById("signalValue");

    const coordinates = document.getElementById("coordinates");

    setInterval(() => {

        if (signalValue) {

            signalValue.textContent =
                (97 + Math.random() * 2.9).toFixed(1) + "%";

        }

        if (coordinates) {

            coordinates.textContent =
                (Math.random() * 90).toFixed(3) +
                " / " +
                (Math.random() * 90).toFixed(3);

        }

    }, 2000);


    // ==================================
    // 07. THREE.JS 3D GLOBE
    // ==================================

    const canvas = document.getElementById("globeCanvas");

    if (canvas && window.THREE) {

        try {

            const scene = new THREE.Scene();

            const camera = new THREE.PerspectiveCamera(
                45,
                1,
                0.1,
                1000
            );

            camera.position.z = 6;

            const renderer = new THREE.WebGLRenderer({
                canvas: canvas,
                alpha: true,
                antialias: true
            });

            renderer.setPixelRatio(
                Math.min(window.devicePixelRatio || 1, 1.5)
            );

            const globeGroup = new THREE.Group();

            scene.add(globeGroup);

            // Main Globe

            const globeGeometry = new THREE.SphereGeometry(
                1.5,
                32,
                32
            );

            const globeMaterial = new THREE.MeshBasicMaterial({
                color: 0x00d9ff,
                wireframe: true,
                transparent: true,
                opacity: 0.65
            });

            const globe = new THREE.Mesh(
                globeGeometry,
                globeMaterial
            );

            globeGroup.add(globe);

            // Inner Globe

            const innerGeometry = new THREE.SphereGeometry(
                1.35,
                24,
                24
            );

            const innerMaterial = new THREE.MeshBasicMaterial({
                color: 0x0875aa,
                transparent: true,
                opacity: 0.07
            });

            const innerGlobe = new THREE.Mesh(
                innerGeometry,
                innerMaterial
            );

            globeGroup.add(innerGlobe);

            // Orbit Rings

            for (let i = 0; i < 3; i++) {

                const ringGeometry = new THREE.TorusGeometry(
                    2 + i * 0.15,
                    0.008,
                    8,
                    100
                );

                const ringMaterial = new THREE.MeshBasicMaterial({
                    color: 0x00d9ff,
                    transparent: true,
                    opacity: 0.4
                });

                const ring = new THREE.Mesh(
                    ringGeometry,
                    ringMaterial
                );

                ring.rotation.x = Math.PI / 2 + i * 0.5;

                globeGroup.add(ring);

            }

            // Particles

            const particleGeometry = new THREE.BufferGeometry();

            const particleCount = 500;

            const positions = new Float32Array(
                particleCount * 3
            );

            for (let i = 0; i < particleCount; i++) {

                positions[i * 3] = (Math.random() - 0.5) * 10;

                positions[i * 3 + 1] =
                    (Math.random() - 0.5) * 10;

                positions[i * 3 + 2] =
                    (Math.random() - 0.5) * 10;

            }

            particleGeometry.setAttribute(
                "position",
                new THREE.BufferAttribute(positions, 3)
            );

            const particleMaterial = new THREE.PointsMaterial({
                color: 0x00d9ff,
                size: 0.025,
                transparent: true,
                opacity: 0.7
            });

            const particles = new THREE.Points(
                particleGeometry,
                particleMaterial
            );

            scene.add(particles);

            // Mouse Interaction

            let targetRotationX = 0;
            let targetRotationY = 0;

            window.addEventListener("pointermove", event => {

                targetRotationY =
                    (event.clientX / window.innerWidth - 0.5) * 0.5;

                targetRotationX =
                    (event.clientY / window.innerHeight - 0.5) * 0.3;

            }, { passive: true });


            // Resize

            function resizeGlobe() {

                const width = canvas.clientWidth;
                const height = canvas.clientHeight;

                if (!width || !height) return;

                camera.aspect = width / height;

                camera.updateProjectionMatrix();

                renderer.setSize(width, height, false);

            }

            const resizeObserver = new ResizeObserver(resizeGlobe);

            resizeObserver.observe(canvas);

            resizeGlobe();


            // Animation

            let animationId;

            function animate() {

                animationId = requestAnimationFrame(animate);

                globe.rotation.y += 0.002;

                globeGroup.rotation.y += 0.001;

                globeGroup.rotation.y +=
                    (targetRotationY - globeGroup.rotation.y) * 0.015;

                globeGroup.rotation.x +=
                    (targetRotationX - globeGroup.rotation.x) * 0.015;

                particles.rotation.y += 0.0003;

                renderer.render(scene, camera);

            }

            animate();

            document.addEventListener("visibilitychange", () => {

                if (document.hidden) {

                    cancelAnimationFrame(animationId);

                } else {

                    cancelAnimationFrame(animationId);
                    animate();

                }

            });

        } catch (error) {

            console.error("3D Globe Error:", error);

        }

    }


    // ==================================
    // 08. GSAP ANIMATIONS
    // ==================================

    if (window.gsap && window.ScrollTrigger) {

        gsap.registerPlugin(ScrollTrigger);

        gsap.utils.toArray(
            ".section-heading, .skill-card, .project-card, .stat-card"
        ).forEach(element => {

            gsap.from(element, {

                opacity: 0,
                y: 35,
                duration: 0.8,

                scrollTrigger: {
                    trigger: element,
                    start: "top 90%",
                    once: true
                }

            });

        });

    }


    // ==================================
    // 09. CONTACT FORM VALIDATION
    // ==================================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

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
                "Form validated successfully. Email service is not connected yet.";

            console.log("Contact Form Data:", {

                name: name.value,
                email: email.value,
                subject: subject.value,
                message: message.value

            });

        });

    }


    // ==================================
    // 10. SCROLL PROGRESS
    // ==================================

    const progressBar = document.getElementById("scrollProgress");

    function updateScrollProgress() {

        if (!progressBar) return;

        const scrollable =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = scrollable > 0
            ? (window.scrollY / scrollable) * 100
            : 0;

        progressBar.style.width = progress + "%";

    }

    window.addEventListener(
        "scroll",
        updateScrollProgress,
        { passive: true }
    );

    updateScrollProgress();


    // ==================================
    // 11. BACK TO TOP
    // ==================================

    const backTop = document.getElementById("backTop");

    if (backTop) {

        backTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // ==================================
    // 12. SYSTEM READY
    // ==================================

    console.log("%c GHOST PROTOCOL ONLINE ",
        "background:#00d9ff;color:#00111d;font-weight:bold;padding:10px;"
    );

});
