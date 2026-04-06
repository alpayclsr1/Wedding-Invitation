(function () {
  const audio = document.getElementById("wedding-music");
  const btn = document.getElementById("music-toggle");
  if (!audio || !btn) return;

  audio.volume = 0.38;

  function syncButton() {
    const playing = !audio.paused;
    btn.classList.toggle("music-toggle--playing", playing);
    btn.setAttribute("aria-pressed", String(playing));
    btn.setAttribute("aria-label", playing ? "Müziği duraklat" : "Müziği başlat");
  }

  audio.addEventListener("play", syncButton);
  audio.addEventListener("pause", syncButton);
  syncButton();

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (audio.paused) {
      void audio.play();
    } else {
      audio.pause();
    }
  });

  function tryAutoplay() {
    const p = audio.play();
    if (p !== undefined) {
      p.then(syncButton).catch(syncButton);
    }
  }

  tryAutoplay();

  window.addEventListener(
    "click",
    (e) => {
      if (e.target.closest("#music-toggle")) return;
      if (audio.paused) void audio.play();
    },
    { once: true }
  );
})();
