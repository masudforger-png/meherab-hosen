/* =====================================
   PROJECT GHOST PROTOCOL
   JAVASCRIPT INTERACTION ENGINE
===================================== */


// SYSTEM INITIALIZATION

console.log(
    "%c GHOST PROTOCOL ",
    "background:#030712;color:#00f5ff;font-size:25px;font-weight:bold;"
);

console.log("SYSTEM STATUS: ONLINE");

console.log("GLITCH ENGINE: ACTIVE");

console.log("RADAR SYSTEM: ACTIVE");


// DIGITAL CLOCK

function updateClock() {

    const clock = document.getElementById("clock");

    const now = new Date();

    const time = now.toLocaleTimeString("en-US", {
        hour12: false
    });

    clock.textContent = time;

}

updateClock();

setInterval(updateClock, 1000);


// TYPING ANIMATION

const typingText = document.getElementById("typingText");

const messages = [

    "DIGITAL INTELLIGENCE SYSTEM",

    "CREATIVE DEVELOPER",

    "BUILDING THE FUTURE",

    "WELCOME TO GHOST PROTOCOL"

];

let messageIndex = 0;

let characterIndex = 0;

let deleting = false;


function typingAnimation() {

    const currentMessage = messages[messageIndex];

    if (!deleting) {

        typingText.textContent =
            currentMessage.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentMessage.length) {

            deleting = true;

            setTimeout(typingAnimation, 1500);

            return;

        }

    } else {

        typingText.textContent =
            currentMessage.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {

            deleting = false;

            messageIndex =
                (messageIndex + 1) % messages.length;

        }

    }

    setTimeout(typingAnimation, deleting ? 40 : 90);

}

typingAnimation();


// RADAR STATUS

const scanStatus = document.getElementById("scanStatus");

const radarMessages = [

    "SCANNING...",

    "ANALYZING...",

    "SIGNAL ACTIVE...",

    "SYSTEM READY..."

];

let radarIndex = 0;


setInterval(() => {

    radarIndex = (radarIndex + 1) % radarMessages.length;

    scanStatus.textContent = radarMessages[radarIndex];

}, 2500);


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");

const navigation = document.getElementById("navigation");


menuToggle.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// CLOSE MOBILE MENU AFTER CLICK

const navLinks = document.querySelectorAll("nav a");


navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navigation.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// SYSTEM ONLINE MESSAGE

window.addEventListener("load", () => {

    console.log("GHOST PROTOCOL INITIALIZED");

    console.log("ALL INTERFACES READY");

});

/* ==================================
   GHOST PROTOCOL
   THREE.JS 3D ENGINE
================================== */

const canvas = document.getElementById("globeCanvas");

