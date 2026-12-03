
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
        title: "MORNING",
        artist: "ARES OF NIGHTMARE",
        file: "music/song1.mp3"
    },
    {
        title: "EVENING",
        artist: "ARES OF NIGHTMARE",
        file: "music/song2.mp3"
    },
    {
        title: "NIGHT",
        artist: "ARES OF NIGHTMARE",
        file: "music/evening.mp3"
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

/* =========================
   ARES KINGDOM TIME CYCLE
   Each kingdom lasts 5 minutes.
========================= */
(function () {
    const modes = [
        { id: 'morning', label: 'MORNING KINGDOM', greeting: 'SELAMAT PAGI, PETUALANG!', description: 'Cahaya pagi menyinari kerajaan. Awali perjalananmu dengan semangat baru.' },
        { id: 'sunset', label: 'SUNSET KINGDOM', greeting: 'SELAMAT MENIKMATI SENJA!', description: 'Langit berubah jingga. Saatnya berhenti sejenak dan menikmati perjalanan.' },
        { id: 'night', label: 'DARK KINGDOM', greeting: 'SELAMAT DATANG DI MALAM HARI!', description: 'Bintang menerangi kerajaan malam. Teruslah bermimpi dan berkembang.' }
    ];
    const cycleDuration = 5 * 60 * 1000;
    let modeStartedAt = Date.now();
    let currentModeIndex = 0;
    let autoMusicEnabled = false;
    const modeLabel = document.getElementById('kingdom-mode-label');
    const countdown = document.getElementById('kingdom-countdown');
    const greeting = document.getElementById('kingdom-greeting');
    const description = document.getElementById('kingdom-description');
    const musicStatus = document.getElementById('music-mode-status');
    const autoMusicButton = document.getElementById('enable-auto-music');
    const audio = document.getElementById('audio-player');
    const trackSelectors = {
        morning: document.getElementById('track-morning'),
        sunset: document.getElementById('track-sunset'),
        night: document.getElementById('track-night')
    };
    function getModeTrack(modeId) {
        const selector = trackSelectors[modeId];
        return selector ? selector.value : 'music/song1.mp3';
    }

    function applyMode(index) {
        currentModeIndex = index;
        const mode = modes[index];
        document.body.dataset.time = mode.id;
        if (modeLabel) modeLabel.textContent = mode.label;
        if (greeting) greeting.textContent = mode.greeting;
        if (description) description.textContent = mode.description;
        if (autoMusicEnabled && audio) {
            audio.src = getModeTrack(mode.id);
            audio.load();
            audio.play().then(() => {
                if (musicStatus) musicStatus.textContent = 'Musik otomatis aktif: ' + mode.label;
            }).catch(() => {
                if (musicStatus) musicStatus.textContent = 'Kerajaan berubah. Tekan tombol putar pada pemutar musik jika lagu tidak mulai otomatis.';
            });
        } else if (musicStatus) {
            musicStatus.textContent = 'Suasana berubah otomatis. Aktifkan musik untuk mengikuti pergantian kerajaan.';
        }
    }

    function updateClock() {
        const elapsed = Date.now() - modeStartedAt;
        const passedCycles = Math.floor(elapsed / cycleDuration);
        const expectedMode = passedCycles % modes.length;
        if (expectedMode !== currentModeIndex) applyMode(expectedMode);
        const remaining = cycleDuration - (elapsed % cycleDuration);
        const minutes = Math.floor(remaining / 60000);
        const seconds = Math.floor((remaining % 60000) / 1000);
        if (countdown) countdown.textContent = String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
    }

    Object.values(trackSelectors).forEach((selector) => {
        if (selector) selector.addEventListener('change', () => {
            if (autoMusicEnabled && audio) {
                audio.src = getModeTrack(modes[currentModeIndex].id);
                audio.load();
                audio.play().catch(() => {});
            }
        });
    });

    if (autoMusicButton) {
        autoMusicButton.addEventListener('click', function () {
            autoMusicEnabled = true;
            if (audio) {
                audio.src = getModeTrack(modes[currentModeIndex].id);
                audio.load();
                audio.play().then(() => {
                    if (musicStatus) musicStatus.textContent = 'Musik otomatis aktif. Lagu akan mengikuti suasana kerajaan.';
                    autoMusicButton.textContent = 'MUSIK OTOMATIS AKTIF';
                }).catch(() => {
                    autoMusicEnabled = false;
                    if (musicStatus) musicStatus.textContent = 'Browser menahan pemutaran otomatis. Tekan tombol play pada pemutar musik, lalu aktifkan lagi.';
                });
            }
        });
    }

    applyMode(0);
    updateClock();
    window.setInterval(updateClock, 1000);
})();

/* PIXEL COIN SOUND ON MENU / BUTTON INTERACTION */
(function () {
    let audioContext;
    function playCoin() {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        audioContext = audioContext || new AudioContextClass();
        if (audioContext.state === 'suspended') audioContext.resume();
        const now = audioContext.currentTime;
        [880, 1320].forEach((frequency, index) => {
            const oscillator = audioContext.createOscillator();
            const gain = audioContext.createGain();
            oscillator.type = 'square';
            oscillator.frequency.setValueAtTime(frequency, now + index * 0.075);
            gain.gain.setValueAtTime(0.0001, now + index * 0.075);
            gain.gain.exponentialRampToValueAtTime(0.07, now + index * 0.075 + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.075 + 0.11);
            oscillator.connect(gain);
            gain.connect(audioContext.destination);
            oscillator.start(now + index * 0.075);
            oscillator.stop(now + index * 0.075 + 0.12);
        });
    }
    document.querySelectorAll('.nav-links a, .pixel-button, .music-controls button, #load-external').forEach((element) => {
        element.addEventListener('click', playCoin);
    });
})();

/* CONTACT FEEDBACK: opens visitor's email application */
(function () {
    const form = document.getElementById('feedback-form');
    if (!form) return;
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        const data = new FormData(form);
        const name = data.get('name');
        const email = data.get('email');
        const subject = data.get('subject');
        const message = data.get('message');
        const body = 'Nama: ' + name + '\nEmail: ' + email + '\n\nPesan / Masukan:\n' + message;
        const mailto = 'mailto:farisso0211@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        window.location.href = mailto;
    });
})();

