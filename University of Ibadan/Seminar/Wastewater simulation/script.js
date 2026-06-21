/* =====================================================
   WASTEWATER TREATMENT SIMULATOR - INTERACTIVE LOGIC
   ===================================================== */

/* =====================================================
   1. TREATMENT STAGES DATA OBJECT
   ===================================================== */

const treatmentStages = {
  "influent-source": {
    stageName: "Influent (Raw Wastewater)",
    targetedMaterial: "All contaminants present",
    bodRemoval: 0,
    tssRemoval: 0,
    bacterialRemoval: 0,
    effluentLimits: false,
    clarityBefore: "polluted",
    clarityAfter: "polluted",
  },
  screens: {
    stageName: "Screening",
    targetedMaterial: "Large solids, rags, debris",
    bodRemoval: 2,
    tssRemoval: 5,
    bacterialRemoval: 0,
    effluentLimits: false,
    clarityBefore: "polluted",
    clarityAfter: "polluted",
  },
  "grit-chamber": {
    stageName: "Grit Chamber",
    targetedMaterial: "Sand, gravel, grit",
    bodRemoval: 2,
    tssRemoval: 8,
    bacterialRemoval: 0,
    effluentLimits: false,
    clarityBefore: "polluted",
    clarityAfter: "polluted",
  },
  primary: {
    stageName: "Primary Settling Tank",
    targetedMaterial: "Suspended solids, settleable solids, grease, oils",
    bodRemoval: 30,
    tssRemoval: 60,
    bacterialRemoval: 25,
    effluentLimits: false,
    clarityBefore: "polluted",
    clarityAfter: "polluted",
  },
  secondary: {
    stageName: "Biological Treatment (Aeration)",
    targetedMaterial: "Dissolved BOD, organic compounds, nutrients",
    bodRemoval: 85,
    tssRemoval: 80,
    bacterialRemoval: 80,
    effluentLimits: false,
    clarityBefore: "polluted",
    clarityAfter: "polluted",
  },
  "secondary-settling": {
    stageName: "Secondary Settling Tank",
    targetedMaterial: "Remaining suspended solids",
    bodRemoval: 90,
    tssRemoval: 85,
    bacterialRemoval: 85,
    effluentLimits: false,
    clarityBefore: "polluted",
    clarityAfter: "clean",
  },
  disinfection: {
    stageName: "Disinfection (Tertiary)",
    targetedMaterial: "Remaining pathogens, nutrients, trace contaminants",
    bodRemoval: 98,
    tssRemoval: 95,
    bacterialRemoval: 99,
    effluentLimits: true,
    clarityBefore: "polluted",
    clarityAfter: "clean",
  },
};

/* =====================================================
   2. DOM ELEMENT SELECTION
   ===================================================== */

// Stage Cards
const stageCards = document.querySelectorAll(".stage-card");

// Water Tank Elements
const influentTank = document.getElementById("influent-tank");
const effluentTank = document.getElementById("effluent-tank");

// Dashboard Metric Elements
const metricElements = {
  stageTitle: document.getElementById("metric-stage-title"),
  materialRemoved: document.getElementById("metric-material-removed"),
  bodRemoval: document.getElementById("metric-bod-removal"),
  bodProgress: document.getElementById("bod-progress"),
  tssRemoval: document.getElementById("metric-tss-removal"),
  tssProgress: document.getElementById("tss-progress"),
  bacterialRemoval: document.getElementById("metric-bacterial-removal"),
  bacterialProgress: document.getElementById("bacterial-progress"),
  limitsStatus: document.getElementById("metric-limits-status"),
};

// Add camera positions or timeline steps for your 3D/GSAP engine
const simulationTimeline = [
  {
    stage: "influent-source",
    duration: 2000,
    cameraX: 0,
    cameraY: 5,
    cameraZ: 10,
  },
  { stage: "screens", duration: 3000, cameraX: 2, cameraY: 5, cameraZ: 10 },
  {
    stage: "grit-chamber",
    duration: 3000,
    cameraX: 4,
    cameraY: 5,
    cameraZ: 10,
  },
  { stage: "primary", duration: 4000, cameraX: 6, cameraY: 3, cameraZ: 8 },
  { stage: "secondary", duration: 6000, cameraX: 10, cameraY: 4, cameraZ: 12 },
  {
    stage: "secondary-settling",
    duration: 4000,
    cameraX: 14,
    cameraY: 3,
    cameraZ: 10,
  },
  {
    stage: "disinfection",
    duration: 3000,
    cameraX: 18,
    cameraY: 5,
    cameraZ: 7,
  },
];

let isCinematicPlaying = false;
let currentTimelineIndex = 0;
let playbackTimeout = null;

/**
 * Stop cinematic playback immediately and clear any pending timeouts.
 * This hands control back to the user.
 */
