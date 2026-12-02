
// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});


// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });

});


// =========================
// SCROLL ANIMATION
// =========================

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.1
});

sections.forEach(function (section) {
    observer.observe(section);
});


// =========================
// FOOTER YEAR
// =========================

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


// =========================
// WELCOME MESSAGE
// =========================

console.log("Welcome to Ares of Nightmare!");
console.log("Every journey begins with a single step.");


/* QRIS DONATION MODAL */

const openDonate = document.getElementById("open-donate");
const closeDonate = document.getElementById("close-donate");
const donateModal = document.getElementById("donate-modal");

if (openDonate && closeDonate && donateModal) {

    openDonate.addEventListener("click", function () {
        donateModal.classList.add("active");
    });

    closeDonate.addEventListener("click", function () {
        donateModal.classList.remove("active");
    });

    donateModal.addEventListener("click", function (event) {
        if (event.target === donateModal) {
            donateModal.classList.remove("active");
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            donateModal.classList.remove("active");
        }
    });

}

/* =========================
   ARES PIXEL MUSIC PLAYER
========================= */

// DAFTAR LAGU MP3
const musicPlaylist = [
    {
        title: "MY FIRST SOUNDTRACK",
        artist: "ARES OF NIGHTMARE",
        file: "music/song1.mp3"
    },
    {
        title: "SECOND ADVENTURE",
        artist: "ARES OF NIGHTMARE",
        file: "music/song2.mp3"
    }
];

let currentTrack = 0;

const audioPlayer = document.getElementById("audio-player");
const trackTitle = document.getElementById("track-title");
const trackArtist = document.getElementById("track-artist");

const musicSource = document.getElementById("music-source");
const localPlayer = document.getElementById("local-player");
const externalPlayer = document.getElementById("external-player");

const previousTrack = document.getElementById("previous-track");
const nextTrack = document.getElementById("next-track");

const externalUrl = document.getElementById("external-url");
const externalLabel = document.getElementById("external-label");
const loadExternal = document.getElementById("load-external");
const musicEmbed = document.getElementById("music-embed");
const embedContainer = document.getElementById("embed-container");

function loadTrack(index) {
    const track = musicPlaylist[index];

    trackTitle.textContent = track.title;
    trackArtist.textContent = track.artist;

    audioPlayer.src = track.file;
    audioPlayer.load();
}

if (
    audioPlayer &&
    trackTitle &&
    trackArtist &&
    musicSource &&
    localPlayer &&
    externalPlayer
) {
    loadTrack(currentTrack);

    previousTrack.addEventListener("click", function () {
        currentTrack--;

        if (currentTrack < 0) {
            currentTrack = musicPlaylist.length - 1;
        }

        loadTrack(currentTrack);
        audioPlayer.play();
    });

    nextTrack.addEventListener("click", function () {
        currentTrack++;

        if (currentTrack >= musicPlaylist.length) {
            currentTrack = 0;
        }

        loadTrack(currentTrack);
        audioPlayer.play();
    });

    // OTOMATIS PINDAH KE LAGU BERIKUTNYA
    audioPlayer.addEventListener("ended", function () {
        currentTrack++;

        if (currentTrack >= musicPlaylist.length) {
            currentTrack = 0;
        }

        loadTrack(currentTrack);
        audioPlayer.play();
    });

    // PILIH SUMBER MUSIK
    musicSource.addEventListener("change", function () {
        audioPlayer.pause();
        musicEmbed.src = "";
        embedContainer.hidden = true;

        if (musicSource.value === "local") {
            localPlayer.hidden = false;
            externalPlayer.hidden = true;
        } else {
            localPlayer.hidden = true;
            externalPlayer.hidden = false;

            if (musicSource.value === "youtube") {
                externalLabel.textContent = "PASTE YOUTUBE LINK";
                externalUrl.placeholder = "https://www.youtube.com/watch?v=...";
            } else {
                externalLabel.textContent = "PASTE SPOTIFY LINK";
                externalUrl.placeholder = "https://open.spotify.com/track/...";
            }
        }
    });

    // UBAH LINK MENJADI EMBED
    loadExternal.addEventListener("click", function () {
        const url = externalUrl.value.trim();
        let embedUrl = "";

        try {
            const parsedUrl = new URL(url);

            if (musicSource.value === "youtube") {
                let videoId = "";

                if (
                    parsedUrl.hostname === "youtu.be" ||
                    parsedUrl.hostname === "www.youtu.be"
                ) {
                    videoId = parsedUrl.pathname.split("/")[1];
                } else if (
                    parsedUrl.hostname.endsWith("youtube.com")
                ) {
                    if (parsedUrl.pathname === "/watch") {
                        videoId = parsedUrl.searchParams.get("v");
                    } else if (
                        parsedUrl.pathname.startsWith("/shorts/") ||
                        parsedUrl.pathname.startsWith("/embed/")
                    ) {
                        videoId = parsedUrl.pathname.split("/")[2];
                    }
                }

                if (videoId && /^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
                    embedUrl = "https://www.youtube.com/embed/" + videoId;
                }

            } else if (musicSource.value === "spotify") {
                if (
                    parsedUrl.hostname === "open.spotify.com" ||
                    parsedUrl.hostname === "www.open.spotify.com"
                ) {
                    const parts = parsedUrl.pathname.split("/").filter(Boolean);

                    if (
                        ["track", "album", "playlist", "episode", "show"].includes(parts[0]) &&
                        parts[1]
                    ) {
                        embedUrl =
                            "https://open.spotify.com/embed/" +
                            parts[0] + "/" + parts[1];
                    }
                }
            }

            if (embedUrl) {
                musicEmbed.src = embedUrl;
                embedContainer.hidden = false;
            } else {
                alert("Link tidak valid. Periksa kembali link musikmu.");
            }

        } catch (error) {
            alert("Masukkan link YouTube atau Spotify yang valid.");
        }
    });
}
