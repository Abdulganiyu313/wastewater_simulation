import { roundedRect, drawArrow, drawText, drawWave, drawBubbles, drawGlow } from "../canvasDrawHelpers";

export function draw(ctx, { tick }) {
  const t2 = tick;

  drawArrow(ctx, 0, 300, 60, 300, "#9b6bff", 3);

  // sand filter
  const FX = 60,
    FY = 100,
    FW = 190,
    FH = 360;
  roundedRect(ctx, FX, FY, FW, FH, 16, "#12101e", "#9b6bff44", 1.5);
  drawText(ctx, "Sand Filter", FX + FW / 2, FY + 18, 11, "#9b6bff", "center", "500");
  drawText(ctx, "Removes residual SS", FX + FW / 2, FY + 33, 8, "#6b4baf");

  const layers = [
    { y: FY + 50, h: 50, fill: "rgba(70,60,30,0.3)", stroke: "#6b5535", lbl: "Gravel support", grains: { r: 8, col: "#7a6545" } },
    { y: FY + 100, h: 80, fill: "rgba(100,90,50,0.3)", stroke: "#8b7545", lbl: "Coarse sand", grains: { r: 5, col: "#9b8555" } },
    { y: FY + 180, h: 120, fill: "rgba(130,120,80,0.3)", stroke: "#a09060", lbl: "Fine sand", grains: { r: 3, col: "#b0a070" } },
  ];
  layers.forEach((l) => {
    roundedRect(ctx, FX + 8, l.y, FW - 16, l.h, 4, l.fill, l.stroke, 1);
    for (let i = 0; i < 12; i++) {
      const gx = FX + 14 + i * 13 + Math.sin(i) * 3;
      const gy = l.y + l.h / 2 + Math.sin(i * 0.7) * l.h * 0.25;
      ctx.save();
      ctx.globalAlpha = 0.45;
      ctx.fillStyle = l.grains.col;
      ctx.beginPath();
      ctx.arc(gx, gy, l.grains.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    drawText(ctx, l.lbl, FX + FW / 2, l.y + l.h / 2, 8, "#9a9070");
  });

  for (let i = 0; i < 6; i++) {
    const dx = FX + 20 + i * 26;
    const dy = FY + 300 + ((t2 * 0.4 + i * 10) % 30);
    ctx.save();
    ctx.globalAlpha = 0.7;
    ctx.fillStyle = "#6b4baf";
    ctx.beginPath();
    ctx.arc(dx, dy, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  drawText(ctx, "Filtered output", FX + FW / 2, FY + 340, 8, "#8b6bd0");
  drawArrow(ctx, FX + FW / 2, FY + FH - 5, FX + FW / 2, FY + FH + 20, "#9b6bff", 2);

  drawArrow(ctx, FX + FW, 300, FX + FW + 40, 300, "#9b6bff", 2.5);

  // nutrient removal tank
  const NX = 290,
    NY = 100,
    NW = 200,
    NH = 360;
  roundedRect(ctx, NX, NY, NW, NH, 16, "#0e0e1c", "#7b4bdf44", 1.5);
  drawText(ctx, "Nutrient Removal", NX + NW / 2, NY + 18, 11, "#7b4bdf", "center", "500");

  roundedRect(ctx, NX + 10, NY + 45, NW - 20, 120, 8, "rgba(30,80,30,0.2)", "#3b6d1144", 1);
  drawText(ctx, "Nitrification (aerobic)", NX + NW / 2, NY + 62, 9, "#639922");
  drawText(ctx, "NH₃ → NO₂ → NO₃", NX + NW / 2, NY + 78, 8, "#4a8018");
  drawBubbles(ctx, t2, NX + 12, NY + 165, NW - 24, 95, "#3b6d11", 8);

  for (let i = 0; i < 5; i++) {
    const bx = NX + 25 + i * 33;
    const by = NY + 43 - ((t2 * 0.35 + i * 10) % 30);
    ctx.save();
    ctx.globalAlpha = 0.6;
    ctx.strokeStyle = "#7b4bdf";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(bx, by, 3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    drawText(ctx, "N₂", bx, by - 8, 7, "#7b4bdf", "center");
  }

  roundedRect(ctx, NX + 10, NY + 175, NW - 20, 100, 8, "rgba(40,20,80,0.2)", "#7b4bdf44", 1);
  drawText(ctx, "Denitrification (anoxic)", NX + NW / 2, NY + 200, 9, "#7b4bdf");
  drawText(ctx, "NO₃ → N₂ gas", NX + NW / 2, NY + 218, 8, "#5b3baf");

  roundedRect(ctx, NX + 10, NY + 285, NW - 20, 55, 8, "rgba(80,50,10,0.2)", "#b0781744", 1);
  drawText(ctx, "Phosphorus removal", NX + NW / 2, NY + 305, 9, "#ba7517");
  drawText(ctx, "Chemical precipitation", NX + NW / 2, NY + 322, 8, "#806010");

  drawArrow(ctx, NX + NW, 300, NX + NW + 40, 300, "#8b5bef", 2.5);

  // UV disinfection
  const UX = 530,
    UY = 100,
    UW = 180,
    UH = 360;
  roundedRect(ctx, UX, UY, UW, UH, 16, "#0c0c1c", "#9b6bff44", 1.5);
  drawText(ctx, "UV Disinfection", UX + UW / 2, UY + 18, 11, "#9b6bff", "center", "500");
  drawText(ctx, "254nm wavelength", UX + UW / 2, UY + 33, 8, "#6b4baf");

  roundedRect(ctx, UX + 8, UY + 52, UW - 16, 200, 8, "rgba(50,20,100,0.2)", "#5b3baf44", 1);
  drawWave(ctx, UX + 8, UY + 60, UW - 16, 2, 5, "#7b4bdf", 0.3, t2 * 0.03);

  for (let l = 0; l < 5; l++) {
    const lx = UX + 18 + l * 28;
    const gA = 0.2 + Math.sin(t2 * 0.06 + l * 0.5) * 0.12;
    drawGlow(ctx, lx, UY + UH * 0.4, 40, "#9b6bff", gA);
    ctx.save();
    ctx.strokeStyle = "#afa9ec";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.globalAlpha = 0.7;
    ctx.beginPath();
    ctx.moveTo(lx, UY + 58);
    ctx.lineTo(lx, UY + 240);
    ctx.stroke();
    ctx.restore();
    for (let r = 0; r < 4; r++) {
      const ry = UY + 80 + r * 36;
      ctx.save();
      ctx.globalAlpha = 0.2 + Math.sin(t2 * 0.1 + l + r) * 0.1;
      ctx.strokeStyle = "#afa9ec";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(lx, ry);
      ctx.lineTo(lx - 16, ry + 5);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(lx, ry);
      ctx.lineTo(lx + 16, ry + 5);
      ctx.stroke();
      ctx.restore();
    }
  }
  drawText(ctx, "UV lamps destroying pathogens", UX + UW / 2, UY + 260, 8, "#7b4bdf");

  for (let i = 0; i < 8; i++) {
    const px2 = UX + 18 + i * 19;
    const alive = Math.sin(t2 * 0.1 + i) > 0;
    ctx.save();
    ctx.globalAlpha = alive ? 0.35 : 0.8;
    ctx.fillStyle = alive ? "#7b4bdf" : "#e24b4a";
    ctx.beginPath();
    ctx.arc(px2, UY + 280, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    if (!alive) drawText(ctx, "✕", px2, UY + 294, 7, "#e24b4a", "center");
  }

  drawArrow(ctx, UX + UW, 300, UX + UW + 40, 300, "#9b6bff", 2.5);

  // chlorination
  const CLX = 710,
    CLY = 100,
    CLW = 160,
    CLH = 360;
  roundedRect(ctx, CLX, CLY, CLW, CLH, 16, "#0c0e1c", "#6b3bcf44", 1.5);
  drawText(ctx, "Chlorination", CLX + CLW / 2, CLY + 18, 11, "#6b3bcf", "center", "500");
  drawText(ctx, "Final disinfection", CLX + CLW / 2, CLY + 33, 8, "#4b2baf");

  roundedRect(ctx, CLX + 8, CLY + 50, CLW - 16, 200, 8, "rgba(30,10,80,0.2)", "#6b3bcf44", 1);
  drawWave(ctx, CLX + 8, CLY + 58, CLW - 16, 2, 4, "#7b4bdf", 0.25, t2 * 0.025);

  roundedRect(ctx, CLX + CLW / 2 - 18, CLY + 45, 36, 22, 5, "rgba(180,120,20,0.2)", "#ba751744", 1);
  drawText(ctx, "Cl₂", CLX + CLW / 2, CLY + 57, 9, "#ba7517", "center");
  ctx.save();
  ctx.strokeStyle = "#ba7517";
  ctx.lineWidth = 1.5;
  ctx.setLineDash([3, 2]);
  ctx.beginPath();
  ctx.moveTo(CLX + CLW / 2, CLY + 67);
  ctx.lineTo(CLX + CLW / 2, CLY + 82);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  for (let i = 0; i < 3; i++) {
    ctx.save();
    ctx.strokeStyle = "rgba(107,59,207,0.2)";
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(CLX + 12, CLY + 100 + i * 40);
    ctx.lineTo(CLX + CLW - 12, CLY + 100 + i * 40);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    drawText(ctx, `Contact zone ${i + 1}`, CLX + CLW / 2, CLY + 116 + i * 40, 7, "#6b4baf");
  }

  roundedRect(ctx, CLX + 8, CLY + 262, CLW - 16, 72, 6, "rgba(0,212,160,0.08)", "rgba(0,212,160,0.3)", 1);
  drawText(ctx, "Standards met", CLX + CLW / 2, CLY + 278, 8, "#00d4a0");
  drawText(ctx, "Cl₂ ≤1.5 mg/l ✓", CLX + CLW / 2, CLY + 294, 7, "#00b080");
  drawText(ctx, "pH 6–9 ✓", CLX + CLW / 2, CLY + 308, 7, "#00b080");
  drawText(ctx, "BOD ≤20 mg/l ✓", CLX + CLW / 2, CLY + 322, 7, "#00d4a0");

  drawArrow(ctx, CLX + CLW, 300, CLX + CLW + 45, 300, "#00d4a0", 2.5);
  drawText(ctx, "Effluent", CLX + CLW + 55, 290, 8, "#00d4a0", "left");
}