function stopCinematicPlayback() {
  if (playbackTimeout) {
    clearTimeout(playbackTimeout);
    playbackTimeout = null;
  }
  isCinematicPlaying = false;

  const cinematicToggle = document.getElementById("cinematic-toggle");
  if (cinematicToggle) {
    cinematicToggle.setAttribute("aria-pressed", "false");
    const icon = cinematicToggle.querySelector(".cinematic-icon");
    if (icon) icon.textContent = "▶";
  }
}

/**
 * Play the cinematic simulation by recursively stepping through the timeline.
 * @param {number} startIndex - index in simulationTimeline to start from
 */
function playCinematicSimulation(startIndex = 0) {
  if (!Array.isArray(simulationTimeline) || simulationTimeline.length === 0)
    return;

  // clamp startIndex
  let index = Math.max(0, Math.min(startIndex, simulationTimeline.length - 1));
  const totalDuration = simulationTimeline.reduce((s, t) => s + t.duration, 0);

  isCinematicPlaying = true;

  const step = () => {
    if (!isCinematicPlaying) return; // aborted externally

    if (index >= simulationTimeline.length) {
      isCinematicPlaying = false;
      playbackTimeout = null;
      const cinematicProgressFill =
        document.getElementById("cinematic-progress");
      if (cinematicProgressFill) cinematicProgressFill.style.width = "100%";
      return;
    }

    currentTimelineIndex = index;

    const item = simulationTimeline[index];
    // trigger the stage card click to reuse existing UI updates
    const stageEl = document.getElementById(item.stage);
    if (stageEl) stageEl.click();

    // update small stage overlay text
    const cinematicStageText = document.getElementById("cinematic-stage-text");
    const niceName =
      (treatmentStages[item.stage] && treatmentStages[item.stage].stageName) ||
      item.stage;
    if (cinematicStageText)
      cinematicStageText.innerText = `Current cycle: ${niceName}`;

    // progress fill: compute percent after this step
    const before = simulationTimeline
      .slice(0, index + 1)
      .reduce((s, t) => s + t.duration, 0);
    const percentAfter = (before / totalDuration) * 100;
    const cinematicProgressFill = document.getElementById("cinematic-progress");
    if (cinematicProgressFill) {
      cinematicProgressFill.style.transition = `width ${item.duration}ms linear`;
      // ensure transition takes effect
      requestAnimationFrame(() => {
        cinematicProgressFill.style.width = `${percentAfter}%`;
      });
    }

    // schedule next step
    playbackTimeout = setTimeout(() => {
      playbackTimeout = null;
      index += 1;
      step();
    }, item.duration);
  };

  // kick off
  step();
}

/* =====================================================
   3. UTILITY FUNCTION: Clear CSS Classes
   ===================================================== */

/**
 * Safely removes all CSS clarity classes from an element
 * @param {HTMLElement} element - The element to clear classes from
 */
function clearClarityClasses(element) {
  element.classList.remove("polluted", "clean");
}

/* =====================================================
   4. UPDATE DASHBOARD FUNCTION
   ===================================================== */

/**
 * Updates all dashboard metrics based on selected stage data
 * @param {Object} stageData - The data object for the selected treatment stage
 */
function updateDashboard(stageData) {
  // Update stage title
  metricElements.stageTitle.innerText = stageData.stageName;

  // Update targeted material removed
  metricElements.materialRemoved.innerText = stageData.targetedMaterial;

  // Update BOD removal percentage and progress bar
  metricElements.bodRemoval.innerText = `${stageData.bodRemoval}%`;
  metricElements.bodProgress.style.width = `${stageData.bodRemoval}%`;

  // Update TSS/Solids removal percentage and progress bar
  metricElements.tssRemoval.innerText = `${stageData.tssRemoval}%`;
  metricElements.tssProgress.style.width = `${stageData.tssRemoval}%`;

  // Update Bacterial removal percentage and progress bar
  metricElements.bacterialRemoval.innerText = `${stageData.bacterialRemoval}%`;
  metricElements.bacterialProgress.style.width = `${stageData.bacterialRemoval}%`;

  // Update effluent limits compliance status
  if (stageData.effluentLimits) {
    metricElements.limitsStatus.innerText = "✅ Compliant";
    metricElements.limitsStatus.classList.add("compliant");
  } else {
    metricElements.limitsStatus.innerText = "❌ Not Compliant";
    metricElements.limitsStatus.classList.remove("compliant");
  }
}

/* =====================================================
   5. UPDATE WATER CLARITY ENGINE
   ===================================================== */

/**
 * Updates water tank elements with appropriate clarity classes
 * @param {Object} stageData - The data object for the selected treatment stage
 */
function updateWaterClarity(stageData) {
  // Clear all existing clarity classes from both tanks
  clearClarityClasses(influentTank);
  clearClarityClasses(effluentTank);

  // Add new clarity classes based on stage data
  influentTank.classList.add(stageData.clarityBefore);
  effluentTank.classList.add(stageData.clarityAfter);
}

/* =====================================================
   6. STAGE CARD CLICK HANDLER
   ===================================================== */

/**
 * Handles stage card selection and updates the entire dashboard
 * @param {Event} event - The click event
 */
