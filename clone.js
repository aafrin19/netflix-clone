window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.style.backgroundColor = "black";
    } else {
        navbar.style.backgroundColor = "transparent";
    }
});
const getStartedBtn = document.querySelector(".get_started");
const emailInput = document.querySelector(".email");

getStartedBtn.addEventListener("click", function () {
    if (emailInput.value === "") {
        alert("Please enter your email address!");
    } else {
        alert("Thanks! Membership process started 🎬");
    }
});
const faqQuestions = document.querySelectorAll(".faq_ques");

faqQuestions.forEach(function (question) {
    question.addEventListener("click", function () {
        const answer = this.nextElementSibling;

        if (answer.style.display === "block") {
            answer.style.display = "none";
            this.querySelector("span").innerText = "+";
        } else {
            answer.style.display = "block";
            this.querySelector("span").innerText = "x";
        }
    });
});
const cards = document.querySelectorAll(".card");

cards.forEach(function (card) {
    card.addEventListener("click", function () {
        alert("🎥 This content will start playing!");
    });
});
