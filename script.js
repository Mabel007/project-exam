// Stopwatch time variables
let hours = 0, minutes = 0, seconds = 0, milliseconds = 0;
let timer = null;
let isRunning = false;

/**
 * Update the stopwatch display with formatted time
 */
function updateDisplay() {
  const display = document.getElementById("display");
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;
  let ms = milliseconds < 100 ? 
            (milliseconds < 10 ? "00" + milliseconds : "0" + milliseconds) : milliseconds;
  display.textContent = `${h}:${m}:${s}:${ms}`;
}

/**
 * Start the timer with 10ms interval (for milliseconds)
 */
function startTimer() {
  timer = setInterval(() => {
    milliseconds += 10; // increase by 10ms
    if (milliseconds === 1000) {
      milliseconds = 0;
      seconds++;
    }
    if (seconds === 60) {
      seconds = 0;
      minutes++;
    }
    if (minutes === 60) {
      minutes = 0;
      hours++;
    }
    updateDisplay();
  }, 10); // update every 10ms
}

/**
 * Toggle Start/Stop button
 */
document.getElementById("toggle").addEventListener("click", () => {
  const toggleBtn = document.getElementById("toggle");

  if (!isRunning) {
    startTimer();
    isRunning = true;
    toggleBtn.textContent = "Stop";
  } else {
    clearInterval(timer);
    isRunning = false;
    toggleBtn.textContent = "Start";
  }
});

/**
 * Reset stopwatch to zero
 */
document.getElementById("reset").addEventListener("click", () => {
  clearInterval(timer);
  isRunning = false;
  hours = minutes = seconds = milliseconds = 0;
  updateDisplay();
  document.getElementById("toggle").textContent = "Start";
});

/**
 * Dark/Light theme toggle
 */
document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const themeBtn = document.getElementById("themeToggle");
  themeBtn.textContent = document.body.classList.contains("dark") 
    ? "☀️ Light Mode" 
    : "🌙 Dark Mode";
});

// Initialize display on page load
updateDisplay();
