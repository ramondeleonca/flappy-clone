import './style.css'

let fallingTime = -1;
const gravity = 0.005;
let flappyHeightOffset = 0;
const flappyContainer = document.querySelector(".flappy-container");
const speed = 0.25;
const pipePeriod = 1500;
const jumpHeight = 100;
const bgWidth = 850;
let lastPipeTime = -1;
const pipeMinSpace = 20;
const pipeMaxSpace = 40;
const flappy = document.querySelector(".flappy");
const pipeContainer = document.querySelector(".pipes");
const bg = document.querySelector(".bg");

/** @type {HTMLDivElement[]} */
let pipes = [];
function createPipe() {
  // Create the parent container
  const pipeSegment = document.createElement("div");
  pipeSegment.classList.add("pipe-segment");

  // Create the upper pipe
  const upperPipe = document.createElement("img");
  upperPipe.classList.add("pipe", "upper");
  upperPipe.src = "/pipe.png";
  upperPipe.style = `bottom: ${100 - (pipeMinSpace + Math.random() * (pipeMaxSpace - pipeMinSpace))}%`;

  // Create the lower pipe
  const lowerPipe = document.createElement("img");
  lowerPipe.classList.add("pipe", "lower");
  lowerPipe.src = "/pipe.png";
  lowerPipe.style = `top: ${100 - (pipeMinSpace + Math.random() * (pipeMaxSpace - pipeMinSpace))}%`;

  // Append children
  pipeSegment.appendChild(upperPipe);
  pipeSegment.appendChild(lowerPipe);

  // Append to some container in your DOM
  pipeContainer.appendChild(pipeSegment);

  // Return the newly created pipe segment
  return pipeSegment;
}

function gameOver() {
  alert("Game Over!");
  flappyHeightOffset = 0;
  fallingTime = -1;
  window.location.reload();
}

window.addEventListener("keydown", (e) => {
  console.log(e.code)
  if (e.code === "Space" || e.code === "ArrowUp") {
    flappyHeightOffset += jumpHeight;
    fallingTime = -1; // Reset falling time
  }
});

requestAnimationFrame(function update(time) {
  // Move pipes
  pipeContainer.style.transform = `translateX(${-time * speed}px)`;

  // Create pipe
  if (time - lastPipeTime > pipePeriod) {
    lastPipeTime = time;
    const newPipe = createPipe();
    pipes.push(newPipe);
  }

  // Remove off-screen pipes
  // if (pipes.length > 0) {
    
  // }

  // Update flappy height
  if (fallingTime == -1) fallingTime = time;
  const fallingDelta = time - fallingTime;
  flappyHeightOffset -= gravity * fallingDelta;
  flappyContainer.style.transform = `translateY(${-flappyHeightOffset}px)`;

  // * Check flappy collisions
  // Get the bounding rect of flappy
  const flappyRect = flappy.getBoundingClientRect();

  // Bottom collision
  if (flappyRect.bottom > window.innerHeight) gameOver();

  // Top collision
  if (flappyRect.top < 0) gameOver();

  // Pipe collisions
  for (const pipe of pipes) {
    const pipeRect = pipe.getBoundingClientRect();

    
  }

  requestAnimationFrame(update);
});