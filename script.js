
const photoGallery = document.getElementById("photo-gallery");
const videoGallery = document.getElementById("video-gallery");

const lightbox = document.getElementById("lightbox");
const largePhoto = document.getElementById("large-photo");
const closeButton = document.getElementById("close-lightbox");

mediaData.photos.forEach((path, index) => {
    const card = document.createElement("button");
    card.className = "photo-card";
    card.type = "button";
    card.setAttribute(
        "aria-label",
        `View photograph ${index + 1}`
    );

    const image = document.createElement("img");
    image.src = path;
    image.alt = `Memory photograph ${index + 1}`;
    image.loading = "lazy";
    image.decoding = "async";

    card.appendChild(image);
    photoGallery.appendChild(card);

    card.addEventListener("click", () => {
        largePhoto.src = path;
        largePhoto.alt = image.alt;
        lightbox.showModal();
    });
});

closeButton.addEventListener("click", () => {
    lightbox.close();
});

lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        lightbox.close();
    }
});

mediaData.videos.forEach((path, index) => {
    const video = document.createElement("video");

    video.src = path;
    video.controls = true;
    video.preload = "none";
    video.playsInline = true;
    video.setAttribute(
        "aria-label",
        `Memory video ${index + 1}`
    );

    video.addEventListener("play", () => {
        document.querySelectorAll("video").forEach(other => {
            if (other !== video) {
                other.pause();
            }
        });
    });

    videoGallery.appendChild(video);
});

const backgroundMusic = document.createElement("audio");
backgroundMusic.src = "music/background.mp3";
backgroundMusic.loop = true;
backgroundMusic.volume = 0.35;
backgroundMusic.preload = "none";
document.body.appendChild(backgroundMusic);

const musicButton = document.createElement("button");
musicButton.id = "music-toggle";
musicButton.type = "button";
musicButton.textContent = "♫ Play Music";
musicButton.setAttribute("aria-pressed", "false");

document.body.appendChild(musicButton);

musicButton.addEventListener("click", async () => {
    if (backgroundMusic.paused) {
        try {
            await backgroundMusic.play();
            musicButton.textContent = "❚❚ Pause Music";
            musicButton.setAttribute("aria-pressed", "true");
        } catch (error) {
            musicButton.textContent = "♫ Retry Music";
        }
    } else {
        backgroundMusic.pause();
        musicButton.textContent = "♫ Play Music";
        musicButton.setAttribute("aria-pressed", "false");
    }
});


document.querySelectorAll("video").forEach(video => {
    video.addEventListener("play", () => {
        document.querySelectorAll("audio").forEach(audio => {
            audio.pause();
        });

        const button = document.getElementById("music-toggle");

        if (button) {
            button.textContent = "Play Music";
            button.setAttribute("aria-pressed", "false");
        }
    });
});

