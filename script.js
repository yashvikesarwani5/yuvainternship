// =========================================================
// LUMORA - WEEK 3 ACCESSIBLE JAVASCRIPT
// =========================================================


// ================= MOBILE NAVIGATION =================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");


// Open mobile menu
function openMenu() {
    navLinks.classList.add("active");

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation menu");

    document.body.classList.add("menu-open");

    // Move keyboard focus to the first navigation link
    if (window.innerWidth <= 768 && navItems.length > 0) {
        navItems[0].focus();
    }
}


// Close mobile menu
function closeMenu(returnFocus = false) {
    navLinks.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");

    document.body.classList.remove("menu-open");

    // Return focus to menu button
    if (returnFocus) {
        menuToggle.focus();
    }
}


// Toggle menu
menuToggle.addEventListener("click", () => {

    const isOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

    if (isOpen) {
        closeMenu();
    } else {
        openMenu();
    }

});


// Close menu after clicking a navigation link
navItems.forEach((link) => {

    link.addEventListener("click", () => {

        if (window.innerWidth <= 768) {
            closeMenu();
        }

    });

});


// Close menu using Escape key
document.addEventListener("keydown", (event) => {

    if (
        event.key === "Escape" &&
        menuToggle.getAttribute("aria-expanded") === "true"
    ) {
        closeMenu(true);
    }

});


// Close mobile menu when window becomes desktop size
window.addEventListener("resize", () => {

    if (window.innerWidth > 768) {
        closeMenu();
    }

});


// ================= ACTIVE NAVIGATION =================

const sections = document.querySelectorAll("main section[id]");

function updateActiveNavigation() {

    let currentSection = "home";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 160;
        const sectionBottom =
            sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.id;
        }

    });


    navItems.forEach((link) => {

        const target =
            link.getAttribute("href").substring(1);

        if (target === currentSection) {

            link.classList.add("active-link");
            link.setAttribute("aria-current", "page");

        } else {

            link.classList.remove("active-link");
            link.removeAttribute("aria-current");

        }

    });

}


// Update navigation while scrolling
window.addEventListener("scroll", updateActiveNavigation);


// Update navigation when page loads
updateActiveNavigation();


// ================= FAQ ACCORDION =================

const faqQuestions =
    document.querySelectorAll(".faq-question");


// Open / close FAQ
faqQuestions.forEach((button) => {

    button.addEventListener("click", () => {

        const isExpanded =
            button.getAttribute("aria-expanded") === "true";

        const panelId =
            button.getAttribute("aria-controls");

        const panel =
            document.getElementById(panelId);


        // Close all other FAQ items
        faqQuestions.forEach((otherButton) => {

            if (otherButton !== button) {

                otherButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

                const otherPanelId =
                    otherButton.getAttribute("aria-controls");

                const otherPanel =
                    document.getElementById(otherPanelId);

                if (otherPanel) {
                    otherPanel.hidden = true;
                }

            }

        });


        // Toggle selected FAQ
        button.setAttribute(
            "aria-expanded",
            String(!isExpanded)
        );

        panel.hidden = isExpanded;

    });

});


// ================= FAQ KEYBOARD NAVIGATION =================

faqQuestions.forEach((button, index) => {

    button.addEventListener("keydown", (event) => {

        let newIndex;


        // Move to next FAQ
        if (event.key === "ArrowDown") {

            event.preventDefault();

            newIndex =
                (index + 1) % faqQuestions.length;

            faqQuestions[newIndex].focus();

        }


        // Move to previous FAQ
        else if (event.key === "ArrowUp") {

            event.preventDefault();

            newIndex =
                (index - 1 + faqQuestions.length) %
                faqQuestions.length;

            faqQuestions[newIndex].focus();

        }


        // Move to first FAQ
        else if (event.key === "Home") {

            event.preventDefault();

            faqQuestions[0].focus();

        }


        // Move to last FAQ
        else if (event.key === "End") {

            event.preventDefault();

            faqQuestions[faqQuestions.length - 1].focus();

        }

    });

});


// ================= GENERAL KEYBOARD SUPPORT =================

// Prevent accidental focus issues when page is loaded
window.addEventListener("load", () => {

    updateActiveNavigation();

});

