/* =========================================
   GHOST PROTOCOL — ULTRA EDITION
   COMPLETE JAVASCRIPT SYSTEM
========================================= */

"use strict";


/* =========================================
   01. INITIALIZATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    initializePreloader();

    initializeNavigation();

    initializeTypingAnimation();

    initializeDigitalClock();

    initializeStatistics();

    initializeRadar();

    initializeHolographicHUD();

    initializeThreeJS();

    initializeGSAP();

    initializeContactForm();

    initializeScrollProgress();

    initializeBackToTop();

});


/* =========================================
   02. PRELOADER SYSTEM
========================================= */

function initializePreloader() {

    const preloader = document.getElementById("preloader");

    if (!preloader) return;

    window.addEventListener("load", () => {

        setTimeout(() => {

            preloader.classList.add("hide");

        }, 1200);

    });

}


/* =========================================
   03. MOBILE NAVIGATION
========================================= */

function initializeNavigation() {

    const menuToggle = document.getElementById("menuToggle");

    const navigation = document.getElementById("navigation");

    if (!menuToggle || !navigation) return;

    menuToggle.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });


    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });


    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {

            navigation.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        }

    });

}


/* =========================================
   04. TYPING ANIMATION
========================================= */

function initializeTypingAnimation() {

    const typingElement = document.getElementById("typingText");

    if (!typingElement) return;

    const messages = [

        "FULL STACK DEVELOPER",

        "CREATIVE TECHNOLOGIST",

        "DIGITAL INNOVATOR",

        "PROBLEM SOLVER",

        "FUTURE BUILDER"

    ];

    let messageIndex = 0;

    let characterIndex = 0;

    let deleting = false;


    function typeEffect() {

        const currentMessage = messages[messageIndex];

        if (!deleting) {

            typingElement.textContent =
                currentMessage.substring(0, characterIndex + 1);

            characterIndex++;

            if (characterIndex === currentMessage.length) {

                deleting = true;

                setTimeout(typeEffect, 1600);

                return;

            }

        } else {

            typingElement.textContent =
                currentMessage.substring(0, characterIndex - 1);

            characterIndex--;

            if (characterIndex === 0) {

                deleting = false;

                messageIndex = (messageIndex + 1) % messages.length;

            }

        }

        setTimeout(typeEffect, deleting ? 45 : 85);

    }

    typeEffect();

}


/* =========================================
   05. DIGITAL CLOCK
========================================= */

function initializeDigitalClock() {

    const clock = document.getElementById("clock");

    if (!clock) return;


    function updateClock() {

        const now = new Date();

        clock.textContent = now.toLocaleTimeString(
            "en-GB",
            {
                hour12: false,
                timeZone: "Asia/Dhaka"
            }
        );

    }

    updateClock();

    setInterval(updateClock, 1000);

}


/* =========================================
   06. ANIMATED STATISTICS
========================================= */

function initializeStatistics() {

    const counters = document.querySelectorAll(".counter");

    if (!counters.length) return;


    const observer = new IntersectionObserver((entries, obs) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const counter = entry.target;

            const target = Number(counter.dataset.target);

            if (!Number.isFinite(target)) {

                obs.unobserve(counter);

                return;

            }

            let current = 0;

            const duration = 1800;

            const stepTime = 20;

            const increment = target / (duration / stepTime);


            const timer = setInterval(() => {

                current += increment;

                if (current >= target) {

                    current = target;

                    clearInterval(timer);

                }

                counter.textContent = Math.floor(current);

            }, stepTime);


            obs.unobserve(counter);

        });

    }, {
        threshold: 0.5
    });


    counters.forEach(counter => observer.observe(counter));

}


/* =========================================
   07. RADAR SYSTEM
========================================= */

