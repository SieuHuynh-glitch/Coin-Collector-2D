const LOGICAL_WIDTH = 800;
const LOGICAL_HEIGHT = 600;

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

// Keep logical resolution fixed at 800x600 regardless of CSS display scaling.
canvas.width = LOGICAL_WIDTH;
canvas.height = LOGICAL_HEIGHT;

let lastTimestamp = 0;

/**
 * Update game state for the current frame.
 * @param {number} dt - Elapsed time in seconds since the previous frame.
 */
function update(dt) {
  // Phase 1: Foundation loop only; future phases will update entities here.
  void dt;
}

/**
 * Render the current frame onto the 800x600 logical canvas.
 * @param {CanvasRenderingContext2D} context
 */
function render(context) {
  const skyGradient = context.createLinearGradient(0, 0, 0, LOGICAL_HEIGHT);
  skyGradient.addColorStop(0, '#1e3a5f');
  skyGradient.addColorStop(0.6, '#3b6e8c');
  skyGradient.addColorStop(1, '#7fb3c8');

  context.fillStyle = skyGradient;
  context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
}

/**
 * Main requestAnimationFrame loop.
 * @param {number} timestamp
 */
function gameLoop(timestamp) {
  if (lastTimestamp === 0) {
    lastTimestamp = timestamp;
  }

  // Clamp dt to 0.1s to prevent large jumps when switching browser tabs.
  const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.1);
  lastTimestamp = timestamp;

  update(dt);
  render(ctx);

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
