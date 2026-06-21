import { roundedRect, drawArrow, drawText, drawMultilineText, drawWave } from "../canvasDrawHelpers";

export function draw(ctx, { tick }) {
  const t2 = tick;

  roundedRect(ctx, 0, 270, 60, 60, 0, "#0d1828", "#d4821a44", 1);
  drawArrow(ctx, 0, 300, 58, 300, "#d4821a", 3);

  // main tank
  const TX = 60,
    TY = 120,
    TW = 480,
    TH = 320;
  roundedRect(ctx, TX, TY, TW, TH, 16, "#0d1824", "#d4821a55", 1.5);
  drawText(ctx, "Primary Sedimentation Tank", TX + TW / 2, TY + 20, 12, "#e09030", "center", "500");

  // zone dividers
  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,0.1)";
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(TX + 120, TY + 35);
  ctx.lineTo(TX + 120, TY + TH - 10);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(TX + TW - 120, TY + 35);
  ctx.lineTo(TX + TW - 120, TY + TH - 10);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
  drawText(ctx, "Inlet", TX + 60, TY + 38, 8, "rgba(255,255,255,0.3)");
  drawText(ctx, "Settling zone", TX + TW / 2, TY + 38, 8, "rgba(255,255,255,0.3)");
  drawText(ctx, "Outlet", TX + TW - 60, TY + 38, 8, "rgba(255,255,255,0.3)");

  // water body
  ctx.save();
  ctx.beginPath();
  roundedRect(ctx, TX + 2, TY + 50, TW - 4, TH - 110, 8, null, null);
  ctx.clip();
  const wg = ctx.createLinearGradient(0, TY + 50, 0, TY + TH);
  wg.addColorStop(0, "rgba(160,100,20,0.15)");
  wg.addColorStop(1, "rgba(80,50,10,0.3)");
  ctx.fillStyle = wg;
  ctx.fill();
  drawWave(ctx, TX + 2, TY + 58, TW - 4, 4, 4, "#d4821a", 0.3, t2 * 0.02);
  ctx.restore();

  // 4 settling types with particles
  const settleTypes = [
    { xs: [110, 130, 150], oy: 70, col: "#8B7355", r: 6, label: "Type I\nDiscrete" },
    { xs: [230, 255, 280, 300], oy: 65, col: "#d4821a", r: 5, label: "Type II\nFlocculent" },
    { xs: [360, 385, 410], oy: 60, col: "#c07010", r: 7, label: "Type III\nHindered" },
    { xs: [470, 490, 510, 530], oy: 55, col: "#7a4020", r: 8, label: "Type IV\nCompression" },
  ];
  settleTypes.forEach((st, si) => {
    const maxD = TH - 130 - st.oy;
    st.xs.forEach((sx, pi) => {
      const spd2 = [1, 0.7, 0.4, 0.2][si];
      const prog = (t2 * spd2 * 0.18 + pi * 30 + si * 50) % maxD;
      const py = TY + 55 + st.oy + prog;
      ctx.save();
      ctx.globalAlpha = 0.65;
      ctx.fillStyle = st.col;
      ctx.beginPath();
      ctx.arc(sx, py, st.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.12;
      ctx.strokeStyle = st.col;
      ctx.lineWidth = st.r * 0.8;
      ctx.setLineDash([2, 3]);
      ctx.beginPath();
      ctx.moveTo(sx, TY + 55 + st.oy);
      ctx.lineTo(sx, py);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    });
    drawMultilineText(ctx, st.label, st.xs[Math.floor(st.xs.length / 2)], TY + TH + 30, 8, "#a07040");
  });

  // sludge blanket
  const SY = TY + TH - 80;
  const sg = ctx.createLinearGradient(0, SY, 0, TY + TH - 20);
  sg.addColorStop(0, "rgba(80,40,10,0)");
  sg.addColorStop(1, "rgba(80,40,10,0.55)");
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.moveTo(TX + 2, SY);
  for (let i = 0; i <= TW - 4; i += 4) {
    ctx.lineTo(TX + 2 + i, SY + Math.sin(i * 0.08 + t2 * 0.01) * 4);
  }
  ctx.lineTo(TX + TW - 2, TY + TH - 20);
  ctx.lineTo(TX + 2, TY + TH - 20);
  ctx.closePath();
  ctx.fill();
  drawText(ctx, "Primary sludge settling at base", TX + TW / 2, TY + TH - 40, 9, "#d4821a");

  // weir
  ctx.save();
  ctx.strokeStyle = "#d4821a";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(TX + TW - 118, TY + 40);
  ctx.lineTo(TX + TW - 118, TY + 100);
  ctx.stroke();
  ctx.restore();
  drawText(ctx, "Weir", TX + TW - 100, TY + 70, 8, "#d4821a", "left");

  // effluent out
  drawArrow(ctx, TX + TW, 300, TX + TW + 50, 300, "#d4821a", 2.5);

  // sludge pipe
  ctx.save();
  ctx.strokeStyle = "#d4821a";
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(TX + TW / 2, TY + TH - 18);
  ctx.lineTo(TX + TW / 2, TY + TH + 55);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
  drawArrow(ctx, TX + TW / 2, TY + TH + 53, TX + TW / 2, TY + TH + 85, "#d4821a", 2);
  roundedRect(ctx, TX + TW / 2 - 80, TY + TH + 85, 160, 35, 8, "#0d1828", "#d4821a55", 1);
  drawText(ctx, "Primary sludge → digester", TX + TW / 2, TY + TH + 102, 9, "#e09020");

  // right panel
  const PX = 600,
    PY = 120;
  roundedRect(ctx, PX, PY, 440, 320, 14, "rgba(8,12,24,0.9)", "#d4821a40", 1);
  drawText(ctx, "Settling type comparison", PX + 220, PY + 22, 11, "#e09030", "center", "500");
  const stypes = [
    { n: "Type I", sub: "Discrete", desc: "Sand/grit, constant settle velocity, low concentration", col: "#8B7355", removal: "50%" },
    { n: "Type II", sub: "Flocculent", desc: "Organic — particles collide, grow heavier as they sink", col: "#d4821a", removal: "65%" },
    { n: "Type III", sub: "Hindered", desc: "Dense zone — particles impede each other, move in mass", col: "#c07010", removal: "75%" },
    { n: "Type IV", sub: "Compression", desc: "Max density — water squeezed from pores as compacted", col: "#7a4020", removal: "85%" },
  ];
  stypes.forEach((st, i) => {
    const sy = PY + 46 + i * 64;
    roundedRect(ctx, PX + 12, sy - 4, 416, 56, 6, "rgba(255,255,255,0.03)", st.col + "30", 1);
    ctx.save();
    ctx.fillStyle = st.col;
    ctx.beginPath();
    ctx.arc(PX + 28, sy + 24, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    drawText(ctx, st.n, PX + 80, sy + 12, 10, st.col, "center", "500");
    drawText(ctx, `(${st.sub})`, PX + 80, sy + 28, 8, "#907050", "center");
    drawText(ctx, st.desc, PX + 260, sy + 20, 8, "#9a9080", "center");
    roundedRect(ctx, PX + 385, sy + 10, 40, 14, 4, st.col + "22", st.col + "44", 1);
    drawText(ctx, st.removal, PX + 405, sy + 17, 8, st.col, "center");
  });
}
