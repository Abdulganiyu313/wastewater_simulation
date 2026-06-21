import { useMemo } from "react";
import { EFFLUENT_LIMITS } from "../data/treatmentStages";

function remaining(raw, removalPercent) {
  return raw * (1 - removalPercent / 100);
}

/**
 * Derives absolute remaining concentrations for the active stage from the
 * user-adjustable raw influent load, and computes real compliance for the
 * final (disinfection) stage against fixed regulatory limits.
 */
export function useInfluentMetrics(stageData, influent, stageId) {
  return useMemo(() => {
    const remainingBod = remaining(influent.bod, stageData.bodRemoval);
    const remainingTss = remaining(influent.tss, stageData.tssRemoval);
    const remainingBacteria = remaining(
      influent.bacteria,
      stageData.bacterialRemoval,
    );

    const isFinalStage = stageId === "disinfection" || stageId === "effluent-discharge";
    const compliant = isFinalStage
      ? remainingBod <= EFFLUENT_LIMITS.bod &&
        remainingTss <= EFFLUENT_LIMITS.tss &&
        remainingBacteria <= EFFLUENT_LIMITS.bacteria
      : stageData.effluentLimits;

    // mg/L * m3/day = g/day; /1000 = kg/day
    const dailyBodLoadKg = (influent.bod * influent.flowRate) / 1000;
    const dailyTssLoadKg = (influent.tss * influent.flowRate) / 1000;
    const remainingDailyBodLoadKg = (remainingBod * influent.flowRate) / 1000;
    const remainingDailyTssLoadKg = (remainingTss * influent.flowRate) / 1000;

    return {
      remainingBod,
      remainingTss,
      remainingBacteria,
      compliant,
      dailyBodLoadKg,
      dailyTssLoadKg,
      remainingDailyBodLoadKg,
      remainingDailyTssLoadKg,
    };
  }, [stageData, influent, stageId]);
}