function handleStageCardClick(event) {
  // Get the clicked card (handle clicks on child elements)
  const clickedCard = event.currentTarget;
  const stageId = clickedCard.id;

  // Get the stage data from the treatmentStages object
  const stageData = treatmentStages[stageId];

  // If no data exists for this stage ID, exit early
  if (!stageData) {
    console.error(`No treatment stage data found for: ${stageId}`);
    return;
  }

  // Remove .active-stage class from all cards
  stageCards.forEach((card) => {
    card.classList.remove("active-stage");
  });

  // Add .active-stage class to the clicked card
  clickedCard.classList.add("active-stage");

  // Update the dashboard metrics
  updateDashboard(stageData);

  // Update the water clarity visualization
  updateWaterClarity(stageData);

  // Update particle simulation mode to match the selected stage
  if (typeof setParticleMode === "function") {
    setParticleMode(stageId);
  }
}

/* =====================================================
   7. ATTACH EVENT LISTENERS TO STAGE CARDS
   ===================================================== */

stageCards.forEach((card) => {
  card.addEventListener("click", handleStageCardClick);
  // If user manually clicks while cinematic is playing, stop the cinematic and hand control back
  card.addEventListener("click", () => {
    if (isCinematicPlaying) {
      stopCinematicPlayback();
    }
  });
});

/* =====================================================
   8. DEFAULT STATE INITIALIZATION
   ===================================================== */

/**
 * Initialize the app with pretreatment stage on page load
 */
document.addEventListener("DOMContentLoaded", () => {
  // Programmatically trigger a click on the first treatment stage
  const firstStageCard = document.getElementById("influent-source");
  if (firstStageCard) {
    firstStageCard.click();
  }

  // Cinematic controller wiring
  const cinematicToggle = document.getElementById("cinematic-toggle");
  const cinematicProgressFill = document.getElementById("cinematic-progress");
  const cinematicStageText = document.getElementById("cinematic-stage-text");

  // Playback internals for step timing/resume
  let totalDuration = simulationTimeline.reduce((s, t) => s + t.duration, 0);
  let stepStartTime = null;
  let stepRemaining = null;

  function computeCumulativeDuration(index) {
    return simulationTimeline
      .slice(0, index)
      .reduce((s, t) => s + t.duration, 0);
  }

  function setProgressToIndex(index, durationMs) {
    const before = computeCumulativeDuration(index);
    const after = before + simulationTimeline[index].duration;
    const percentBefore = (before / totalDuration) * 100;
    const percentAfter = (after / totalDuration) * 100;

    // Animate from before -> after over durationMs
    if (cinematicProgressFill) {
      cinematicProgressFill.style.transition = `width ${durationMs}ms linear`;
      // ensure starting width is percentBefore
      cinematicProgressFill.style.width = `${percentBefore}%`;
      // small timeout to allow transition to apply
      requestAnimationFrame(() => {
        cinematicProgressFill.style.width = `${percentAfter}%`;
      });
    }
  }

  function goToTimelineIndex(index) {
    if (index < 0 || index >= simulationTimeline.length) return;
    currentTimelineIndex = index;
    const step = simulationTimeline[index];

    // Trigger the corresponding stage card click to update UI
    const stageEl = document.getElementById(step.stage);
    if (stageEl) stageEl.click();

    // Update stage text
    const niceName =
      (treatmentStages[step.stage] && treatmentStages[step.stage].stageName) ||
      step.stage;
    if (cinematicStageText)
      cinematicStageText.innerText = `Current cycle: ${niceName}`;
  }

  function startCinematic() {
    if (isCinematicPlaying) return;
    // If at end, restart
    if (currentTimelineIndex >= simulationTimeline.length)
      currentTimelineIndex = 0;

    isCinematicPlaying = true;
    if (cinematicToggle) {
      cinematicToggle.setAttribute("aria-pressed", "true");
      const icon = cinematicToggle.querySelector(".cinematic-icon");
      if (icon) icon.textContent = "⏸";
    }

    // Begin or resume the current step
    const step = simulationTimeline[currentTimelineIndex];
    if (!step) return;

    // If we have a remaining time (resumed), use it; otherwise full duration
    stepRemaining = stepRemaining || step.duration;
    stepStartTime = Date.now();

    // Set progress animation for the remainder of this step
    setProgressToIndex(currentTimelineIndex, stepRemaining);

    playbackTimeout = setTimeout(() => {
      // move to next step
      currentTimelineIndex += 1;
      if (currentTimelineIndex < simulationTimeline.length) {
        // reset stepRemaining for next step
        stepRemaining = null;
        goToTimelineIndex(currentTimelineIndex);
        // start next step automatically
        startCinematic();
      } else {
        // finished
        isCinematicPlaying = false;
        if (cinematicToggle) {
          cinematicToggle.setAttribute("aria-pressed", "false");
          const icon = cinematicToggle.querySelector(".cinematic-icon");
          if (icon) icon.textContent = "▶";
        }
        // ensure progress is full
        if (cinematicProgressFill) cinematicProgressFill.style.width = `100%`;
      }
    }, stepRemaining);
  }

  function pauseCinematic() {
    if (!isCinematicPlaying) return;
    isCinematicPlaying = false;
    if (cinematicToggle) {
      cinematicToggle.setAttribute("aria-pressed", "false");
      const icon = cinematicToggle.querySelector(".cinematic-icon");
      if (icon) icon.textContent = "▶";
    }
    if (playbackTimeout) {
      clearTimeout(playbackTimeout);
      playbackTimeout = null;
    }
    // compute remaining time for current step
    if (stepStartTime) {
      const elapsed = Date.now() - stepStartTime;
      stepRemaining = Math.max(
        0,
        (stepRemaining || simulationTimeline[currentTimelineIndex].duration) -
          elapsed,
      );
    }
    // freeze progress animation by removing transition
    if (cinematicProgressFill) {
      const computed = getComputedStyle(cinematicProgressFill).width;
      cinematicProgressFill.style.transition = "none";
      cinematicProgressFill.style.width = computed;
    }
  }

  function toggleCinematic() {
    if (!isCinematicPlaying) startCinematic();
    else pauseCinematic();
  }

  // attach toggle handler
  if (cinematicToggle)
    cinematicToggle.addEventListener("click", toggleCinematic);

  // initialize stage text and progress
  goToTimelineIndex(0);
  if (cinematicProgressFill) cinematicProgressFill.style.width = "0%";
  // initialize particle engine
  if (typeof initParticleEngine === "function") initParticleEngine();
});