/* PROFILE PHOTO: use the exact uploaded portrait; no crop or replacement */
(function () {
    const photo = document.getElementById('profile-photo');
    const fallback = document.getElementById('avatar-fallback');
    if (!photo) return;
    photo.hidden = false;
    photo.addEventListener('load', () => { if (fallback) fallback.hidden = true; });
    photo.addEventListener('error', () => { photo.hidden = true; if (fallback) fallback.hidden = false; });
    if (photo.complete && photo.naturalWidth > 0 && fallback) fallback.hidden = true;
})();

/* FLOATING VINYL CONTROLS + SOURCE ACCENT */
(function () {
    const audio = document.getElementById('audio-player');
    const player = document.getElementById('floating-vinyl-player');
    const play = document.getElementById('vinyl-play');
    const toggle = document.getElementById('vinyl-toggle');
    const prev = document.getElementById('vinyl-prev');
    const next = document.getElementById('vinyl-next');
    const source = document.getElementById('music-source');
    const label = document.getElementById('vinyl-source-label');
    const title = document.getElementById('track-title');
    if (!audio || !player) return;

    function syncState() {
        const playing = !audio.paused && !audio.ended;
        player.classList.toggle('playing', playing);
        if (play) play.textContent = playing ? 'Ⅱ' : '▶';
        if (label && source) {
            const mode = source.value;
            label.textContent = mode === 'youtube' ? 'YOUTUBE' : mode === 'spotify' ? 'SPOTIFY' : (title?.textContent || 'ARES SOUND');
            player.classList.toggle('source-youtube', mode === 'youtube');
            player.classList.toggle('source-spotify', mode === 'spotify');
        }
    }
    function togglePlayback() {
        if (source && source.value !== 'local') {
            const frame = document.getElementById('music-embed');
            const embed = document.getElementById('embed-container');
            if (frame && embed && !embed.hidden) {
                // External playback remains controlled by the embedded YouTube/Spotify player.
                embed.scrollIntoView({behavior:'smooth',block:'center'});
            }
            return;
        }
        if (audio.paused) audio.play().catch(() => {});
        else audio.pause();
    }
    if (play) play.addEventListener('click', togglePlayback);
    if (toggle) toggle.addEventListener('click', togglePlayback);
    if (prev) prev.addEventListener('click', () => document.getElementById('previous-track')?.click());
    if (next) next.addEventListener('click', () => document.getElementById('next-track')?.click());
    ['play','pause','ended','loadeddata'].forEach(event => audio.addEventListener(event, syncState));
    if (source) source.addEventListener('change', syncState);
    document.getElementById('previous-track')?.addEventListener('click', () => setTimeout(syncState, 50));
    document.getElementById('next-track')?.addEventListener('click', () => setTimeout(syncState, 50));
    document.getElementById('load-external')?.addEventListener('click', syncState);
    syncState();
})();

/* SHORT RETRO UI SOUNDS: click, open, close, hover */
(function () {
    let ctx;
    let lastHover = 0;
    function tone(freq, duration, type='square', volume=.035) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        ctx = ctx || new AudioCtx();
        if (ctx.state === 'suspended') ctx.resume();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(.0001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + .01);
        gain.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + duration);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(); osc.stop(ctx.currentTime + duration + .02);
    }
    document.querySelectorAll('.donate-button,#open-donate,.menu-toggle').forEach(el => el.addEventListener('click', () => tone(620,.12)));
    document.querySelectorAll('.close-modal').forEach(el => el.addEventListener('click', () => tone(300,.16,'triangle')));
    document.querySelectorAll('.navbar a,.pixel-button,.vinyl-controls button').forEach(el => {
        el.addEventListener('mouseenter', () => {
            const now = Date.now();
            if (now - lastHover > 180) { tone(980,.045,'square',.012); lastHover = now; }
        });
    });
})();
