import { useSimulation } from "../../context/useSimulation";
import { treatmentStages } from "../../data/treatmentStages";

const METERS = [
  { key: "BOD", label: "BOD₅ load", inverse: true },
  { key: "TSS", label: "Suspended solids", inverse: true },
  { key: "pathogens", label: "Pathogens", inverse: true },
  { key: "N", label: "Nitrogen", inverse: true },
  { key: "P", label: "Phosphorus", inverse: true },
  { key: "clarity", label: "Clarity", inverse: false },
];

function meterColor(value, inverse) {
  if (inverse) return value > 70 ? "#ff6060" : value > 35 ? "#ffb830" : "#00d4a0";
  return value > 70 ? "#00d4a0" : value > 40 ? "#00b080" : "#ff6060";
}

export function StageQualityMeters() {
  const { activeStageId } = useSimulation();
  const wq = treatmentStages[activeStageId].wq;

  return (
    <div className="rcard">
      <div className="rtitle">Water quality</div>
      {METERS.map((m) => {
        const value = wq[m.key];
        return (
          <div className="qmeter" key={m.key}>
            <div className="qm-top">
              <span className="qm-label">{m.label}</span>
              <span className="qm-val">{value}%</span>
            </div>
            <div className="qm-track">
              <div className="qm-fill" style={{ width: `${value}%`, background: meterColor(value, m.inverse) }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