/* =====================================================
   9. PARTICLE / FLUID SIMULATION (Canvas)
   ===================================================== */

let flowCanvas = null;
let flowCtx = null;
let particles = [];
let particleMode = "idle";
let lastFrameTime = 0;
let particleAnimId = null;
let rotators = [];
let tankBoxes = { influent: null, effluent: null };

/* =====================================================
   FLOW PATHWAY ANIMATION SYSTEM (NEW)
   ===================================================== */
let flowPathParticles = [];

// Define the treatment pathway coordinates (mapped to SVG viewBox)
// Duration represents realistic transit time: settling tanks are SLOW, pipes/screens are FAST
const flowPaths = {
  // FAST WATER FLOWS - Pipe transfers (1200-1500ms)
  influent_to_screens: {
    start: { x: 50, y: 80 },
    end: { x: 150, y: 80 },
    type: "water",
    duration: 1200,
    intensity: 1.0,
    particleSize: 2,
  },
  screens_to_grit: {
    start: { x: 250, y: 80 },
    end: { x: 350, y: 80 },
    type: "water",
    duration: 1200,
    intensity: 0.9,
    particleSize: 2,
  },
  grit_to_primary: {
    start: { x: 450, y: 80 },
    end: { x: 550, y: 80 },
    type: "water",
    duration: 1300,
    intensity: 1.0,
    particleSize: 2,
  },

  // MODERATE FLOWS - To/from treatment reactors (2000-2500ms)
  primary_to_biological: {
    start: { x: 650, y: 80 },
    end: { x: 750, y: 80 },
    type: "water",
    duration: 2000,
    intensity: 1.1,
    particleSize: 2.5,
  },
  biological_to_secondary: {
    start: { x: 850, y: 80 },
    end: { x: 950, y: 80 },
    type: "water",
    duration: 2200,
    intensity: 1.0,
    particleSize: 2.5,
  },

  // SLOW SETTLING - Final polishing (1500ms)
  secondary_to_disinfection: {
    start: { x: 1050, y: 80 },
    end: { x: 1150, y: 80 },
    type: "water",
    duration: 1500,
    intensity: 0.8,
    particleSize: 2,
  },

  // SLUDGE PATHWAYS - Removal and recirculation
  screenings_removal: {
    start: { x: 150, y: 130 },
    end: { x: 150, y: 180 },
    type: "sludge",
    duration: 1800,
    intensity: 0.4,
    particleSize: 3,
  },
  grit_removal: {
    start: { x: 350, y: 130 },
    end: { x: 350, y: 180 },
    type: "sludge",
    duration: 1800,
    intensity: 0.3,
    particleSize: 3.5,
  },
  // CRITICAL: Return sludge loop - SLOW to show recirculation
  return_sludge: {
    start: { x: 850, y: 80 },
    end: { x: 650, y: 80 },
    type: "sludge",
    duration: 3500,
    intensity: 1.2,
    particleSize: 3,
    curve: true,
  },
  // Secondary sludge to treatment
  secondary_sludge: {
    start: { x: 950, y: 130 },
    end: { x: 950, y: 210 },
    type: "sludge",
    duration: 2200,
    intensity: 0.6,
    particleSize: 3,
  },
};

function spawnFlowPathParticle(pathKey) {
  const path = flowPaths[pathKey];
  if (!path) return;

  const particle = {
    pathKey,
    progress: 0, // 0 to 1
    pathType: path.type, // "water" or "sludge"
    spawned: Date.now(),
    duration: path.duration,
  };
  flowPathParticles.push(particle);
}

