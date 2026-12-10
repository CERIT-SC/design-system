import Color from "colorjs.io";
import type {
  Appearance,
  ContrastCheck,
  ContrastReport,
  SemanticToken,
  ThemeTokens,
  TokenMap,
} from "./types";

interface ContrastPair {
  foreground: SemanticToken;
  background: SemanticToken;
  required: 3 | 4.5;
}

const SURFACES = ["--background", "--surface", "--surface-raised"] as const;
const BASE_SURFACES = ["--background", "--surface"] as const;

function textOn(
  foreground: SemanticToken,
  backgrounds: readonly SemanticToken[]
): ContrastPair[] {
  return backgrounds.map((background) => ({
    foreground,
    background,
    required: 4.5,
  }));
}

function uiOn(
  foreground: SemanticToken,
  backgrounds: readonly SemanticToken[]
): ContrastPair[] {
  return backgrounds.map((background) => ({
    foreground,
    background,
    required: 3,
  }));
}

// Order matters: tokens that are both a foreground and a background (control)
// are fixed before the pairs that sit on top of them.
const REQUIRED_PAIRS: readonly ContrastPair[] = [
  ...uiOn("--control", SURFACES),
  ...uiOn("--border-control", BASE_SURFACES),
  ...uiOn("--border-focus", BASE_SURFACES),
  ...uiOn("--chart-1", SURFACES),
  ...textOn("--text", SURFACES),
  ...textOn("--text-muted", SURFACES),
  ...textOn("--text-heading", SURFACES),
  ...textOn("--link", BASE_SURFACES),
  ...textOn("--primary-foreground", ["--primary"]),
  ...textOn("--secondary-foreground", ["--secondary"]),
  ...textOn("--tertiary-foreground", ["--tertiary"]),
  ...textOn("--control-foreground", ["--control"]),
];

const L_STEP = 0.005;

function parse(hex: string): Color {
  return new Color(hex);
}

function toHex(color: Color): string {
  return color
    .to("srgb")
    .toString({ format: "hex", collapse: false })
    .toLowerCase();
}

function ratio(foreground: string, background: string): number {
  return Math.abs(parse(background).contrastWCAG21(parse(foreground)));
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

function withLightness(hex: string, lightness: number): string {
  const color = parse(hex).to("oklch");
  color.coords[0] = lightness;
  return toHex(color.toGamut({ space: "srgb", method: "css" }));
}

function passesAll(
  candidate: string,
  pairs: readonly ContrastPair[],
  tokens: TokenMap
): boolean {
  return pairs.every(
    (pair) => ratio(candidate, tokens[pair.background]) >= pair.required
  );
}

/** Moves lightness in one direction until every pair passes; null if it never does. */
function search(
  original: string,
  direction: 1 | -1,
  pairs: readonly ContrastPair[],
  tokens: TokenMap
): { hex: string; steps: number } | null {
  const rawL = parse(original).to("oklch").coords[0];
  const startL = Number.isNaN(rawL) ? 0 : rawL;
  const maxSteps = Math.ceil(1 / L_STEP);
  for (let step = 1; step <= maxSteps; step++) {
    const lightness = startL + direction * step * L_STEP;
    if (lightness < 0 || lightness > 1) {
      return null;
    }
    const hex = withLightness(original, lightness);
    if (passesAll(hex, pairs, tokens)) {
      return { hex, steps: step };
    }
  }
  return null;
}

function fixForeground(
  token: SemanticToken,
  pairs: readonly ContrastPair[],
  tokens: TokenMap
): string {
  const current = tokens[token];
  if (passesAll(current, pairs, tokens)) {
    return current;
  }
  const lighter = search(current, 1, pairs, tokens);
  const darker = search(current, -1, pairs, tokens);
  if (lighter && darker) {
    return lighter.steps < darker.steps ? lighter.hex : darker.hex;
  }
  return (lighter ?? darker)?.hex ?? current;
}

function enforceMode(
  mode: Appearance,
  input: TokenMap
): { tokens: TokenMap; checks: ContrastCheck[] } {
  const tokens: TokenMap = { ...input };
  const foregrounds = [
    ...new Set(REQUIRED_PAIRS.map((pair) => pair.foreground)),
  ];
  for (const foreground of foregrounds) {
    const pairs = REQUIRED_PAIRS.filter(
      (pair) => pair.foreground === foreground
    );
    tokens[foreground] = fixForeground(foreground, pairs, tokens);
  }

  const checks = REQUIRED_PAIRS.map((pair): ContrastCheck => {
    const foregroundValue = tokens[pair.foreground];
    const backgroundValue = tokens[pair.background];
    const measured = ratio(foregroundValue, backgroundValue);
    return {
      mode,
      foreground: pair.foreground,
      background: pair.background,
      foregroundValue,
      backgroundValue,
      // Floor, not round: 4.496 must not display as a passing 4.5.
      ratio: round2(Math.floor(measured * 100) / 100),
      required: pair.required,
      pass: measured >= pair.required,
      adjusted: foregroundValue !== input[pair.foreground].toLowerCase(),
    };
  });
  return { tokens, checks };
}

function enforceContrast(tokens: ThemeTokens): {
  tokens: ThemeTokens;
  report: ContrastReport;
} {
  const light = enforceMode("light", tokens.light);
  const dark = enforceMode("dark", tokens.dark);
  const checks = [...light.checks, ...dark.checks];
  return {
    tokens: { light: light.tokens, dark: dark.tokens },
    report: { checks, allPass: checks.every((check) => check.pass) },
  };
}

export { enforceContrast };
