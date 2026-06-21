/**
 * Shared canvas drawing primitives ported from wastewater_worldclass_simulation.html
 * ("CANVAS HELPERS" section). Each function takes the 2D context explicitly instead
 * of closing over module-level globals, so multiple stage illustrations can reuse them.
 */

export function clearCanvas(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);
}

export function drawBackground(ctx, w, h) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#0a0f1a");
  g.addColorStop(1, "#0d1422");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,0.025)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= w; x += 60) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y <= h; y += 60) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.restore();
}

export function roundedRect(ctx, x, y, w, h, r, fill, stroke, lw = 1) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r);
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h);
  ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

export function drawText(ctx, s, x, y, sz, col, align = "center", weight = "400") {
  ctx.save();
  ctx.font = `${weight} ${sz}px 'DM Sans',system-ui`;
  ctx.fillStyle = col;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(s, x, y);
  ctx.restore();
}

export function drawMultilineText(ctx, s, x, y, sz, col, lh = 18) {
  const lines = s.split("\n");
  lines.forEach((l, i) => drawText(ctx, l, x, y + (i - (lines.length - 1) / 2) * lh, sz, col));
}

export function drawArrow(ctx, x1, y1, x2, y2, col, lw = 2, dash = []) {
  ctx.save();
  ctx.strokeStyle = col;
  ctx.lineWidth = lw;
  ctx.lineCap = "round";
  ctx.setLineDash(dash);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.setLineDash([]);
  const a = Math.atan2(y2 - y1, x2 - x1);
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - 10 * Math.cos(a - 0.4), y2 - 10 * Math.sin(a - 0.4));
  ctx.lineTo(x2 - 10 * Math.cos(a + 0.4), y2 - 10 * Math.sin(a + 0.4));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawPolyline(ctx, pts, col, lw = 2, dash = []) {
  if (pts.length < 2) return;
  ctx.save();
  ctx.strokeStyle = col;
  ctx.lineWidth = lw;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.setLineDash(dash);
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  pts.slice(1).forEach((p) => ctx.lineTo(p[0], p[1]));
  ctx.stroke();
  ctx.setLineDash([]);
  const n = pts.length;
  const [ax2, ay2] = pts[n - 2];
  const [bx, by] = pts[n - 1];
  const a = Math.atan2(by - ay2, bx - ax2);
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(bx, by);
  ctx.lineTo(bx - 11 * Math.cos(a - 0.4), by - 11 * Math.sin(a - 0.4));
  ctx.lineTo(bx - 11 * Math.cos(a + 0.4), by - 11 * Math.sin(a + 0.4));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawWave(ctx, x, y, w, amp, freq, col, alpha, phase = 0) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = col;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let i = 0; i <= w; i += 2) {
    const wy = y + Math.sin((i / w) * Math.PI * 2 * freq + phase) * amp;
    i === 0 ? ctx.moveTo(x + i, wy) : ctx.lineTo(x + i, wy);
  }
  ctx.stroke();
  ctx.restore();
}

