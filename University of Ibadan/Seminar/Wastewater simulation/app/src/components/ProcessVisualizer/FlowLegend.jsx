const LEGEND_ITEMS = [
  { col: "#4a6fa0", label: "Untreated flow" },
  { col: "#ffb830", label: "Primary sludge" },
  { col: "#9b6bff", label: "Return sludge" },
  { col: "#00d4a0", label: "Treated effluent" },
  { col: "#8B6030", label: "Screenings/grit", dashed: true },
  { col: "#ff6b50", label: "Sludge treatment" },
];

export function FlowLegend() {
  return (
    <div className="process-legend">
      {LEGEND_ITEMS.map((item) => (
        <div className="process-legend-item" key={item.label}>
          <div
            className={`process-legend-line${item.dashed ? " dashed" : ""}`}
            style={{ background: item.dashed ? "transparent" : item.col, borderColor: item.col }}
          />
          {item.label}
        </div>
      ))}
    </div>
  );
}
