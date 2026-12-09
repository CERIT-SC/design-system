import Color from "colorjs.io";

import { SCALE_STEPS } from "./types";
import type { Appearance, ScaleStep } from "./types";

/**
 * Port of the Designsystemet color scale (digdir/designsystemet, packages/cli, MIT).
 * chroma-js and hsluv are not dependencies: the few formulas used are inlined and checked
 * against captured upstream output in tests/theme-generator/parity.test.ts.
 */

interface StepSpec {
  /** 1..16, position in SCALE_STEPS. */
  number: number;
  group: "background" | "surface" | "border" | "text" | "base";
  /** Target relative luminance per mode; null = derived from the seed (base-*). */
  luminance: Record<Appearance, number> | null;
  minContrast: readonly { ratio: 3 | 4.5; against: readonly ScaleStep[] }[];
}

type ColorScale = Record<ScaleStep, string>;

type Rgb = readonly [number, number, number];

const BG_1_TO_4 = [
  "background-default",
  "background-tinted",
  "surface-default",
  "surface-tinted",
] as const;
const BG_1_TO_6 = [...BG_1_TO_4, "surface-hover", "surface-active"] as const;

function fixed(light: number, dark: number): Record<Appearance, number> {
  return { light, dark };
}

const STEP_SPECS: Record<ScaleStep, StepSpec> = {
  "background-default": {
    number: 1,
    group: "background",
    luminance: fixed(1, 0.009),
    minContrast: [],
  },
  "background-tinted": {
    number: 2,
    group: "background",
    luminance: fixed(0.9, 0.014),
    minContrast: [],
  },
  "surface-default": {
    number: 3,
    group: "surface",
    luminance: fixed(1, 0.021),
    minContrast: [],
  },
  "surface-tinted": {
    number: 4,
    group: "surface",
    luminance: fixed(0.81, 0.027),
    minContrast: [],
  },
  "surface-hover": {
    number: 5,
    group: "surface",
    luminance: fixed(0.7, 0.036),
    minContrast: [],
  },
  "surface-active": {
    number: 6,
    group: "surface",
    luminance: fixed(0.59, 0.056),
    minContrast: [],
  },
  "border-subtle": {
    number: 7,
    group: "border",
    luminance: fixed(0.5, 0.08),
    minContrast: [],
  },
  "border-default": {
    number: 8,
    group: "border",
    luminance: fixed(0.19, 0.22),
    minContrast: [{ ratio: 3, against: BG_1_TO_4 }],
  },
  "border-strong": {
    number: 9,
    group: "border",
    luminance: fixed(0.11, 0.39),
    minContrast: [{ ratio: 3, against: BG_1_TO_6 }],
  },
  "text-subtle": {
    number: 10,
    group: "text",
    luminance: fixed(0.11, 0.39),
    minContrast: [{ ratio: 4.5, against: BG_1_TO_4 }],
  },
  "text-default": {
    number: 11,
    group: "text",
    luminance: fixed(0.0245, 0.84),
    minContrast: [{ ratio: 4.5, against: BG_1_TO_6 }],
  },
  "base-default": {
    number: 12,
    group: "base",
    luminance: null,
    minContrast: [],
  },
  "base-hover": {
    number: 13,
    group: "base",
    luminance: null,
    minContrast: [],
  },
  "base-active": {
    number: 14,
    group: "base",
    luminance: null,
    minContrast: [],
  },
  "base-contrast-subtle": {
    number: 15,
    group: "base",
    luminance: null,
    minContrast: [{ ratio: 4.5, against: ["base-default"] }],
  },
  "base-contrast-default": {
    number: 16,
    group: "base",
    luminance: null,
    minContrast: [{ ratio: 4.5, against: ["base-default", "base-hover"] }],
  },
};

const BLACK: Rgb = [0, 0, 0];
const WHITE: Rgb = [255, 255, 255];
const DARK_CHROMA_FACTOR = 0.7;
// Same iteration cap and tolerance as chroma-js Color#luminance(target).
const BISECT_BUDGET = 20;
const BISECT_EPS = 1e-7;
const HSLUV_KAPPA = 903.2962962;
const HSLUV_EPSILON = 0.0088564516;

function normalizeHex(input: string): string {
  const color = new Color(input);
  color.alpha = 1;
  const mapped = color.to("oklch").toGamut({ space: "srgb", method: "css" });
  return toHex(mapped.to("srgb").coords, 1);
}

function toHex(channels: Rgb, scale: 1 | 255): string {
  return `#${channels
    .map((v) =>
      Math.round(Math.min(1, Math.max(0, v / scale)) * 255)
        .toString(16)
        .padStart(2, "0")
    )
    .join("")}`;
}

