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
