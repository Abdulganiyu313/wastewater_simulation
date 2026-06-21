import { useEffect } from "react";
import { FlowSVG } from "./FlowSVG";
import { StageCard } from "./StageCard";
import { ByproductCard } from "./ByproductCard";
import { treatmentStages, STAGE_ORDER } from "../../data/treatmentStages";
import { useSimulation } from "../../context/useSimulation";

const STAGE_CARDS = [
  { stageId: "influent-source", subtitle: "Influent", className: "flow-influent", name: "Raw WW" },
  { stageId: "screens", subtitle: "Coarse solids", name: "Screens" },
  { stageId: "grit-chamber", subtitle: "Grit removal", name: "Grit Chamber" },
  { stageId: "primary", subtitle: "1° Settling", name: "Primary Tank" },
  { stageId: "secondary", subtitle: "Aeration", name: "Biological" },
  { stageId: "secondary-settling", subtitle: "2° Settling", name: "2° Tank" },
  { stageId: "disinfection", subtitle: "Tertiary", name: "Disinfection" },
  { stageId: "effluent-discharge", subtitle: "Discharge/Reuse", className: "flow-effluent", name: "Effluent" },
];

export function FlowchartSection({ onStageSelect }) {
  const { activeStageId, setActiveStageId } = useSimulation();

  useEffect(() => {
    function handleKeyDown(e) {
      const currentIndex = STAGE_ORDER.indexOf(activeStageId);
      if (e.key === "ArrowRight" && currentIndex < STAGE_ORDER.length - 1) {
        setActiveStageId(STAGE_ORDER[currentIndex + 1]);
        onStageSelect?.();
      } else if (e.key === "ArrowLeft" && currentIndex > 0) {
        setActiveStageId(STAGE_ORDER[currentIndex - 1]);
        onStageSelect?.();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeStageId, setActiveStageId, onStageSelect]);

  return (
    <section className="flowchart-container" id="flowchart-container">
      <h2 className="section-title">Treatment Process Flow</h2>
      <FlowSVG />

      <div className="flowchart-grid">
        <div className="flow-legend">
          <div className="legend-item water-legend">
            <span className="legend-dot water-dot"></span>
            <span className="legend-label">Water Flow</span>
          </div>
          <div className="legend-item sludge-legend">
            <span className="legend-dot sludge-dot"></span>
            <span className="legend-label">Sludge Flow</span>
          </div>
        </div>

        {STAGE_CARDS.map(({ stageId, name, subtitle, className }) => (
          <StageCard
            key={stageId}
            stageId={stageId}
            name={name ?? treatmentStages[stageId].stageName}
            subtitle={subtitle}
            className={className}
            onSelect={onStageSelect}
          />
        ))}

        <ByproductCard label="Screenings" className="screenings-cell" />
        <ByproductCard label="→ Landfill" className="grit-cell" />
        <div className="spacer"></div>
        <ByproductCard label="Sludge Treat." className="sludge-cell" />
      </div>
    </section>
  );
}
