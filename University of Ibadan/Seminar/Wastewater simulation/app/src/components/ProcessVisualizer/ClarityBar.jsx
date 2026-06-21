import { useSimulation } from "../../context/useSimulation";
import { treatmentStages, STAGE_ORDER } from "../../data/treatmentStages";

export function ClarityBar() {
  const { activeStageId } = useSimulation();
  const stageData = treatmentStages[activeStageId];
  const clarity = stageData.wq.clarity;
  const stageIndex = STAGE_ORDER.indexOf(activeStageId);
  const fillColor = clarity > 70 ? "#00d4a0" : clarity > 35 ? "#ffb830" : "#ff6060";

  return (
    <div className="clarity-status-bar">
      <div className="clarity-bar-wrap">
        <div className="clarity-label">Water clarity improving →</div>
        <div className="clarity-track">
          <div className="clarity-gradient" />
          <div className="clarity-fill" style={{ width: `${clarity}%`, background: fillColor }} />
        </div>
      </div>
      <span className="progress-txt">
        Stage {stageIndex + 1} / {STAGE_ORDER.length}
      </span>
    </div>
  );
}
