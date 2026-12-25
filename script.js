console.log("Hello, World!");

let start = document.getElementById("start-button"); 
let timer = document.getElementById("time");
let minutes = 1;
const durationMs = minutes * 60 * 1000; 
const endTime = Date.now() + durationMs;
let pauseResetButtons = document.getElementById("pause-reset-buttons");

start.hidden = false;
pauseResetButtons.hidden = true;

// Clicking start starts timer countdown
start.addEventListener("click", (event) => {
    start.hidden = true;
    pauseResetButtons.hidden = false;


    const countdown = setInterval(() => {
        const remaining = endTime - Date.now();

        if (remaining < 0) {
            clearInterval(countdown);
            console.log("Time's up!");
            timer.textContent = 0;
        }

        const minutes = Math.floor((remaining / 1000 / 60) % 60);
        const seconds = Math.floor((remaining / 1000) % 60);
        const display = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        timer.textContent = display;
    }, 1000);
});