if (canvas && window.THREE) {

    // SCENE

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

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );


    // GLOBE GROUP

    const globeGroup = new THREE.Group();

    scene.add(globeGroup);


    // MAIN GLOBE

    const globeGeometry = new THREE.SphereGeometry(
        1.25,
        40,
        40
    );

    const globeMaterial = new THREE.MeshBasicMaterial({
        color: 0x00f5ff,
        wireframe: true,
        transparent: true,
        opacity: 0.65
    });

    const globe = new THREE.Mesh(
        globeGeometry,
        globeMaterial
    );

    globeGroup.add(globe);


    // INNER GLOBE

    const innerGeometry = new THREE.SphereGeometry(
        1.15,
        32,
        32
    );

    const innerMaterial = new THREE.MeshBasicMaterial({
        color: 0x00aaff,
        transparent: true,
        opacity: 0.04
    });

    const innerGlobe = new THREE.Mesh(
        innerGeometry,
        innerMaterial
    );

    globeGroup.add(innerGlobe);


    // ORBITAL RINGS

    const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0x00f5ff,
        transparent: true,
        opacity: 0.6
    });


    function createRing(radius, rotation) {

        const geometry = new THREE.TorusGeometry(
            radius,
            0.008,
            8,
            120
        );

        const ring = new THREE.Mesh(
            geometry,
            ringMaterial.clone()
        );

        ring.rotation.x = rotation;

        globeGroup.add(ring);

        return ring;

    }


    const ringOne = createRing(1.55, 1.2);

    const ringTwo = createRing(1.7, 0.5);

    const ringThree = createRing(1.85, 2.0);


    // PARTICLES

    const particleCount = 900;

    const positions = new Float32Array(
        particleCount * 3
    );


    for (let i = 0; i < particleCount; i++) {

        positions[i * 3] =
            (Math.random() - 0.5) * 9;

        positions[i * 3 + 1] =
            (Math.random() - 0.5) * 9;

        positions[i * 3 + 2] =
            (Math.random() - 0.5) * 9;

    }


    const particleGeometry = new THREE.BufferGeometry();

    particleGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
    );


    const particleMaterial = new THREE.PointsMaterial({

        color: 0x00f5ff,

        size: 0.018,

        transparent: true,

        opacity: 0.7

    });


    const particles = new THREE.Points(
        particleGeometry,
        particleMaterial
    );

    scene.add(particles);


    // MOUSE INTERACTION

    let mouseX = 0;

    let mouseY = 0;

    canvas.addEventListener("pointermove", (event) => {

        const rect = canvas.getBoundingClientRect();

        mouseX =
            ((event.clientX - rect.left) / rect.width - 0.5) * 2;

        mouseY =
            ((event.clientY - rect.top) / rect.height - 0.5) * 2;

    });


    canvas.addEventListener("pointerleave", () => {

        mouseX = 0;

        mouseY = 0;

    });


    // RESIZE SYSTEM

    function resizeGlobe() {

        const width = canvas.clientWidth;

        const height = canvas.clientHeight;

        if (!width || !height) return;

        camera.aspect = width / height;

        camera.updateProjectionMatrix();

        renderer.setSize(width, height, false);

    }


    window.addEventListener("resize", resizeGlobe);

    resizeGlobe();


    // ANIMATION ENGINE

    function animateGlobe() {

        requestAnimationFrame(animateGlobe);

        // Globe Rotation

        globe.rotation.y += 0.002;

        innerGlobe.rotation.y -= 0.001;


        // Orbital Rotation

        ringOne.rotation.z += 0.002;

        ringTwo.rotation.y += 0.003;

        ringThree.rotation.x += 0.001;


        // Particle Rotation

        particles.rotation.y += 0.0003;


        // Mouse Interaction

        globeGroup.rotation.x +=
            (mouseY * 0.2 - globeGroup.rotation.x) * 0.02;

        globeGroup.rotation.y +=
            (mouseX * 0.2 - globeGroup.rotation.y) * 0.02;


        // Render

        renderer.render(scene, camera);

    }


    animateGlobe();


    console.log("3D HOLOGRAPHIC ENGINE: ONLINE");

       }

/* =================================
   GHOST PROTOCOL
   HUD INTERACTION ENGINE
================================= */

// SIGNAL DISPLAY

const signalValue = document.getElementById("signalValue");

function updateSignal() {

    const signal = (97 + Math.random() * 2.9).toFixed(1);

    signalValue.textContent = signal + "%";

}

setInterval(updateSignal, 2000);


// DIGITAL COORDINATES

const coordinates = document.getElementById("coordinates");

let coordinateX = 0;

let coordinateY = 0;

function updateCoordinates() {

    coordinateX += Math.random() * 0.02;

    coordinateY += Math.random() * 0.02;

    coordinates.textContent =
        coordinateX.toFixed(3) +
        " / " +
        coordinateY.toFixed(3);

}

setInterval(updateCoordinates, 1500);


// HUD PANEL INTERACTION

const hudPanels = document.querySelectorAll(".hud-panel");

hudPanels.forEach(panel => {

    panel.addEventListener("mouseenter", () => {

        panel.style.borderColor = "#00f5ff";

        panel.style.boxShadow =
            "0 0 25px rgba(0,245,255,.25)";

    });

    panel.addEventListener("mouseleave", () => {

        panel.style.borderColor =
            "rgba(0,245,255,.4)";

        panel.style.boxShadow =
            "0 0 15px rgba(0,245,255,.08)";

    });

});

console.log("HOLOGRAPHIC HUD: ONLINE");
console.log("TARGET TRACKING: SIMULATED");
console.log("INTELLIGENCE PANELS: ACTIVE");
