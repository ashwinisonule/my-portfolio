/* ================= EMAILJS CONTACT FORM ================= */

emailjs.init({
    publicKey: "ozpx_g6po0fhGGq6y"
});

const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
        alert("Please fill all fields.");
        return;
    }

    const templateParams = {
        name: name,
        email: email,
        subject: subject,
        message: message
    };

    console.log("Sending:", templateParams);

    emailjs.send(
        "service_wtse4q8",
        "template_4pyncgr",
        templateParams
    )
    .then(function (response) {

        console.log("SUCCESS:", response.status, response.text);

        alert("✅ Message sent successfully!");

        form.reset();

    })
    .catch(function (error) {

        console.error("EMAILJS ERROR:", error);

        alert(
            "❌ Message could not be sent.\n\n" +
            "Open Console (F12) to see the exact error."
        );

    });

});

/* ================= INPUT ANIMATION ================= */

const inputs = document.querySelectorAll(".input-box");

inputs.forEach(box => {

    box.addEventListener("focusin", () => {

        box.style.borderColor = "#16a34a";
        box.style.boxShadow = "0 0 12px rgba(22,163,74,.25)";

    });

    box.addEventListener("focusout", () => {

        box.style.borderColor = "#e5e5e5";
        box.style.boxShadow = "none";

    });

});


/* ================= SOCIAL ICON HOVER ================= */

const icons = document.querySelectorAll(".social-icons a");

icons.forEach(icon => {

    icon.addEventListener("mouseenter", () => {

        icon.style.transform = "translateY(-8px) scale(1.1)";

    });

    icon.addEventListener("mouseleave", () => {

        icon.style.transform = "translateY(0)";

    });

});


/* ================= PAGE LOAD ANIMATION ================= */

window.addEventListener("load", () => {

    const contactSection = document.querySelector(".contact");

    if (contactSection) {

        contactSection.style.opacity = "1";
        contactSection.style.transform = "translateY(0)";

    }

});