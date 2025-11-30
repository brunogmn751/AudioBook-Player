const playPauseButton = document.getElementById("play-pause");
const prevButton = document.getElementById("previous");
const nextButton = document.getElementById("next");
const audio = document.getElementById("chapter-audio");
const totalChapters = 10;
const chapterTitle = document.querySelector("h1");

let isPlaying = false;

let chapterNumber = 1;


// console.log(audio);
function playTrack() {
  console.log("Clicou!");
  audio.play();
  console.log("Tocou!");
  isPlaying = true;
  playPauseButton.classList.add('tocando');
}

function pauseTrack() {
  console.log("Clicou!");
  audio.pause();
  console.log("Pausou!");
  isPlaying = false;
  playPauseButton.classList.remove('tocando');
}

function playPause() {
  if (isPlaying === false) {
    playTrack();
  } else {
    pauseTrack();
  }
}

function prevChapter() {
  pauseTrack();

  if (chapterNumber > 1) {
    chapterNumber--;
  } else {
    chapterNumber = totalChapters;
  }

  console.log("Current chapter is: " + chapterNumber);
  audio.src = "./audio/" + chapterNumber + ".mp3";
  chapterTitle.textContent = "Chapter " + chapterNumber;
}

function nextChapter() {
  pauseTrack();

  if (chapterNumber < totalChapters) {
    chapterNumber++;
  } else {
    chapterNumber = 1;
  }
  console.log("Current chapter is: " + chapterNumber);
  audio.src = "./audio/" + chapterNumber + ".mp3";
  chapterTitle.textContent = "Chapter " + chapterNumber;
}

playPauseButton.addEventListener("click", playPause);
prevButton.addEventListener("click", prevChapter);
nextButton.addEventListener("click", nextChapter);
