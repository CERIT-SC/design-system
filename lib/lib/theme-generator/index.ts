import { enforceContrast } from "./enforce-contrast";
import { LEGACY_MAP, mapToTokens } from "./map-to-tokens";
import { toCss } from "./to-css";
import { toDesignTokenFiles, toDesignTokens } from "./to-design-tokens";
import {
  toFigmaFoundationsFiles,
  toFigmaFoundationsTree,
  toFigmaThemeFiles,
  toFigmaThemeTree,
} from "./to-figma-variables";
import {
  assertValidFigmaTokenFiles,
  validateFigmaTokenFiles,
} from "./validate-figma-tokens";
import type { GeneratedTheme, ThemeSeeds } from "./types";

const NAME_PATTERN = /^[a-z][a-z0-9-]*$/;

function generateTheme(seeds: ThemeSeeds): GeneratedTheme {
  if (!NAME_PATTERN.test(seeds.name)) {
    throw new Error(
      `Invalid theme name "${seeds.name}": use lowercase letters, digits and dashes.`
    );
  }
  const { tokens, report } = enforceContrast(mapToTokens(seeds));
  return {
    name: seeds.name,
    css: toCss(seeds.name, tokens, report),
    tokens,
    report,
  };
}

export {
  LEGACY_MAP,
  assertValidFigmaTokenFiles,
  generateTheme,
  toDesignTokenFiles,
  toDesignTokens,
  toFigmaFoundationsFiles,
  toFigmaFoundationsTree,
  toFigmaThemeFiles,
  toFigmaThemeTree,
  validateFigmaTokenFiles,
};
export type { DesignTokenColor, DesignTokenGroup } from "./to-design-tokens";
export type {
  FigmaFontFamilyToken,
  FigmaNumberToken,
  FigmaToken,
  FigmaTokenTree,
} from "./to-figma-variables";
export type { FigmaTokenIssue } from "./validate-figma-tokens";
export * from "./types";
