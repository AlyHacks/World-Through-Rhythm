let startingDistance = 0;
let currentDistance = 0;
let timeElapsed = 0;
let timer = null;

// Sound & Beat variables
let audioCtx = null;
let beatTimer = null;
let isPlayingBeat = false;

const distanceSlider = document.getElementById("distanceSlider");
const distanceValue = document.getElementById("distanceValue");
const distanceDisplay = document.getElementById("distanceDisplay");
const speedSlider = document.getElementById("speedSlider");
const speedValue = document.getElementById("speedValue");
const startButton = document.getElementById("startButton");
const stopButton = document.getElementById("stopButton");
const timeElapsedDisplay = document.getElementById("timeElasped");
const walker = document.getElementById("walker");
const bpmSlider = document.getElementById("bpmSlider");
const bpmValue = document.getElementById("bpmValue");
const playSoundButton = document.getElementById("playSoundButton");
const functionTypeSelect = document.getElementById("functionType");

// Distance Slider
distanceSlider.addEventListener("input", function () {
  stopWalking();
  startingDistance = parseInt(distanceSlider.value);
  currentDistance = startingDistance;
  timeElapsed = 0;

  distanceValue.textContent = startingDistance;
  distanceDisplay.textContent = currentDistance;
  timeElapsedDisplay.textContent = "0.0 s";
  walker.style.left = "0%";
});

// Speed Slider
speedSlider.addEventListener("input", function () {
  speedValue.textContent = this.value;
});

// Start Walking Simulation
startButton.addEventListener("click", function () {
  if (timer !== null || currentDistance <= 0) return;

  walker.classList.add("walking"); // Starts bobbing animation

  timer = setInterval(function () {
    let speed = parseInt(speedSlider.value);
    timeElapsed += 0.1;
    currentDistance -= speed * 0.1;

    if (currentDistance <= 0) {
      currentDistance = 0;
      stopWalking();
    }

    timeElapsedDisplay.textContent = timeElapsed.toFixed(1) + " s";
    distanceDisplay.textContent = currentDistance.toFixed(1);

    // Move walker from 0% to 86% across the track
    let progress = (startingDistance - currentDistance) / startingDistance;
    walker.style.left = (progress * 86) + "%";
  }, 100);
});

function stopWalking() {
  clearInterval(timer);
  timer = null;
  walker.classList.remove("walking"); // Stops bobbing animation
}

stopButton.addEventListener("click", stopWalking);

// --- Web Audio Beat Generator ---
function playClickSound() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }

  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.type = "triangle"; // Warm, percussive tone
  oscillator.frequency.setValueAtTime(600, audioCtx.currentTime); // Pitch in Hz
  oscillator.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.08);

  gainNode.gain.setValueAtTime(0.4, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  oscillator.start();
  oscillator.stop(audioCtx.currentTime + 0.08);
}

//drop down menu
function functionSelect(){
  if (functionTypeSelect.value === "linear") {
    return linearFunction(currentDistance);
  } else if (functionTypeSelect.value === "logarithmic") {
    return logarithmicFunction(currentDistance);
  } else if (functionTypeSelect.value === "exponential") {
    return exponentialFunction(currentDistance);
  }
}

function startBeat() {
  clearInterval(beatTimer);
  let bpm = functionSelect(); // Calculate BPM based on current distance
  if (bpm != 0) {
    const intervalMs = 60000 / bpm; // Convert Beats Per Minute to milliseconds
    playClickSound(); // Play immediately on click
    beatTimer = setTimeout(startBeat, intervalMs);
} if (bpm < 30){
    bpm = 30; // Set a minimum BPM to avoid too slow beats
} else {
    return; // If bpm is 0, do not start the beat
}
}

//the following are going to be functions for math equations
function linearFunction(d){
  let beat = 2*(100-d)-1;
  if (beat < 0) {
    beat = 0;
  }
  return beat;

}

function logarithmicFunction(d) {
  let beat = Math.log10(100 - d + 1) * 30; // Adjusted to avoid log(0)
  if (beat < 0) {
    beat = 0;
  }
  return beat;
}

function exponentialFunction(d) {
  let beat = Math.pow(3, (100 - d) / 20); // Adjusted for a reasonable range
  if (beat < 0) {
    beat = 0;
  }
  return beat;
}

// Play/Stop Beat Button

playSoundButton.addEventListener("click", function () {
  if (!isPlayingBeat) {
    isPlayingBeat = true;
    playSoundButton.textContent = "Stop Beat";
    playSoundButton.style.backgroundColor = "#dc3545";
    startBeat();
  } else {
    isPlayingBeat = false;
    clearInterval(beatTimer);
    beatTimer = null;
    playSoundButton.textContent = "Play Beat";
    playSoundButton.style.backgroundColor = "#007BFF";
  }
});

// Update beat speed live while dragging the BPM slider
bpmSlider.addEventListener("input", function () {
  bpmValue.textContent = this.value;
  if (isPlayingBeat) {
    startBeat();
  }
});