/* ================= WEEK 5 DASHBOARD ================= */

const destinationGrid = document.getElementById("destinationGrid");

if (destinationGrid) {
    const searchInput = document.getElementById("destinationSearch");
    const regionFilter = document.getElementById("regionFilter");
    const sortSelect = document.getElementById("sortDestinations");
    const dashboardStatus = document.getElementById("dashboardStatus");

    let destinations = [];

    async function loadDestinations() {
        try {
            destinationGrid.setAttribute("aria-busy", "true");

            const response = await fetch("data.json");

            if (!response.ok) {
                throw new Error("Unable to load destination data.");
            }

            const data = await response.json();
            destinations = data.destinations;

            updateDashboardStats();
            populateRegions();
            renderDestinations(destinations);

            dashboardStatus.textContent =
                `${destinations.length} destinations loaded successfully.`;

        } catch (error) {
            destinationGrid.textContent =
                "Unable to load destinations. Please run this project using Live Server.";

            dashboardStatus.textContent = error.message;
        } finally {
            destinationGrid.setAttribute("aria-busy", "false");
        }
    }

    function updateDashboardStats() {
        document.getElementById("totalDestinations").textContent =
            destinations.length;

        const averageRating =
            destinations.reduce((sum, item) => sum + item.rating, 0) /
            destinations.length;

        document.getElementById("averageRating").textContent =
            averageRating.toFixed(1);

        const totalVisitors = destinations.reduce(
            (sum, item) => sum + item.visitors, 0
        );

        document.getElementById("totalVisitors").textContent =
            totalVisitors.toLocaleString();

        const regions = new Set(destinations.map(item => item.region));

        document.getElementById("totalRegions").textContent =
            regions.size;
    }

    function populateRegions() {
        const regions = [...new Set(destinations.map(item => item.region))];

        regions.forEach(region => {
            const option = document.createElement("option");
            option.value = region;
            option.textContent = region;
            regionFilter.appendChild(option);
        });
    }

    function renderDestinations(items) {
        destinationGrid.replaceChildren();

        if (items.length === 0) {
            const message = document.createElement("p");
            message.textContent = "No destinations match your search.";
            destinationGrid.appendChild(message);
            return;
        }

        items.forEach(destination => {
            const card = document.createElement("article");
            card.className = "dashboard-destination-card";

            const title = document.createElement("h3");
            title.textContent = destination.name;

            const country = document.createElement("p");
            country.textContent = destination.country;

            const description = document.createElement("p");
            description.textContent = destination.description;

            const details = document.createElement("p");
            details.className = "destination-meta";
            details.textContent =
                `${destination.region} | Rating: ${destination.rating}/5`;

            const price = document.createElement("p");
            price.textContent =
                `Estimated budget: $${destination.price.toLocaleString()}`;

            const visitors = document.createElement("p");
            visitors.textContent =
                `Visitors: ${destination.visitors.toLocaleString()}`;

            card.append(title, country, description, details, price, visitors);
            destinationGrid.appendChild(card);
        });
    }

    function filterAndSortDestinations() {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedRegion = regionFilter.value;
        const sortValue = sortSelect.value;

        let filtered = destinations.filter(destination => {
            const matchesSearch =
                destination.name.toLowerCase().includes(searchTerm) ||
                destination.country.toLowerCase().includes(searchTerm) ||
                destination.description.toLowerCase().includes(searchTerm);

            const matchesRegion =
                selectedRegion === "all" ||
                destination.region === selectedRegion;

            return matchesSearch && matchesRegion;
        });

        if (sortValue === "rating") {
            filtered.sort((a, b) => b.rating - a.rating);
        } else if (sortValue === "price-low") {
            filtered.sort((a, b) => a.price - b.price);
        } else if (sortValue === "price-high") {
            filtered.sort((a, b) => b.price - a.price);
        }

        renderDestinations(filtered);

        dashboardStatus.textContent =
            `${filtered.length} destinations found.`;
    }

    searchInput.addEventListener("input", filterAndSortDestinations);
    regionFilter.addEventListener("change", filterAndSortDestinations);
    sortSelect.addEventListener("change", filterAndSortDestinations);

    loadDestinations();
}
