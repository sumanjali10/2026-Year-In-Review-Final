
/* 2026 - POLAROID MEMORY CAPTIONS */

const polaroidCaptions = [
    "Where it all began",
    "A little piece of happiness",
    "Collecting moments, not things",
    "The beauty of ordinary days",
    "A moment worth keeping",
    "Life beyond the classroom",
    "Little things, big memories",
    "A chapter close to my heart",
    "Happiness in the little things",
    "Some days stay forever",
    "Growing through every season",
    "Memories I will always cherish",
    "The joy of being present",
    "A beautiful part of my journey",
    "Time flies, memories stay",
    "Finding happiness along the way",
    "More than just a photograph",
    "The days that shaped me",
    "A little more courage",
    "Moments that felt like home",
    "Learning, living and becoming",
    "A memory frozen in time",
    "Grateful for this journey",
    "The little things mattered most",
    "A beautiful chapter of life",
    "Look how far I have come",
    "Forever grateful",
    "Some memories never fade",
    "Here is to new beginnings"
];

const polaroidCards = document.querySelectorAll(
    "#memories .photo-card"
);

polaroidCards.forEach((card, index) => {

    if (card.querySelector(".polaroid-caption")) {
        return;
    }

    const caption = document.createElement("span");

    caption.className = "polaroid-caption";

    caption.textContent =
        polaroidCaptions[index % polaroidCaptions.length];

    const number = document.createElement("span");

    number.className = "polaroid-number";

    number.textContent =
        "MEMORY " + String(index + 1).padStart(2, "0");

    card.appendChild(caption);
    card.appendChild(number);

});

const memoryGallery = document.getElementById(
    "photo-gallery"
);

if (memoryGallery &&
    !document.querySelector(".polaroid-ending")) {

    const ending = document.createElement("p");

    ending.className = "polaroid-ending";

    ending.textContent =
        "If only we could live these moments twice...";

    memoryGallery.after(ending);
}

/* END OF POLAROID MEMORY CAPTIONS */
