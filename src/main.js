import { Player } from './player.js';
import { createSchoolBackgroundCanvas } from './background.js';
import { setupInput } from './input.js';

const LOGICAL_WIDTH = 800;
const LOGICAL_HEIGHT = 600;

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

// Keep logical resolution fixed at 800x600 regardless of CSS display scaling.
canvas.width = LOGICAL_WIDTH;
canvas.height = LOGICAL_HEIGHT;

const player = new Player(LOGICAL_WIDTH, LOGICAL_HEIGHT);
const schoolBackgroundCanvas = createSchoolBackgroundCanvas(LOGICAL_WIDTH, LOGICAL_HEIGHT);

let isMouseOutsideCanvas = false;
let lastTimestamp = 0;

setupInput(canvas, LOGICAL_WIDTH, LOGICAL_HEIGHT, {
  onMove(x, y) {
    if (isMouseOutsideCanvas) return;
    player.setPosition(x, y);
  },
  onPrimaryClick() {
    player.swing();
  },
  onMouseLeave() {
    isMouseOutsideCanvas = true;
  },
  onMouseEnter() {
    isMouseOutsideCanvas = false;
  },
});

/**
 * Update game state for the current frame.
 * @param {number} dt - Elapsed time in seconds since the previous frame.
 */
function update(dt) {
  player.update(dt);
}

/**
 * Render the current frame onto the 800x600 logical canvas.
 * @param {CanvasRenderingContext2D} context
 */
function render(context) {
  context.drawImage(schoolBackgroundCanvas, 0, 0);

  player.render(context);

  if (isMouseOutsideCanvas) {
    renderMouseOutsideOverlay(context);
  }
}

/**
 * Draw a soft pastel reminder overlay when the cursor leaves the canvas.
 * @param {CanvasRenderingContext2D} context
 */
function renderMouseOutsideOverlay(context) {
  context.save();
  context.fillStyle = 'rgba(255, 245, 235, 0.78)';
  context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

  context.font = '700 22px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillStyle = '#5a3212';
  context.fillText(
    'Hãy di chuột vào màn hình chơi để tiếp tục >.<!',
    LOGICAL_WIDTH / 2,
    LOGICAL_HEIGHT / 2
  );
  context.restore();
}

/**
 * Main requestAnimationFrame loop.
 * @param {number} timestamp
 */
function gameLoop(timestamp) {
  if (lastTimestamp === 0) {
    lastTimestamp = timestamp;
  }

  // Clamp dt to [0, 0.1s] to prevent negative values or large jumps when switching tabs.
  const dt = Math.max(0, Math.min((timestamp - lastTimestamp) / 1000, 0.1));
  lastTimestamp = timestamp;

  update(dt);
  render(ctx);

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
