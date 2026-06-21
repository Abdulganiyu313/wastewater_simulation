import { useCallback, useRef, useState } from "react";
import { treatmentStages } from "../data/treatmentStages";

/**
 * Ports the timeline playback/pause/resume logic from the original
 * script.js cinematic controller into a React hook. Stepping through the
 * timeline calls onStageChange(stageId) instead of clicking a DOM node.
 */
export function useCinematicPlayback(timeline, onStageChange) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progressPercent, setProgressPercent] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);

  const playbackTimeout = useRef(null);
  const stepRemaining = useRef(null);
  const stepStartTime = useRef(null);

  const totalDuration = timeline.reduce((sum, step) => sum + step.duration, 0);

  const goToIndex = useCallback(
    (index) => {
      if (index < 0 || index >= timeline.length) return;
      setCurrentIndex(index);
      onStageChange(timeline[index].stage);
    },
    [timeline, onStageChange],
  );

  const stop = useCallback(() => {
    if (playbackTimeout.current) {
      clearTimeout(playbackTimeout.current);
      playbackTimeout.current = null;
    }
    setIsPlaying(false);
  }, []);

  const start = useCallback(() => {
    setIsPlaying(true);

    const runStep = (index) => {
      const step = timeline[index];
      if (!step) {
        setIsPlaying(false);
        setProgressPercent(100);
        return;
      }

      goToIndex(index);

      const before = timeline
        .slice(0, index)
        .reduce((sum, t) => sum + t.duration, 0);
      const after = before + step.duration;
      const durationMs = stepRemaining.current ?? step.duration;

      setProgressPercent((before / totalDuration) * 100);
      stepStartTime.current = Date.now();

      // Allow CSS transition to apply before jumping the fill to "after".
      requestAnimationFrame(() => {
        setProgressPercent((after / totalDuration) * 100);
      });

      playbackTimeout.current = setTimeout(() => {
        playbackTimeout.current = null;
        stepRemaining.current = null;
        const nextIndex = index + 1;
        if (nextIndex < timeline.length) {
          runStep(nextIndex);
        } else {
          setIsPlaying(false);
          setProgressPercent(100);
        }
      }, durationMs);
    };

    runStep(currentIndex >= timeline.length ? 0 : currentIndex);
  }, [timeline, currentIndex, goToIndex, totalDuration]);

  const pause = useCallback(() => {
    if (!isPlaying) return;
    stop();
    if (stepStartTime.current) {
      const elapsed = Date.now() - stepStartTime.current;
      const fullDuration = timeline[currentIndex]?.duration ?? 0;
      stepRemaining.current = Math.max(
        0,
        (stepRemaining.current ?? fullDuration) - elapsed,
      );
    }
  }, [isPlaying, stop, timeline, currentIndex]);

  const toggle = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      if (currentIndex >= timeline.length) setCurrentIndex(0);
      start();
    }
  }, [isPlaying, pause, start, currentIndex, timeline.length]);

  const stageLabel =
    treatmentStages[timeline[currentIndex]?.stage]?.stageName ?? "";

  return {
    isPlaying,
    progressPercent,
    stageLabel,
    toggle,
    stop,
  };
}
