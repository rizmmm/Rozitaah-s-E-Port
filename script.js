// ========================================
// ROZITAH'S E-PORTFOLIO
// CREATIVE TECHNOLOGY
// ========================================


// ELEMENTS
const introScreen = document.getElementById("introScreen");
const enterButton = document.getElementById("enterButton");
const siteShell = document.getElementById("siteShell");

const musicToggle = document.getElementById("musicToggle");
const musicStatus = document.getElementById("musicStatus");

const navLinks = document.querySelectorAll(".nav-link");
const sectionButtons = document.querySelectorAll("[data-section]");
const pageSections = document.querySelectorAll(".page-section");


// ========================================
// INTRO SCREEN
// ========================================

enterButton.addEventListener("click", () => {

  // Hide intro screen
  introScreen.classList.add("hidden");

  // Show main website
  siteShell.classList.add("visible");
  siteShell.setAttribute("aria-hidden", "false");

  // Start background music
  startMusic();

});


// ========================================
// SECTION NAVIGATION
// ========================================

function showSection(sectionId) {

  // Hide all sections
  pageSections.forEach(section => {
    section.classList.remove("active-section");
  });

  // Show selected section
  const selectedSection = document.getElementById(sectionId);

  if (selectedSection) {
    selectedSection.classList.add("active-section");
  }

  // Update navigation buttons
  navLinks.forEach(link => {

    link.classList.toggle(
      "active",
      link.dataset.section === sectionId
    );

  });

  // Scroll to top
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


// Navigation button events
sectionButtons.forEach(button => {

  button.addEventListener("click", () => {

    const sectionId = button.dataset.section;

    showSection(sectionId);

  });

});


// ========================================
// BACKGROUND MUSIC - YOUTUBE
// ========================================

let player;
let playerReady = false;
let musicPlaying = false;

const youtubeVideoId = "i0Vbb251uTI";


// Load YouTube IFrame API
const youtubeScript = document.createElement("script");

youtubeScript.src = "https://www.youtube.com/iframe_api";

document.head.appendChild(youtubeScript);


// YouTube API callback
function onYouTubeIframeAPIReady() {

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

      onReady: function () {

        playerReady = true;

        player.setVolume(25);

      },

      onStateChange: function (event) {

        // Keep music looping
        if (event.data === YT.PlayerState.ENDED) {

          player.playVideo();

        }

      }

    }

  });

}


// Start music after entering portfolio
function startMusic() {

  if (!playerReady || !player) {
    return;
  }

  player.setVolume(25);
  player.playVideo();

  musicPlaying = true;

  updateMusicButton();

}


// ========================================
// MUSIC ON / OFF BUTTON
// ========================================

musicToggle.addEventListener("click", () => {

  if (!playerReady || !player) {
    return;
  }

  if (musicPlaying) {

    player.pauseVideo();

    musicPlaying = false;

  } else {

    player.setVolume(25);
    player.playVideo();

    musicPlaying = true;

  }

  updateMusicButton();

});


// Update music button appearance
function updateMusicButton() {

  if (musicPlaying) {

    musicStatus.textContent = "Music On";
    musicToggle.innerHTML = '♫ <span id="musicStatus">Music On</span>';

  } else {

    musicStatus.textContent = "Music Off";
    musicToggle.innerHTML = '♫ <span id="musicStatus">Music Off</span>';

  }

}


// ========================================
// ELECTRO BUTTERFLIES
// ========================================

const butterflyLayer = document.getElementById("butterflyLayer");

function createButterflies() {

  const butterflyCount = 14;

  for (let i = 0; i < butterflyCount; i++) {

    const butterfly = document.createElement("span");

    butterfly.classList.add("butterfly");

    // Random position
    butterfly.style.left = Math.random() * 100 + "%";
    butterfly.style.top = Math.random() * 100 + "%";

    // Random animation timing
    butterfly.style.animationDelay =
      Math.random() * 10 + "s";

    butterfly.style.animationDuration =
      (8 + Math.random() * 10) + "s";

    // Random size
    const size = 14 + Math.random() * 15;

    butterfly.style.width = size + "px";
    butterfly.style.height = size + "px";

    // Random color
    const colors = [
      "#B9A8F0",
      "#70DDF5",
      "#D7C4FF"
    ];

    butterfly.style.color =
      colors[Math.floor(Math.random() * colors.length)];

    butterflyLayer.appendChild(butterfly);

  }

}

createButterflies();


// ========================================
// INITIAL WEBSITE STATE
// ========================================

// Show Home section by default
showSection("home");
