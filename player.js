
// Selecting HTML elements
const audioPlayer = document.getElementById("audio-player");
const playButton = document.getElementById("play-btn");

const songTitle = document.getElementById("current-song");
const artistName = document.getElementById("current-artist");

// Starting with the first song
let currentSongIndex = 0;

// Loading a song
function loadSong() {

    audioPlayer.src = songs[currentSongIndex].audio;

    songTitle.innerText = songs[currentSongIndex].title;
    artistName.innerText = songs[currentSongIndex].artist;

}

// Play or pause music
playButton.addEventListener("click", function() {

    if (audioPlayer.paused) {

        audioPlayer.play();
        playButton.innerText = "⏸";

    } else {

        audioPlayer.pause();
        playButton.innerText = "▶";

    }

});

// Load the first song
loadSong();