export function drawBubbles(ctx, tick, bx, by, bw, bh, col, count) {
  for (let i = 0; i < count; i++) {
    const px = bx + 10 + (i * (bw - 20)) / count + Math.sin(tick * 0.05 + i) * 4;
    const py = by + bh - ((tick * 0.7 + i * 20) % bh) - 5;
    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.strokeStyle = col;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(px, py, 3 + (i % 3), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

export function drawGlow(ctx, x, y, r, col, a = 0.15) {
  ctx.save();
  ctx.globalAlpha = a;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col);
  g.addColorStop(1, "transparent");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export class FlowParticle {
  constructor(path, col, sz, alpha, phase) {
    this.path = path;
    this.col = col;
    this.sz = sz;
    this.alpha = alpha;
    this.t = phase ?? Math.random();
    this.s = 0.0025 * (0.7 + Math.random() * 0.6);
  }

  step(speed) {
    this.t = (this.t + this.s * speed) % 1;
  }

  xy() {
    const n = this.path.length - 1;
    const i = Math.min(Math.floor(this.t * n), n - 1);
    const lt = this.t * n - i;
    const [x1, y1] = this.path[i];
    const [x2, y2] = this.path[i + 1];
    return [x1 + (x2 - x1) * lt, y1 + (y2 - y1) * lt];
  }

  draw(ctx) {
    const [px, py] = this.xy();
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.col;
    ctx.beginPath();
    ctx.arc(px, py, this.sz, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = this.alpha * 0.25;
    ctx.shadowColor = this.col;
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(px, py, this.sz * 1.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export function createSharedFlowParticles(W) {
  const YF = 300;
  const mainPath = [
    [0, YF],
    [100, YF],
    [200, YF],
    [340, YF],
    [500, YF],
    [650, YF],
    [820, YF],
    [980, YF],
    [W, YF],
  ];
  const particles = [];
  for (let i = 0; i < 32; i++) {
    const progress = i / 32;
    const r = Math.round(74 * (1 - progress) + 0 * progress);
    const g = Math.round(111 * (1 - progress) + 212 * progress);
    const b = Math.round(160 * (1 - progress) + 160 * progress);
    const col = `rgb(${r},${g},${b})`;
    particles.push(new FlowParticle(mainPath, col, 4 + Math.random() * 2, 0.85, i / 32));
  }

  const sludgePath = [
    [560, 380],
    [560, 480],
    [560, 560],
    [490, 560],
    [490, 520],
  ];
  for (let i = 0; i < 8; i++) particles.push(new FlowParticle(sludgePath, "#d4821a", 3.5, 0.7, i / 8));

  const returnPath = [
    [700, 420],
    [700, 500],
    [580, 500],
    [500, 420],
  ];
  for (let i = 0; i < 8; i++) particles.push(new FlowParticle(returnPath, "#9b6bff", 3, 0.65, i / 8));

  return particles;
}

export function drawMiniFlow(ctx, { tick, activeIndex, nodes, W }) {
  const stripX = 20,
    stripY = 10,
    stripW = W - 40,
    stripH = 56;
  roundedRect(ctx, stripX, stripY, stripW, stripH, 8, "rgba(255,255,255,0.03)", "rgba(255,255,255,0.06)", 1);

  const gap = 6;
  const nodeW = (stripW - gap * (nodes.length - 1)) / nodes.length;
  const nodeH = 36;
  const nodeY = stripY + 10;

  nodes.forEach((n, i) => {
    const x = stripX + i * (nodeW + gap);
    const isActive = i === activeIndex;
    const isPast = i < activeIndex;
    const alpha = isActive ? 1 : isPast ? 0.7 : 0.35;

    ctx.save();
    ctx.globalAlpha = alpha;
    roundedRect(
      ctx,
      x,
      nodeY,
      nodeW,
      nodeH,
      6,
      isActive ? n.col + "30" : "rgba(255,255,255,0.04)",
      isActive ? n.col : "rgba(255,255,255,0.15)",
      isActive ? 1.5 : 1,
    );
    drawText(ctx, n.label, x + nodeW / 2, nodeY + nodeH / 2, 9, isActive ? n.col : "#8a9bc4");
    ctx.restore();

    if (isActive) {
      const pa = 0.5 + Math.sin(tick * 0.08) * 0.4;
      ctx.save();
      ctx.globalAlpha = pa;
      ctx.fillStyle = n.col;
      ctx.beginPath();
      ctx.arc(x + nodeW / 2, nodeY + nodeH + 6, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (i < nodes.length - 1) {
      const nextX = stripX + (i + 1) * (nodeW + gap);
      const acol = isPast ? "rgba(0,212,160,0.5)" : "rgba(255,255,255,0.15)";
      drawArrow(ctx, x + nodeW + 2, nodeY + 18, nextX - 2, nodeY + 18, acol, 1);
    }
  });
}
