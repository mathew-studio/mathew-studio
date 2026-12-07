
// WhatsApp Configuration

// Replace this placeholder with the fictional café's
// WhatsApp number when one is assigned.
// Format: country code + number, without + or spaces.

const whatsappNumber = "201034848763";

document.querySelectorAll("[data-whatsapp]").forEach(button => {

    button.addEventListener("click", function(event) {
        event.preventDefault();

        const message = this.dataset.whatsapp;

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank");
    });

});
