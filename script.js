/* =========================================================
   LUMORA - JAVASCRIPT
   Handles responsive navigation and basic interactions
   ========================================================= */


/* ================= MOBILE NAVIGATION ================= */

// Get the menu button and navigation menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");


// Open and close the mobile navigation
menuToggle.addEventListener("click", function () {

    // Toggle the active class
    navLinks.classList.toggle("active");

    // Check whether menu is open
    const isOpen = navLinks.classList.contains("active");

    // Update accessibility information
    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen
            ? "Close navigation menu"
            : "Open navigation menu"
    );

});



/* ================= CLOSE MENU AFTER CLICK ================= */

// Select all navigation links
const navItems = document.querySelectorAll(".nav-links a");


// Close menu when a navigation item is selected
navItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

});



/* ================= RESET MENU ON RESIZE ================= */

// Prevent the mobile menu from remaining open
// when switching back to desktop view.

window.addEventListener("resize", function () {

    if (window.innerWidth > 768) {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    }

});



/* ================= ACTIVE NAVIGATION ================= */

// Highlight the navigation section currently being viewed.

const sections = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });

    navItems.forEach(function (item) {

        item.classList.remove("active-link");

        const target = item.getAttribute("href");

        if (target === "#" + currentSection) {
            item.classList.add("active-link");
        }

    });

});