/**
 * Convert viewport mouse coordinates to logical canvas coordinates.
 * Returns null if the canvas has zero rendered size.
 * @param {HTMLCanvasElement} canvas
 * @param {MouseEvent} event
 * @param {number} logicalWidth
 * @param {number} logicalHeight
 * @returns {{ x: number, y: number } | null}
 */
function getLogicalMousePosition(canvas, event, logicalWidth, logicalHeight) {
  const rect = canvas.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) {
    return null;
  }

  const scaleX = logicalWidth / rect.width;
  const scaleY = logicalHeight / rect.height;

  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

/**
 * Set up mouse input listeners for the game canvas.
 * @param {HTMLCanvasElement} canvas
 * @param {number} logicalWidth
 * @param {number} logicalHeight
 * @param {{
 *   onMove: (x: number, y: number) => void,
 *   onPrimaryClick: () => void,
 *   onMouseLeave: () => void,
 *   onMouseEnter: () => void,
 * }} callbacks
 */
export function setupInput(canvas, logicalWidth, logicalHeight, callbacks) {
  window.addEventListener('mousemove', (event) => {
    const pos = getLogicalMousePosition(canvas, event, logicalWidth, logicalHeight);
    if (!pos) return;
    callbacks.onMove(pos.x, pos.y);
  });

  canvas.addEventListener('mousedown', (event) => {
    if (event.button !== 0) return;
    callbacks.onPrimaryClick();
  });

  canvas.addEventListener('mouseleave', () => {
    callbacks.onMouseLeave();
  });

  canvas.addEventListener('mouseenter', () => {
    callbacks.onMouseEnter();
  });
}
