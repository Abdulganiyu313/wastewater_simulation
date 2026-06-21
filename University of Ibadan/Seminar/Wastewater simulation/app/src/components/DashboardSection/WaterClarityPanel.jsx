import { useSimulation } from "../../context/useSimulation";
import { treatmentStages } from "../../data/treatmentStages";

export function WaterClarityPanel() {
  const { activeStageId } = useSimulation();
  const stageData = treatmentStages[activeStageId];

  return (
    <div className="dashboard-panel left-panel">
      <h2 className="panel-title">Water Clarity Preview</h2>

      <div className="water-comparison">
        <div className="water-tank-box">
          <h3 className="tank-label">Influent (Before)</h3>
          <div className="tank-visual">
            <div className={`water-content ${stageData.clarityBefore}`}></div>
            <p className="tank-description">Raw wastewater</p>
          </div>
        </div>

        <div className="tank-separator">
          <span className="separator-arrow">→</span>
        </div>

        <div className="water-tank-box">
          <h3 className="tank-label">Effluent (After)</h3>
          <div className="tank-visual">
            <div className={`water-content ${stageData.clarityAfter}`}></div>
            <p className="tank-description">Treated water</p>
          </div>
        </div>
      </div>
    </div>
  );
}
