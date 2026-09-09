// ===========================
// Sticky Header
// ===========================

window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (!header) return;

    if (window.scrollY > 50) {

        header.style.padding = "15px 8%";
        header.style.boxShadow =
            "0 10px 30px rgba(0,0,0,0.12)";

    } else {

        header.style.padding = "22px 8%";
        header.style.boxShadow =
            "0 5px 20px rgba(0,0,0,0.08)";

    }

});


// ===========================
// Active Navigation
// ===========================

const navLinks =
    document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


// ===========================
// Smooth Fade Animation
// ===========================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});

document
    .querySelectorAll(".hero, .stats, .social")
    .forEach((el) => {

        observer.observe(el);

    });


// ===========================
// Typing Effect
// ===========================

const typingElement =
    document.querySelector(".hero-text h2 span");


// IMPORTANT:
// Typing effect फक्त Home page वर चालेल

if (typingElement) {

    const text = [
        "ASHWINI SONULE"
    ];

    let count = 0;
    let index = 1;

    function type() {

        const currentText = text[count];

        typingElement.textContent =
            currentText.slice(0, ++index);

        if (index === currentText.length) {

            count++;

            if (count === text.length) {
                count = 0;
            }

            index = 0;

            setTimeout(type, 1200);

        } else {

            setTimeout(type, 100);

        }

    }

    type();

}