/* ==========================================
   1. YOUR PERSONAL INFORMATION
   ==========================================

   IMPORTANT:
   নিজের তথ্য শুধু এই অংশে পরিবর্তন করবে।
   Chatbot এই তথ্য ব্যবহার করে উত্তর দেবে।

   ========================================== */

const MY_PROFILE = {

    name: {
        en: "Your Name",
        bn: "আপনার নাম"
    },

    role: {
        en: "AI Developer & Full Stack Developer",
        bn: "AI Developer ও Full Stack Developer"
    },

    about: {
        en: `
        Hello! I am a passionate developer interested
        in Artificial Intelligence, programming,
        technology and modern web development.

        I enjoy building intelligent applications
        and solving real-world problems.
        `,

        bn: `
        আমি একজন প্রযুক্তিপ্রেমী ডেভেলপার।
        Artificial Intelligence, Programming
        এবং Web Development নিয়ে কাজ করতে
        ভালোবাসি।

        আমি নতুন প্রযুক্তি শিখতে এবং
        বাস্তব সমস্যার সমাধান করতে পছন্দ করি।
        `
    },

    skills: {
        en: `
        HTML, CSS, JavaScript, Python,
        Artificial Intelligence, Machine Learning,
        Data Analysis and Web Development.
        `,

        bn: `
        HTML, CSS, JavaScript, Python,
        Artificial Intelligence, Machine Learning,
        Data Analysis এবং Web Development।
        `
    },

    projects: {
        en: `
        Project 1: AI Assistant.
        Project 2: Data Analytics Dashboard.
        Project 3: Full Stack Web Application.

        Add your real project descriptions here.
        `,

        bn: `
        প্রজেক্ট ১: AI Assistant।
        প্রজেক্ট ২: Data Analytics Dashboard।
        প্রজেক্ট ৩: Full Stack Web Application।

        এখানে নিজের প্রজেক্টের বিস্তারিত লিখবে।
        `
    },

    education: {
        en: `
        Add your educational background here.
        Include your institution, qualification
        and academic achievements.
        `,

        bn: `
        এখানে নিজের শিক্ষাগত যোগ্যতা,
        প্রতিষ্ঠানের নাম এবং অর্জন লিখবে।
        `
    },

    experience: {
        en: `
        Add your professional experience,
        internships, freelance work and
        professional achievements here.
        `,

        bn: `
        এখানে নিজের কাজের অভিজ্ঞতা,
        Internship, Freelancing এবং
        পেশাগত অর্জন লিখবে।
        `
    },

    contact: {
        en: `
        Email: your@email.com
        GitHub: github.com/yourusername
        LinkedIn: linkedin.com/in/yourusername
        `,

        bn: `
        Email: your@email.com
        GitHub: github.com/yourusername
        LinkedIn: linkedin.com/in/yourusername
        `
    }

};


/* ==========================================
   2. LANGUAGE SYSTEM
   ========================================== */

let currentLanguage = "en";

const translations = {

    en: {

        navHome: "Home",
        navAbout: "About",
        navSkills: "Skills",
        navProjects: "Projects",
        navContact: "Contact",

        talk: "Let's Talk ↗",

        available: "Available for Opportunities",

        intro: "HELLO, I'M",

        heroDescription:
            "I build intelligent digital experiences, AI-powered applications and modern web solutions.",

        explore: "Explore Projects ↗",
        aboutMe: "About Me",

        aboutTitle: "About <b>Me</b>",
        skillsTitle: "My <b>Skills</b>",
        projectsTitle: "Featured <b>Projects</b>",
        educationTitle: "Education & <b>Experience</b>",
        contactTitle: "Let's Work <b>Together</b>",

        contactHeading: "Have an idea? Let's discuss.",

        contactDescription:
            "Feel free to contact me for projects and collaborations."

    },


    bn: {

        navHome: "হোম",
        navAbout: "আমার সম্পর্কে",
        navSkills: "দক্ষতা",
        navProjects: "প্রজেক্ট",
        navContact: "যোগাযোগ",

        talk: "যোগাযোগ করুন ↗",

        available: "নতুন কাজের সুযোগের জন্য প্রস্তুত",

        intro: "হ্যালো, আমি",

        heroDescription:
            "আমি AI-powered Application, আধুনিক Website এবং Intelligent Digital Solution তৈরি করি।",

        explore: "প্রজেক্ট দেখুন ↗",
        aboutMe: "আমার সম্পর্কে",

        aboutTitle: "আমার <b>সম্পর্কে</b>",
        skillsTitle: "আমার <b>দক্ষতা</b>",
        projectsTitle: "আমার <b>প্রজেক্ট</b>",
        educationTitle: "শিক্ষা ও <b>অভিজ্ঞতা</b>",
        contactTitle: "একসাথে <b>কাজ করি</b>",

        contactHeading: "আপনার কোনো আইডিয়া আছে? আলোচনা করি।",

        contactDescription:
            "প্রজেক্ট অথবা সহযোগিতার জন্য যোগাযোগ করতে পারেন।"

    }

};


