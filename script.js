const form = document.getElementById("registrationForm");
const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    clearErrors();
    let isValid = true;

    // Full Name Validation
    if (fullname.value.trim() === "") {
        showError(fullname, "Full name is required");
        isValid = false;
    }

    // Email Validation
    if (!validateEmail(email.value)) {
        showError(email, "Enter a valid email");
        isValid = false;
    }

    // Phone Validation (10 digits)
    if (!/^[0-9]{10}$/.test(phone.value)) {
        showError(phone, "Phone must be 10 digits");
        isValid = false;
    }

    // Password Validation
    if (!validatePassword(password.value)) {
        showError(password, 
        "Password must be 8+ chars with uppercase, lowercase & number");
        isValid = false;
    }

    // Confirm Password
    if (confirmPassword.value !== password.value || confirmPassword.value === "") {
        showError(confirmPassword, "Passwords do not match");
        isValid = false;
    }

    if (isValid) {
        successMessage.textContent = "Registration Successful!";
        successMessage.classList.add("success");
        form.reset();
    }
});

function showError(input, message) {
    const formGroup = input.parentElement;
    const small = formGroup.querySelector("small");
    small.textContent = message;
}

function clearErrors() {
    const errors = document.querySelectorAll(".error");
    errors.forEach(error => error.textContent = "");
    successMessage.textContent = "";
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePassword(password) {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password);
}