function updateFlowPathParticles() {
  const now = Date.now();

  // Spawn new particles continuously with higher frequency for visibility
  // Water flows - higher spawn rate
  if (now % 500 < 50) {
    [
      "influent_to_screens",
      "screens_to_grit",
      "grit_to_primary",
      "primary_to_biological",
      "biological_to_secondary",
      "secondary_to_disinfection",
    ].forEach((key) => {
      const path = flowPaths[key];
      for (let i = 0; i < Math.ceil(path.intensity || 1); i++) {
        spawnFlowPathParticle(key);
      }
    });
  }

  // Sludge flows - moderate spawn rate, with extra for return sludge
  if (now % 800 < 50) {
    [
      "screenings_removal",
      "grit_removal",
      "return_sludge",
      "secondary_sludge",
    ].forEach((key) => {
      const path = flowPaths[key];
      for (let i = 0; i < Math.ceil(path.intensity || 1); i++) {
        spawnFlowPathParticle(key);
      }
    });
  }

  // Update existing particles
  for (let i = flowPathParticles.length - 1; i >= 0; i--) {
    const p = flowPathParticles[i];
    const elapsed = now - p.spawned;
    p.progress = elapsed / p.duration;

    // Remove if lifecycle ended
    if (p.progress > 1) {
      flowPathParticles.splice(i, 1);
    }
  }
}

function getPointOnPath(path, progress) {
  const start = path.start;
  const end = path.end;

  if (path.curve) {
    // Quadratic bezier for curved return sludge line
    const cx = 850;
    const cy = 200;
    const t = progress;
    const x =
      Math.pow(1 - t, 2) * start.x +
      2 * (1 - t) * t * cx +
      Math.pow(t, 2) * end.x;
    const y =
      Math.pow(1 - t, 2) * start.y +
      2 * (1 - t) * t * cy +
      Math.pow(t, 2) * end.y;
    return { x, y };
  } else {
    // Linear interpolation
    return {
      x: start.x + (end.x - start.x) * progress,
      y: start.y + (end.y - start.y) * progress,
    };
  }
}

function renderFlowPathParticles() {
  if (!flowCtx || !flowCanvas) return;

  const w = flowCanvas.width / (window.devicePixelRatio || 1);
  const h = flowCanvas.height / (window.devicePixelRatio || 1);

  // Scale from SVG viewBox (1200x280) to canvas
  const scaleX = w / 1200;
  const scaleY = h / 280;

  flowPathParticles.forEach((p) => {
    const path = flowPaths[p.pathKey];
    if (!path) return;

    const point = getPointOnPath(path, p.progress);
    const canvasX = point.x * scaleX;
    const canvasY = point.y * scaleY;
    const particleSize = (path.particleSize || 2) * 0.8;
    const fadeAlpha = Math.pow(1 - p.progress, 0.8);

    // Draw flow particle with enhanced visibility
    flowCtx.beginPath();
    if (p.pathType === "water") {
      // Water particles - brighter cyan with glow
      const waterColor = `rgba(14, 165, 233, ${0.85 * fadeAlpha})`;
      flowCtx.fillStyle = waterColor;
      flowCtx.shadowColor = "rgba(14, 165, 233, 0.5)";
      flowCtx.shadowBlur = 2;
      flowCtx.arc(canvasX, canvasY, particleSize, 0, Math.PI * 2);
      flowCtx.fill();
    } else {
      // Sludge particles - stronger brown with more prominence
      const sludgeColor = `rgba(182, 112, 86, ${0.8 * fadeAlpha})`;
      flowCtx.fillStyle = sludgeColor;
      flowCtx.shadowColor = "rgba(167, 128, 118, 0.4)";
      flowCtx.shadowBlur = 3;
      flowCtx.arc(canvasX, canvasY, particleSize * 1.2, 0, Math.PI * 2);
      flowCtx.fill();

      // Add inner highlight for sludge to show density
      flowCtx.fillStyle = `rgba(200, 140, 110, ${0.5 * fadeAlpha})`;
      flowCtx.beginPath();
      flowCtx.arc(
        canvasX - particleSize * 0.3,
        canvasY - particleSize * 0.3,
        particleSize * 0.4,
        0,
        Math.PI * 2,
      );
      flowCtx.fill();
    }
    flowCtx.shadowColor = "transparent";
  });
}

function initParticleEngine() {
  flowCanvas = document.getElementById("flow-canvas");
  if (!flowCanvas) return;
  flowCtx = flowCanvas.getContext("2d");
  resizeFlowCanvas();
  window.addEventListener("resize", resizeFlowCanvas);
  lastFrameTime = performance.now();
  particleLoop(lastFrameTime);
}