function initializeRadar() {

    const scanStatus = document.getElementById("scanStatus");

    if (!scanStatus) return;

    const statuses = [

        "SCANNING...",

        "TARGET FOUND",

        "ANALYZING...",

        "AREA SECURE"

    ];

    let index = 0;


    setInterval(() => {

        index = (index + 1) % statuses.length;

        scanStatus.textContent = statuses[index];

    }, 2500);

}


/* =========================================
   08. HOLOGRAPHIC HUD
========================================= */

function initializeHolographicHUD() {

    const signalValue = document.getElementById("signalValue");

    const coordinates = document.getElementById("coordinates");


    if (signalValue) {

        setInterval(() => {

            const signal = (97 + Math.random() * 2.9).toFixed(1);

            signalValue.textContent = signal + "%";

        }, 2000);

    }


    if (coordinates) {

        let latitude = 0;

        let longitude = 0;


        setInterval(() => {

            latitude += (Math.random() - 0.5) * 0.02;

            longitude += (Math.random() - 0.5) * 0.02;

            const lat = latitude.toFixed(3);

            const lon = longitude.toFixed(3);

            coordinates.textContent = `${lat} / ${lon}`;

        }, 1500);

    }


    document.querySelectorAll(".hud-panel").forEach(panel => {

        panel.addEventListener("mouseenter", () => {

            panel.style.borderColor = "#00f5ff";

            panel.style.boxShadow =
                "0 0 25px rgba(0,245,255,0.5)";

        });


        panel.addEventListener("mouseleave", () => {

            panel.style.borderColor = "rgba(0,245,255,0.20)";

            panel.style.boxShadow =
                "0 0 10px rgba(0,245,255,0.2)";

        });

    });

}


/* =========================================
   09. THREE.JS HOLOGRAPHIC GLOBE
========================================= */

