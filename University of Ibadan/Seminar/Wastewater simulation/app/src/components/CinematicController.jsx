export function CinematicController({ isPlaying, progressPercent, stageLabel, toggle }) {
  return (
    <div className="cinematic-controller" aria-hidden="false">
      <button
        className="cinematic-toggle"
        aria-pressed={isPlaying}
        title="Watch Whole Process"
        onClick={toggle}
      >
        <span className="cinematic-icon">{isPlaying ? "⏸" : "▶"}</span>
        <span className="cinematic-label">Watch Whole Process</span>
      </button>

      <div
        className="cinematic-progress-wrapper"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progressPercent)}
      >
        <div className="cinematic-progress-bar">
          <div
            className="cinematic-progress-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div className="cinematic-stage-text">Current cycle: {stageLabel}</div>
    </div>
  );
}
