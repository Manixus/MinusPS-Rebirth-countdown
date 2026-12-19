// Countdown target: December 29, 2026 at 00:00 Paris time.
const target = new Date("2026-12-29T00:00:00+01:00").getTime();

const ids = ["days", "hours", "minutes", "seconds"];
const fields = Object.fromEntries(ids.map(id => [id, document.getElementById(id)]));

function updateCountdown() {
  const remaining = Math.max(0, target - Date.now());
  const total = Math.floor(remaining / 1000);

  const values = [
    Math.floor(total / 86400),
    Math.floor((total % 86400) / 3600),
    Math.floor((total % 3600) / 60),
    total % 60
  ];

  ids.forEach((id, index) => {
    fields[id].textContent = String(values[index]).padStart(2, "0");
  });

  if (remaining === 0) {
    document.querySelector(".message").textContent = "THE WAIT IS OVER";
  }
}

updateCountdown();
setInterval(updateCountdown, 1000);
