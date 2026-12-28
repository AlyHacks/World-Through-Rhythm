let startingDistance = 0;
let currentDistance = 0;
let timeElapsed = 0;

const distanceSlider = document.getElementById("distanceSlider");
const distanceDisplay = document.getElementById("distanceDisplay");

distanceSlider.addEventListener("input", function() {
    currentDistance = parseInt(distanceSlider.value);
    distanceDisplay.textContent = currentDistance;
    });

