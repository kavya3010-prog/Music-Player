// script.js

const musicPlayer = document.querySelector(".music-player");
const playBtn = document.getElementById("play");
const icon = document.getElementById("icon");
const audio = document.getElementById("audio");

const progressContainer = document.getElementById("progress-container");
const progress = document.getElementById("progress");

const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");

const volume = document.getElementById("volume");

let isPlaying = false;

// Play Music
function playMusic(){
  isPlaying = true;
  musicPlayer.classList.add("play");

  audio.play();
  icon.classList.replace("fa-play","fa-pause");
}

// Pause Music
function pauseMusic(){
  isPlaying = false;
  musicPlayer.classList.remove("play");

  audio.pause();
  icon.classList.replace("fa-pause","fa-play");
}

// Play Button Event
playBtn.addEventListener("click", () => {
  if(isPlaying){
    pauseMusic();
  } else{
    playMusic();
  }
});

// Update Progress Bar
audio.addEventListener("timeupdate", (e) => {
  const {duration, currentTime} = e.srcElement;

  const progressPercent = (currentTime / duration) * 100;
  progress.style.width = `${progressPercent}%`;

  // Duration
  let durationMinutes = Math.floor(duration / 60);
  let durationSeconds = Math.floor(duration % 60);

  if(durationSeconds < 10){
    durationSeconds = `0${durationSeconds}`;
  }

  if(durationSeconds){
    durationEl.textContent = `${durationMinutes}:${durationSeconds}`;
  }

  // Current Time
  let currentMinutes = Math.floor(currentTime / 60);
  let currentSeconds = Math.floor(currentTime % 60);

  if(currentSeconds < 10){
    currentSeconds = `0${currentSeconds}`;
  }

  currentTimeEl.textContent = `${currentMinutes}:${currentSeconds}`;
});

// Set Progress
progressContainer.addEventListener("click", (e) => {
  const width = progressContainer.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;

  audio.currentTime = (clickX / width) * duration;
});

// Volume Control
volume.addEventListener("input", () => {
  audio.volume = volume.value;
});