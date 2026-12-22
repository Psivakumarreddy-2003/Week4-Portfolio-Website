
// CONTACT FORM EMAIL VALIDATION

const contactForm = document.getElementById("contactForm");
const contactEmail = document.getElementById("contactEmail");
const emailError = document.getElementById("emailError");
const formSuccess = document.getElementById("formSuccess");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = contactEmail.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    emailError.textContent = "";
    formSuccess.textContent = "";

    if (email === "") {
        emailError.textContent = "Please enter your email address.";
        return;
    }

    if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        return;
    }

    formSuccess.textContent = "Your email is valid! Form submitted successfully.";
    contactForm.reset();
});

// DARK AND LIGHT MODE
const themeButton = document.createElement("button");

themeButton.textContent = "🌙 Dark Mode";
themeButton.className = "theme-toggle";

document.body.appendChild(themeButton);

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "☀️ Light Mode";
    } else {
        themeButton.textContent = "🌙 Dark Mode";
    }
});

// BACK TO TOP BUTTON

const topButton = document.createElement("button");

topButton.textContent = "↑";
topButton.id = "backToTop";
topButton.title = "Back to Top";

document.body.appendChild(topButton);

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
});

topButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
