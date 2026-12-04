
/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("show");

    menuButton.textContent = navLinks.classList.contains("show")
        ? "✕"
        : "☰";
});

// Close mobile menu after clicking a link
navItems.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menuButton.textContent = "☰";
    });
});


/* =========================================
   2. ACTIVE NAVIGATION LINK
========================================= */

const sections = document.querySelectorAll("main section");

function updateActiveLink() {
    let currentSection = "home";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.id;
        }
    });

    navItems.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveLink);


/* =========================================
   3. SMOOTH REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll(
    ".section-heading, .about-intro, .faq-item, .project-card, .achievement-card, .contact-card, .contact-visual"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    observer.observe(element);
});


/* =========================================
   4. FAQ ACCORDION
   Only one question opens at a time
========================================= */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    item.addEventListener("toggle", () => {
        if (item.open) {
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.open = false;
                }
            });
        }
    });
});


/* =========================================
   5. AUTOMATIC FOOTER YEAR
========================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =========================================
   6. CLOSE MENU WHEN CLICKING OUTSIDE
========================================= */

document.addEventListener("click", (event) => {
    const clickedInsideMenu = navLinks.contains(event.target);
    const clickedMenuButton = menuButton.contains(event.target);

    if (!clickedInsideMenu && !clickedMenuButton) {
        navLinks.classList.remove("show");
        menuButton.textContent = "☰";
    }
});
