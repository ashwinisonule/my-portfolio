/* ================================================= */
/* PROJECT FILTER + CATEGORY SLIDE */
/* ================================================= */


/* ================================================= */
/* SELECT ELEMENTS */
/* ================================================= */

const projectTabs =
    document.querySelectorAll(".project-tab");

const projectBoxes =
    document.querySelectorAll(".project-box");


/* ================================================= */
/* CURRENT TAB */
/* ================================================= */

/*
    All Projects = 0
    Angular      = 1
    UI/UX        = 2
    MEAN         = 3
*/

let currentTabIndex = 0;


/* ================================================= */
/* FILTER PROJECTS */
/* ================================================= */

function filterProjects(category, direction) {


    /* --------------------------------------------- */
    /* Hide all projects first */
    /* --------------------------------------------- */

    projectBoxes.forEach(box => {

        box.style.display = "none";

        box.classList.remove(
            "slide-from-left",
            "slide-from-right"
        );

    });


    /* --------------------------------------------- */
    /* Show selected projects */
    /* --------------------------------------------- */

    projectBoxes.forEach(box => {

        const boxCategory =
            box.getAttribute("data-category");


        /*
            ALL PROJECTS
            → Show every project
        */

        if (
            category === "all" ||
            boxCategory === category
        ) {

            box.style.display = "block";


            /* Restart animation */

            void box.offsetWidth;


            /* Add slide animation */

            if (direction) {

                box.classList.add(direction);

            }

        }

    });

}


/* ================================================= */
/* TAB CLICK */
/* ================================================= */

projectTabs.forEach((tab, index) => {


    tab.addEventListener("click", function () {


        /* ----------------------------------------- */
        /* Same tab clicked */
        /* ----------------------------------------- */

        if (index === currentTabIndex) {

            return;

        }


        /* ----------------------------------------- */
        /* Remove active from all tabs */
        /* ----------------------------------------- */

        projectTabs.forEach(item => {

            item.classList.remove("active");

        });


        /* ----------------------------------------- */
        /* Add active to clicked tab */
        /* ----------------------------------------- */

        this.classList.add("active");


        /* ----------------------------------------- */
        /* Get category */
        /* ----------------------------------------- */

        const category =
            this.getAttribute("data-filter");


        /* ----------------------------------------- */
        /* Determine slide direction */
        /* ----------------------------------------- */

        let direction;


        /*
            Tab moved RIGHT
            → Projects come RIGHT → LEFT
        */

        if (index > currentTabIndex) {

            direction =
                "slide-from-right";

        }


        /*
            Tab moved LEFT
            → Projects come LEFT → RIGHT
        */

        else {

            direction =
                "slide-from-left";

        }


        /* ----------------------------------------- */
        /* Filter projects */
        /* ----------------------------------------- */

        filterProjects(
            category,
            direction
        );


        /* ----------------------------------------- */
        /* Update current tab */
        /* ----------------------------------------- */

        currentTabIndex = index;

    });

});


/* ================================================= */
/* DEFAULT CATEGORY */
/* ================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {


        /*
            Page open झाल्यावर
            ALL PROJECTS दिसतील
        */

        filterProjects(
            "all",
            null
        );


        /*
            All Projects active
        */

        if (projectTabs.length > 0) {

            projectTabs.forEach(tab => {

                tab.classList.remove("active");

            });


            projectTabs[0]
                .classList.add("active");

        }

    }
);


/* ================================================= */
/* AUTO IMAGE SLIDER */
/* ================================================= */

const projectSliders =
    document.querySelectorAll(".project-slider");


projectSliders.forEach(slider => {


    /* --------------------------------------------- */
    /* Get images */
    /* --------------------------------------------- */

    const images =
        slider.querySelectorAll("img");


    /* --------------------------------------------- */
    /* If one or no image */
    /* --------------------------------------------- */

    if (images.length <= 1) {

        return;

    }


    /* --------------------------------------------- */
    /* Starting image */
    /* --------------------------------------------- */

    let currentImage = 0;


    /* --------------------------------------------- */
    /* Change image every 2.5 seconds */
    /* --------------------------------------------- */

    setInterval(() => {


        images[currentImage]
            .classList.remove("active");


        currentImage++;


        if (
            currentImage >=
            images.length
        ) {

            currentImage = 0;

        }


        images[currentImage]
            .classList.add("active");


    }, 2500);

});