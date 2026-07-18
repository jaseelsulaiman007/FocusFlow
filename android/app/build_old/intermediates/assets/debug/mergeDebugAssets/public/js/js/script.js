
// ===============================
// FocusFlow AI
// script.js
// ===============================

// Navbar Shadow on Scroll
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 30) {
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,0.08)";
    } else {
        header.style.boxShadow = "none";
    }
});

// Smooth Button Animation
const buttons = document.querySelectorAll(".primary, .secondary, .start");

buttons.forEach(button => {
    button.addEventListener("mouseenter", () => {
        button.style.transform = "translateY(-3px)";
    });

    button.addEventListener("mouseleave", () => {
        button.style.transform = "translateY(0)";
    });
});

console.log("FocusFlow AI Loaded Successfully 🚀");