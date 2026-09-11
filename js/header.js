fetch("includes/header.html")

.then(response => response.text())

.then(data => {

    document.getElementById("header").innerHTML = data;


    // =========================
    // ACTIVE MENU
    // =========================

    let currentPage =
        window.location.pathname.split("/").pop();


    let links =
        document.querySelectorAll("#header nav ul li a");


    links.forEach(link => {

        let page =
            link.getAttribute("href");


        if (page === currentPage) {

            link.classList.add("active");

        }

    });


    // =========================
    // MOBILE MENU
    // =========================

    const menuToggle =
        document.querySelector("#header .menu-toggle");

    const nav =
        document.querySelector("#header nav");


    menuToggle.addEventListener("click", () => {

        menuToggle.classList.toggle("active");

        nav.classList.toggle("active");

    });


    // =========================
    // CLOSE MENU AFTER CLICK
    // =========================

    const navLinks =
        document.querySelectorAll("#header nav ul li a");


    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            menuToggle.classList.remove("active");

            nav.classList.remove("active");

        });

    });


    // =========================
// LOGO TAP RING - MOBILE
// =========================

const logo = document.querySelector("#header .brand-logo");

if (logo) {

    // Single tap
    logo.addEventListener("touchstart", function (e) {

        if (window.innerWidth <= 768) {
            e.stopPropagation();

            logo.classList.add("tap-ring");
        }

    }, { passive: true });


    // Tap anywhere else → remove ring
    document.addEventListener("touchstart", function (e) {

        if (!logo.contains(e.target)) {
            logo.classList.remove("tap-ring");
        }

    }, { passive: true });

}

});

