// Welcome Message

console.log("Welcome to My AI Portfolio!");


// Navbar Active Link

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {
            item.style.color = "#aaa";
        });

        link.style.color = "#a855f7";

    });

});


// Project Card Animation

const cards = document.querySelectorAll(
    ".project-card, .skill-card"
);

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-7px)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0)";
    });

});
