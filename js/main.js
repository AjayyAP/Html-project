

document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('.navbar');

    if (!nav) {
        console.error('Navbar not found!');
        return;
    }

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.classList.add('header-scrolled');
        } else {
            nav.classList.remove('header-scrolled');
        }
    });
});










let navBar = document.querySelectorAll(".nav-link");
let navCollapse = document.querySelector(".navbar-collapse.collapse");
navBar.forEach(function (a) {
    a.addEventListener("click", function () {
        navCollapse.classList.remove("show");
    });

});








document.addEventListener("DOMContentLoaded", function () {
    const nameInput = document.getElementById("userName");
    const emailInput = document.getElementById("userEmail");
    const feedbackInput = document.getElementById("userFeedback");
    const feedbackBtn = document.getElementById("feedbackSubmit");
    const feedbackStatus = document.getElementById("feedbackStatus");


    function isValidName(name) {
        return /^[A-Za-z\s]{2,50}$/.test(name);
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function isValidFeedback(feedback) {
        return feedback.length >= 10;
    }

    function showError(message, color = "orange") {
        feedbackStatus.textContent = message;
        feedbackStatus.style.color = color;
    }

    feedbackBtn.addEventListener("click", function () {
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const feedback = feedbackInput.value.trim();


        if (name === "" || email === "" || feedback === "") {
            showError("⚠️ Please fill out all fields before submitting.");
            return;
        }
        if (!isValidName(name)) {
            showError("⚠️ Please enter a valid name (letters only).");
            return;
        }
        if (!isValidEmail(email)) {
            showError("⚠️ Please enter a valid email address.");
            return;
        }
        if (!isValidFeedback(feedback)) {
            showError("⚠️ Feedback must be at least 10 characters long.");
            return;
        }


        feedbackBtn.disabled = true;
        feedbackBtn.textContent = "Sending...";


        emailjs.send("service_exv69nf", "template_u6zpf3u", {
            from_name: name,
            from_email: email,
            feedback_message: feedback
        })
            .then(() => {
                showError("✅ Thank you! Your feedback has been sent successfully.", "lightgreen");
                nameInput.value = "";
                emailInput.value = "";
                feedbackInput.value = "";
            })
            .catch((error) => {
                console.error("EmailJS Error:", error);
                showError("❌ Oops! Something went wrong. Please try again.", "red");
            })
            .finally(() => {
                feedbackBtn.disabled = false;
                feedbackBtn.textContent = "Submit Feedback";
            });
    });


});