function resizeFlowCanvas() {
  const container = document.querySelector(".water-comparison");
  if (!container || !flowCanvas) return;
  const rect = container.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  flowCanvas.width = Math.max(1, Math.floor(rect.width * dpr));
  flowCanvas.height = Math.max(1, Math.floor(rect.height * dpr));
  flowCanvas.style.width = `${rect.width}px`;
  flowCanvas.style.height = `${rect.height}px`;
  flowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  // compute tank bounding boxes relative to the canvas (CSS pixels)
  const influentRect = influentTank
    ? influentTank.getBoundingClientRect()
    : null;
  const effluentRect = effluentTank
    ? effluentTank.getBoundingClientRect()
    : null;
  if (influentRect) {
    tankBoxes.influent = {
      x: influentRect.left - rect.left,
      y: influentRect.top - rect.top,
      w: influentRect.width,
      h: influentRect.height,
    };
  }
  if (effluentRect) {
    tankBoxes.effluent = {
      x: effluentRect.left - rect.left,
      y: effluentRect.top - rect.top,
      w: effluentRect.width,
      h: effluentRect.height,
    };
  }
}

function spawnParticle(opts) {
  const p = Object.assign({ age: 0 }, opts);
  if (!p.box) p.box = null; // optional bounding box {x,y,w,h}
  particles.push(p);
  // limit particle count
  if (particles.length > 1200) particles.splice(0, particles.length - 1200);
}

function setParticleMode(mode) {
  particleMode = mode;
  particles.length = 0;
  rotators.length = 0;

  const fullW = flowCanvas
    ? flowCanvas.width / (window.devicePixelRatio || 1)
    : 0;
  const fullH = flowCanvas
    ? flowCanvas.height / (window.devicePixelRatio || 1)
    : 0;
  const inflBox = tankBoxes.influent || { x: 0, y: 0, w: fullW, h: fullH };
  const effBox = tankBoxes.effluent || { x: 0, y: 0, w: fullW, h: fullH };

  // Influent source - raw wastewater
  if (mode === "influent-source") {
    for (let i = 0; i < 100; i++) {
      spawnParticle({
        x: inflBox.x + Math.random() * inflBox.w,
        y: inflBox.y + Math.random() * inflBox.h,
        vx: (Math.random() - 0.5) * 280,
        vy: (Math.random() - 0.3) * 180,
        size: 1 + Math.random() * 3,
        color: "rgba(90,74,58,0.9)",
        life: 3000 + Math.random() * 2000,
        box: inflBox,
      });
    }
  }
  // Screening stage - fast chaotic flow
  else if (mode === "screens") {
    for (let i = 0; i < 110; i++) {
      spawnParticle({
        x: inflBox.x + Math.random() * inflBox.w,
        y: inflBox.y + Math.random() * inflBox.h,
        vx: (Math.random() - 0.5) * 300,
        vy: (Math.random() - 0.5) * 200,
        size: 1 + Math.random() * 3,
        color: "rgba(95,78,65,0.9)",
        life: 2800 + Math.random() * 2000,
        box: inflBox,
      });
    }
  }
  // Grit chamber - settling begins
  else if (mode === "grit-chamber") {
    for (let i = 0; i < 70; i++) {
      spawnParticle({
        x: inflBox.x + Math.random() * inflBox.w,
        y: inflBox.y + Math.random() * Math.min(50, inflBox.h),
        vx: (Math.random() - 0.5) * 15,
        vy: 15 + Math.random() * 20,
        size: 2 + Math.random() * 3,
        color: "rgba(85,70,60,0.9)",
        life: 9000 + Math.random() * 12000,
        box: inflBox,
      });
    }
  }
  // Primary settling - slower settling with visible sludge accumulation
  else if (mode === "primary") {
    // Clear water particles moving slowly
    for (let i = 0; i < 65; i++) {
      spawnParticle({
        x: inflBox.x + Math.random() * inflBox.w,
        y: inflBox.y + Math.random() * Math.min(50, inflBox.h),
        vx: (Math.random() - 0.5) * 8,
        vy: 8 + Math.random() * 15,
        size: 1 + Math.random() * 2,
        color: "rgba(100,120,140,0.7)",
        life: 12000 + Math.random() * 15000,
        box: inflBox,
      });
    }
    // Sludge particles settling to bottom (heavier, larger)
    for (let i = 0; i < 45; i++) {
      spawnParticle({
        x: inflBox.x + Math.random() * inflBox.w,
        y: inflBox.y + Math.random() * Math.min(60, inflBox.h),
        vx: (Math.random() - 0.5) * 5,
        vy: 15 + Math.random() * 25,
        size: 2.5 + Math.random() * 4,
        color: "rgba(100,75,60,0.85)",
        life: 15000 + Math.random() * 20000,
        box: inflBox,
      });
    }
  }
  // Biological treatment - aeration with stronger bubbling visualization
  else if (mode === "secondary") {
    // Vigorous aeration bubbles rising
    for (let i = 0; i < 60; i++) {
      spawnParticle({
        x: effBox.x + Math.random() * effBox.w,
        y: effBox.y + effBox.h - 10 - Math.random() * 15,
        vx: (Math.random() - 0.5) * 12,
        vy: -70 - Math.random() * 60,
        size: 1.5 + Math.random() * 3,
        color: "rgba(180,220,255,0.9)",
        life: 3000 + Math.random() * 2000,
        box: effBox,
      });
    }
    // Treated particles circulating in reactor
    for (let i = 0; i < 25; i++) {
      spawnParticle({
        x: effBox.x + Math.random() * effBox.w,
        y: effBox.y + effBox.h * 0.3 + Math.random() * (effBox.h * 0.4),
        vx: (Math.random() - 0.5) * 20,
        vy: (Math.random() - 0.5) * 20,
        size: 0.8 + Math.random() * 1.5,
        color: "rgba(150,200,240,0.7)",
        life: 5000 + Math.random() * 3000,
        box: effBox,
      });
    }
    // Rotating discs for aeration - faster rotation
    const bw = effBox.w;
    const bh = effBox.h;
    for (let i = 0; i < 4; i++) {
      rotators.push({
        x: bw * (0.2 + i * 0.2),
        y: bh * 0.5,
        r: 20 + i * 6,
        angle: 0,
        speed: 0.035 + i * 0.012,
      });
    }
  }
  // Secondary settling - sludge accumulation and return sludge recirculation
  else if (mode === "secondary-settling") {
    // Clear water moving slowly upward
    for (let i = 0; i < 25; i++) {
      spawnParticle({
        x: effBox.x + Math.random() * effBox.w,
        y: effBox.y + Math.random() * Math.min(50, effBox.h),
        vx: (Math.random() - 0.5) * 5,
        vy: 6 + Math.random() * 8,
        size: 0.8 + Math.random() * 1.5,
        color: "rgba(120,160,190,0.6)",
        life: 10000 + Math.random() * 12000,
        box: effBox,
      });
    }
    // Heavy sludge settling to bottom (prominent visualization)
    for (let i = 0; i < 50; i++) {
      spawnParticle({
        x: effBox.x + Math.random() * effBox.w,
        y:
          effBox.y +
          effBox.h * 0.3 +
          Math.random() * Math.min(50, effBox.h * 0.5),
        vx: (Math.random() - 0.5) * 4,
        vy: 18 + Math.random() * 20,
        size: 2 + Math.random() * 3.5,
        color: "rgba(120,85,70,0.85)",
        life: 12000 + Math.random() * 15000,
        box: effBox,
      });
    }
  }
  // Disinfection - clean effluent
  else if (mode === "disinfection") {
    for (let i = 0; i < 8; i++) {
      spawnParticle({
        x: effBox.x + Math.random() * effBox.w,
        y: effBox.y + Math.random() * effBox.h,
        vx: (Math.random() - 0.5) * 4,
        vy: (Math.random() - 0.5) * 4,
        size: 0.5 + Math.random() * 1.5,
        color: "rgba(100,180,220,0.7)",
        life: 5000 + Math.random() * 5000,
        box: effBox,
      });
    }
  }
}

