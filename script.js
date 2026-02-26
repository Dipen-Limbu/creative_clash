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

const quizForm = document.getElementById("quizForm");

if (quizForm) {
    quizForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const q1 = document.getElementById("q1").value;
        const q2 = document.getElementById("q2").value;
        const q3 = document.getElementById("q3").value;
        const resultDiv = document.getElementById("result");

        let score = 0;
        if (q1 === "correct") score++;
        if (q2 === "correct") score++;
        if (q3 === "correct") score++;

        resultDiv.style.display = "block";

        let message = `✅ Quiz Submitted Successfully, ${name}! <br> Your Score: ${score}/3 <br><br>`;

        if (score === 3) {
            resultDiv.style.backgroundColor = "#d1fae5";
            resultDiv.style.color = "#065f46";
            message += "Excellent! You are highly cyber aware. 🎉";
        } 
        else if (score === 2) {
            resultDiv.style.backgroundColor = "#fef3c7";
            resultDiv.style.color = "#92400e";
            message += "Good job! Keep improving 👍";
        } 
        else {
            resultDiv.style.backgroundColor = "#fee2e2";
            resultDiv.style.color = "#991b1b";
            message += "Please review cyber safety tips ⚠";
        }

        resultDiv.innerHTML = message;
        resultDiv.scrollIntoView({ behavior: "smooth" });

        quizForm.reset();
    });
}

// ================= MODAL JS =================


// Modal form submit
const modalForm = document.querySelector('.modal-form');
modalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = modalForm.querySelector('.modal-name').value;
    const email = modalForm.querySelector('.modal-email').value;
    alert(`Thank you ${name}!\nYou are subscribed with ${email}`);
    modalForm.reset();
    customModal.style.display = 'none';
});

const toggleInput = document.querySelector('.toggle-input');
toggleInput.addEventListener('change', () => {
    if(toggleInput.checked){
        alert("Notifications Enabled ✅");
    } else {
        alert("Notifications Disabled ❌");
    }
});

// ================= FORM QUIZ LOGIC =================

document.getElementById("quizForm").addEventListener("submit", function(e) {
    e.preventDefault(); // stop page reload

    const name = document.getElementById("name").value.trim();
    const q1 = document.getElementById("q1").value;
    const q2 = document.getElementById("q2").value;
    const q3 = document.getElementById("q3").value;
    const resultDiv = document.getElementById("result");

    let score = 0;

    if (q1 === "correct") score++;
    if (q2 === "correct") score++;
    if (q3 === "correct") score++;

    // Success Message + Result
    resultDiv.style.display = "block";
    resultDiv.style.padding = "15px";
    resultDiv.style.borderRadius = "10px";
    resultDiv.style.marginTop = "20px";
    resultDiv.style.fontWeight = "600";

    let message = `✅ Quiz Submitted Successfully, ${name}! <br> Your Score: ${score}/3 <br><br>`;

    if (score === 3) {
        resultDiv.style.backgroundColor = "#d1fae5";
        resultDiv.style.color = "#065f46";
        message += "Excellent! You are highly cyber aware. 🎉";
    } 
    else if (score === 2) {
        resultDiv.style.backgroundColor = "#fef3c7";
        resultDiv.style.color = "#92400e";
        message += "Good job! Keep improving your cyber knowledge 👍";
    } 
    else {
        resultDiv.style.backgroundColor = "#fee2e2";
        resultDiv.style.color = "#991b1b";
        message += "You need more awareness. Review the safety tips above ⚠";
    }

    resultDiv.innerHTML = message;

    // Scroll to result smoothly
    resultDiv.scrollIntoView({ behavior: "smooth" });

    // Reset form after submission
    document.getElementById("quizForm").reset();
});