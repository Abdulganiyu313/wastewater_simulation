import { useSimulation } from "../../context/useSimulation";

const ICONS = {
  "influent-source": "💧",
  screens: "🔧",
  "grit-chamber": "⚙️",
  primary: "💧",
  secondary: "🧬",
  "secondary-settling": "📊",
  disinfection: "✨",
  "effluent-discharge": "🌊",
};

export function StageCard({ stageId, name, subtitle, className = "", onSelect }) {
  const { activeStageId, setActiveStageId } = useSimulation();
  const isActive = activeStageId === stageId;

  const handleClick = () => {
    setActiveStageId(stageId);
    onSelect?.();
  };

  return (
    <div className={`flow-cell ${className}`}>
      <div
        className={`stage-card${isActive ? " active-stage" : ""}`}
        id={stageId}
        role="button"
        tabIndex={0}
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") handleClick();
        }}
      >
        <div className="card-icon">{ICONS[stageId]}</div>
        <h3 className="stage-name">{name}</h3>
        <p className="stage-subtitle">{subtitle}</p>
      </div>
    </div>
  );
}
