import { roundedRect, drawArrow, drawText, drawWave } from "../canvasDrawHelpers";

export function draw(ctx, { tick }) {
  const t2 = tick;

  // incoming flow
  roundedRect(ctx, 0, 270, 60, 60, 0, "#0d1828", "#c8904044", 1);
  drawArrow(ctx, 0, 300, 58, 300, "#c89040", 3);

  // bar screen unit
  roundedRect(ctx, 60, 120, 200, 320, 16, "#0e1c30", "#c8904055", 1.5);
  drawText(ctx, "Bar Screen", 160, 140, 11, "#c89040", "center", "500");
  drawText(ctx, "Coarse → Medium → Fine", 160, 156, 8, "#a07030");

  // animated screen bars
  for (let i = 0; i < 9; i++) {
    const bx = 80 + i * 15;
    ctx.save();
    ctx.strokeStyle = "#8a6020";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.globalAlpha = 0.75;
    ctx.beginPath();
    ctx.moveTo(bx, 170);
    ctx.lineTo(bx - 18, 390);
    ctx.stroke();
    ctx.restore();
  }

  // water flowing through
  ctx.save();
  ctx.globalAlpha = 0.3;
  for (let i = 0; i < 5; i++) {
    drawWave(ctx, 200, 200 + i * 25, 55, 2, 2, "#c89040", 0.5, t2 * 0.04 + i);
  }
  ctx.restore();

  // debris caught on bars
  const caught = [
    { x: 88, y: 205, w: 32, h: 11, col: "#7a4020", lbl: "Rag" },
    { x: 100, y: 250, w: 26, h: 9, col: "#6a3810", lbl: "Wood" },
    { x: 88, y: 295, w: 22, h: 8, col: "#8a5030", lbl: "Cloth" },
    { x: 100, y: 335, w: 18, h: 7, col: "#7a4818", lbl: "Paper" },
  ];
  caught.forEach((d) => {
    roundedRect(ctx, d.x, d.y, d.w, d.h, 4, d.col, d.col + "88", 1);
    drawText(ctx, d.lbl, d.x + d.w / 2 + 20, d.y + d.h / 2, 8, "#aa7050");
  });

  // screenings exit arrow (down)
  drawArrow(ctx, 150, 440, 150, 510, "#aa7030", 2, [6, 4]);
  roundedRect(ctx, 90, 510, 120, 40, 8, "#0d1828", "#aa703055", 1);
  drawText(ctx, "Screenings", 150, 530, 9, "#aa7050");
  drawArrow(ctx, 150, 550, 150, 580, "#aa7030", 2, [5, 5]);
  drawText(ctx, "→ Landfill", 150, 592, 9, "#808060");

  // flow after screen
  drawArrow(ctx, 260, 300, 300, 300, "#b07830", 2.5);

  // comminutor
  const CX2 = 300,
    CY = 180,
    CW = 160,
    CH = 240;
  roundedRect(ctx, CX2, CY, CW, CH, 16, "#0e1c2c", "#b0783055", 1.5);
  drawText(ctx, "Comminutor", CX2 + CW / 2, CY + 18, 10, "#c89040", "center", "500");
  drawText(ctx, "Grinds solids to ~6mm", CX2 + CW / 2, CY + 32, 8, "#907030");

  const DCX = CX2 + CW / 2,
    DCY = CY + CH / 2;
  ctx.save();
  ctx.translate(DCX, DCY);
  ctx.rotate(t2 * 0.03);
  ctx.strokeStyle = "#c89040";
  ctx.lineWidth = 3;
  ctx.globalAlpha = 0.7;
  ctx.beginPath();
  ctx.arc(0, 0, 45, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 15, Math.sin(a) * 15);
    ctx.lineTo(Math.cos(a) * 42, Math.sin(a) * 42);
    ctx.stroke();
  }
  ctx.restore();
  for (let i = 0; i < 3; i++) {
    const sa = (t2 * 0.04 + i * 1.2) % (Math.PI * 2);
    const sx = DCX + Math.cos(sa) * 46;
    const sy = DCY + Math.sin(sa) * 46;
    ctx.save();
    ctx.globalAlpha = 0.8;
    ctx.fillStyle = "#ffb830";
    ctx.beginPath();
    ctx.arc(sx, sy, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // after comminutor
  drawArrow(ctx, 460, 300, 510, 300, "#a07028", 2.5);

  // flow panel
  const PX = 510,
    PY = 120;
  roundedRect(ctx, PX, PY, 520, 320, 14, "rgba(8,16,32,0.8)", "#c8904040", 1);
  drawText(ctx, "Screening process — cross-section", PX + 260, PY + 22, 12, "#c8a060", "center", "500");

  const types = [
    { y: PY + 60, name: "Coarse screen", gap: "≥50mm", removes: "Large debris, dead animals", col: "#a07030", pct: 0.12 },
    { y: PY + 130, name: "Medium screen", gap: "6–40mm", removes: "Cloth, paper, wood chips", col: "#b08040", pct: 0.22 },
    { y: PY + 200, name: "Fine screen", gap: "1.5–3mm", removes: "20% of suspended solids", col: "#c89050", pct: 0.38 },
  ];
  types.forEach((s) => {
    roundedRect(ctx, PX + 14, s.y - 14, 492, 50, 6, "rgba(255,255,255,0.03)", "rgba(255,255,255,0.06)", 1);
    drawText(ctx, s.name, PX + 110, s.y + 10, 10, s.col, "center", "500");
    drawText(ctx, `Gap: ${s.gap}`, PX + 110, s.y + 26, 8, "#8a7050", "center");
    drawText(ctx, s.removes, PX + 310, s.y + 10, 9, "#9a9080", "center");
    roundedRect(ctx, PX + 440, s.y + 2, 60, 16, 4, "rgba(255,255,255,0.06)", null);
    roundedRect(ctx, PX + 440, s.y + 2, 60 * s.pct, 16, 4, s.col + "55", null);
    drawText(ctx, `${Math.round(s.pct * 100)}% SS`, PX + 475, s.y + 10, 8, s.col, "center");
  });
  roundedRect(ctx, PX + 14, PY + 268, 492, 40, 6, "rgba(0,212,160,0.06)", "rgba(0,212,160,0.2)", 1);
  drawText(ctx, "Total preliminary BOD reduction: 15–30%", PX + 260, PY + 288, 10, "#00d4a0", "center");
}