function parseHex(hex: string): Rgb {
  const n = Number.parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

// WCAG threshold 0.03928 (not 0.04045): matches chroma-js, which Designsystemet measures with.
function luminanceOf([r, g, b]: Rgb): number {
  const f = (x: number): number => {
    const v = x / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function relativeLuminance(hex: string): number {
  return luminanceOf(parseHex(hex));
}

function contrastRatio(a: string, b: string): number {
  const ya = relativeLuminance(a);
  const yb = relativeLuminance(b);
  return (Math.max(ya, yb) + 0.05) / (Math.min(ya, yb) + 0.05);
}

function colorAtLuminance(hex: string, target: number): string {
  if (target === 0) return "#000000";
  if (target === 1) return "#ffffff";
  const start = parseHex(hex);
  let budget = BISECT_BUDGET;
  const test = (low: Rgb, high: Rgb): Rgb => {
    const mid = low.map((v, i) => v + (high[i] - v) * 0.5) as unknown as Rgb;
    const lm = luminanceOf(mid);
    if (Math.abs(target - lm) < BISECT_EPS || !budget--) return mid;
    return lm > target ? test(low, mid) : test(mid, high);
  };
  const out =
    luminanceOf(start) > target ? test(BLACK, start) : test(start, WHITE);
  return toHex(out, 255);
}

// HSLuv lightness equals CIE L*; it is Designsystemet's measure for base hover/active offsets.
function lightness(hex: string): number {
  const lin = parseHex(hex).map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  const y =
    0.21263900587151 * lin[0] +
    0.71516867876775 * lin[1] +
    0.072192315360733 * lin[2];
  return y <= HSLUV_EPSILON ? y * HSLUV_KAPPA : 116 * Math.cbrt(y) - 16;
}

function luminanceFromLightness(l: number): number {
  const clamped = Math.min(100, Math.max(0, l));
  const y =
    clamped <= 8 ? clamped / HSLUV_KAPPA : Math.pow((clamped + 16) / 116, 3);
  const v = y <= 0.0031308 ? 12.92 * y : 1.055 * Math.pow(y, 1 / 2.4) - 0.055;
  // Upstream measures the rounded gray hex, not the exact value.
  const g = Math.round(Math.min(1, Math.max(0, v)) * 255);
  return luminanceOf([g, g, g]);
}

function dim(hex: string): string {
  const [l, c, h] = new Color(hex).to("oklch").coords;
  const dimmed = new Color("oklch", [
    l,
    c * DARK_CHROMA_FACTOR,
    Number.isFinite(h) ? h : 0,
  ]).to("srgb");
  return toHex(dimmed.coords, 1);
}

function generateColorScale(seedInput: string, mode: Appearance): ColorScale {
  const seed = normalizeHex(seedInput);
  const interpolation = mode === "dark" ? dim(seed) : seed;
  const out = {} as ColorScale;
  for (const step of SCALE_STEPS) {
    const luminance = STEP_SPECS[step].luminance;
    if (luminance) out[step] = colorAtLuminance(interpolation, luminance[mode]);
  }

  // Base colors use the undimmed seed in both modes, as upstream does.
  let l = lightness(seed);
  if (mode === "dark") l = l <= 30 ? 70 : 100 - l;
  const mod = l <= 30 || (l >= 49 && l <= 65) ? -8 : 8;
  const at = (target: number): string =>
    colorAtLuminance(seed, luminanceFromLightness(target));
  out["base-default"] = mode === "light" ? seed : at(l);
  out["base-hover"] = at(l - mod);
  out["base-active"] = at(l - 2 * mod);

  const worst = (against: string): number =>
    Math.min(
      contrastRatio(out["base-default"], against),
      contrastRatio(out["base-hover"], against)
    );
  const contrast = worst("#ffffff") >= worst("#000000") ? "#ffffff" : "#000000";
  out["base-contrast-default"] = contrast;

  const ls = lightness(out["base-default"]);
  const m = ls <= 40 || ls >= 60 ? 60 : 50;
  out["base-contrast-subtle"] = colorAtLuminance(
    out["base-default"],
    luminanceFromLightness(contrast === "#ffffff" ? ls + m : ls - m)
  );
  return out;
}

function generateColorScales(seed: string): Record<Appearance, ColorScale> {
  return {
    light: generateColorScale(seed, "light"),
    dark: generateColorScale(seed, "dark"),
  };
}

export {
  STEP_SPECS,
  colorAtLuminance,
  contrastRatio,
  generateColorScale,
  generateColorScales,
  lightness,
  luminanceFromLightness,
  normalizeHex,
  relativeLuminance,
};
export type { ColorScale, StepSpec };
