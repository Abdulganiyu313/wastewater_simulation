import { useSimulation } from "../context/useSimulation";
import { treatmentStages } from "../data/treatmentStages";

export function StageDetailPanel() {
  const { activeStageId } = useSimulation();
  const stageData = treatmentStages[activeStageId];

  return (
    <div className="dashboard-panel detail-panel">
      <h2 className="panel-title">Stage Explainer</h2>

      <div className="stage-detail-panel">
        <p className="stage-detail-description">{stageData.description}</p>

        <div className="stage-detail-section">
          <h4>Typical Equipment</h4>
          <ul>
            {stageData.equipment.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="stage-detail-section">
          <h4>Design Parameters</h4>
          <div className="stage-detail-params">
            {Object.entries(stageData.designParams).map(([name, value]) => (
              <div className="stage-detail-param-row" key={name}>
                <span className="param-name">{name}</span>
                <span className="param-value">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