function updateParticles(dt) {
  const w = flowCanvas.width / (window.devicePixelRatio || 1);
  const h = flowCanvas.height / (window.devicePixelRatio || 1);

  // spawn rules per mode
  const inflBox = tankBoxes.influent || { x: 0, y: 0, w, h };
  const effBox = tankBoxes.effluent || { x: 0, y: 0, w, h };
  if (particleMode === "pretreatment") {
    // spawn within influent tank
    for (let i = 0; i < 8; i++) {
      spawnParticle({
        x: inflBox.x + Math.random() * inflBox.w,
        y: inflBox.y + Math.random() * inflBox.h,
        vx: (Math.random() - 0.5) * 300,
        vy: (Math.random() - 0.5) * 200,
        size: 1 + Math.random() * 3,
        color: "rgba(90,74,58,0.95)",
        life: 2000 + Math.random() * 2000,
        box: inflBox,
      });
    }
  } else if (particleMode === "primary") {
    // spawn settling particles within influent tank near the top
    for (let i = 0; i < 4; i++) {
      spawnParticle({
        x: inflBox.x + Math.random() * inflBox.w,
        y: inflBox.y + Math.random() * Math.min(30, inflBox.h),
        vx: (Math.random() - 0.5) * 6,
        vy: 20 + Math.random() * 20,
        size: 2 + Math.random() * 4,
        color: "rgba(80,60,50,0.9)",
        life: 20000 + Math.random() * 20000,
        box: inflBox,
      });
    }
  } else if (particleMode === "secondary") {
    // spawn bubbles inside effluent tank bottom
    for (let i = 0; i < 6; i++) {
      spawnParticle({
        x: effBox.x + Math.random() * effBox.w,
        y: effBox.y + effBox.h - 6,
        vx: (Math.random() - 0.5) * 10,
        vy: -60 - Math.random() * 40,
        size: 2 + Math.random() * 4,
        color: "rgba(200,240,255,0.9)",
        life: 3000 + Math.random() * 2000,
        box: effBox,
      });
    }
  }

  // update particles
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    const s = dt / 1000;
    p.age += dt;

    // Detect particle type by color (sludge = brown tones)
    const isSludge =
      (p.color && p.color.includes("rgba(100,75")) ||
      p.color.includes("rgba(120,85");

    // mode-specific physics
    if (particleMode === "influent-source") {
      p.vx *= 0.99;
      p.vy += 12 * s;
    } else if (particleMode === "screens") {
      p.vx *= 0.98;
      p.vy += 10 * s;
    } else if (particleMode === "grit-chamber") {
      // Grit settles faster
      p.vy += 15 * s;
      p.vx *= 0.98;
    } else if (particleMode === "primary") {
      // Sludge particles settle faster than water
      if (isSludge) {
        p.vy += 20 * s; // Stronger gravity for sludge
        p.vx *= 0.95;
      } else {
        p.vy += 8 * s; // Slower gravity for water
        p.vx *= 0.97;
      }
      // if near bottom, settle firmly
      if (p.y >= p.box.y + p.box.h - (p.size + 2)) {
        p.vx = 0;
        p.vy = 0;
        p.y = p.box.y + p.box.h - (p.size + 2);
        p.life = Math.max(p.life, 9999999);
      }
    } else if (particleMode === "secondary") {
      // Aeration - bubbles rise strongly
      if (p.color && p.color.includes("rgba(180,220")) {
        p.vy -= 60 * s; // Bubbles rise fast
        p.vx *= 0.97;
        p.x += Math.sin((p.age / 200) * Math.PI) * 0.5; // Wobble pattern
      } else {
        // Circulating treated water
        p.vx *= 0.98;
        p.vy *= 0.98;
      }
    } else if (particleMode === "secondary-settling") {
      // Two-phase settling: water clears, sludge settles
      if (isSludge) {
        p.vy += 18 * s; // Heavy sludge settling
        p.vx *= 0.94;
        // Accumulate at bottom
        if (p.y >= p.box.y + p.box.h - (p.size + 2)) {
          p.vx = 0;
          p.vy *= 0.5;
          p.y = p.box.y + p.box.h - (p.size + 2);
          p.life = Math.max(p.life, 9999999);
        }
      } else {
        // Clear water moves up slowly
        p.vy -= 2 * s;
        p.vx *= 0.98;
      }
    } else if (particleMode === "disinfection") {
      // Final polishing - clean flow
      p.vx *= 0.99;
      p.vy *= 0.99;
    }

    p.x += p.vx * s;
    p.y += p.vy * s;

    // remove if lifespan expired
    if (p.age > p.life) {
      particles.splice(i, 1);
      continue;
    }

    // if particle has an assigned box, keep it within bounds (soft clamp)
    const box = p.box || { x: 0, y: 0, w, h };
    const margin = 6;
    if (p.x < box.x - margin) p.x = box.x - margin;
    if (p.x > box.x + box.w + margin) p.x = box.x + box.w + margin;
    if (p.y < box.y - margin) p.y = box.y - margin;
    if (p.y > box.y + box.h + margin) p.y = box.y + box.h + margin;
  }

  // update rotators
  rotators.forEach((r) => {
    r.angle += r.speed * dt;
  });
}

