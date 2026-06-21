import { useState } from "react";
import { DEFAULT_INFLUENT, SimulationContext } from "./simulationContextDef";

export function SimulationProvider({ children }) {
  const [activeStageId, setActiveStageId] = useState("influent-source");
  const [influent, setInfluent] = useState(DEFAULT_INFLUENT);
  const [speed, setSpeed] = useState(1);

  const value = {
    activeStageId,
    setActiveStageId,
    influent,
    setInfluent,
    speed,
    setSpeed,
  };

  return (
    <SimulationContext.Provider value={value}>
      {children}
    </SimulationContext.Provider>
  );
}
