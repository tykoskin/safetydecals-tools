import type { AnsiSignal, PictogramId } from "@/lib/types";

export const ANSI_COLORS = {
  red: "#CE1126",
  orange: "#FF8200",
  yellow: "#FFD100",
  blue: "#0072CE",
  green: "#00843D",
  black: "#000000",
  white: "#FFFFFF",
} as const;

export const ANSI_HEADER_RATIO = 0.275;
export const ANSI_SIGNAL_HEIGHT_RATIO = 0.655;
export const ANSI_HEADER_GROUP_RATIO = 0.73;
export const ANSI_CORNER_INCHES = 0.125;

export interface AnsiSignalSpec {
  signal: AnsiSignal;
  label: string;
  headerBg: string;
  headerFg: string;
  italic: boolean;
  alertSymbol: "danger" | "warning" | "caution" | null;
  partPrefix: string;
}

export interface AnsiMessage {
  hazard: string;
  consequence: string;
  avoidance: string;
}

export interface AnsiDecalSpec {
  signal: AnsiSignal;
  pictogram: PictogramId;
  message: AnsiMessage;
  partNumber: string;
  revision: string;
  showFooter: boolean;
}

export const ANSI_SIGNALS: AnsiSignalSpec[] = [
  {
    signal: "DANGER",
    label: "DANGER",
    headerBg: ANSI_COLORS.red,
    headerFg: ANSI_COLORS.white,
    italic: false,
    alertSymbol: "danger",
    partPrefix: "SD-104",
  },
  {
    signal: "WARNING",
    label: "WARNING",
    headerBg: ANSI_COLORS.orange,
    headerFg: ANSI_COLORS.black,
    italic: false,
    alertSymbol: "warning",
    partPrefix: "SD-103",
  },
  {
    signal: "CAUTION",
    label: "CAUTION",
    headerBg: ANSI_COLORS.yellow,
    headerFg: ANSI_COLORS.black,
    italic: false,
    alertSymbol: "caution",
    partPrefix: "SD-102",
  },
  {
    signal: "NOTICE",
    label: "NOTICE",
    headerBg: ANSI_COLORS.blue,
    headerFg: ANSI_COLORS.white,
    italic: true,
    alertSymbol: null,
    partPrefix: "SD-101",
  },
  {
    signal: "SAFETY INSTRUCTIONS",
    label: "SAFETY INSTRUCTIONS",
    headerBg: ANSI_COLORS.green,
    headerFg: ANSI_COLORS.white,
    italic: false,
    alertSymbol: null,
    partPrefix: "SD-105",
  },
];

export const PICTOGRAMS: { id: PictogramId; label: string }[] = [
  { id: "pinch", label: "Pinch / crush (ISO 7010 W024)" },
  { id: "voltage", label: "High voltage (ISO 7010 W012)" },
  { id: "machinery", label: "Moving machinery" },
  { id: "hardhat", label: "Hard hat required (ISO 7010 M014)" },
  { id: "hot", label: "Hot surface (ISO 7010 W017)" },
  { id: "forklift", label: "Forklift traffic (ISO 7010 W014)" },
  { id: "lockout", label: "Lockout / tagout" },
];

export function signalSpec(signal: AnsiSignal): AnsiSignalSpec {
  const found = ANSI_SIGNALS.find((item) => item.signal === signal);
  if (!found) {
    throw new Error(`Unknown ANSI signal: ${signal}`);
  }
  return found;
}

export function defaultPartNumber(signal: AnsiSignal): string {
  return `${signalSpec(signal).partPrefix}001`;
}

export function footerText(partNumber: string, revision = "A"): string {
  return `www.safetydecals.com · ${partNumber} Rev ${revision}`;
}

export function defaultMessage(signal: AnsiSignal, pictogram: PictogramId): AnsiMessage {
  switch (pictogram) {
    case "pinch":
      return {
        hazard: "PINCH POINT.",
        consequence: "Moving parts can crush or sever hands.",
        avoidance: "Keep hands clear. Lock out and tag out power before servicing.",
      };
    case "voltage":
      return {
        hazard: "HIGH VOLTAGE.",
        consequence: "Contact will cause electrocution or death.",
        avoidance: "Keep unauthorized personnel out. Lock out and tag out power before servicing.",
      };
    case "machinery":
      return {
        hazard: "MOVING MACHINERY.",
        consequence: "Rotating parts can entangle and crush.",
        avoidance: "Stay clear. Do not operate with guards removed.",
      };
    case "hardhat":
      return {
        hazard: "HARD HAT REQUIRED.",
        consequence: "Overhead hazards can cause serious head injury.",
        avoidance: "Wear a hard hat before entering this area.",
      };
    case "hot":
      return {
        hazard: "HOT SURFACE.",
        consequence: "Contact can cause severe burns.",
        avoidance: "Do not touch. Allow equipment to cool before servicing.",
      };
    case "forklift":
      return {
        hazard: "FORKLIFT TRAFFIC.",
        consequence: "Struck-by incidents can cause serious injury.",
        avoidance: "Watch for trucks. Stay inside marked pedestrian lanes.",
      };
    case "lockout":
      return {
        hazard: "LOCKOUT / TAGOUT.",
        consequence: "Unexpected startup can cause severe injury or death.",
        avoidance: "Isolate all energy sources before service or maintenance.",
      };
    default: {
      const exhaustive: never = pictogram;
      return exhaustive;
    }
  }
}

export function defaultPictogram(signal: AnsiSignal): PictogramId {
  switch (signal) {
    case "DANGER":
      return "pinch";
    case "WARNING":
      return "hot";
    case "CAUTION":
      return "forklift";
    case "NOTICE":
      return "hardhat";
    case "SAFETY INSTRUCTIONS":
      return "lockout";
    default: {
      const exhaustive: never = signal;
      return exhaustive;
    }
  }
}

export const PREVIEW_SPECS = {
  "ansi-danger": {
    signal: "DANGER",
    pictogram: "pinch",
    message: defaultMessage("DANGER", "pinch"),
    partNumber: "SD-104024",
    revision: "A",
    showFooter: true,
  },
  "ansi-warning": {
    signal: "WARNING",
    pictogram: "hot",
    message: defaultMessage("WARNING", "hot"),
    partNumber: "SD-103017",
    revision: "A",
    showFooter: true,
  },
  "ansi-caution": {
    signal: "CAUTION",
    pictogram: "forklift",
    message: defaultMessage("CAUTION", "forklift"),
    partNumber: "SD-102014",
    revision: "A",
    showFooter: true,
  },
  "ansi-notice": {
    signal: "NOTICE",
    pictogram: "hardhat",
    message: defaultMessage("NOTICE", "hardhat"),
    partNumber: "SD-101014",
    revision: "A",
    showFooter: true,
  },
  loto: {
    signal: "DANGER",
    pictogram: "lockout",
    message: defaultMessage("DANGER", "lockout"),
    partNumber: "SD-104010",
    revision: "A",
    showFooter: true,
  },
  reflective: {
    signal: "WARNING",
    pictogram: "machinery",
    message: defaultMessage("WARNING", "machinery"),
    partNumber: "SD-103024",
    revision: "A",
    showFooter: true,
  },
  hardhat: {
    signal: "NOTICE",
    pictogram: "hardhat",
    message: defaultMessage("NOTICE", "hardhat"),
    partNumber: "SD-101014",
    revision: "A",
    showFooter: true,
  },
} as const satisfies Record<string, AnsiDecalSpec>;
