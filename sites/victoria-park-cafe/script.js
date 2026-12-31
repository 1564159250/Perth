// Opening times in minutes after midnight, Perth time. Index 0 is Sunday.
const WEEKDAY = { open: 390, close: 870 };
const WEEKEND = { open: 420, close: 840 };
const HOURS = [WEEKEND, WEEKDAY, WEEKDAY, WEEKDAY, WEEKDAY, WEEKDAY, WEEKEND];

function formatTime(minutes) {
  const hour = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return `${hour % 12 || 12}${rest ? "." + String(rest).padStart(2, "0") : ""}${hour < 12 ? "am" : "pm"}`;
}

function updateStatus() {
  // Perth is UTC+8 all year, with no daylight saving.
  const perth = new Date(Date.now() + 8 * 60 * 60 * 1000);
  const day = perth.getUTCDay();
  const now = perth.getUTCHours() * 60 + perth.getUTCMinutes();
  const today = HOURS[day];
  const status = document.getElementById("status");

  if (now >= today.open && now < today.close) {
    status.textContent = `Open now until ${formatTime(today.close)}`;
  } else if (now < today.open) {
    status.textContent = `Closed now, open today at ${formatTime(today.open)}`;
  } else {
    status.textContent = `Closed now, open tomorrow at ${formatTime(HOURS[(day + 1) % 7].open)}`;
  }
  status.hidden = false;

  document.querySelectorAll("#hours tr").forEach((row) => {
    row.classList.toggle("today", Number(row.dataset.day) === day);
  });
}

updateStatus();
setInterval(updateStatus, 60 * 1000);

// Tap a galah and it raises its crest.
document.querySelectorAll(".galah").forEach((bird) => {
  bird.addEventListener("click", () => bird.classList.toggle("ruffled"));
});
