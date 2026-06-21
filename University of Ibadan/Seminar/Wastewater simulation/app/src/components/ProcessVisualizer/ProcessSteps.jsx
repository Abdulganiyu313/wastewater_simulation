import { useSimulation } from "../../context/useSimulation";
import { treatmentStages } from "../../data/treatmentStages";

export function ProcessSteps() {
  const { activeStageId } = useSimulation();
  const steps = treatmentStages[activeStageId].steps;

  return (
    <div className="rcard">
      <div className="rtitle">Process steps</div>
      {steps.map((step, i) => (
        <div className="step-row" key={step.t}>
          <span className="step-n" style={{ background: `${step.c}20`, color: step.c }}>
            {i + 1}
          </span>
          <span className="step-t">{step.t}</span>
        </div>
      ))}
    </div>
  );
}