function initializeThreeJS() {

    const canvas = document.getElementById("globeCanvas");

    if (!canvas) return;

    if (typeof THREE === "undefined") {

        console.error("Three.js library not loaded.");

        return;

    }


    const wrapper = canvas.parentElement;

    const scene = new THREE.Scene();


    // CAMERA

    const camera = new THREE.PerspectiveCamera(

        45,

        1,

        0.1,

        1000

    );

    camera.position.z = 5;


    // RENDERER

    let renderer;

    try {

        renderer = new THREE.WebGLRenderer({

            canvas: canvas,

            alpha: true,

            antialias: true

        });

    } catch (error) {

        console.error("WebGL initialization failed:", error);

        return;

    }


    renderer.setPixelRatio(

        Math.min(window.devicePixelRatio || 1, 2)

    );


    // MAIN GLOBE

    const globeGeometry = new THREE.SphereGeometry(

        1.35,

        40,

        40

    );


    const globeMaterial = new THREE.MeshBasicMaterial({

        color: 0x00eaff,

        wireframe: true,

        transparent: true,

        opacity: 0.75

    });


    const globe = new THREE.Mesh(

        globeGeometry,

        globeMaterial

    );


    scene.add(globe);


    // INNER GLOBE

    const innerGeometry = new THREE.SphereGeometry(

        1.29,

        32,

        32

    );


    const innerMaterial = new THREE.MeshBasicMaterial({

        color: 0x0077ff,

        transparent: true,

        opacity: 0.055

    });


    const innerGlobe = new THREE.Mesh(

        innerGeometry,

        innerMaterial

    );


    scene.add(innerGlobe);


    // ORBITAL RINGS

    const orbitalRings = [];


    for (let i = 0; i < 3; i++) {

        const ringGeometry = new THREE.TorusGeometry(

            1.75 + i * 0.15,

            0.008,

            8,

            100

        );


        const ringMaterial = new THREE.MeshBasicMaterial({

            color: i % 2 === 0 ? 0x00f5ff : 0x0077ff,

            transparent: true,

            opacity: 0.6

        });


        const ring = new THREE.Mesh(

            ringGeometry,

            ringMaterial

        );


        ring.rotation.x = Math.PI / 2 + i * 0.4;

        ring.rotation.y = i * 0.5;


        scene.add(ring);

        orbitalRings.push(ring);

    }


    // FLOATING PARTICLES

    const particleCount = 900;

    const particlePositions = new Float32Array(

        particleCount * 3

    );


    for (let i = 0; i < particleCount; i++) {

        const index = i * 3;

        particlePositions[index] = (Math.random() - 0.5) * 8;

        particlePositions[index + 1] = (Math.random() - 0.5) * 8;

        particlePositions[index + 2] = (Math.random() - 0.5) * 8;

    }


    const particleGeometry = new THREE.BufferGeometry();


    particleGeometry.setAttribute(

        "position",

        new THREE.BufferAttribute(particlePositions, 3)

    );


    const particleMaterial = new THREE.PointsMaterial({

        color: 0x00eaff,

        size: 0.018,

        transparent: true,

        opacity: 0.75

    });


    const particles = new THREE.Points(

        particleGeometry,

        particleMaterial

    );


    scene.add(particles);


    // MOUSE INTERACTION

    let mouseX = 0;

    let mouseY = 0;

    let targetRotationX = 0;

    let targetRotationY = 0;


    wrapper.addEventListener("pointermove", event => {

        const rect = wrapper.getBoundingClientRect();

        mouseX = (

            (event.clientX - rect.left) / rect.width

        ) * 2 - 1;


        mouseY = -(

            (event.clientY - rect.top) / rect.height

        ) * 2 + 1;


        targetRotationY = mouseX * 0.5;

        targetRotationX = mouseY * 0.3;

    });


    wrapper.addEventListener("pointerleave", () => {

        targetRotationX = 0;

        targetRotationY = 0;

    });


    // RESPONSIVE RENDERER

    function resizeRenderer() {

        const width = wrapper.clientWidth;

        const height = wrapper.clientHeight;

        if (!width || !height) return;

        renderer.setSize(width, height, false);

        camera.aspect = width / height;

        camera.updateProjectionMatrix();

    }


    resizeRenderer();

    const resizeObserver = new ResizeObserver(resizeRenderer);

    resizeObserver.observe(wrapper);


    // ANIMATION LOOP

    let animationFrame;


    function animate() {

        animationFrame = requestAnimationFrame(animate);


        globe.rotation.y += 0.0025;

        globe.rotation.x += 0.0005;


        innerGlobe.rotation.y -= 0.0015;


        globe.rotation.y +=

            (targetRotationY - globe.rotation.y) * 0.015;


        globe.rotation.x +=

            (targetRotationX - globe.rotation.x) * 0.015;


        orbitalRings.forEach((ring, index) => {

            ring.rotation.z += 0.001 + index * 0.0005;

        });


        particles.rotation.y += 0.0003;

        particles.rotation.x += 0.0001;


        renderer.render(scene, camera);

    }


    animate();


    // CLEANUP

    window.addEventListener("pagehide", () => {

        cancelAnimationFrame(animationFrame);

        resizeObserver.disconnect();

        globeGeometry.dispose();

        globeMaterial.dispose();

        innerGeometry.dispose();

        innerMaterial.dispose();

        particleGeometry.dispose();

        particleMaterial.dispose();

        orbitalRings.forEach(ring => {

            ring.geometry.dispose();

            ring.material.dispose();

        });

        renderer.dispose();

    }, { once: true });

}


/* =========================================
   10. GSAP SCROLL ANIMATIONS
========================================= */

