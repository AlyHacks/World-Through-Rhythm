let startingDistance = 0;
let currentDistance = 0;
let timeElapsed = 0;
let timer = null;

const distanceSlider = document.getElementById("distanceSlider");
const distanceValue = document.getElementById("distanceValue");
const distanceDisplay = document.getElementById("distanceDisplay");
const speedSlider = document.getElementById("speedSlider");
const speedValue = document.getElementById("speedValue");
const startButton = document.getElementById("startButton");
const stopButton = document.getElementById("stopButton");
const timeElapsedDisplay = document.getElementById("timeElasped");

distanceSlider.addEventListener("input", function() {
  clearInterval(timer);
  timer = null;
  startingDistance = parseInt(distanceSlider.value);
  currentDistance = startingDistance;
  timeElapsed = 0;

  distanceValue.textContent = startingDistance;
  distanceDisplay.textContent = currentDistance;
  timeElapsedDisplay.textContent = "0.0 s";
});

speedSlider.addEventListener("input", function() {
  speedValue.textContent = this.value;
});

startButton.addEventListener("click", function() {
  if (timer !== null || currentDistance <= 0) return;

  timer = setInterval(function() {
    let speed = parseInt(speedSlider.value);
    timeElapsed += 0.1;
    currentDistance -= speed * 0.1;

    if (currentDistance <= 0) {
      currentDistance = 0;
      clearInterval(timer);
      timer = null;
    }

    timeElapsedDisplay.textContent = timeElapsed.toFixed(1) + " s";
    distanceDisplay.textContent = currentDistance.toFixed(1);
  }, 100);
});

stopButton.addEventListener("click", function() {
  clearInterval(timer);
  timer = null;
});
