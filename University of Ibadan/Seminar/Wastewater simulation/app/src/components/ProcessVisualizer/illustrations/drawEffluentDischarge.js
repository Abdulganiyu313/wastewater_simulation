import { roundedRect, drawArrow, drawText, drawWave, drawGlow } from "../canvasDrawHelpers";

export function draw(ctx, { tick, W }) {
  const t2 = tick;

  // plant outline
  roundedRect(ctx, 30, 100, 300, 200, 16, "rgba(0,40,30,0.4)", "#00d4a044", 1.5);
  drawText(ctx, "Treatment Plant", 180, 122, 11, "#00d4a0", "center", "500");
  drawText(ctx, "All stages complete ✓", 180, 138, 9, "#00a870");

  // stage icons inside
  const stages2 = ["Screen", "Primary", "Bio", "Tertiary", "Disinfect"];
  stages2.forEach((s, i) => {
    const sx = 55 + i * 54;
    roundedRect(ctx, sx, 155, 46, 36, 6, "rgba(0,212,160,0.1)", "#00d4a033", 1);
    drawText(ctx, s, sx + 23, 173, 7, "#00a870");
    if (i < 4) drawArrow(ctx, sx + 46, 173, sx + 52, 173, "#00d4a0", 1);
  });

  // effluent pipe
  roundedRect(ctx, 230, 215, 100, 25, 8, "rgba(0,60,40,0.4)", "#00d4a055", 1.5);
  drawArrow(ctx, 280, 200, 280, 213, "#00d4a0", 2);
  drawArrow(ctx, 330, 228, 420, 260, "#00d4a0", 2.5);
  roundedRect(ctx, 270, 192, 180, 20, 8, "rgba(0,212,160,0.1)", "#00d4a044", 1);
  drawText(ctx, "Treated effluent — meets all standards", 360, 202, 8, "#00c880");

  // quality verification
  roundedRect(ctx, 370, 90, 320, 100, 10, "rgba(0,40,30,0.5)", "#00d4a055", 1);
  drawText(ctx, "Effluent quality verification", 530, 110, 10, "#00d4a0", "center", "500");
  const qfinal = [
    ["BOD", "≤20 mg/l", "#00d4a0"],
    ["TSS", "≤30 mg/l", "#00b080"],
    ["pH", "6–9", "#00c880"],
    ["NO₃", "≤30 mg/l", "#00a870"],
    ["PO₄", "≤10 mg/l", "#00d4a0"],
    ["Cl₂", "≤1.5 mg/l", "#00b080"],
  ];
  qfinal.forEach(([p, v, c], i) => {
    const qx = 385 + i * 52;
    roundedRect(ctx, qx - 20, 120, 48, 54, 6, "rgba(0,212,160,0.08)", c + "44", 1);
    ctx.save();
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(qx + 4, 134, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    drawText(ctx, p, qx + 4, 148, 8, c, "center");
    drawText(ctx, v, qx + 4, 162, 7, c, "center");
    drawText(ctx, "✓", qx + 4, 177, 8, "#00d4a0", "center");
  });

  // receiving water body
  const WY = 310,
    WH = 200;
  const wgr = ctx.createLinearGradient(0, WY, 0, WY + WH);
  wgr.addColorStop(0, "rgba(0,100,80,0.2)");
  wgr.addColorStop(1, "rgba(0,60,50,0.4)");
  ctx.fillStyle = wgr;
  ctx.beginPath();
  ctx.moveTo(0, WY);
  ctx.lineTo(W, WY);
  ctx.lineTo(W, WY + WH);
  ctx.lineTo(0, WY + WH);
  ctx.closePath();
  ctx.fill();

  for (let r = 0; r < 5; r++) {
    drawWave(ctx, 0, WY + 10 + r * 28, W, 6, 3.5, "#00d4a0", 0.2 - r * 0.02, t2 * 0.02 + r);
    drawWave(ctx, 0, WY + 18 + r * 28, W, 4, 4.5, "#008060", 0.1, t2 * 0.015 + r * 1.3);
  }
  drawText(ctx, "Receiving water body — river / lake / sea", W / 2, WY + 20, 10, "rgba(0,212,160,0.5)");

  // discharge arrow
  ctx.save();
  ctx.strokeStyle = "#00d4a0";
  ctx.lineWidth = 2.5;
  ctx.setLineDash([7, 5]);
  ctx.lineDashOffset = -t2 * 0.5;
  ctx.beginPath();
  ctx.moveTo(420, 278);
  ctx.lineTo(420, WY - 5);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
  drawArrow(ctx, 420, WY - 4, 420, WY + 8, "#00d4a0", 2.5);
  drawGlow(ctx, 420, WY + 20, 40, "#00d4a0", 0.2 + Math.sin(t2 * 0.05) * 0.08);

  // fish
  for (let f = 0; f < 5; f++) {
    const fx2 = ((t2 * 0.25 + f * 180) % (W + 100)) - 50;
    const fy2 = WY + 40 + Math.sin(t2 * 0.04 + f) * 25 + f * 22;
    ctx.save();
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = "#5be050";
    ctx.beginPath();
    ctx.ellipse(fx2, fy2, 16, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#3bc030";
    ctx.beginPath();
    ctx.moveTo(fx2 - 16, fy2);
    ctx.lineTo(fx2 - 26, fy2 - 8);
    ctx.lineTo(fx2 - 26, fy2 + 8);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  drawText(ctx, "Aquatic life recovers — self-purification continues", W / 2, WY + WH - 15, 9, "rgba(0,212,160,0.4)");

  // irrigation panel
  roundedRect(ctx, 700, 90, 330, 200, 14, "rgba(0,20,10,0.6)", "#00a87044", 1);
  drawText(ctx, "Irrigation reuse alternative", 865, 112, 10, "#00d4a0", "center", "500");
  drawText(ctx, "+33% crop yield boost", 865, 128, 8, "#00a870");

  const SX = 865,
    SY = 175;
  ctx.save();
  ctx.translate(SX, SY);
  ctx.rotate(-t2 * 0.018);
  ctx.strokeStyle = "#00a870";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-55, 0);
  ctx.lineTo(55, 0);
  ctx.stroke();
  for (let nd = -1; nd <= 1; nd += 2) {
    for (let d = 0; d < 6; d++) {
      const dpx = nd * (8 + d * 9);
      const dpy = 6 + ((t2 * 0.5 + d * 8) % 38);
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = "#00c880";
      ctx.beginPath();
      ctx.arc(dpx, dpy, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  for (let row = 0; row < 3; row++) {
    const ry = 208 + row * 15;
    ctx.save();
    ctx.strokeStyle = "#3b6d11";
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.moveTo(710, ry);
    ctx.lineTo(1025, ry);
    ctx.stroke();
    ctx.restore();
    for (let pl = 0; pl < 9; pl++) {
      const plx = 720 + pl * 34;
      ctx.save();
      ctx.strokeStyle = "#5be050";
      ctx.lineWidth = 1.5;
      ctx.globalAlpha = 0.5;
      ctx.beginPath();
      ctx.moveTo(plx, ry);
      ctx.lineTo(plx - 5, ry - 10);
      ctx.moveTo(plx, ry);
      ctx.lineTo(plx + 5, ry - 10);
      ctx.stroke();
      ctx.restore();
    }
  }
  drawText(ctx, "Agricultural fields — irrigation", 865, 268, 8, "#3b9011");
}
