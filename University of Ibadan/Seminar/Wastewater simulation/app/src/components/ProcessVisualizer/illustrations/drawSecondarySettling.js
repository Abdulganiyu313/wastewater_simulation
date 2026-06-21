import { roundedRect, drawArrow, drawText, drawWave, drawPolyline } from "../canvasDrawHelpers";

export function draw(ctx, { tick }) {
  const t2 = tick;

  drawArrow(ctx, 0, 300, 50, 300, "#00d4a0", 3);

  // abstract aeration tank (detail lives in the previous stage) — anchors the RAS loop
  const AX = 50,
    AY = 220,
    AW = 140,
    AH = 160;
  roundedRect(ctx, AX, AY, AW, AH, 14, "#0a1e1a", "#00d4a044", 1.5);
  drawText(ctx, "Aeration\nTank", AX + AW / 2, AY + AH / 2 - 6, 9, "#00a870");
  drawText(ctx, "(previous stage)", AX + AW / 2, AY + AH / 2 + 12, 7, "#007a50");

  drawArrow(ctx, AX + AW, 300, AX + AW + 50, 300, "#00d4a0", 2.5);

  // secondary clarifier
  const CX2 = 250,
    CY = 90,
    CW = 380,
    CH = 400;
  roundedRect(ctx, CX2, CY, CW, CH, 16, "#0a1a16", "#00d4a044", 1.5);
  drawText(ctx, "Secondary Clarifier", CX2 + CW / 2, CY + 22, 12, "#00d4a0", "center", "500");
  drawText(ctx, "Settles biological floc from treated water", CX2 + CW / 2, CY + 38, 9, "#00a870");

  // clear water zone
  ctx.save();
  ctx.beginPath();
  roundedRect(ctx, CX2 + 2, CY + 54, CW - 4, CH * 0.4, 8, null, null);
  ctx.clip();
  ctx.fillStyle = "rgba(0,180,120,0.1)";
  ctx.fill();
  drawWave(ctx, CX2 + 2, CY + 62, CW - 4, 3, 5, "#00d4a0", 0.25, t2 * 0.025);
  ctx.restore();
  drawText(ctx, "Clarified effluent zone", CX2 + CW / 2, CY + 95, 9, "rgba(0,212,160,0.6)");

  // settling bacteria
  for (let i = 0; i < 10; i++) {
    const sfx = CX2 + 25 + i * ((CW - 50) / 9);
    const sfp = CY + 56 + ((t2 * 0.15 + i * 18) % (CH * 0.32));
    ctx.save();
    ctx.globalAlpha = 0.4;
    ctx.fillStyle = "#00a870";
    ctx.beginPath();
    ctx.arc(sfx, sfp, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // sludge blanket in clarifier
  const cSY = CY + CH - 100;
  ctx.save();
  ctx.globalAlpha = 0.4;
  const cg = ctx.createLinearGradient(0, cSY, 0, CY + CH - 16);
  cg.addColorStop(0, "rgba(0,80,50,0)");
  cg.addColorStop(1, "rgba(0,80,50,0.6)");
  ctx.fillStyle = cg;
  ctx.fillRect(CX2 + 2, cSY, CW - 4, CH - 100);
  ctx.restore();
  drawText(ctx, "Biological sludge blanket (bacteria floc)", CX2 + CW / 2, cSY + 25, 9, "rgba(0,200,140,0.75)");

  // RAS arrow (return sludge loop back to aeration tank)
  drawPolyline(
    ctx,
    [
      [CX2 + CW / 2, CY + CH - 16],
      [CX2 + CW / 2, CY + CH + 45],
      [AX + AW / 2, CY + CH + 45],
      [AX + AW / 2, AY + AH],
    ],
    "#9b6bff",
    2,
    [6, 5],
  );
  drawText(ctx, "Return Activated Sludge (RAS) → back to aeration", AX + AW / 2 + 200, CY + CH + 32, 9, "#9b6bff");

  // WAS arrow
  ctx.save();
  ctx.strokeStyle = "#9b6bff";
  ctx.lineWidth = 1.5;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(CX2 + CW / 2 + 40, CY + CH - 16);
  ctx.lineTo(CX2 + CW / 2 + 40, CY + CH + 70);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
  drawArrow(ctx, CX2 + CW / 2 + 40, CY + CH + 68, CX2 + CW / 2 + 40, CY + CH + 90, "#9b6bff", 2);
  drawText(ctx, "WAS → sludge treatment", CX2 + CW / 2 + 75, CY + CH + 60, 8, "#9b6bff", "left");

  // effluent weir
  ctx.save();
  ctx.strokeStyle = "#00d4a0";
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(CX2 + CW - 20, CY + 56);
  ctx.lineTo(CX2 + CW - 20, CY + 106);
  ctx.stroke();
  ctx.restore();
  drawArrow(ctx, CX2 + CW, 300, CX2 + CW + 40, 300, "#00c880", 2.5);

  // right panel — clarifier specifications
  const PX = 700,
    PY = 90,
    PW = 312,
    PH = 400;
  roundedRect(ctx, PX, PY, PW, PH, 14, "rgba(6,14,20,0.9)", "#00d4a030", 1);
  drawText(ctx, "Clarifier specifications", PX + PW / 2, PY + 22, 11, "#00d4a0", "center", "500");
  const specs = [
    ["Surface overflow rate", "16–28 m³/m²/day"],
    ["Sludge volume index", "80–150 mL/g"],
    ["RAS recycle ratio", "0.5–1.5x influent flow"],
    ["Function", "Separates floc from clear water"],
    ["RAS purpose", "Maintains MLSS in aeration tank"],
    ["WAS purpose", "Removes excess biomass"],
    ["BOD removed (cum.)", "~90%"],
    ["SS removed (cum.)", "~85%"],
  ];
  specs.forEach((s, i) => {
    const sy = PY + 50 + i * 36;
    roundedRect(ctx, PX + 12, sy - 10, PW - 24, 28, 4, i % 2 ? "rgba(0,212,160,0.03)" : "rgba(0,212,160,0.06)", null);
    drawText(ctx, s[0], PX + PW * 0.36, sy + 4, 8, "#5a9a80", "center");
    drawText(ctx, s[1], PX + PW * 0.78, sy + 4, 9, "#00d4a0", "center");
  });
}
