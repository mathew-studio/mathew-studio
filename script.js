
// ==========================================
// 1. PROJECT CATEGORY FILTERING
// ==========================================

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const noProjectsMessage = document.querySelector(".no-projects");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedCategory = button.dataset.filter;
        let visibleProjects = 0;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        projectCards.forEach(card => {

            const category = card.dataset.category;

            const shouldShow =
                selectedCategory === "all" ||
                selectedCategory === category;

            card.hidden = !shouldShow;

            if (shouldShow) {
                visibleProjects++;
            }

        });

        noProjectsMessage.hidden = visibleProjects !== 0;

    });

});


// ==========================================
// 2. PROJECT CASE STUDY MODALS
// ==========================================

const caseStudyButtons =
    document.querySelectorAll("[data-case-study]");

const brewDialog = document.querySelector("#brew-dialog");
const forgeDialog = document.querySelector("#forge-dialog");

caseStudyButtons.forEach(button => {

    button.addEventListener("click", () => {

        const project = button.dataset.caseStudy;

        if (project === "brew" && brewDialog) {
            brewDialog.showModal();
        }

        if (project === "forge" && forgeDialog) {
            forgeDialog.showModal();
        }

    });

});


// Close buttons and outside-click handling

document.querySelectorAll(".case-study-dialog").forEach(dialog => {

    const closeButton = dialog.querySelector(".dialog-close");

    if (closeButton) {

        closeButton.addEventListener("click", () => {
            dialog.close();
        });

    }

    dialog.addEventListener("click", event => {

        if (event.target === dialog) {
            dialog.close();
        }

    });

});


// ==========================================
// 3. MOBILE NAVIGATION
// ==========================================

const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("active");

        menuToggle.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    // Close menu after selecting a navigation link

    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });

}


// ==========================================
// 4. CONTACT FORM - WHATSAPP INTEGRATION
// ==========================================

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

// Keep the WhatsApp number you already configured.
// Format: country code + number, without + or spaces.

const studioWhatsAppNumber = "201034848763";

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Validate form

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        // Get form information

        const clientName =
            document.querySelector("#client-name").value.trim();

        const clientEmail =
            document.querySelector("#client-email").value.trim();

        const businessName =
            document.querySelector("#business-name").value.trim();

        const projectType =
            document.querySelector("#project-type").value;

        const projectDetails =
            document.querySelector("#project-details").value.trim();

        // Prepare WhatsApp message

        const message = `
Hello Mathew Studio!

I'd like to discuss a website project.

Name: ${clientName}

Email: ${clientEmail}

Business: ${businessName || "Not provided"}

Project Type: ${projectType}

Project Details:
${projectDetails}

Looking forward to hearing from you!
        `;

        // Encode message

        const encodedMessage = encodeURIComponent(message);

        const whatsappURL =
            `https://wa.me/${studioWhatsAppNumber}?text=${encodedMessage}`;

        // Open WhatsApp

        const whatsappWindow = window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );

        if (formStatus) {

            if (whatsappWindow) {
                formStatus.textContent =
                    "Your inquiry is ready in WhatsApp. Review it and press Send!";
            } else {
                formStatus.textContent =
                    "WhatsApp could not open. Please allow pop-ups and try again.";
            }

        }

    });

}
