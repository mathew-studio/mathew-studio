
// MOBILE NAVIGATION

const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");

menuToggle.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("active");

    menuToggle.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});

navMenu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

    });

});


// WHATSAPP CONTACT

// Replace with the actual gym contact number before publishing.
const forgeWhatsAppNumber = "201034848763";

const whatsappButton = document.querySelector("[data-forge-whatsapp]");

whatsappButton.addEventListener("click", event => {

    event.preventDefault();

    const message = encodeURIComponent(
        "Hello FORGE FITNESS! I'd like to know more about your gym and membership options."
    );

    const whatsappURL =
        `https://wa.me/${forgeWhatsAppNumber}?text=${message}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

});
