import { roundedRect, drawArrow, drawText, drawWave } from "../canvasDrawHelpers";

export function draw(ctx, { tick }) {
  const t2 = tick;

  roundedRect(ctx, 0, 270, 60, 60, 0, "#0d1828", "#a0806044", 1);
  drawArrow(ctx, 0, 300, 58, 300, "#a08060", 3);

  // main grit chamber
  const TX = 60,
    TY = 130,
    TW = 460,
    TH = 310;
  roundedRect(ctx, TX, TY, TW, TH, 16, "#0d1a28", "#a0806055", 1.5);
  drawText(ctx, "Grit Chamber — Horizontal Flow", TX + TW / 2, TY + 20, 12, "#c0a070", "center", "500");
  drawText(ctx, "Velocity: 0.3 m/s", TX + TW / 2, TY + 36, 9, "#908060");

  // water fill
  ctx.save();
  ctx.beginPath();
  roundedRect(ctx, TX + 2, TY + 50, TW - 4, TH - 90, 8, null, null);
  ctx.clip();
  const wg = ctx.createLinearGradient(0, TY + 50, 0, TY + TH);
  wg.addColorStop(0, "rgba(80,100,80,0.2)");
  wg.addColorStop(1, "rgba(40,60,40,0.35)");
  ctx.fillStyle = wg;
  ctx.fill();
  drawWave(ctx, TX + 2, TY + 58, TW - 4, 4, 4, "#a08060", 0.35, t2 * 0.025);
  ctx.restore();

  // velocity arrows (slow flow)
  for (let i = 0; i < 5; i++) {
    const ay = TY + 100 + i * 38;
    ctx.save();
    ctx.globalAlpha = 0.2;
    ctx.strokeStyle = "#a08060";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.moveTo(TX + 30, ay);
    ctx.lineTo(TX + TW - 30, ay);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = 0.4;
    ctx.fillStyle = "#a08060";
    ctx.beginPath();
    const ax2 = TX + TW - 35;
    ctx.moveTo(ax2, ay);
    ctx.lineTo(ax2 - 8, ay - 4);
    ctx.lineTo(ax2 - 8, ay + 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  drawText(ctx, "← Reduced horizontal velocity →", TX + TW / 2, TY + 300, 8, "#706050");

  // particles settling
  const gparts = [
    { sx: 120, col: "#8B7355", r: 7 },
    { sx: 170, col: "#6B5335", r: 5 },
    { sx: 220, col: "#9B8365", r: 6 },
    { sx: 280, col: "#7B6345", r: 5 },
    { sx: 340, col: "#8B7355", r: 7 },
    { sx: 400, col: "#6B5335", r: 4 },
    { sx: 440, col: "#9B8365", r: 6 },
    { sx: 490, col: "#8B7355", r: 5 },
  ];
  gparts.forEach((p, i) => {
    const maxDrop = TH - 120;
    const prog = (t2 * 0.25 + i * 28) % maxDrop;
    const py = TY + 52 + prog;
    ctx.save();
    ctx.globalAlpha = 0.7;
    ctx.fillStyle = p.col;
    ctx.beginPath();
    ctx.arc(p.sx, py, p.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.15;
    ctx.strokeStyle = p.col;
    ctx.lineWidth = p.r * 0.7;
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.moveTo(p.sx, TY + 52);
    ctx.lineTo(p.sx, py);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  });

  // grit layer at bottom (built-up)
  const gritH = 28 + Math.sin(t2 * 0.015) * 2;
  const gg = ctx.createLinearGradient(0, TY + TH - gritH - 50, 0, TY + TH - 50);
  gg.addColorStop(0, "rgba(139,115,85,0)");
  gg.addColorStop(1, "rgba(139,115,85,0.5)");
  ctx.fillStyle = gg;
  ctx.beginPath();
  ctx.moveTo(TX + 2, TY + TH - 50 - gritH);
  for (let i = 0; i <= TW - 4; i += 4) {
    ctx.lineTo(TX + 2 + i, TY + TH - 50 - gritH + Math.sin(i * 0.15) * 4);
  }
  ctx.lineTo(TX + TW - 2, TY + TH - 50);
  ctx.lineTo(TX + 2, TY + TH - 50);
  ctx.closePath();
  ctx.fill();
  for (let i = 0; i < 22; i++) {
    const gx = TX + 20 + i * 20;
    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = `hsl(${28 + (i % 5) * 5},38%,${35 + (i % 4) * 4}%)`;
    ctx.beginPath();
    ctx.ellipse(gx, TY + TH - 58, 7 + (i % 5), 4, Math.sin(i * 0.8) * 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  drawText(ctx, "Settled grit layer (sand, gravel, eggshells, bone fragments)", TX + TW / 2, TY + TH - 40, 8, "#a09070");

  // grit removal
  const GRX = TX + TW / 2;
  ctx.save();
  ctx.strokeStyle = "#8B7355";
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(GRX, TY + TH - 20);
  ctx.lineTo(GRX, TY + TH + 50);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
  drawArrow(ctx, GRX, TY + TH + 48, GRX, TY + TH + 80, "#8B7355", 2);
  roundedRect(ctx, GRX - 65, TY + TH + 80, 130, 35, 8, "#0d1828", "#8B735555", 1);
  drawText(ctx, "Grit → Landfill", GRX, TY + TH + 97, 9, "#a08860");

  drawArrow(ctx, TX + TW, 300, TX + TW + 55, 300, "#a08060", 2.5);

  // right panel
  const PX = 570,
    PY = 130;
  roundedRect(ctx, PX, PY, 470, 310, 14, "rgba(8,14,26,0.85)", "#a0806040", 1);
  drawText(ctx, "Grit chamber specifications", PX + 235, PY + 22, 12, "#c0a070", "center", "500");
  const specs = [
    ["Flow velocity", "0.3 m/s (allows settling)"],
    ["Horizontal type", "Most common design"],
    ["Particle target", "SG 2.65, diameter ≥0.15mm"],
    ["Detention time", "~1 minute"],
    ["BOD reduction", "10–20%"],
    ["Solids removal", "20–40% of remaining SS"],
    ["Grit disposal", "Landfill / land raising"],
    ["Advantage", "Protects downstream pumps"],
  ];
  specs.forEach((s, i) => {
    const sy = PY + 46 + i * 30;
    roundedRect(ctx, PX + 12, sy - 8, 446, 24, 3, i % 2 ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.04)", null);
    drawText(ctx, s[0], PX + 130, sy + 4, 9, "#908070", "center");
    drawText(ctx, s[1], PX + 340, sy + 4, 9, "#c0a080", "center");
  });
}
