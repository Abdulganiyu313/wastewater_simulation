import { roundedRect, drawArrow, drawText, drawWave, drawBubbles } from "../canvasDrawHelpers";

export function draw(ctx, { tick }) {
  const t2 = tick;

  drawArrow(ctx, 0, 300, 60, 300, "#00d4a0", 3);

  // aeration tank — widened to fill the canvas since the clarifier moved to its own stage
  const AX = 60,
    AY = 100,
    AW = 600,
    AH = 360;
  roundedRect(ctx, AX, AY, AW, AH, 16, "#0a1e1a", "#00d4a055", 1.5);
  drawText(ctx, "Aeration Tank", AX + AW / 2, AY + 20, 13, "#00d4a0", "center", "500");
  drawText(ctx, "Suspended growth — aerobic activated sludge process", AX + AW / 2, AY + 36, 9, "#00a870");

  // water gradient
  ctx.save();
  ctx.beginPath();
  roundedRect(ctx, AX + 2, AY + 52, AW - 4, AH - 80, 8, null, null);
  ctx.clip();
  const ag = ctx.createLinearGradient(0, AY + 52, 0, AY + AH);
  ag.addColorStop(0, "rgba(0,180,120,0.18)");
  ag.addColorStop(1, "rgba(0,100,80,0.32)");
  ctx.fillStyle = ag;
  ctx.fill();
  drawWave(ctx, AX + 2, AY + 60, AW - 4, 4, 6, "#00d4a0", 0.3, t2 * 0.04);
  ctx.restore();

  // microorganism floc, spread across the wider tank
  const flocs = [
    { x: 110, y: 180 },
    { x: 180, y: 220 },
    { x: 250, y: 165 },
    { x: 320, y: 210 },
    { x: 390, y: 185 },
    { x: 460, y: 230 },
    { x: 530, y: 175 },
    { x: 600, y: 260 },
    { x: 150, y: 290 },
    { x: 420, y: 290 },
  ];
  flocs.forEach((f, i) => {
    const ox = Math.sin(t2 * 0.04 + i) * 5;
    const oy = Math.cos(t2 * 0.035 + i) * 4;
    ctx.save();
    for (let j = 0; j < 6; j++) {
      const fa = j * ((Math.PI * 2) / 6) + t2 * 0.015;
      const fr = 12;
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = `hsl(${160 + j * 8},60%,${42 + j * 3}%)`;
      ctx.beginPath();
      ctx.arc(f.x + ox + Math.cos(fa) * fr, f.y + oy + Math.sin(fa) * fr, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 0.7;
    ctx.fillStyle = "#00d4a0";
    ctx.beginPath();
    ctx.arc(f.x + ox, f.y + oy, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  // air bubbles rising
  drawBubbles(ctx, t2, AX + 10, AY + AH - 10, AW - 20, AH - 60, "#00d4a0", 36);

  // diffuser
  roundedRect(ctx, AX + 20, AY + AH - 18, AW - 40, 10, 5, "#00503a", "#00a87044", 1);
  for (let i = 0; i < 14; i++) {
    ctx.save();
    ctx.fillStyle = "#00d4a0";
    ctx.globalAlpha = 0.6;
    ctx.beginPath();
    ctx.arc(AX + 28 + i * ((AW - 56) / 13), AY + AH - 18, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  drawText(ctx, "Air diffusers — compressed air", AX + AW / 2, AY + AH - 4, 8, "#007a50");

  // air supply line
  ctx.save();
  ctx.strokeStyle = "#00a870";
  ctx.lineWidth = 2;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(AX + AW / 2, AY + AH + 10);
  ctx.lineTo(AX + AW / 2, AY + AH + 40);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
  drawArrow(ctx, AX + AW / 2, AY + AH + 38, AX + AW / 2, AY + AH + 60, "#00a870", 2);
  roundedRect(ctx, AX + AW / 2 - 55, AY + AH + 60, 110, 28, 6, "#0a1a14", "#00a87044", 1);
  drawText(ctx, "Air compressor", AX + AW / 2, AY + AH + 74, 8, "#00c880");

  // flow onward to the secondary clarifier (its own stage)
  drawArrow(ctx, AX + AW, 300, AX + AW + 40, 300, "#00d4a0", 2.5);
  drawText(ctx, "MLSS → Secondary Clarifier", AX + AW + 35, 282, 9, "#00a870", "left");

  // right panel — process parameters
  const PX = 700,
    PY = 100,
    PW = 312,
    PH = 360;
  roundedRect(ctx, PX, PY, PW, PH, 14, "rgba(6,14,20,0.9)", "#00d4a030", 1);
  drawText(ctx, "Process parameters", PX + PW / 2, PY + 22, 11, "#00d4a0", "center", "500");
  const params2 = [
    ["MLSS", "2000–4000 mg/l", "#00d4a0"],
    ["SRT", "5–15 days", "#00b080"],
    ["HRT", "4–8 hours", "#009060"],
    ["F/M ratio", "0.2–0.6 /d", "#007a50"],
    ["DO", "1–3 mg/l", "#00d4a0"],
    ["pH", "6.5–8.0", "#00b080"],
    ["Temp", "10–35°C", "#009060"],
    ["BOD removed so far", "~60%", "#00d4a0"],
  ];
  params2.forEach(([k, v, col], i) => {
    const py2 = PY + 50 + i * 36;
    roundedRect(ctx, PX + 12, py2 - 10, PW - 24, 28, 4, i % 2 ? "rgba(0,212,160,0.03)" : "rgba(0,212,160,0.06)", null);
    drawText(ctx, k, PX + PW * 0.4, py2 + 4, 9, "#5a9a80", "center");
    drawText(ctx, v, PX + PW * 0.78, py2 + 4, 10, col, "center", "500");
  });
}
