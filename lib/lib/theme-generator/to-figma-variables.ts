/**
 * Exports a generated theme as DTCG JSON shaped for Figma's native variables
 * import (see plans/figma-export/format-research.md). Unlike the generic
 * exporter in to-design-tokens.ts it emits no root metadata, no aliases and
 * only the token types Figma imports. Paths are a contract with the master
 * .fig file: renaming one breaks variable bindings, so a test freezes them.
 */

import {
  FIXED_COLORS,
  FOUNDATION_FONT_FAMILY,
  FOUNDATION_FONT_SIZE,
  FOUNDATION_FONT_WEIGHT,
  FOUNDATION_RADIUS,
  FOUNDATION_SPACING,
  STATUS_RAMPS,
  type StatusRampName,
} from "./figma-defaults";
import { toColorToken, type DesignTokenColor } from "./to-design-tokens";
import {
  RAMP_STEPS,
  SEMANTIC_TOKENS,
  type Appearance,
  type RampName,
  type RampToken,
  type ThemeTokens,
  type TokenMap,
} from "./types";
import { assertValidFigmaTokenFiles } from "./validate-figma-tokens";

interface FigmaNumberToken {
  $type: "number";
  $value: number;
}

interface FigmaFontFamilyToken {
  $type: "fontFamily";
  $value: string;
}

type FigmaToken = DesignTokenColor | FigmaNumberToken | FigmaFontFamilyToken;

interface FigmaTokenTree {
  [segment: string]: FigmaToken | FigmaTokenTree;
}

const GENERATED_RAMPS: RampName[] = [
  "primary",
  "secondary",
  "tertiary",
  "base",
];
const STATUS_RAMP_NAMES: StatusRampName[] = [
  "info",
  "success",
  "warning",
  "error",
];

/** Theme collection, one mode: color/* and ramp/<hue>/<step>. */
function toFigmaThemeTree(mode: Appearance, tokens: TokenMap): FigmaTokenTree {
  const color: FigmaTokenTree = {};
  for (const token of SEMANTIC_TOKENS) {
    color[token.slice(2)] = toColorToken(tokens[token]);
  }
  for (const [name, hex] of Object.entries(FIXED_COLORS[mode])) {
    color[name] = toColorToken(hex);
  }

  const ramp: FigmaTokenTree = {};
  for (const name of GENERATED_RAMPS) {
    const steps: FigmaTokenTree = {};
    for (const step of RAMP_STEPS) {
      steps[String(step)] = toColorToken(
        tokens[`--color-${name}-${String(step)}` as RampToken]
      );
    }
    ramp[name] = steps;
  }
  for (const name of STATUS_RAMP_NAMES) {
    const steps: FigmaTokenTree = {};
    for (const step of RAMP_STEPS) {
      steps[String(step)] = toColorToken(STATUS_RAMPS[name][step]);
    }
    ramp[name] = steps;
  }
  return { color, ramp };
}

function numberGroup(
  entries: readonly (readonly [string, number])[]
): FigmaTokenTree {
  return Object.fromEntries(
    entries.map(([name, value]) => [name, { $type: "number", $value: value }])
  );
}

/** Foundations collection, single mode. */
function toFigmaFoundationsTree(): FigmaTokenTree {
  return {
    spacing: numberGroup(FOUNDATION_SPACING),
    radius: numberGroup(FOUNDATION_RADIUS),
    font: {
      family: Object.fromEntries(
        FOUNDATION_FONT_FAMILY.map(([role, family]) => [
          role,
          { $type: "fontFamily", $value: family },
        ])
      ),
      size: numberGroup(FOUNDATION_FONT_SIZE),
      weight: numberGroup(FOUNDATION_FONT_WEIGHT),
    },
  };
}

function stringify(tree: FigmaTokenTree): string {
  return `${JSON.stringify(tree, null, 2)}\n`;
}

/** File name to JSON text, one file per mode, validated. */
function toFigmaThemeFiles(
  name: string,
  tokens: ThemeTokens
): Record<string, string> {
  const modes: Appearance[] = ["light", "dark"];
  const files = Object.fromEntries(
    modes.map((mode) => [
      `${name}.figma.${mode}.tokens.json`,
      stringify(toFigmaThemeTree(mode, tokens[mode])),
    ])
  );
  assertValidFigmaTokenFiles(files);
  return files;
}

/** Theme-independent file, validated. */
function toFigmaFoundationsFiles(): Record<string, string> {
  const files = {
    "e-infra.figma.foundations.tokens.json": stringify(
      toFigmaFoundationsTree()
    ),
  };
  assertValidFigmaTokenFiles(files);
  return files;
}

export {
  toFigmaFoundationsFiles,
  toFigmaFoundationsTree,
  toFigmaThemeFiles,
  toFigmaThemeTree,
};
export type {
  FigmaFontFamilyToken,
  FigmaNumberToken,
  FigmaToken,
  FigmaTokenTree,
};