/* LANGUAGE CHANGE */

const languageBtn = document.getElementById("languageBtn");

function updateLanguage() {

    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (translations[currentLanguage][key]) {

            element.innerHTML =
                translations[currentLanguage][key];

        }

    });

    languageBtn.textContent =
        currentLanguage === "en"
        ? "EN / বাংলা"
        : "বাংলা / EN";


    updateProfile();

    updateChatLanguage();

}


languageBtn.addEventListener("click", () => {

    currentLanguage =
        currentLanguage === "en" ? "bn" : "en";

    updateLanguage();

});


/* ==========================================
   3. UPDATE PERSONAL INFORMATION
   ========================================== */

function updateProfile() {

    const lang = currentLanguage;

    document.querySelector(".hero h1").innerHTML =
        `${MY_PROFILE.name[lang]}<br><span>${MY_PROFILE.role[lang]}</span>`;

    document.querySelector(".about-card h3").textContent =
        MY_PROFILE.name[lang];

    document.getElementById("aboutText").textContent =
        MY_PROFILE.about[lang];

}


/* ==========================================
   4. AI CHATBOT SYSTEM
   ========================================== */

const chatToggle = document.getElementById("chatToggle");

const chatWindow = document.getElementById("chatWindow");

const closeChat = document.getElementById("closeChat");

const chatForm = document.getElementById("chatForm");

const chatInput = document.getElementById("chatInput");

const chatMessages = document.getElementById("chatMessages");


/* OPEN CHATBOT */

chatToggle.addEventListener("click", () => {

    chatWindow.classList.toggle("open");

});


/* CLOSE CHATBOT */

closeChat.addEventListener("click", () => {

    chatWindow.classList.remove("open");

});


/* CHATBOT LANGUAGE */

function updateChatLanguage() {

    if (currentLanguage === "bn") {

        chatInput.placeholder = "আপনার প্রশ্ন লিখুন...";

        chatMessages.innerHTML = `
            <div class="bot-message">
                হ্যালো! 👋 আমি এই Portfolio-এর AI Assistant।

                এই ব্যক্তির সম্পর্কে, দক্ষতা,
                প্রজেক্ট, শিক্ষা অথবা অভিজ্ঞতা
                সম্পর্কে আমাকে প্রশ্ন করতে পারেন।
            </div>
        `;

    } else {

        chatInput.placeholder = "Ask me anything...";

        chatMessages.innerHTML = `
            <div class="bot-message">
                Hello! 👋 I'm the AI assistant.

                Ask me about this person's skills,
                projects, education or experience.
            </div>
        `;

    }

}


/* ADD CHAT MESSAGE */

function addMessage(message, type) {

    const messageElement = document.createElement("div");

    messageElement.className = type;

    messageElement.textContent = message;

    chatMessages.appendChild(messageElement);

    chatMessages.scrollTop =
        chatMessages.scrollHeight;

}


/* CHATBOT RESPONSE ENGINE */

