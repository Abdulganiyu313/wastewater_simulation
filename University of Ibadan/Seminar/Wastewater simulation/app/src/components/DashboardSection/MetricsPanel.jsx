import { useSimulation } from "../../context/useSimulation";
import { treatmentStages } from "../../data/treatmentStages";
import { useInfluentMetrics } from "../../hooks/useInfluentMetrics";
import { InfluentControls } from "../InfluentControls";

export function MetricsPanel() {
  const { activeStageId, influent } = useSimulation();
  const stageData = treatmentStages[activeStageId];
  const {
    remainingBod,
    remainingTss,
    remainingBacteria,
    compliant,
    dailyBodLoadKg,
    remainingDailyBodLoadKg,
    remainingDailyTssLoadKg,
  } = useInfluentMetrics(stageData, influent, activeStageId);

  return (
    <div className="dashboard-panel right-panel">
      <h2 className="panel-title">Treatment Metrics</h2>

      <div className="metrics-container">
        <div className="metric-item">
          <label className="metric-label">Current Stage:</label>
          <p className="metric-value">{stageData.stageName}</p>
        </div>

        <div className="metric-item">
          <label className="metric-label">Targeted Material Removed:</label>
          <p className="metric-value">{stageData.targetedMaterial}</p>
        </div>

        <div className="metric-item">
          <label className="metric-label">BOD Removal %:</label>
          <div className="metric-bar-wrapper">
            <p className="metric-value">{stageData.bodRemoval}%</p>
            <div className="metric-progress-bar">
              <div className="progress-fill" style={{ width: `${stageData.bodRemoval}%` }} />
            </div>
            <p className="metric-subvalue">
              Remaining: {remainingBod.toFixed(1)} mg/L · {remainingDailyBodLoadKg.toFixed(1)} kg/day
            </p>
          </div>
        </div>

        <div className="metric-item">
          <label className="metric-label">Solids/TSS Removal %:</label>
          <div className="metric-bar-wrapper">
            <p className="metric-value">{stageData.tssRemoval}%</p>
            <div className="metric-progress-bar">
              <div className="progress-fill" style={{ width: `${stageData.tssRemoval}%` }} />
            </div>
            <p className="metric-subvalue">
              Remaining: {remainingTss.toFixed(1)} mg/L · {remainingDailyTssLoadKg.toFixed(1)} kg/day
            </p>
          </div>
        </div>

        <div className="metric-item">
          <label className="metric-label">Raw Daily BOD Load:</label>
          <p className="metric-value">{dailyBodLoadKg.toFixed(0)} kg/day</p>
        </div>

        <div className="metric-item">
          <label className="metric-label">Bacterial Removal %:</label>
          <div className="metric-bar-wrapper">
            <p className="metric-value">{stageData.bacterialRemoval}%</p>
            <div className="metric-progress-bar">
              <div className="progress-fill" style={{ width: `${stageData.bacterialRemoval}%` }} />
            </div>
            <p className="metric-subvalue">Remaining: {remainingBacteria.toExponential(1)} CFU/100mL</p>
          </div>
        </div>

        <div className="metric-item status-item">
          <label className="metric-label">Meeting Effluent Limits:</label>
          <p className={`metric-value status${compliant ? " compliant" : ""}`}>
            {compliant ? "✅ Compliant" : "❌ Not Compliant"}
          </p>
        </div>
      </div>

      <InfluentControls />
    </div>
  );
}
