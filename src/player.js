/**
 * Clamp a numeric value between min and max (inclusive).
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

/**
 * Draw a rounded rectangle path with fallback for older browsers without ctx.roundRect.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} x
 * @param {number} y
 * @param {number} w
 * @param {number} h
 * @param {number} r
 */
function drawRoundedRect(ctx, x, y, w, h, r) {
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, r);
    return;
  }
  const radius = Math.min(r, w / 2, h / 2);
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
}

/**
 * Player-controlled cute baseball bat with hand SVG and click-to-swing animation.
 */
export class Player {
  /**
   * @param {number} canvasWidth - Logical canvas width (800).
   * @param {number} canvasHeight - Logical canvas height (600).
   */
  constructor(canvasWidth, canvasHeight) {
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;

    this.gripPivotY = 30;
    // Key extreme points of the bat relative to (0, 0), before rotation:
    // Top-left (-14, -52), Top-right (14, -52), Bottom-knob-left (-8, 48), Bottom-knob-right (8, 48),
    // Hand right edge (+22, 46)
    this.localExtremes = [
      { x: -14, y: -52 },
      { x: 14, y: -52 },
      { x: -14, y: 48 },
      { x: 22, y: 48 },
    ];

    // Start centered horizontally near the lower area of the canvas.
    this.x = canvasWidth / 2;
    this.y = canvasHeight - 72;

    // Swing animation state
    this.isSwinging = false;
    this.swingTimer = 0;
    this.swingDuration = 0.22; // seconds
    this.swingAngle = 0;
    this.swingProgress = 0;
    this.batGradient = null;

    // Load inline SVG of a cute hand gripping the bat handle.
    const handSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44">
      <g stroke="#6b3e26" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
        <rect x="14" y="10" width="22" height="24" rx="9" fill="#ffd1a9"/>
        <rect x="9" y="9" width="14" height="6" rx="3" fill="#ffdfc4"/>
        <rect x="8" y="15" width="15" height="6" rx="3" fill="#ffdfc4"/>
        <rect x="9" y="21" width="14" height="6" rx="3" fill="#ffdfc4"/>
        <rect x="11" y="27" width="12" height="5.5" rx="2.75" fill="#ffdfc4"/>
        <path d="M22 10 C25 4, 33 6, 31 13" fill="#ffd1a9"/>
      </g>
    </svg>`;
    this.handImageFailed = false;
    this.handImage = new Image();
    this.handImage.onerror = () => {
      this.handImageFailed = true;
    };
    this.handImage.src = `data:image/svg+xml;utf8,${encodeURIComponent(handSvg)}`;
  }

  /**
   * Compute exact min/max offsets from (this.x, this.y) for the current swingAngle.
   * @returns {{ minX: number, maxX: number, minY: number, maxY: number }}
   */
  getRotatedOffsets() {
    const cos = Math.cos(this.swingAngle);
    const sin = Math.sin(this.swingAngle);
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;

    for (const pt of this.localExtremes) {
      const dy = pt.y - this.gripPivotY;
      const rx = pt.x * cos - dy * sin;
      const ry = this.gripPivotY + pt.x * sin + dy * cos;
      if (rx < minX) minX = rx;
      if (rx > maxX) maxX = rx;
      if (ry < minY) minY = ry;
      if (ry > maxY) maxY = ry;
    }

    return { minX, maxX, minY, maxY };
  }

  /**
   * Clamp (this.x, this.y) so the bat's rotated geometry stays strictly inside the canvas.
   */
  clampToBounds() {
    const { minX, maxX, minY, maxY } = this.getRotatedOffsets();
    this.x = clamp(this.x, -minX, this.canvasWidth - maxX);
    this.y = clamp(this.y, -minY, this.canvasHeight - maxY);
  }

  /**
   * Move the bat to (targetX, targetY) while keeping its full bounds inside the canvas.
   * @param {number} targetX
   * @param {number} targetY
   */
  setPosition(targetX, targetY) {
    this.x = targetX;
    this.y = targetY;
    this.clampToBounds();
  }

  /**
   * Trigger a bat swing animation when the player clicks (ignored if already swinging).
   */
  swing() {
    if (this.isSwinging) return;
    this.isSwinging = true;
    this.swingTimer = 0;
    this.swingProgress = 0;
  }

  /**
   * Update swing animation state (fast smash forward, smooth return).
   * @param {number} dt - Elapsed time in seconds.
   */
  update(dt) {
    if (!this.isSwinging) {
      this.swingAngle = 0;
      this.swingProgress = 0;
      return;
    }

    this.swingTimer += dt;
    this.swingProgress = Math.min(this.swingTimer / this.swingDuration, 1);

    // Asymmetric curve: first 35% snaps forward, remaining 65% eases smoothly back
    const smashSplit = 0.35;
    let factor;
    if (this.swingProgress < smashSplit) {
      const t = this.swingProgress / smashSplit;
      factor = Math.sin(t * (Math.PI / 2));
    } else {
      const t = (this.swingProgress - smashSplit) / (1 - smashSplit);
      factor = Math.cos(t * (Math.PI / 2));
    }
    this.swingAngle = -factor * 1.05;

    // Re-clamp in case the bat swings near the left or top edge
    this.clampToBounds();

    if (this.swingProgress >= 1) {
      this.isSwinging = false;
      this.swingTimer = 0;
      this.swingProgress = 0;
      this.swingAngle = 0;
    }
  }

  /**
   * Draw the cute baseball bat and gripping hand SVG centered at (this.x, this.y).
   * @param {CanvasRenderingContext2D} ctx
   */
  render(ctx) {
    if (!this.batGradient) {
      this.batGradient = ctx.createLinearGradient(-14, 0, 14, 0);
      this.batGradient.addColorStop(0, '#f6bd60');
      this.batGradient.addColorStop(0.45, '#ffd89b');
      this.batGradient.addColorStop(1, '#d98a3c');
    }

    ctx.save();
    ctx.translate(this.x, this.y);

    // Motion arc drawn in unrotated space, strictly along the left swing path (-PI/2 to -PI/2 + swingAngle)
    if (this.isSwinging && this.swingAngle < -0.02) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(0, this.gripPivotY, 72, -Math.PI / 2 + this.swingAngle, -Math.PI / 2);
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.strokeStyle = `rgba(255, 183, 77, ${(0.55 * (1 - this.swingProgress)).toFixed(2)})`;
      ctx.stroke();
      ctx.restore();
    }

    // Pivot around the handle grip near the bottom
    ctx.translate(0, this.gripPivotY);
    ctx.rotate(this.swingAngle);
    ctx.translate(0, -this.gripPivotY);

    // Soft drop shadow
    ctx.shadowColor = 'rgba(60, 40, 20, 0.22)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 5;

    // 1. Baseball bat body (tapered cute wooden/pastel bat)
    ctx.beginPath();
    ctx.moveTo(-5, 42);
    ctx.lineTo(-14, -36);
    ctx.quadraticCurveTo(-14, -52, 0, -52);
    ctx.quadraticCurveTo(14, -52, 14, -36);
    ctx.lineTo(5, 42);
    ctx.closePath();
    ctx.fillStyle = this.batGradient;
    ctx.fill();

    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#7f4f24';
    ctx.stroke();

    // Cute pastel stripe near the top of the bat
    ctx.beginPath();
    drawRoundedRect(ctx, -10, -34, 20, 8, 4);
    ctx.fillStyle = '#ff758f';
    ctx.fill();

    // 2. Handle grip tape
    ctx.beginPath();
    drawRoundedRect(ctx, -6, 16, 12, 26, 4);
    ctx.fillStyle = '#4ea8de';
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = '#2c6e91';
    ctx.stroke();

    // Knob at the bottom of the handle
    ctx.beginPath();
    ctx.ellipse(0, 44, 8, 4, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#d98a3c';
    ctx.fill();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = '#7f4f24';
    ctx.stroke();

    // 3. Hand SVG gripping the handle
    if (!this.handImageFailed && this.handImage.complete && this.handImage.naturalWidth > 0) {
      ctx.drawImage(this.handImage, -14, 10, 36, 36);
    }

    ctx.restore();
  }
}
