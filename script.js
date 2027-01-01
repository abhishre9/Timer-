

let timeLeft = 90;
let selectedTime = 90;
let timerInterval = null;

const circumference = 565.49;


// UPDATE DISPLAY AND CIRCLE

function updateDisplay() {

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    let display =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    document.getElementById("timer").textContent = display;

    let progress =
        document.getElementById("progress");

    let percentage = timeLeft / selectedTime;

    let offset = circumference * (1 - percentage);

    progress.style.strokeDashoffset = offset;
}


// SELECT DURATION

function setTimer(seconds) {

    clearInterval(timerInterval);
    timerInterval = null;

    selectedTime = seconds;
    timeLeft = seconds;

    updateDisplay();
}


// START TIMER

function startTimer() {

    if (timerInterval !== null) return;
    if (timeLeft <= 0) return;

    timerInterval = setInterval(function() {

        timeLeft--;

        updateDisplay();

        if (timeLeft <= 0) {

            clearInterval(timerInterval);
            timerInterval = null;

            alert("Rest time is over!");

        }

    }, 1000);
}


// PAUSE TIMER

function pauseTimer() {

    clearInterval(timerInterval);
    timerInterval = null;

}


// RESET TIMER

function resetTimer() {

    clearInterval(timerInterval);
    timerInterval = null;

    timeLeft = selectedTime;

    updateDisplay();
}


// INITIALIZE

updateDisplay();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .then(() => console.log("RepTime offline support enabled"))
      .catch(error => console.log("Service worker error:", error));
  });
}