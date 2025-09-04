// List of available songs
const songs = [
  "songs/song1.mp3",
  "songs/song2.mp3",
  "songs/song3.mp3"
];

// Get today's date
const today = new Date();
const day = today.getDate();
const month = today.getMonth() + 1; // months start at 0
const year = today.getFullYear();

// Pick song based on date
const index = (day + month + year) % songs.length;
const player = document.getElementById("player");
player.src = songs[index];

// Play when user clicks "Enter Site"
document.getElementById("start").addEventListener("click", () => {
  player.play();
  document.getElementById("start").style.display = "none"; // hide button
});