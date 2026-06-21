import { WaterClarityPanel } from "./WaterClarityPanel";
import { MetricsPanel } from "./MetricsPanel";
import { StageDetailPanel } from "../StageDetailPanel";

export function DashboardSection() {
  return (
    <section className="dashboard-container" id="dashboard-container">
      <WaterClarityPanel />
      <MetricsPanel />
      <StageDetailPanel />
    </section>
  );
}
