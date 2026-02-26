// ================= HERO BACKGROUND SLIDER =================

const hero = document.querySelector(".hero");

const heroImages = [
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b",
    "https://images.unsplash.com/photo-1510511459019-5dda7724fd87",
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
    "https://images.unsplash.com/photo-1526378722484-bd91ca387e72",
    "https://images.unsplash.com/photo-1518770660439-4636190af475"
];

let heroIndex = 0;

function changeHeroBackground() {
    hero.style.backgroundImage = `url(${heroImages[heroIndex]})`;
    heroIndex = (heroIndex + 1) % heroImages.length;
}

changeHeroBackground();
setInterval(changeHeroBackground, 2000);


// ================= SMOOTH SCROLL FOR NAV LINKS =================

document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});


// ================= HERO BUTTON SCROLL =================

const heroButton = document.querySelector(".hero button");

if (heroButton) {
    heroButton.addEventListener("click", function () {
        document.querySelector("#cyber").scrollIntoView({
            behavior: "smooth"
        });
    });
}


// ================= QUIZ FUNCTION =================

const safeBtn = document.getElementById("safeBtn");
const dangerBtn = document.getElementById("dangerBtn");
const quizResult = document.getElementById("quizResult");

if (safeBtn && dangerBtn) {

    safeBtn.addEventListener("click", function () {
        quizResult.textContent = "❌ Incorrect! This is a phishing attempt.";
        quizResult.style.color = "red";
    });

    dangerBtn.addEventListener("click", function () {
        quizResult.textContent = "✅ Correct! This message is suspicious and likely a scam.";
        quizResult.style.color = "green";
    });
}


// ================= SCROLL REVEAL ANIMATION =================

const revealElements = document.querySelectorAll(".card, .info-card");

function revealOnScroll() {
    const windowHeight = window.innerHeight;

    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
}

// Initial styles for animation
revealElements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition = "all 0.6s ease";
});

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();