
// ===============================
// ELEMENTS
// ===============================

const loginForm = document.getElementById("loginForm");
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

const guestBtn = document.querySelector(".guest-btn");
const googleBtn = document.querySelector(".google-btn");

// ===============================
// SHOW / HIDE PASSWORD
// ===============================

togglePassword.addEventListener("click", () => {

    if (password.type === "password") {

        password.type = "text";

        togglePassword.classList.remove("fa-eye");
        togglePassword.classList.add("fa-eye-slash");

    } else {

        password.type = "password";

        togglePassword.classList.remove("fa-eye-slash");
        togglePassword.classList.add("fa-eye");

    }

});

// ===============================
// LOGIN
// ===============================

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = loginForm.querySelector('input[type="email"]').value.trim();
    const pass = password.value.trim();

    if (email === "" || pass === "") {

        alert("Please enter your email and password.");

        return;

    }

    localStorage.setItem("focusflowUser", email);

    window.location.href = "dashboard.html";

});

// ===============================
// GUEST LOGIN
// ===============================
const guestBtn = document.getElementById("guestBtn");

console.log(guestBtn);

if (guestBtn) {
    guestBtn.addEventListener("click", function () {
        alert("Guest button clicked");
        localStorage.setItem("focusflowUser", "Guest");
        window.location.href = "dashboard.html";
    });
}

// ===============================
// GOOGLE LOGIN
// ===============================

googleBtn.addEventListener("click", () => {

    alert("Google Sign-In will be available in FocusFlow v2.0");

});