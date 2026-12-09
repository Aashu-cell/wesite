
// 1. Welcome Message
function showMessage() {
    alert("Welcome to Aashu's Portfolio! 😊");
}


// 2. Dark Mode
let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.innerText = "☀️ Light Mode";
    } else {
        themeBtn.innerText = "🌙 Dark Mode";
    }

});


// 3. Digital Clock
function updateClock() {

    let now = new Date();

    let time = now.toLocaleTimeString();

    document.getElementById("clock").innerText =
        "Current Time: " + time;

}

setInterval(updateClock, 1000);
updateClock();


// 4. Typing Animation
let words = [
    "CSE Student",
    "Web Developer",
    "Python Learner",
    "AIML Student"
];

let wordIndex = 0;
let charIndex = 0;

function typeEffect() {

    let currentWord = words[wordIndex];

    document.getElementById("typing").innerText =
        currentWord.substring(0, charIndex + 1);

    charIndex++;

    if (charIndex === currentWord.length) {

        setTimeout(function() {
            charIndex = 0;
            wordIndex = (wordIndex + 1) % words.length;
            typeEffect();
        }, 1500);

    } else {
        setTimeout(typeEffect, 150);
    }
}

typeEffect();


// 5. Skills Animation
window.addEventListener("load", function() {

    let bars = document.querySelectorAll(".bar");

    bars.forEach(function(bar) {

        bar.style.width = bar.dataset.width;

    });

});


// 6. Contact Form Validation
let form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let result = document.getElementById("result");

    if (name === "" || email === "" || message === "") {

        result.innerText = "Please fill all fields!";
        result.style.color = "red";

    } else {

        result.innerText = "Thank you, " + name +
            "! Your form is ready.";

        result.style.color = "green";

        form.reset();

    }

});