function renderParticles() {
  if (!flowCtx) return;
  const w = flowCanvas.width / (window.devicePixelRatio || 1);
  const h = flowCanvas.height / (window.devicePixelRatio || 1);
  flowCtx.clearRect(0, 0, w, h);

  // Draw flow pathway particles (new system)
  updateFlowPathParticles();
  renderFlowPathParticles();

  // draw regular particles
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    flowCtx.beginPath();
    flowCtx.fillStyle = p.color;
    flowCtx.globalAlpha = Math.max(0.15, 1 - p.age / p.life);
    flowCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    flowCtx.fill();
  }
  flowCtx.globalAlpha = 1;

  // draw rotators for secondary inside effluent box
  if (particleMode === "secondary" && tankBoxes.effluent) {
    rotators.forEach((r) => {
      flowCtx.save();
      flowCtx.translate(tankBoxes.effluent.x + r.x, tankBoxes.effluent.y + r.y);
      flowCtx.rotate(r.angle);
      flowCtx.fillStyle = "rgba(200,220,255,0.12)";
      flowCtx.beginPath();
      flowCtx.arc(0, 0, r.r + 6, 0, Math.PI * 2);
      flowCtx.fill();
      // draw small paddles
      flowCtx.fillStyle = "rgba(200,240,255,0.25)";
      for (let i = 0; i < 6; i++) {
        flowCtx.rotate((Math.PI * 2) / 6);
        flowCtx.fillRect(r.r, -4, 18, 8);
      }
      flowCtx.restore();
    });
  }
}

function particleLoop(ts) {
  const dt = ts - lastFrameTime;
  lastFrameTime = ts;
  if (flowCanvas) updateParticles(dt);
  if (flowCanvas) renderParticles();
  particleAnimId = requestAnimationFrame(particleLoop);
}

function stopParticleEngine() {
  if (particleAnimId) cancelAnimationFrame(particleAnimId);
  particleAnimId = null;
}
