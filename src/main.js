import { Player } from './player.js';

const LOGICAL_WIDTH = 800;
const LOGICAL_HEIGHT = 600;

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

// Keep logical resolution fixed at 800x600 regardless of CSS display scaling.
canvas.width = LOGICAL_WIDTH;
canvas.height = LOGICAL_HEIGHT;

const player = new Player(LOGICAL_WIDTH, LOGICAL_HEIGHT);
let isMouseOutsideCanvas = false;

/**
 * Convert viewport mouse coordinates to logical 800x600 canvas coordinates.
 * Returns null if the canvas has zero rendered size.
 * @param {MouseEvent} event
 * @returns {{ x: number, y: number } | null}
 */
function getLogicalMousePosition(event) {
  const rect = canvas.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) {
    return null;
  }

  const scaleX = LOGICAL_WIDTH / rect.width;
  const scaleY = LOGICAL_HEIGHT / rect.height;

  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

window.addEventListener('mousemove', (event) => {
  if (isMouseOutsideCanvas) return;
  const pos = getLogicalMousePosition(event);
  if (!pos) return;
  player.setPosition(pos.x, pos.y, LOGICAL_WIDTH, LOGICAL_HEIGHT);
});

canvas.addEventListener('mouseleave', () => {
  isMouseOutsideCanvas = true;
});

canvas.addEventListener('mouseenter', () => {
  isMouseOutsideCanvas = false;
});

canvas.addEventListener('mousedown', () => {
  player.swing();
});

let lastTimestamp = 0;

/**
 * Update game state for the current frame.
 * @param {number} dt - Elapsed time in seconds since the previous frame.
 */
function update(dt) {
  player.update(dt);
}

/**
 * Pre-render the cute, playful school-themed pastel notebook background once.
 * @returns {HTMLCanvasElement}
 */
function createSchoolBackgroundCanvas() {
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = LOGICAL_WIDTH;
  bgCanvas.height = LOGICAL_HEIGHT;
  const context = bgCanvas.getContext('2d');

  // Warm cream notebook paper
  context.fillStyle = '#fffdf7';
  context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

  // Soft pastel blue horizontal ruled lines
  context.strokeStyle = 'rgba(147, 197, 253, 0.45)';
  context.lineWidth = 1.5;
  for (let y = 48; y < LOGICAL_HEIGHT; y += 36) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(LOGICAL_WIDTH, y);
    context.stroke();
  }

  // Cute pink vertical margin line
  context.strokeStyle = 'rgba(244, 114, 182, 0.45)';
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(76, 0);
  context.lineTo(76, LOGICAL_HEIGHT);
  context.stroke();

  // Subtle binder holes on the left margin
  context.fillStyle = '#e2e8f0';
  for (let y = 90; y < LOGICAL_HEIGHT; y += 140) {
    context.beginPath();
    context.arc(38, y, 10, 0, Math.PI * 2);
    context.fill();
  }

  return bgCanvas;
}

const schoolBackgroundCanvas = createSchoolBackgroundCanvas();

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
 * Draw a soft translucent reminder overlay when the cursor leaves the canvas.
 * @param {CanvasRenderingContext2D} context
 */
function renderMouseOutsideOverlay(context) {
  context.save();
  context.fillStyle = 'rgba(15, 23, 42, 0.45)';
  context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

  context.font = '600 22px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillStyle = '#f8fafc';
  context.shadowColor = 'rgba(0, 0, 0, 0.5)';
  context.shadowBlur = 8;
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
