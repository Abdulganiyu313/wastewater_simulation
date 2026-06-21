import { StageIllustration } from "./StageIllustration";
import { SpeedControl } from "./SpeedControl";
import { ClarityBar } from "./ClarityBar";
import { FlowLegend } from "./FlowLegend";
import { PerformanceStats } from "./PerformanceStats";
import { StageQualityMeters } from "./StageQualityMeters";
import { ProcessSteps } from "./ProcessSteps";

export function ProcessVisualizer() {
  return (
    <section className="process-visualizer">
      <h2 className="section-title">Stage-by-stage Process Diagram</h2>

      <div className="process-visualizer-header">
        <p className="process-visualizer-subtitle">Animated cross-section view of the active stage</p>
        <SpeedControl />
      </div>

      <div className="process-visualizer-main">
        <div className="process-visualizer-canvas-col">
          <StageIllustration />
        </div>
        <div className="process-visualizer-rail">
          <PerformanceStats />
          <StageQualityMeters />
          <ProcessSteps />
        </div>
      </div>

      <ClarityBar />
      <FlowLegend />
    </section>
  );
}
