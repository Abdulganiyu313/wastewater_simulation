import { useSimulation } from "../../context/useSimulation";
import { treatmentStages } from "../../data/treatmentStages";
import { STAGE_COLORS } from "./illustrations";

export function PerformanceStats() {
  const { activeStageId } = useSimulation();
  const stageData = treatmentStages[activeStageId];

  return (
    <div className="rcard performance-card">
      <div className="rtitle">Current stage</div>
      <div className="stage-badge">
        <span className="stage-badge-dot" style={{ background: STAGE_COLORS[activeStageId] }} />
        <span>{stageData.stageName}</span>
      </div>
      <p className="stage-desc">{stageData.description}</p>

      <div className="rtitle stats-title">Performance</div>
      <div className="stat-grid">
        {stageData.stats.map((s) => (
          <div className="stat" key={s.l}>
            <div className="stat-v">{s.v}</div>
            <div className="stat-l">{s.l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
