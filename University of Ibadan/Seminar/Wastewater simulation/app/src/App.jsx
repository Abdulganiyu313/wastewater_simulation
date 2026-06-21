import { SimulationProvider } from "./context/SimulationContext";
import { useSimulation } from "./context/useSimulation";
import { useCinematicPlayback } from "./hooks/useCinematicPlayback";
import { simulationTimeline } from "./data/simulationTimeline";
import { Header } from "./components/Header";
import { FlowchartSection } from "./components/FlowchartSection/FlowchartSection";
import { ProcessVisualizer } from "./components/ProcessVisualizer/ProcessVisualizer";
import { DashboardSection } from "./components/DashboardSection/DashboardSection";
import { CinematicController } from "./components/CinematicController";

function SimulatorApp() {
  const { setActiveStageId } = useSimulation();
  const cinematic = useCinematicPlayback(simulationTimeline, setActiveStageId);

  return (
    <>
      <div className="main-container">
        <Header />
        <FlowchartSection onStageSelect={cinematic.stop} />
        <ProcessVisualizer />
        <DashboardSection />
      </div>
      <CinematicController {...cinematic} />
    </>
  );
}

function App() {
  return (
    <SimulationProvider>
      <SimulatorApp />
    </SimulationProvider>
  );
}

export default App;
