
// ========================================
// 2026 - CINEMATIC INTRODUCTION
// ========================================

const introScreen = document.createElement("section");

introScreen.id = "cinematic-intro";

introScreen.setAttribute(
    "aria-label",
    "Welcome to The Year I Became"
);

introScreen.innerHTML = `
    <div class="intro-particles" aria-hidden="true"></div>

    <div class="intro-content">

        <p class="intro-label">
            A PERSONAL DIGITAL EXPERIENCE
        </p>

        <p class="intro-line-one">
            Every year tells a story.
        </p>

        <p class="intro-line-two">
            This one changed me.
        </p>

        <h1 class="intro-year">2026</h1>

        <h2 class="intro-title">
            The Year I Became
        </h2>

        <p class="intro-author">
            BY SUMANJALI REDDY
        </p>

        <div class="intro-actions">

            <button id="enter-world" type="button">
                Enter My World &#9654;
            </button>

            <button id="enter-silent" type="button">
                Continue Without Music
            </button>

        </div>

        <p class="intro-footer">
            MEMORIES. GROWTH. NEW BEGINNINGS.
        </p>

    </div>
`;

document.body.prepend(introScreen);


// CREATE GOLDEN PARTICLES

const particleContainer =
    introScreen.querySelector(".intro-particles");

for (let i = 0; i < 45; i++) {

    const particle = document.createElement("span");

    particle.className = "gold-particle";

    particle.style.left =
        Math.random() * 100 + "%";

    particle.style.top =
        Math.random() * 100 + "%";

    particle.style.animationDelay =
        Math.random() * 8 + "s";

    particle.style.animationDuration =
        8 + Math.random() * 12 + "s";

    const size = 1 + Math.random() * 3;

    particle.style.width = size + "px";
    particle.style.height = size + "px";

    particleContainer.appendChild(particle);

}


// PROTECT BACKGROUND INTERACTION

const pageElements = Array.from(
    document.body.children
).filter(element =>
    element !== introScreen &&
    !["SCRIPT", "STYLE"].includes(element.tagName)
);

pageElements.forEach(element => {
    element.inert = true;
});

document.body.classList.add("intro-active");


// ENTER THE WEBSITE

let introFinished = false;

function enterWebsite(playMusic) {

    if (introFinished) {
        return;
    }

    introFinished = true;

    if (playMusic) {

        const musicToggle =
            document.getElementById("music-toggle");

        if (musicToggle) {
            musicToggle.click();
        }

    }

    introScreen.classList.add("intro-exit");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    setTimeout(() => {

        introScreen.remove();

        pageElements.forEach(element => {
            element.inert = false;
        });

        document.body.classList.remove(
            "intro-active"
        );

        window.scrollTo(0, 0);

        const home = document.getElementById("home");

        if (home) {
            home.setAttribute("tabindex", "-1");
            home.focus({ preventScroll: true });
        }

    }, reducedMotion ? 0 : 1200);

}


// BUTTON CONTROLS

document.getElementById("enter-world")
    .addEventListener("click", () => {
        enterWebsite(true);
    });

document.getElementById("enter-silent")
    .addEventListener("click", () => {
        enterWebsite(false);
    });

document.getElementById("enter-world").focus();


// ========================================
// END OF CINEMATIC INTRODUCTION
// ========================================
