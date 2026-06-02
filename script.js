const weddingDate = new Date("2026-06-25T10:48:00+05:30");

const countdownText = document.getElementById("countdownText");
const countdownGrid = document.getElementById("countdownGrid");

function pad(value) {
  return String(value).padStart(2, "0");
}

function updateCountdown() {
  const now = new Date();
  const diff = weddingDate.getTime() - now.getTime();

  if (diff <= 0) {
    countdownText.textContent = "The celebration has begun";
    countdownGrid.innerHTML = `
      <div><strong>00</strong><span>Days</span></div>
      <div><strong>00</strong><span>Hours</span></div>
      <div><strong>00</strong><span>Minutes</span></div>
      <div><strong>00</strong><span>Seconds</span></div>
    `;
    return;
  }

  const seconds = Math.floor(diff / 1000);
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  countdownText.textContent = `${days} days until Aarthi & Kiran's muhurtham`;
  countdownGrid.innerHTML = `
    <div><strong>${days}</strong><span>Days</span></div>
    <div><strong>${pad(hours)}</strong><span>Hours</span></div>
    <div><strong>${pad(minutes)}</strong><span>Minutes</span></div>
    <div><strong>${pad(secs)}</strong><span>Seconds</span></div>
  `;
}

updateCountdown();
setInterval(updateCountdown, 1000);

const revealTargets = document.querySelectorAll(".section, .ritual-card, .hero-card, .reception-inner");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealTargets.forEach((target) => {
  target.classList.add("reveal");
  observer.observe(target);
});