function initializeGSAP() {

    if (

        typeof gsap === "undefined" ||

        typeof ScrollTrigger === "undefined"

    ) {

        console.warn("GSAP or ScrollTrigger not loaded.");

        return;

    }


    gsap.registerPlugin(ScrollTrigger);


    // SECTION REVEAL

    gsap.utils.toArray(".section-heading").forEach(heading => {

        gsap.from(heading, {

            opacity: 0,

            y: 45,

            duration: 0.9,

            ease: "power3.out",

            scrollTrigger: {

                trigger: heading,

                start: "top 88%",

                once: true

            }

        });

    });


    // CARD ANIMATION

    const animatedCards = document.querySelectorAll(

        ".skill-card, .project-card, .service-card, " +
        ".stat-card, .technology-card, .certificate-card"

    );


    animatedCards.forEach(card => {

        gsap.from(card, {

            opacity: 0,

            y: 35,

            duration: 0.65,

            ease: "power2.out",

            scrollTrigger: {

                trigger: card,

                start: "top 92%",

                once: true

            }

        });

    });


    // HERO ENTRANCE

    gsap.from(".hero-content", {

        opacity: 0,

        x: -60,

        duration: 1.2,

        ease: "power3.out",

        delay: 0.2

    });


    // FINAL CTA

    gsap.from(".final-cta h2", {

        opacity: 0,

        y: 30,

        duration: 1,

        scrollTrigger: {

            trigger: ".final-cta",

            start: "top 85%",

            once: true

        }

    });

}


/* =========================================
   11. CONTACT FORM VALIDATION
========================================= */

function initializeContactForm() {

    const form = document.getElementById("contactForm");

    if (!form) return;


    let statusMessage = document.getElementById("formStatus");


    if (!statusMessage) {

        statusMessage = document.createElement("p");

        statusMessage.id = "formStatus";

        statusMessage.setAttribute("role", "status");

        statusMessage.style.marginTop = "15px";

        statusMessage.style.fontSize = "12px";

        statusMessage.style.color = "#00ff9d";

        form.appendChild(statusMessage);

    }


    form.addEventListener("submit", event => {

        event.preventDefault();


        if (!form.reportValidity()) return;


        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const subject = document.getElementById("subject").value.trim();

        const message = document.getElementById("message").value.trim();


        if (!name || !email || !subject || !message) {

            statusMessage.textContent =
                "ERROR: COMPLETE ALL REQUIRED FIELDS.";

            statusMessage.style.color = "#ff7070";

            return;

        }


        statusMessage.textContent =
            "FORM VALIDATED. CONNECT A BACKEND OR EMAIL SERVICE TO SEND MESSAGES.";

        statusMessage.style.color = "#00ff9d";


        console.log("Contact form data:", {

            name,

            email,

            subject,

            message

        });


        form.reset();

    });

}


/* =========================================
   12. SCROLL PROGRESS BAR
========================================= */

function initializeScrollProgress() {

    const progressBar = document.createElement("div");

    progressBar.id = "scrollProgress";


    Object.assign(progressBar.style, {

        position: "fixed",

        top: "0",

        left: "0",

        width: "0%",

        height: "3px",

        background: "#00f5ff",

        boxShadow: "0 0 12px #00f5ff",

        zIndex: "2000",

        transition: "width 0.1s linear"

    });


    document.body.appendChild(progressBar);


    function updateProgress() {

        const scrollTop = window.scrollY;

        const scrollHeight =

            document.documentElement.scrollHeight -

            window.innerHeight;


        const progress = scrollHeight > 0

            ? (scrollTop / scrollHeight) * 100

            : 0;


        progressBar.style.width = progress + "%";

    }


    window.addEventListener("scroll", updateProgress, {

        passive: true

    });


    updateProgress();

}


/* =========================================
   13. BACK TO TOP
========================================= */

function initializeBackToTop() {

    const backTop = document.querySelector(".back-top");

    if (!backTop) return;


    backTop.addEventListener("click", event => {

        event.preventDefault();

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


/* =========================================
   14. CONSOLE SYSTEM
========================================= */

console.log(

    "%c GHOST PROTOCOL ",

    "background:#00f5ff;color:#000;font-size:20px;font-weight:bold;padding:10px;"

);


console.log(

    "%c ULTRA SYSTEM INITIALIZED ",

    "color:#00ff9d;font-size:13px;font-weight:bold;"

);


/* =========================================
   END OF GHOST PROTOCOL
========================================= */
