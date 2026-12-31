"use strict";
const player = document.querySelector("#sample");
const play = document.querySelector("#play");
const hide = document.querySelector("#hide");
const reply = document.querySelector("#reply");
const statusText = document.querySelector("#status");
const words = reply.textContent;
let timer;
function reset(message) {
  clearInterval(timer);
  player.pause();
  player.currentTime = 0;
  statusText.textContent = message;
  play.textContent = "Play Henry";
}
play.addEventListener("click", async () => {
  if (play.textContent === "Stop") {
    reset("Stopped.");
    return;
  }
  statusText.textContent = "Listen to Henry…";
  play.textContent = "Stop";
  try { await player.play(); }
  catch { reset("Couldn't play this recording. You can still read Henry's cue above."); }
});
player.addEventListener("ended", () => {
  let seconds = 3;
  statusText.textContent = "Your turn · 3s";
  timer = setInterval(() => {
    seconds -= 1;
    if (seconds > 0) statusText.textContent = "Your turn · " + seconds + "s";
    else reset("Cut. Try it again with a different intention.");
  }, 1000);
});
hide.addEventListener("click", () => {
  const off = reply.classList.toggle("covered");
  reply.textContent = off ? "Your line is hidden." : words;
  hide.textContent = off ? "Reveal line" : "Hide line";
});
