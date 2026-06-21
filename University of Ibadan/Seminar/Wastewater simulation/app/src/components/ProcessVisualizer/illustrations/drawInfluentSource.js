import { roundedRect, drawArrow, drawText, drawWave } from "../canvasDrawHelpers";

export function draw(ctx, { tick, W }) {
  const t2 = tick;

  // pipe from left
  roundedRect(ctx, 0, 270, 80, 60, 0, "#0d1828", "#4a6fa044", 1);
  drawArrow(ctx, 0, 300, 78, 300, "#4a6fa0", 3);
  drawText(ctx, "Sewer\ninlet", 36, 246, 9, "#4a6fa0");

  // main holding tank
  const TX = 90,
    TY = 140,
    TW = 400,
    TH = 300;
  roundedRect(ctx, TX, TY, TW, TH, 16, "#0d1a2e", "#4a6fa066", 1.5);

  // water body gradient
  const wg = ctx.createLinearGradient(0, TY + 40, 0, TY + TH);
  wg.addColorStop(0, "rgba(50,80,130,0.3)");
  wg.addColorStop(1, "rgba(30,50,100,0.5)");
  ctx.save();
  ctx.beginPath();
  roundedRect(ctx, TX + 2, TY + 60, TW - 4, TH - 100, 10, null, null);
  ctx.clip();
  ctx.fillStyle = wg;
  ctx.fill();
  drawWave(ctx, TX + 2, TY + 72, TW - 4, 5, 3, "#4a6fa0", 0.4, t2 * 0.035);
  drawWave(ctx, TX + 2, TY + 78, TW - 4, 3, 4, "#3a5f90", 0.25, t2 * 0.025 + 1);
  ctx.restore();

  // floating debris (animated drift)
  const debris = [
    { x: 130, y: 180, w: 40, h: 14, col: "#6a4020", lbl: "Wood / rag" },
    { x: 220, y: 195, w: 32, h: 10, col: "#4a3010", lbl: "Plastic" },
    { x: 340, y: 175, w: 28, h: 12, col: "#5a3818", lbl: "Debris" },
    { x: 400, y: 200, w: 22, h: 8, col: "#7a5030", lbl: "Paper" },
  ];
  debris.forEach((d, i) => {
    const ox = Math.sin(t2 * 0.025 + i) * 5;
    const oy = Math.sin(t2 * 0.02 + i * 0.7) * 3;
    roundedRect(ctx, d.x + ox, d.y + oy, d.w, d.h, 4, d.col, d.col + "88", 1);
    drawText(ctx, d.lbl, d.x + d.w / 2 + ox, d.y + d.h + 10, 8, "#a07050");
  });

  // suspended particles
  const pp = [
    [140, 260],
    [180, 240],
    [230, 270],
    [290, 250],
    [350, 265],
    [400, 240],
    [440, 260],
    [200, 300],
    [370, 290],
  ];
  pp.forEach((p, i) => {
    const ox = Math.sin(t2 * 0.04 + i) * 4;
    const oy = Math.cos(t2 * 0.035 + i * 0.8) * 4;
    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = "#4a6fa0";
    ctx.beginPath();
    ctx.arc(p[0] + ox, p[1] + oy, 4 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  // sediment at bottom
  for (let i = 0; i < 18; i++) {
    const gx = TX + 15 + i * 22;
    ctx.save();
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = `hsl(${30 + i * 3},35%,${30 + (i % 4) * 3}%)`;
    ctx.beginPath();
    ctx.ellipse(gx, TY + TH - 30, 7 + (i % 4), 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  drawText(ctx, "Grit & settled solids", TX + TW / 2, TY + TH - 16, 9, "#807060");

  // flow arrow to next stage
  roundedRect(ctx, TX + TW, 270, 40, 60, 0, "#0d1828", null);
  drawArrow(ctx, TX + TW, 300, TX + TW + 38, 300, "#4a6fa0", 2.5);

  // characteristics panel
  const PX = 530,
    PY = 140;
  roundedRect(ctx, PX, PY, Math.min(490, W - PX - 20), 300, 14, "rgba(10,20,40,0.8)", "#4a6fa040", 1);
  drawText(ctx, "Influent characteristics", PX + 245, PY + 22, 12, "#8aabcc", "center", "500");

  const rows = [
    ["Parameter", "Typical range", "Status"],
    ["BOD₅", "200–400 mg/l", "Critical"],
    ["Suspended Solids", "200–350 mg/l", "Critical"],
    ["Pathogens", "Very high", "Critical"],
    ["Ammonia (NH₃)", "20–50 mg/l", "High"],
    ["Phosphorus", "5–15 mg/l", "High"],
    ["pH", "6.5–7.5", "Moderate"],
    ["Turbidity", "Very high", "Critical"],
  ];
  rows.forEach((r, i) => {
    const ry = PY + 46 + i * 31;
    if (i === 0) {
      roundedRect(ctx, PX + 10, ry - 10, 470, 24, 4, "rgba(255,255,255,0.05)", null);
      drawText(ctx, r[0], PX + 90, ry + 2, 9, "#4a6fa0", "center", "500");
      drawText(ctx, r[1], PX + 270, ry + 2, 9, "#4a6fa0", "center", "500");
      drawText(ctx, r[2], PX + 430, ry + 2, 9, "#4a6fa0", "center", "500");
      return;
    }
    const pct = [1, 1, 0.95, 0.65, 0.55, 0.5, 0.95][i - 1];
    roundedRect(ctx, PX + 14, ry - 8, 460, 22, 3, "rgba(255,255,255,0.03)", null);
    roundedRect(
      ctx,
      PX + 14,
      ry - 8,
      460 * pct,
      22,
      3,
      ["#ff404022", "#ff404022", "#ff600020", "#ff800018", "#ff900014", "#4488ff15", "#ff600020"][i - 1],
      null,
    );
    drawText(ctx, r[0], PX + 90, ry + 3, 9, "#8a9bc4", "center");
    drawText(ctx, r[1], PX + 270, ry + 3, 9, "#8a9bc4", "center");
    const statusCol = r[2] === "Critical" ? "#ff6060" : r[2] === "High" ? "#ffb830" : "#60d060";
    roundedRect(ctx, PX + 390, ry - 6, 96, 18, 4, statusCol + "22", statusCol + "44", 1);
    drawText(ctx, r[2], PX + 438, ry + 3, 8, statusCol, "center");
  });
}
