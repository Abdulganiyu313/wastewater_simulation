import { draw as drawInfluentSource } from "./drawInfluentSource";
import { draw as drawScreens } from "./drawScreens";
import { draw as drawGritChamber } from "./drawGritChamber";
import { draw as drawPrimary } from "./drawPrimary";
import { draw as drawSecondary } from "./drawSecondary";
import { draw as drawSecondarySettling } from "./drawSecondarySettling";
import { draw as drawDisinfection } from "./drawDisinfection";
import { draw as drawEffluentDischarge } from "./drawEffluentDischarge";

export const stageIllustrations = {
  "influent-source": drawInfluentSource,
  screens: drawScreens,
  "grit-chamber": drawGritChamber,
  primary: drawPrimary,
  secondary: drawSecondary,
  "secondary-settling": drawSecondarySettling,
  disinfection: drawDisinfection,
  "effluent-discharge": drawEffluentDischarge,
};

export const STAGE_COLORS = {
  "influent-source": "#4a6fa0",
  screens: "#c89040",
  "grit-chamber": "#a08060",
  primary: "#d4821a",
  secondary: "#00d4a0",
  "secondary-settling": "#00b080",
  disinfection: "#9b6bff",
  "effluent-discharge": "#00d4a0",
};

export const STAGE_MINI_LABELS = {
  "influent-source": "Raw WW",
  screens: "Screening",
  "grit-chamber": "Grit",
  primary: "1° Settling",
  secondary: "Aeration",
  "secondary-settling": "2° Settling",
  disinfection: "Disinfect",
  "effluent-discharge": "Effluent",
};
