let startingDistance = 0;
let currentDistance = 0;
let timeElapsed = 0;

const distanceSlider = document.getElementById("distanceSlider");
const distanceDisplay = document.getElementById("distanceDisplay");
const speedSlider = document.getElementById("speedSlider");
const speedValue = document.getElementById("speedValue");
const startButton = document.getElementById("startButton");
const timeElapsedDisplay = document.getElementById("timeElasped");

distanceSlider.addEventListener("input", function() {
    currentDistance = parseInt(distanceSlider.value);
    distanceDisplay.textContent = currentDistance;
    });

speedSlider.addEventListener("input", function() {
    speedValue.textContent = this.value;
    });


startButton.addEventListener("click", function() {
  setInterval(function() {
    let speed = parseInt(speedSlider.value);
    let distance = parseInt(distanceSlider.value);
    timeElapsed += 0.1; // Increment time by 0.1 seconds
    currentDistance -= speed * 0.1; // Update distance based on speed and time
    timeElapsedDisplay.textContent = timeElapsed.toFixed(1) + " s"; // Update time display
    distanceDisplay.textContent = currentDistance.toFixed(1) + " m"; // Update distance display
  }, 100);
});
