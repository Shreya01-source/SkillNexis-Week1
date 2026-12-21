
// ==================================
// 1. MOBILE NAVIGATION
// ==================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isExpanded = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isExpanded);
    menuToggle.setAttribute(
        "aria-label",
        isExpanded ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isExpanded ? "✕" : "☰";
});

// Close menu after clicking a navigation link

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        menuToggle.textContent = "☰";

    });

});


// ==================================
// 2. AUTOMATIC COPYRIGHT YEAR
// ==================================

const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();


// ==================================
// 3. CONTACT FORM VALIDATION
// ==================================

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (event) {

    // Prevent page refresh
    event.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Get error elements
    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const subjectError = document.getElementById("subject-error");
    const messageError = document.getElementById("message-error");

    const formStatus = document.getElementById("form-status");

    // Clear previous errors
    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";
    formStatus.textContent = "";

    let isValid = true;

    // Name validation
    if (name === "") {

        nameError.textContent = "Please enter your name.";
        isValid = false;

    } else if (name.length < 3) {

        nameError.textContent = "Name must contain at least 3 characters.";
        isValid = false;

    } else if (!/^[A-Za-z ]+$/.test(name)) {

        nameError.textContent = "Name should contain only letters and spaces.";
        isValid = false;

    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        emailError.textContent = "Please enter your email.";
        isValid = false;

    } else if (!emailPattern.test(email)) {

        emailError.textContent = "Please enter a valid email address.";
        isValid = false;

    }

    // Subject validation
    if (subject === "") {

        subjectError.textContent = "Please enter a subject.";
        isValid = false;

    } else if (subject.length < 3) {

        subjectError.textContent = "Subject must contain at least 3 characters.";
        isValid = false;

    }

    // Message validation
    if (message === "") {

        messageError.textContent = "Please enter your message.";
        isValid = false;

    } else if (message.length < 10) {

        messageError.textContent = "Message must contain at least 10 characters.";
        isValid = false;

    }

    // Final result
    if (isValid) {

        formStatus.textContent =
            "Your form has been validated successfully!";

        contactForm.reset();

    }

});
