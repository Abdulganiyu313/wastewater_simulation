import { createContext } from "react";

export const DEFAULT_INFLUENT = {
  bod: 250, // mg/L
  tss: 300, // mg/L
  bacteria: 1e7, // CFU/100mL
  flowRate: 8000, // m3/day
};

export const SPEED_OPTIONS = [
  { value: 0.4, label: "Slow" },
  { value: 1, label: "Normal" },
  { value: 2, label: "Fast" },
];

export const SimulationContext = createContext(null);
