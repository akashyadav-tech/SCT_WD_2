// DOM Elements
const minutesElement = document.getElementById('minutes');
const secondsElement = document.getElementById('seconds');
const millisecondsElement = document.getElementById('milliseconds');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const clearLapsBtn = document.getElementById('clearLapsBtn');
const lapList = document.getElementById('lapList');
const lapCountElement = document.getElementById('lapCount');

let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;
let lapTimes = [];
let lapCounter = 1;

function formatTime(time) {
    return time < 10 ? `0${time}` : time;
}

function updateDisplay() {
    const minutes = Math.floor(elapsedTime / 60000);
    const seconds = Math.floor((elapsedTime % 60000) / 1000);
    const milliseconds = Math.floor((elapsedTime % 1000) / 10);

    minutesElement.textContent = formatTime(minutes);
    secondsElement.textContent = formatTime(seconds);
    millisecondsElement.textContent = formatTime(milliseconds);
}

function startStopwatch() {
    if (!isRunning) {
        isRunning = true;
        startTime = Date.now() - elapsedTime;

        timerInterval = setInterval(() => {
            elapsedTime = Date.now() - startTime;
            updateDisplay();
        }, 10);

        startBtn.disabled = true;
        pauseBtn.disabled = false;
        resetBtn.disabled = false;
        lapBtn.disabled = false;
    }
}

function pauseStopwatch() {
    if (isRunning) {
        isRunning = false;
        clearInterval(timerInterval);

        startBtn.disabled = false;
        pauseBtn.disabled = true;
    }
}

function resetStopwatch() {
    isRunning = false;
    clearInterval(timerInterval);
    elapsedTime = 0;
    updateDisplay();

    startBtn.disabled = false;
    pauseBtn.disabled = true;
    resetBtn.disabled = true;
    lapBtn.disabled = true;
}

function recordLap() {
    if (!isRunning && elapsedTime === 0) return;

    const current = elapsedTime;
    let lap = current;

    if (lapTimes.length > 0) {
        const prev = lapTimes.reduce((a, b) => a + b.time, 0);
        lap = current - prev;
    }

    lapTimes.push({ number: lapCounter, time: lap });

    const li = document.createElement("li");
    li.classList.add("lap-item");

    const m = Math.floor(lap / 60000);
    const s = Math.floor((lap % 60000) / 1000);
    const ms = Math.floor((lap % 1000) / 10);

    li.innerHTML = `
        <span>Lap ${lapCounter}</span>
        <span>${formatTime(m)}:${formatTime(s)}.${formatTime(ms)}</span>
    `;

    lapList.insertBefore(li, lapList.firstChild);

    const noLaps = document.querySelector(".no-laps");
    if (noLaps) noLaps.remove();

    lapCounter++;
    lapCountElement.textContent = lapTimes.length;
}

function clearLaps() {
    lapTimes = [];
    lapCounter = 1;
    lapList.innerHTML = `<li class="no-laps">No lap times recorded yet</li>`;
    lapCountElement.textContent = "0";
}

startBtn.addEventListener("click", startStopwatch);
pauseBtn.addEventListener("click", pauseStopwatch);
resetBtn.addEventListener("click", resetStopwatch);
lapBtn.addEventListener("click", recordLap);
clearLapsBtn.addEventListener("click", clearLaps);

updateDisplay();
