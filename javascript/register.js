//Shfaqja dhe fshehja e passwordit
// Shfaqja dhe fshehja e password-it
function togglePassword(id, icon) {
    let input = document.getElementById(id);

    input.type = input.type === "password" ? "text" : "password";

    icon.classList.toggle("fa-eye");
    icon.classList.toggle("fa-eye-slash");
}

// Marrja e elementeve nga HTML
const form = document.querySelector(".reg form");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

// Regex per email dhe password
const emailRegex = /^[A-Za-z][^\s@]*@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)\S{8,64}$/;

// Krijimi i elementit per mesazhet
const message = document.createElement("p");
message.className = "validation-message";
form.appendChild(message);

// Validimi i formularit
form.addEventListener("submit", function (e) {
    e.preventDefault();

    let error = "";

    // Kontrollimi i email-it
    if (!emailRegex.test(email.value.trim())) {
        error = "Please enter a valid email address.";
    }

    // Kontrollimi i password-it
    else if (!passwordRegex.test(password.value)) {
        error = "Password must have 8-64 characters, a letter, a number and no spaces.";
    }

    // Kontrollimi i perputhjes se password-eve
    else if (password.value !== confirmPassword.value) {
        error = "Passwords do not match.";
    }

    // Shfaqja e mesazhit
    if (error !== "") {
        message.textContent = error;
        message.className = "validation-message error-message";
    }
    else {
        message.textContent = "Registration form validated successfully!";
        message.className = "validation-message success-message";
    }
});