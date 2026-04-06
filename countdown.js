(function () {
  const target = new Date("2026-06-13T19:00:00+03:00");
  const grid = document.getElementById("countdown");
  const active = document.getElementById("countdown-active");
  const doneEl = document.getElementById("countdown-done");
  if (!grid) return;

  const els = {
    days: grid.querySelector('[data-unit="days"]'),
    hours: grid.querySelector('[data-unit="hours"]'),
    minutes: grid.querySelector('[data-unit="minutes"]'),
    seconds: grid.querySelector('[data-unit="seconds"]'),
  };

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  let timer = null;

  function tick() {
    const ms = target.getTime() - Date.now();

    if (ms <= 0) {
      if (active) active.hidden = true;
      if (doneEl) doneEl.hidden = false;
      if (timer !== null) clearInterval(timer);
      return;
    }

    const sec = Math.floor(ms / 1000);
    const days = Math.floor(sec / 86400);
    const hours = Math.floor((sec % 86400) / 3600);
    const minutes = Math.floor((sec % 3600) / 60);
    const seconds = sec % 60;

    if (els.days) els.days.textContent = String(days);
    if (els.hours) els.hours.textContent = pad(hours);
    if (els.minutes) els.minutes.textContent = pad(minutes);
    if (els.seconds) els.seconds.textContent = pad(seconds);
  }

  tick();
  timer = setInterval(tick, 1000);
})();
