const preloader = document.querySelector('.preloader');
const website = document.querySelector('.website');
const progress = document.querySelector('.loader-progress');
const number = document.querySelector('.loader-number');

let loading = 0;

const loadingInterval = setInterval(() => {

loading += Math.floor(Math.random() * 5) + 1;

if (loading >= 100) {
    loading = 100;
}

progress.style.width = loading + '%';
number.textContent = loading + '%';

if (loading === 100) {
    clearInterval(loadingInterval);

    setTimeout(() => {
        preloader.style.opacity = '0';

        setTimeout(() => {
            preloader.style.display = 'none';
            website.classList.add('show');
        }, 1000);

    }, 500);
}

}, 70);
