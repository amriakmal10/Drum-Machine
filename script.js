(function () {
  "use strict";

  const padBank = document.getElementById("pad-bank");
  const display = document.getElementById("display");

  function playPad(pad) {
    if (!pad) return;
    const audio = pad.querySelector("audio.clip");
    if (!audio) return;

    const label = pad.getAttribute("data-label");
    if (label) {
      display.textContent = label;
    }

    audio.currentTime = 0;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(function () {
        /* ignore autoplay / interaction quirks */
      });
    }

    pad.classList.add("is-active");
    window.setTimeout(function () {
      pad.classList.remove("is-active");
    }, 120);
  }

  padBank.addEventListener("click", function (e) {
    const pad = e.target.closest(".drum-pad");
    if (!pad || !padBank.contains(pad)) return;
    playPad(pad);
  });

  document.addEventListener("keydown", function (e) {
    const key = (e.key && e.key.length === 1 ? e.key : "").toUpperCase();
    if (!key || !"QWEASDZXC".includes(key)) return;
    const audio = document.getElementById(key);
    if (!audio || !audio.classList.contains("clip")) return;
    const pad = audio.closest(".drum-pad");
    playPad(pad);
  });
})();
