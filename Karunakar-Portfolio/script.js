// =========================
// MOBILE NAVIGATION
// =========================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("open");

    if (navLinks.classList.contains("open")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }

});


// =========================
// CLOSE MENU AFTER CLICK
// =========================

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("open");

        menuBtn.textContent = "☰";

    });

});


// =========================
// HEADER SCROLL EFFECT
// =========================

const header = document.querySelector(".header");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        header.style.background =
            "rgba(7, 11, 20, 0.96)";

        header.style.boxShadow =
            "0 10px 30px rgba(0, 0, 0, 0.25)";

    } else {

        header.style.background =
            "rgba(7, 11, 20, 0.78)";

        header.style.boxShadow = "none";

    }

});


// =========================
// SCROLL REVEAL ANIMATION
// =========================

const revealElements =
    document.querySelectorAll(".reveal");

const observer =
    new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        },

        {
            threshold: 0.12
        }

    );


revealElements.forEach(function (element) {

    observer.observe(element);

});


// =========================
// ACTIVE NAVIGATION
// =========================

const sections =
    document.querySelectorAll("section");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.clientHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });


    navigationLinks.forEach(function (link) {

        link.style.color = "#cbd5e1";

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.style.color = "#86a8ff";

        }

    });

});


// =========================
// PROJECT BUTTON
// =========================

const projectButtons =
    document.querySelectorAll(".project-buttons .btn");

projectButtons.forEach(function (button) {

    button.addEventListener("mouseenter", function () {

        button.style.transform =
            "translateY(-3px)";

    });

    button.addEventListener("mouseleave", function () {

        button.style.transform =
            "translateY(0)";

    });

});


// =========================
// CONTACT CARD EFFECT
// =========================

const contactCards =
    document.querySelectorAll(".contact-card");

contactCards.forEach(function (card) {

    card.addEventListener("mouseenter", function () {

        card.style.transform =
            "translateY(-5px)";

    });

    card.addEventListener("mouseleave", function () {

        card.style.transform =
            "translateY(0)";

    });

});


// =========================
// PAGE LOAD
// =========================

window.addEventListener("load", function () {

    document.body.classList.add("loaded");

    console.log(
        "Karunakar Reddy Portfolio Loaded Successfully 🚀"
    );

});