
// ========================================
// ROZITAH'S E-PORTFOLIO
// ========================================

const introScreen = document.getElementById("introScreen");
const enterButton = document.getElementById("enterButton");
const siteShell = document.getElementById("siteShell");

const musicToggle = document.getElementById("musicToggle");

const navLinks = document.querySelectorAll(".nav-link");
const sectionButtons = document.querySelectorAll("[data-section]");
const pageSections = document.querySelectorAll(".page-section");


// ========================================
// ENTER PORTFOLIO
// ========================================

let portfolioEntered = false;

enterButton.addEventListener("click", function () {

    portfolioEntered = true;

    // Hide intro screen
    introScreen.classList.add("hidden");

    // Show portfolio
    siteShell.classList.add("visible");
    siteShell.setAttribute("aria-hidden", "false");

    // Open Home section
    showSection("home");

    // Start music if YouTube is ready
    startMusic();

});


// ========================================
// NAVIGATION
// ========================================

function showSection(sectionId) {

    pageSections.forEach(section => {
        section.classList.remove("active-section");
    });

    const selectedSection = document.getElementById(sectionId);

    if (selectedSection) {
        selectedSection.classList.add("active-section");
    }

    navLinks.forEach(link => {

        link.classList.toggle(
            "active",
            link.dataset.section === sectionId
        );

    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// Navigation buttons
sectionButtons.forEach(button => {

    button.addEventListener("click", function () {

        showSection(this.dataset.section);

    });

});


// ========================================
// YOUTUBE BACKGROUND MUSIC
// ========================================

let player;
let playerReady = false;
let musicPlaying = false;

const youtubeVideoId = "i0Vbb251uTI";


// Load YouTube API
const youtubeScript = document.createElement("script");

youtubeScript.src = "https://www.youtube.com/iframe_api";

document.head.appendChild(youtubeScript);


// YouTube API ready callback
window.onYouTubeIframeAPIReady = function () {

    player = new YT.Player("youtubePlayer", {

        height: "1",
        width: "1",

        videoId: youtubeVideoId,

        playerVars: {
            autoplay: 0,
            controls: 0,
            loop: 1,
            playlist: youtubeVideoId,
            playsinline: 1
        },

        events: {

            onReady: function (event) {

                playerReady = true;

                event.target.setVolume(25);

                // Start music if the user already entered
                if (portfolioEntered) {
                    startMusic();
                }

            },

            onStateChange: function (event) {

                if (event.data === YT.PlayerState.PLAYING) {
                    musicPlaying = true;
                    updateMusicButton();
                }

                if (event.data === YT.PlayerState.PAUSED) {
                    musicPlaying = false;
                    updateMusicButton();
                }

                if (event.data === YT.PlayerState.ENDED) {
                    player.playVideo();
                }

            }

        }

    });

};


// Start music
function startMusic() {

    if (!playerReady || !player) {
        return;
    }

    player.setVolume(25);
    player.playVideo();

}


// ========================================
// MUSIC TOGGLE
// ========================================

musicToggle.addEventListener("click", function () {

    if (!playerReady || !player) {
        return;
    }

    if (musicPlaying) {

        player.pauseVideo();

    } else {

        player.setVolume(25);
        player.playVideo();

    }

});


function updateMusicButton() {

    if (musicPlaying) {

        musicToggle.innerHTML = '♫ <span>Music On</span>';

    } else {

        musicToggle.innerHTML = '♫ <span>Music Off</span>';

    }

}


// ========================================
// ELECTRO BUTTERFLIES
// ========================================

const butterflyLayer = document.getElementById("butterflyLayer");

function createButterflies() {

    if (!butterflyLayer) return;

    const butterflyCount = 14;

    const colors = [
        "#B9A8F0",
        "#70DDF5",
        "#D7C4FF"
    ];

    for (let i = 0; i < butterflyCount; i++) {

        const butterfly = document.createElement("span");

        butterfly.classList.add("butterfly");

        butterfly.style.left = Math.random() * 100 + "%";
        butterfly.style.top = Math.random() * 100 + "%";

        butterfly.style.animationDelay =
            Math.random() * 10 + "s";

        butterfly.style.animationDuration =
            (8 + Math.random() * 10) + "s";

        const size = 14 + Math.random() * 15;

        butterfly.style.width = size + "px";
        butterfly.style.height = size + "px";

        butterfly.style.color =
            colors[Math.floor(Math.random() * colors.length)];

        butterflyLayer.appendChild(butterfly);

    }

}

createButterflies();


// ========================================
// INITIAL STATE
// ========================================

showSection("home");
