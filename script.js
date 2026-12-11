// =================================
// SKILLSPRINT WEBSITE JAVASCRIPT
// =================================

// STEP 1: Mobile Navigation Menu

const navbar = document.querySelector(".navbar");
const navLinks = document.querySelector(".nav-links");

// Create Menu Button
const menuButton = document.createElement("button");

menuButton.className = "menu-toggle";
menuButton.innerHTML = "☰";
menuButton.setAttribute("aria-label", "Toggle navigation menu");
menuButton.setAttribute("aria-expanded", "false");

// Add button to navbar
navbar.insertBefore(menuButton, navLinks);

// Open and Close Menu
menuButton.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuButton.innerHTML = isOpen ? "✕" : "☰";
    menuButton.setAttribute("aria-expanded", isOpen);

});


// STEP 2: Close Menu After Clicking a Link

const menuItems = document.querySelectorAll(".nav-links a");

menuItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuButton.innerHTML = "☰";
        menuButton.setAttribute("aria-expanded", "false");

    });

});


// STEP 3: Get Started Button Interaction

const getStartedButton = document.querySelector(".nav-btn");

getStartedButton.addEventListener("click", function () {

    alert("Welcome to SkillSprint! Start your learning journey today.");

});


// STEP 4: Explore Courses Button Interaction

const exploreButton = document.querySelector(".primary-btn");

exploreButton.addEventListener("click", function () {

    console.log("Welcome to SkillSprint Courses!");

});


// STEP 5: Scroll Reveal Animation

const sections = document.querySelectorAll(
    ".about, .courses, .contact"
);

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

sections.forEach(function (section) {

    section.classList.add("reveal");

    observer.observe(section);

});


// STEP 6: Automatic Footer Year

const footer = document.querySelector("footer p");

footer.textContent =
    "© " + new Date().getFullYear() +
    " SkillSprint. All Rights Reserved.";


// STEP 7: Website Loaded Message

console.log("SkillSprint Website Loaded Successfully!");