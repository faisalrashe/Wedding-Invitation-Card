/* =========================================
   OPEN INVITATION - DOORS
========================================= */

const openButton =
    document.getElementById("openInvitation");

const openingScreen =
    document.getElementById("openingScreen");

const invitation =
    document.getElementById("invitation");


/*
    OPEN DOORS
*/

if (openButton && openingScreen && invitation) {

    openButton.addEventListener("click", function () {

        /* Open both doors */
        openingScreen.classList.add("open");


        /*
            Wait for door animation
            then hide opening screen
        */

        setTimeout(function () {

            openingScreen.classList.add("hide");

            invitation.classList.add("visible");

            document.body.classList.remove("lock-scroll");

            createPetals();

        }, 1900);

    });

}



/* =========================================
   COUNTDOWN
========================================= */


/*
    CHANGE YOUR WEDDING DATE HERE

    Format:

    YYYY-MM-DDTHH:MM:SS
*/

const weddingDate =
    new Date(
        "2026-12-24T18:00:00"
    ).getTime();


function updateCountdown() {

    const now =
        new Date().getTime();


    const distance =
        weddingDate - now;


    /*
        Wedding date reached
    */

    if (distance <= 0) {

        document.getElementById("days").innerText =
            "00";

        document.getElementById("hours").innerText =
            "00";

        document.getElementById("minutes").innerText =
            "00";

        document.getElementById("seconds").innerText =
            "00";

        return;

    }


    /*
        Calculate days
    */

    const days =
        Math.floor(
            distance /
            (1000 * 60 * 60 * 24)
        );


    /*
        Calculate hours
    */

    const hours =
        Math.floor(
            (distance %
                (1000 * 60 * 60 * 24))
            /
            (1000 * 60 * 60)
        );


    /*
        Calculate minutes
    */

    const minutes =
        Math.floor(
            (distance %
                (1000 * 60 * 60))
            /
            (1000 * 60)
        );


    /*
        Calculate seconds
    */

    const seconds =
        Math.floor(
            (distance %
                (1000 * 60))
            /
            1000
        );


    /*
        Display values
    */

    document.getElementById("days").innerText =
        String(days).padStart(2, "0");


    document.getElementById("hours").innerText =
        String(hours).padStart(2, "0");


    document.getElementById("minutes").innerText =
        String(minutes).padStart(2, "0");


    document.getElementById("seconds").innerText =
        String(seconds).padStart(2, "0");

}


/*
    Run immediately
*/

updateCountdown();


/*
    Update every second
*/

setInterval(
    updateCountdown,
    1000
);



/* =========================================
   SCROLL REVEAL
========================================= */

const revealElements =
    document.querySelectorAll(".reveal");


function revealOnScroll() {

    const windowHeight =
        window.innerHeight;


    revealElements.forEach(function (element) {

        const elementTop =
            element.getBoundingClientRect().top;


        if (
            elementTop <
            windowHeight - 100
        ) {

            element.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    revealOnScroll
);


revealOnScroll();



/* =========================================
   FLOATING PETALS
========================================= */

function createPetals() {

    for (
        let i = 0;
        i < 25;
        i++
    ) {

        setTimeout(function () {

            const petal =
                document.createElement("div");


            petal.classList.add(
                "petal"
            );


            petal.style.left =
                Math.random() * 100 +
                "vw";


            petal.style.animationDuration =
                (
                    5 +
                    Math.random() * 6
                ) +
                "s";


            petal.style.transform =
                `rotate(${Math.random() * 360}deg)`;


            document.body.appendChild(
                petal
            );


            setTimeout(function () {

                petal.remove();

            }, 12000);

        }, i * 180);

    }

}