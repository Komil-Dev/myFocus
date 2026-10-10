const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const ampmElement = document.getElementById("ampm");
const dateElement = document.getElementById("date");
const timezoneElement = document.getElementById("timezone");

const fullscreenBtn = document.getElementById("fullscreenBtn");
const themeBtn = document.getElementById("themeBtn");
const hideBtn = document.getElementById("hideBtn");
const app = document.querySelector(".app");

// Update clock
function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");

  const ampm = hours >= 12 ? "PM" : "AM";

  // Convert 24-hour format to 12-hour format
  hours = hours % 12 || 12;

  hoursElement.textContent = String(hours).padStart(2, "0");
  minutesElement.textContent = minutes;
  secondsElement.textContent = seconds;
  ampmElement.textContent = ampm;

  // Display date
  dateElement.textContent = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  // Display local timezone
  timezoneElement.textContent = Intl.DateTimeFormat().resolvedOptions().timeZone || "LOCAL TIME";
}

// Light and Dark mode
function setTheme(theme) {
  const isLight = theme === "light";

  document.body.classList.toggle("light-mode", isLight);

  themeBtn.textContent = isLight ? "☾" : "☀";
  themeBtn.title = isLight ? "Switch to dark mode" : "Switch to light mode";
  themeBtn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");

  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", isLight ? "#f4f5f7" : "#050505");

  try {
    localStorage.setItem("clock-theme", theme);
  } catch (error) {
    console.warn("Theme preference could not be saved.");
  }
}

themeBtn.addEventListener("click", () => {
  const isLight = document.body.classList.contains("light-mode");
  setTheme(isLight ? "dark" : "light");
});

// Load saved theme
try {
  const savedTheme = localStorage.getItem("clock-theme");
  setTheme(savedTheme === "light" ? "light" : "dark");
} catch (error) {
  setTheme("dark");
}

// Fullscreen mode
async function toggleFullscreen() {
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  } catch (error) {
    console.error("Fullscreen could not be enabled:", error);
  }
}

fullscreenBtn.addEventListener("click", toggleFullscreen);

// Hide and show controls
function toggleControls() {
  const isHidden = app.classList.toggle("controls-hidden");

  hideBtn.textContent = isHidden ? "Show controls ↗" : "Hide controls ↗";
}

hideBtn.addEventListener("click", toggleControls);

// Keyboard shortcuts
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    app.classList.remove("controls-hidden");
    hideBtn.textContent = "Hide controls ↗";
  }

  if (
    event.key.toLowerCase() === "h" &&
    !event.repeat &&
    !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)
  ) {
    toggleControls();
  }

  if (event.key.toLowerCase() === "f" && !event.repeat) {
    toggleFullscreen();
  }
});

// Update fullscreen button tooltip
document.addEventListener("fullscreenchange", () => {
  fullscreenBtn.title = document.fullscreenElement ? "Exit fullscreen" : "Enter fullscreen";
});

// Start clock immediately, update every second
updateClock();
setInterval(updateClock, 1000);
