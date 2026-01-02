// const display = document.getElementById("display");
// const pads = document.querySelectorAll(".drum-pad");

// function playSound(letter) {
//   const audio = document.getElementById(letter);
//   if (!audio) return;

//   audio.currentTime = 0;
//   audio.play();

//   display.textContent = audio.parentElement.id;
// }

// pads.forEach((pad) => {
//   pad.addEventListener("click", () => {
//     const letter = pad.textContent.trim();
//     playSound(letter);
//   });
// });

// document.addEventListener("keydown", (e) => {
//   playSound(e.key.toUpperCase());
// });

const display = document.getElementById("display");
const pads = document.querySelectorAll(".drum-pad");

function playSound(letter) {
  const audio = document.getElementById(letter);
  if (!audio) return;

  audio.currentTime = 0;
  audio.play();

  display.textContent = audio.parentElement.id;
}

// For Click Events
pads.forEach((pad) => {
  pad.addEventListener("click", () => {
    const letter = pad.textContent.trim();
    playSound(letter);
  });
});

// For Keyboard Press Events
document.addEventListener("keydown", (e) => {
  playSound(e.key.toUpperCase());
});