function getAIResponse(question) {

    const q = question.toLowerCase();

    const profile = MY_PROFILE;

    const lang = currentLanguage;


    // GREETING

    if (
        /^(hi|hello|hey|hola)\b/.test(q) ||
        q.includes("হ্যালো") ||
        q.includes("আসসালামু")
    ) {

        return lang === "bn"
            ? `হ্যালো! আমি ${profile.name.bn}-এর AI Assistant। কী জানতে চান?`
            : `Hello! I am ${profile.name.en}'s AI Assistant. What would you like to know?`;

    }


    // NAME

    if (
        q.includes("name") ||
        q.includes("নাম") ||
        q.includes("who are you")
    ) {

        return lang === "bn"
            ? `এই Portfolio-এর মালিকের নাম ${profile.name.bn}।`
            : `The owner of this portfolio is ${profile.name.en}.`;

    }


    // ABOUT

    if (
        q.includes("about") ||
        q.includes("yourself") ||
        q.includes("who is") ||
        q.includes("পরিচয়") ||
        q.includes("সম্পর্কে") ||
        q.includes("কে")
    ) {

        return profile.about[lang];

    }


    // SKILLS

    if (
        q.includes("skill") ||
        q.includes("technology") ||
        q.includes("technologies") ||
        q.includes("দক্ষতা") ||
        q.includes("টেকনোলজি")
    ) {

        return lang === "bn"
            ? "তার দক্ষতাগুলো হলো:\n" + profile.skills.bn
            : "The skills include:\n" + profile.skills.en;

    }


    // PROJECTS

    if (
        q.includes("project") ||
        q.includes("work") ||
        q.includes("portfolio") ||
        q.includes("প্রজেক্ট") ||
        q.includes("কাজ")
    ) {

        return profile.projects[lang];

    }


    // EDUCATION

    if (
        q.includes("education") ||
        q.includes("study") ||
        q.includes("academic") ||
        q.includes("শিক্ষা") ||
        q.includes("পড়াশোনা")
    ) {

        return profile.education[lang];

    }


    // EXPERIENCE

    if (
        q.includes("experience") ||
        q.includes("career") ||
        q.includes("অভিজ্ঞতা") ||
        q.includes("ক্যারিয়ার")
    ) {

        return profile.experience[lang];

    }


    // CONTACT

    if (
        q.includes("contact") ||
        q.includes("email") ||
        q.includes("github") ||
        q.includes("linkedin") ||
        q.includes("যোগাযোগ") ||
        q.includes("ইমেইল")
    ) {

        return profile.contact[lang];

    }


    // DEFAULT RESPONSE

    return lang === "bn"

        ? "এই প্রশ্নের উত্তর আমার বর্তমান Profile Script-এ নেই। আপনি তার About, Skills, Projects, Education অথবা Contact সম্পর্কে জানতে পারেন।"

        : "I don't have information about that in my current Profile Script. You can ask about the person's About, Skills, Projects, Education or Contact.";

}


/* SEND CHAT MESSAGE */

chatForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const question = chatInput.value.trim();

    if (!question) return;


    // USER MESSAGE

    addMessage(question, "user-message");

    chatInput.value = "";


    // BOT RESPONSE

    setTimeout(() => {

        const response = getAIResponse(question);

        addMessage(response, "bot-message");

    }, 500);

});


/* QUICK QUESTIONS */

document.querySelectorAll(".chat-suggestions button")
.forEach(button => {

    button.addEventListener("click", () => {

        const question = button.dataset.question;

        addMessage(question, "user-message");

        setTimeout(() => {

            addMessage(
                getAIResponse(question),
                "bot-message"
            );

        }, 500);

    });

});


/* ==========================================
   5. MOUSE GLOW EFFECT
   ========================================== */

const mouseGlow = document.querySelector(".mouse-glow");

document.addEventListener("mousemove", event => {

    mouseGlow.style.left = event.clientX + "px";

    mouseGlow.style.top = event.clientY + "px";

});


/* ==========================================
   6. SCROLL REVEAL ANIMATION
   ========================================== */

const revealElements = document.querySelectorAll(
    ".content-section, .hero-content, .hero-visual"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.1
});


revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform = "translateY(35px)";

    element.style.transition = "all 0.8s ease";

    observer.observe(element);

});


/* ==========================================
   7. INITIALIZE PORTFOLIO
   ========================================== */

updateLanguage();

console.log("AI Portfolio Successfully Loaded!");

console.log("Portfolio AI Assistant Ready!");

// =====================================
// YOUR PERSONAL INFORMATION
// EDIT THIS SECTION ONLY
// =====================================

const MY_PROFILE = {

    name: "YOUR NAME",

    about: `
        WRITE YOUR ABOUT ME HERE.
        DESCRIBE YOUR BACKGROUND,
        INTERESTS AND CAREER GOALS.
    `,

    skills: `
        WRITE YOUR SKILLS HERE.
    `,

    projects: `
        WRITE YOUR PROJECT DETAILS HERE.
    `,

    education: `
        WRITE YOUR EDUCATION DETAILS HERE.
    `,

    experience: `
        WRITE YOUR EXPERIENCE HERE.
    `,

    contact: `
        WRITE YOUR CONTACT INFORMATION HERE.
    `

};
