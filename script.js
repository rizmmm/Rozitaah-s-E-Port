const introScreen = document.getElementById('introScreen');
const siteShell = document.getElementById('siteShell');
const enterButton = document.getElementById('enterButton');
const musicToggle = document.getElementById('musicToggle');
const musicStatus = document.getElementById('musicStatus');
const butterflyLayer = document.getElementById('butterflyLayer');

let player;
let playerReady = false;
let musicStarted = false;
let musicIsOn = true;

// Create softly glowing Electro butterflies in the background.
for (let i = 0; i < 13; i++) {
  const butterfly = document.createElement('span');
  butterfly.className = 'electro-butterfly';
  butterfly.style.left = `${Math.random() * 100}%`;
  butterfly.style.top = `${Math.random() * 100}%`;
  butterfly.style.setProperty('--size', `${13 + Math.random() * 17}px`);
  butterfly.style.setProperty('--duration', `${4 + Math.random() * 5}s`);
  butterfly.style.setProperty('--drift', `${-25 + Math.random() * 50}px`);
  butterfly.style.animationDelay = `${Math.random() * -8}s`;
  butterflyLayer.appendChild(butterfly);
}

// Section navigation: only one section is shown at a time.
function showSection(sectionId) {
  const target = document.getElementById(sectionId);
  if (!target) return;

  document.querySelectorAll('.page-section').forEach(section => {
    section.classList.toggle('active-section', section.id === sectionId);
  });

  document.querySelectorAll('.nav-link').forEach(button => {
    button.classList.toggle('active', button.dataset.section === sectionId);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('[data-section]').forEach(control => {
  control.addEventListener('click', event => {
    event.preventDefault();
    showSection(control.dataset.section);
  });
});

// YouTube single-video loop. Playback starts only after the Enter button is clicked.
function loadYouTubeAPI() {
  if (window.YT && window.YT.Player) {
    createPlayer();
    return;
  }
  if (document.getElementById('youtube-api-script')) return;
  const tag = document.createElement('script');
  tag.id = 'youtube-api-script';
  tag.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(tag);
}

window.onYouTubeIframeAPIReady = function () {
  createPlayer();
};

function createPlayer() {
  if (player || !window.YT || !window.YT.Player) return;
  player = new YT.Player('youtubePlayer', {
    width: '200',
    height: '113',
    videoId: 'i0Vbb251uTI',
    playerVars: {
      autoplay: 0,
      controls: 0,
      playsinline: 1,
      loop: 1,
      playlist: 'i0Vbb251uTI',
      rel: 0
    },
    events: {
      onReady: event => {
        playerReady = true;
        event.target.setVolume(25);
        if (musicStarted && musicIsOn) event.target.playVideo();
      },
      onStateChange: event => {
        // Keep the music button label in sync if playback is paused/ended.
        if (event.data === YT.PlayerState.PLAYING) {
          musicIsOn = true;
          musicStatus.textContent = 'Music On';
        }
      }
    }
  });
}

enterButton.addEventListener('click', () => {
  introScreen.classList.add('leaving');
  siteShell.classList.add('visible');
  siteShell.setAttribute('aria-hidden', 'false');
  musicStarted = true;
  loadYouTubeAPI();

  // If the API/player is already ready, start immediately from the click.
  if (playerReady && player) {
    player.setVolume(25);
    player.playVideo();
  }
});

musicToggle.addEventListener('click', () => {
  if (!musicStarted) {
    musicStatus.textContent = 'Enter first';
    return;
  }
  musicIsOn = !musicIsOn;
  if (playerReady && player) {
    if (musicIsOn) {
      player.setVolume(25);
      player.playVideo();
    } else {
      player.pauseVideo();
    }
  }
  musicStatus.textContent = musicIsOn ? 'Music On' : 'Music Off';
});

