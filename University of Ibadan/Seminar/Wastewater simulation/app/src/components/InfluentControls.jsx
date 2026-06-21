import { useSimulation } from "../context/useSimulation";

const SLIDERS = [
  { key: "bod", label: "Raw BOD", unit: "mg/L", min: 100, max: 600, step: 10 },
  { key: "tss", label: "Raw TSS", unit: "mg/L", min: 100, max: 700, step: 10 },
  { key: "bacteria", label: "Raw Bacterial Load", unit: "CFU/100mL", min: 1e6, max: 5e7, step: 1e6 },
  { key: "flowRate", label: "Influent Flow Rate", unit: "m³/day", min: 1000, max: 50000, step: 500 },
];

function formatValue(key, value) {
  if (key === "bacteria") return value.toExponential(1);
  return Math.round(value);
}

export function InfluentControls() {
  const { influent, setInfluent } = useSimulation();

  const handleChange = (key, value) => {
    setInfluent((prev) => ({ ...prev, [key]: Number(value) }));
  };

  return (
    <div className="influent-controls">
      <h3>Adjust Raw Influent Load</h3>
      {SLIDERS.map(({ key, label, unit, min, max, step }) => (
        <div className="influent-control-item" key={key}>
          <label htmlFor={`influent-${key}`}>
            <span>{label}</span>
            <span className="influent-value">
              {formatValue(key, influent[key])} {unit}
            </span>
          </label>
          <input
            id={`influent-${key}`}
            type="range"
            min={min}
            max={max}
            step={step}
            value={influent[key]}
            onChange={(e) => handleChange(key, e.target.value)}
          />
        </div>
      ))}
    </div>
  );
}
