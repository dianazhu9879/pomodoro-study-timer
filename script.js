console.log("Hello, World!");

let start = document.getElementById("start-button"); 
let timer = document.getElementById("time");
let minutes = 25;
let countdown= null;
let remaining = null;
let endTime;

const durationMs = minutes * 60 * 1000; 
let pauseResetButtons = document.getElementById("pause-reset-buttons");


start.hidden = false;
pauseResetButtons.hidden = true;

// Helper function: Start counting down
function startCountdown() {
    if (countdown !== null) return;
    endTime = Date.now() + (remaining ?? durationMs);

    countdown = setInterval(() => {
        remaining = endTime - Date.now();

        if (remaining <= 0) {
            clearInterval(countdown);
            console.log("Time's up!");
            timer.textContent = 0;
        }

        const minutes = Math.floor((remaining / 1000 / 60) % 60);
        const seconds = Math.ceil((remaining / 1000) % 60);
        const display = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        timer.textContent = display;
    }, 1000);
}

// Clicking start button starts timer countdown
start.addEventListener("click", () => {
    start.hidden = true;
    pauseResetButtons.hidden = false;
    startCountdown();
});


// Clicking pause stops timer countdown
const pause = document.getElementById("pause-button");

pause.addEventListener("click", (event) => {
    if (countdown !== null) {
    clearInterval(countdown);
    remaining = Math.max(0, endTime - Date.now());
    countdown = null;
    pause.textContent = "Resume";
    } else {
    startCountdown();
    pause.textContent = "Pause";
  } 
});


// Clicking reset stops timer countdown and resets timer to og time
const reset = document.getElementById("reset-button");
reset.addEventListener("click", (event) => {
    clearInterval(countdown);
    countdown = remaining = null;
    timer.textContent = "25:00";
    pause.textContent = "Pause";
    start.hidden = false;
    pauseResetButtons.hidden = true;
  
});

