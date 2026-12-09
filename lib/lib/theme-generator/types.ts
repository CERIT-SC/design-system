/**
 * Shared contract for the theme generator. Every module in this folder codes
 * against these types; change them only with all modules in view.
 */

type Appearance = "light" | "dark";

type RampName = "primary" | "secondary" | "tertiary" | "base";

const RAMP_STEPS = [
  50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950,
] as const;

type RampStep = (typeof RAMP_STEPS)[number];

/** Semantic tokens the generator emits per mode (status colours and chart-2..7 keep setup.css defaults). */
const SEMANTIC_TOKENS = [
  "--background",
  "--surface",
  "--surface-raised",
  "--text",
  "--text-muted",
  "--text-heading",
  "--primary",
  "--primary-foreground",
  "--secondary",
  "--secondary-foreground",
  "--tertiary",
  "--tertiary-foreground",
  "--link",
  "--control",
  "--control-foreground",
  "--border",
  "--border-focus",
  "--border-control",
  "--chart-1",
] as const;

type SemanticToken = (typeof SEMANTIC_TOKENS)[number];

type RampToken = `--color-${RampName}-${RampStep}`;

/** Designsystemet 16-step scale, numbered 1..16 in this order. */
const SCALE_STEPS = [
  "background-default",
  "background-tinted",
  "surface-default",
  "surface-tinted",
  "surface-hover",
  "surface-active",
  "border-subtle",
  "border-default",
  "border-strong",
  "text-subtle",
  "text-default",
  "base-default",
  "base-hover",
  "base-active",
  "base-contrast-subtle",
  "base-contrast-default",
] as const;

type ScaleStep = (typeof SCALE_STEPS)[number];

/** Colours that get a raw scale in color-scales.css. */
const COLOR_ROLES = [
  "neutral",
  "primary",
  "secondary",
  "tertiary",
  "info",
  "success",
  "warning",
  "error",
] as const;

type ColorRole = (typeof COLOR_ROLES)[number];

/** Roles the generator derives from seeds; status roles are inherited from color-scales.css. */
const GENERATED_ROLES = [
  "neutral",
  "primary",
  "secondary",
  "tertiary",
] as const;

type GeneratedRole = (typeof GENERATED_ROLES)[number];

type ScaleToken = `--${GeneratedRole}-${ScaleStep}`;

type TokenName = SemanticToken | RampToken | ScaleToken;

/** Every value is a lowercase 6-digit sRGB hex, e.g. "#2f2557". */
type TokenMap = Record<TokenName, string>;

interface ThemeTokens {
  light: TokenMap;
  dark: TokenMap;
}

interface ThemeSeeds {
  /** Used in the selector: [data-theme="<name>"]. Must match /^[a-z][a-z0-9-]*$/. */
  name: string;
  primary: string;
  /** Default: low-chroma tint of primary. */
  secondary?: string;
  /** Default: primary hue rotated, low chroma. */
  tertiary?: string;
  /** Seed of the neutral scale. Default: primary hue at very low chroma. */
  gray?: string;
  /** Pins --background to this hex per mode. Default: the neutral scale's background step. */
  background?: { light?: string; dark?: string };
}

interface ContrastCheck {
  mode: Appearance;
  foreground: string;
  background: string;
  foregroundValue: string;
  backgroundValue: string;
  /** WCAG 2.x contrast ratio, rounded to 2 decimals, after any adjustment. */
  ratio: number;
  /** 4.5 for text, 3 for non-text UI (WCAG 1.4.3 / 1.4.11). */
  required: 3 | 4.5;
  pass: boolean;
  /** True when enforceContrast changed foregroundValue to reach `required`. */
  adjusted: boolean;
}

interface ContrastReport {
  checks: ContrastCheck[];
  allPass: boolean;
}

interface GeneratedTheme {
  name: string;
  css: string;
  tokens: ThemeTokens;
  report: ContrastReport;
}

export {
  COLOR_ROLES,
  GENERATED_ROLES,
  RAMP_STEPS,
  SCALE_STEPS,
  SEMANTIC_TOKENS,
};
export type {
  Appearance,
  ContrastCheck,
  ColorRole,
  ContrastReport,
  GeneratedRole,
  GeneratedTheme,
  RampName,
  RampStep,
  RampToken,
  ScaleStep,
  ScaleToken,
  SemanticToken,
  ThemeSeeds,
  ThemeTokens,
  TokenMap,
  TokenName,
};
