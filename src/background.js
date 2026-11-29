/**
 * Pre-render the cute, playful school-themed pastel notebook background once.
 * @param {number} width - Logical canvas width.
 * @param {number} height - Logical canvas height.
 * @returns {HTMLCanvasElement}
 */
export function createSchoolBackgroundCanvas(width, height) {
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = width;
  bgCanvas.height = height;
  const context = bgCanvas.getContext('2d');

  // Warm cream notebook paper
  context.fillStyle = '#fffdf7';
  context.fillRect(0, 0, width, height);

  // Soft pastel blue horizontal ruled lines
  context.strokeStyle = 'rgba(147, 197, 253, 0.45)';
  context.lineWidth = 1.5;
  for (let y = 48; y < height; y += 36) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(width, y);
    context.stroke();
  }

  // Cute pink vertical margin line
  context.strokeStyle = 'rgba(244, 114, 182, 0.45)';
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(76, 0);
  context.lineTo(76, height);
  context.stroke();

  // Subtle binder holes on the left margin
  context.fillStyle = '#e2e8f0';
  for (let y = 90; y < height; y += 140) {
    context.beginPath();
    context.arc(38, y, 10, 0, Math.PI * 2);
    context.fill();
  }

  return bgCanvas;
}
