document.addEventListener("DOMContentLoaded", function () {

const preloader = document.querySelector(".preloader");
const website = document.querySelector(".website");
const progress = document.querySelector(".loader-progress");
const number = document.querySelector(".loader-number");

if (!preloader || !website || !progress || !number) {
    console.error("Loading elements not found!");
    return;
}

let loading = 0;

const interval = setInterval(function () {

    loading += 2;

    if (loading > 100) loading = 100;

    progress.style.width = loading + "%";
    number.textContent = loading + "%";

    if (loading >= 100) {

        clearInterval(interval);

        setTimeout(function () {

            preloader.style.transition = "opacity 1s ease";
            preloader.style.opacity = "0";

            setTimeout(function () {
                preloader.style.display = "none";
                website.classList.add("show");
            }, 1000);

        }, 500);
    }

}, 50);

});
