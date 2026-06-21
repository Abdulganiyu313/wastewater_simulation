import { useSimulation } from "../../context/useSimulation";
import { SPEED_OPTIONS } from "../../context/simulationContextDef";

export function SpeedControl() {
  const { speed, setSpeed } = useSimulation();

  return (
    <div className="speed-control">
      <span className="speed-control-label">Flow speed</span>
      {SPEED_OPTIONS.map((opt) => (
        <button
          key={opt.label}
          type="button"
          className={`speed-btn${speed === opt.value ? " active" : ""}`}
          onClick={() => setSpeed(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
