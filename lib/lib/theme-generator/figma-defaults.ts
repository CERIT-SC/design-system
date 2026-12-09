/**
 * Values setup.css and Tailwind fix for every theme, which the generator never
 * overrides. Hand-maintained because the engine runs in the browser and cannot
 * read CSS; tests/theme-generator/figma-defaults.test.ts guards against drift.
 */

import type { Appearance, RampStep } from "./types";

type FixedColorName =
  | "info"
  | "info-foreground"
  | "success"
  | "success-foreground"
  | "warning"
  | "warning-foreground"
  | "error"
  | "error-foreground"
  | "chart-2"
  | "chart-3"
  | "chart-4"
  | "chart-5"
  | "chart-6"
  | "chart-7";

type StatusRampName = "info" | "success" | "warning" | "error";

/** Keys without the "--" prefix. */
const FIXED_COLORS: Record<Appearance, Record<FixedColorName, string>> = {
  light: {
    info: "#7ecdf8",
    "info-foreground": "#192932",
    success: "#1cc16f",
    "success-foreground": "#062716",
    warning: "#f7ce5b",
    "warning-foreground": "#312912",
    error: "#f65a4f",
    "error-foreground": "#311210",
    "chart-2": "#00688e",
    "chart-3": "#638825",
    "chart-4": "#2a710a",
    "chart-5": "#ae7005",
    "chart-6": "#c25f64",
    "chart-7": "#c4386a",
  },
  dark: {
    info: "#7ecdf8",
    "info-foreground": "#192932",
    success: "#1cc16f",
    "success-foreground": "#062716",
    warning: "#f7ce5b",
    "warning-foreground": "#312912",
    error: "#f65a4f",
    "error-foreground": "#311210",
    "chart-2": "#1e779e",
    "chart-3": "#89b050",
    "chart-4": "#488f31",
    "chart-5": "#ffa600",
    "chart-6": "#e67f83",
    "chart-7": "#c5396b",
  },
};

/** setup.css :root only; .dark does not redefine them, so one table serves both modes. */
const STATUS_RAMPS: Record<StatusRampName, Record<RampStep, string>> = {
  info: {
    50: "#f5fafe",
    100: "#ebf5fe",
    200: "#d6ebfc",
    300: "#b9dffb",
    400: "#9fd6f9",
    500: "#7ecdf8",
    600: "#3ca3d1",
    700: "#2a779b",
    800: "#1a506b",
    900: "#0a2b3c",
    950: "#041a26",
  },
  success: {
    50: "#dcffea",
    100: "#b2fed1",
    200: "#28fb9e",
    300: "#24e58c",
    400: "#20d37d",
    500: "#1cc16f",
    600: "#149758",
    700: "#0c6f41",
    800: "#054c2d",
    900: "#022a17",
    950: "#011a0d",
  },
  warning: {
    50: "#fef9ed",
    100: "#fdf6e5",
    200: "#fcedc9",
    300: "#fbe3ac",
    400: "#f9d77b",
    500: "#f7ce5b",
    600: "#bfa045",
    700: "#8e7731",
    800: "#5d4f1e",
    900: "#32290c",
    950: "#1c1705",
  },
  error: {
    50: "#fef1ef",
    100: "#fce2e0",
    200: "#fac5c0",
    300: "#f9a6a0",
    400: "#f7857d",
    500: "#f65a4f",
    600: "#d13b24",
    700: "#9c2e19",
    800: "#6a1f0e",
    900: "#3e1005",
    950: "#290902",
  },
};

// Tailwind --spacing is 0.25rem, so px = step * 4. "0-5" is Tailwind's 0.5.
const FOUNDATION_SPACING: readonly (readonly [name: string, px: number])[] = [
  ["0", 0],
  ["px", 1],
  ["0-5", 2],
  ["1", 4],
  ["1-5", 6],
  ["2", 8],
  ["2-5", 10],
  ["3", 12],
  ["3-5", 14],
  ["4", 16],
  ["5", 20],
  ["6", 24],
  ["7", 28],
  ["8", 32],
  ["9", 36],
  ["10", 40],
  ["11", 44],
  ["12", 48],
  ["14", 56],
  ["16", 64],
  ["20", 80],
  ["24", 96],
  ["28", 112],
  ["32", 128],
  ["36", 144],
  ["40", 160],
  ["44", 176],
  ["48", 192],
  ["52", 208],
  ["56", 224],
  ["60", 240],
  ["64", 256],
  ["72", 288],
  ["80", 320],
  ["96", 384],
];

// --radius is 0.75rem (12px); sm..4xl are offsets of it in setup.css.
const FOUNDATION_RADIUS: readonly (readonly [name: string, px: number])[] = [
  ["none", 0],
  ["xs", 2],
  ["sm", 8],
  ["md", 10],
  ["lg", 12],
  ["xl", 16],
  ["2xl", 20],
  ["3xl", 24],
  ["4xl", 28],
  ["full", 9999],
];

// Figma variables take a single family name, not the CSS fallback stack.
const FOUNDATION_FONT_FAMILY: readonly (readonly [
  role: "sans" | "heading" | "mono",
  family: string,
])[] = [
  ["sans", "Source Sans 3"],
  ["heading", "Atkinson Hyperlegible Next"],
  ["mono", "Atkinson Hyperlegible Mono"],
];

const FOUNDATION_FONT_SIZE: readonly (readonly [name: string, px: number])[] = [
  ["xs", 12],
  ["sm", 14],
  ["base", 16],
  ["lg", 18],
  ["xl", 20],
  ["2xl", 24],
  ["3xl", 30],
  ["4xl", 36],
];

const FOUNDATION_FONT_WEIGHT: readonly (readonly [
  name: string,
  weight: number,
])[] = [
  ["normal", 400],
  ["medium", 500],
  ["semibold", 600],
  ["bold", 700],
];

export {
  FIXED_COLORS,
  FOUNDATION_FONT_FAMILY,
  FOUNDATION_FONT_SIZE,
  FOUNDATION_FONT_WEIGHT,
  FOUNDATION_RADIUS,
  FOUNDATION_SPACING,
  STATUS_RAMPS,
};
export type { FixedColorName, StatusRampName };
