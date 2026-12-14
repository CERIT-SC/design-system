import Color from "colorjs.io";

import { colorAtLuminance, generateColorScales, normalizeHex } from "./scale";
import type { ColorScale } from "./scale";
import {
  GENERATED_ROLES,
  RAMP_STEPS,
  SCALE_STEPS,
  SEMANTIC_TOKENS,
} from "./types";
import type {
  Appearance,
  GeneratedRole,
  RampName,
  RampStep,
  ScaleStep,
  SemanticToken,
  ThemeSeeds,
  ThemeTokens,
  TokenMap,
} from "./types";

interface ScaleRef {
  role: GeneratedRole;
  step: ScaleStep;
}

const DEFAULT_SECONDARY = { l: 0.88, c: 0.02 };
const DEFAULT_TERTIARY = { l: 0.93, c: 0.03, hueShift: 150 };
const DEFAULT_GRAY = { l: 0.6, c: 0.02 };

// Deprecated 50..950 ramps: target luminance per step, same in both modes (ladder lightness cubed).
const RAMP_LUMINANCE: Record<RampStep, number> = {
  50: 0.9412,
  100: 0.8847,
  200: 0.7915,
  300: 0.512,
  400: 0.3144,
  500: 0.1664,
  600: 0.0911,
  700: 0.0467,
  800: 0.022,
  900: 0.0093,
  950: 0.0034,
};

const N = (step: ScaleStep): ScaleRef => ({ role: "neutral", step });
const P = (step: ScaleStep): ScaleRef => ({ role: "primary", step });
const S = (step: ScaleStep): ScaleRef => ({ role: "secondary", step });
const T = (step: ScaleStep): ScaleRef => ({ role: "tertiary", step });

function both(ref: ScaleRef): Record<Appearance, ScaleRef> {
  return { light: ref, dark: ref };
}

// Which scale step feeds each legacy token. --control and --chart-1 use text-subtle in dark mode
// because base-default is too dim there for 3:1 against the surfaces.
const LEGACY_MAP: Record<SemanticToken, Record<Appearance, ScaleRef>> = {
  "--background": {
    light: N("background-tinted"),
    dark: N("background-default"),
  },
  "--surface": both(N("surface-tinted")),
  "--surface-raised": both(N("surface-hover")),
  "--text": both(N("text-default")),
  "--text-muted": both(N("text-subtle")),
  "--text-heading": both(P("text-default")),
  "--primary": both(P("base-default")),
  "--primary-foreground": both(P("base-contrast-default")),
  "--secondary": both(S("surface-hover")),
  "--secondary-foreground": both(S("text-default")),
  "--tertiary": both(T("surface-tinted")),
  "--tertiary-foreground": both(T("text-default")),
  "--link": both(P("text-subtle")),
  "--control": { light: P("base-default"), dark: P("text-subtle") },
  "--control-foreground": {
    light: P("base-contrast-default"),
    dark: N("background-default"),
  },
  "--border": both(N("border-subtle")),
  "--border-focus": both(P("text-default")),
  "--border-control": both(N("border-default")),
  "--chart-1": { light: P("base-default"), dark: P("text-subtle") },
};

// Mode-independent: one [data-color="X"] block works in light and dark. Read by toColorScalesCss
// and the contrast tests so the CSS and the checks cannot drift apart.
const DATA_COLOR_REMAP = {
  "--primary": "base-default",
  "--primary-foreground": "base-contrast-default",
  "--control": "text-subtle",
  "--control-foreground": "background-default",
  "--link": "text-subtle",
  "--border-focus": "text-default",
  "--text-heading": "text-default",
} as const satisfies Record<string, ScaleStep>;

function toHex(color: Color): string {
  const mapped = color.to("oklch").toGamut({ space: "srgb", method: "css" });
  const [r, g, b] = mapped
    .to("srgb")
    .coords.map((v) => Math.round(Math.min(1, Math.max(0, v)) * 255));
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

function oklch(hex: string): { l: number; c: number; h: number } {
  const [l, c, h] = new Color(hex).to("oklch").coords;
  return { l, c, h: Number.isFinite(h) ? h : 0 };
}

function fromOklch(l: number, c: number, h: number): string {
  return toHex(
    new Color("oklch", [Math.min(1, Math.max(0, l)), Math.max(0, c), h])
  );
}

// Default seeds derive from the primary so a single-colour input still yields a coherent theme.
function defaultSeeds(primary: string): {
  secondary: string;
  tertiary: string;
  gray: string;
} {
  const { h } = oklch(primary);
  return {
    secondary: fromOklch(DEFAULT_SECONDARY.l, DEFAULT_SECONDARY.c, h),
    tertiary: fromOklch(
      DEFAULT_TERTIARY.l,
      DEFAULT_TERTIARY.c,
      (h + DEFAULT_TERTIARY.hueShift) % 360
    ),
    gray: fromOklch(DEFAULT_GRAY.l, DEFAULT_GRAY.c, h),
  };
}

function mapToTokens(seeds: ThemeSeeds): ThemeTokens {
  const primary = normalizeHex(seeds.primary);
  const fallback = defaultSeeds(primary);
  const resolved: Record<GeneratedRole, string> = {
    neutral: seeds.gray ? normalizeHex(seeds.gray) : fallback.gray,
    primary,
    secondary: seeds.secondary
      ? normalizeHex(seeds.secondary)
      : fallback.secondary,
    tertiary: seeds.tertiary ? normalizeHex(seeds.tertiary) : fallback.tertiary,
  };
  const scales = Object.fromEntries(
    GENERATED_ROLES.map((role) => [role, generateColorScales(resolved[role])])
  ) as Record<GeneratedRole, Record<Appearance, ColorScale>>;

  const rampSeeds: Record<RampName, string> = {
    primary,
    secondary: resolved.secondary,
    tertiary: resolved.tertiary,
    base: resolved.neutral,
  };
  const rampTokens: Record<string, string> = {};
  for (const name of Object.keys(rampSeeds) as RampName[]) {
    for (const step of RAMP_STEPS) {
      rampTokens[`--color-${name}-${String(step)}`] = colorAtLuminance(
        rampSeeds[name],
        RAMP_LUMINANCE[step]
      );
    }
  }

  const build = (mode: Appearance): TokenMap => {
    const tokens: Record<string, string> = { ...rampTokens };
    for (const role of GENERATED_ROLES) {
      for (const step of SCALE_STEPS) {
        tokens[`--${role}-${step}`] = scales[role][mode][step];
      }
    }
    for (const token of SEMANTIC_TOKENS) {
      const { role, step } = LEGACY_MAP[token][mode];
      tokens[token] = scales[role][mode][step];
    }
    const pinned = seeds.background?.[mode];
    if (pinned) tokens["--background"] = normalizeHex(pinned);
    return tokens as TokenMap;
  };

  return { light: build("light"), dark: build("dark") };
}

export { DATA_COLOR_REMAP, LEGACY_MAP, RAMP_LUMINANCE, mapToTokens };
