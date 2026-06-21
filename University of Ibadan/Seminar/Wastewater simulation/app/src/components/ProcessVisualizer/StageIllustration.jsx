import { useEffect, useRef } from "react";
import { useSimulation } from "../../context/useSimulation";
import { STAGE_ORDER } from "../../data/treatmentStages";
import {
  clearCanvas,
  drawBackground,
  drawMiniFlow,
  createSharedFlowParticles,
} from "./canvasDrawHelpers";
import { stageIllustrations, STAGE_COLORS, STAGE_MINI_LABELS } from "./illustrations";

const LOGICAL_W = 1072;
const LOGICAL_H = 600;

const MINI_NODES = STAGE_ORDER.map((stageId) => ({
  label: STAGE_MINI_LABELS[stageId],
  col: STAGE_COLORS[stageId],
}));

export function StageIllustration() {
  const canvasRef = useRef(null);
  const { activeStageId, speed } = useSimulation();
  const stateRef = useRef({ tick: 0, animId: null, particles: null });

  // Read live values from inside the rAF loop without re-creating the effect on every change.
  const speedRef = useRef(speed);
  const activeStageRef = useRef(activeStageId);
  useEffect(() => {
    speedRef.current = speed;
    activeStageRef.current = activeStageId;
  }, [speed, activeStageId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = LOGICAL_W * dpr;
    canvas.height = LOGICAL_H * dpr;
    ctx.scale(dpr, dpr);

    const state = stateRef.current;
    state.particles = createSharedFlowParticles(LOGICAL_W);

    function loop() {
      state.tick += 1;
      const tick = state.tick * speedRef.current;
      const activeIndex = STAGE_ORDER.indexOf(activeStageRef.current);

      clearCanvas(ctx, LOGICAL_W, LOGICAL_H);
      drawBackground(ctx, LOGICAL_W, LOGICAL_H);
      drawMiniFlow(ctx, { tick, activeIndex, nodes: MINI_NODES, W: LOGICAL_W });

      const drawStage = stageIllustrations[activeStageRef.current];
      if (drawStage) drawStage(ctx, { tick, W: LOGICAL_W, H: LOGICAL_H });

      state.particles.forEach((p) => {
        p.step(speedRef.current);
        p.draw(ctx);
      });

      state.animId = requestAnimationFrame(loop);
    }

    state.animId = requestAnimationFrame(loop);
    return () => {
      if (state.animId) cancelAnimationFrame(state.animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="stage-illustration-canvas"
      aria-label="Animated diagram of the active treatment stage"
    />
  );
}
