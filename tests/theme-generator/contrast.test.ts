import { describe, expect, test } from "bun:test";
import { EINFRA_SEEDS } from "../../lib/lib/theme-generator/brands";
import { enforceContrast } from "../../lib/lib/theme-generator/enforce-contrast";
import { generateTheme } from "../../lib/lib/theme-generator/index";
import { DATA_COLOR_REMAP } from "../../lib/lib/theme-generator/map-to-tokens";
import { generateColorScales } from "../../lib/lib/theme-generator/scale";
import {
  COLOR_ROLES,
  GENERATED_ROLES,
  RAMP_STEPS,
  type Appearance,
  type ColorRole,
  type RampName,
  type ThemeTokens,
  type TokenMap,
} from "../../lib/lib/theme-generator/types";

const RAMPS: Record<RampName, readonly string[]> = {
  primary: [
    "#ebeaf5",
    "#d8d5eb",
    "#b5aeda",
    "#9086c7",
    "#7061b2",
    "#4e3f8b",
    "#2f2557",
    "#251d47",
    "#1b1436",
    "#120d27",
    "#080516",
  ],
  secondary: [
    "#f7f6f9",
    "#ebeaf2",
    "#d9d6e6",
    "#bbb5d2",
    "#a199c1",
    "#857aae",
    "#6b5d98",
    "#504476",
    "#382f55",
    "#201a32",
    "#120e20",
  ],
  tertiary: [
    "#f4fbfc",
    "#e9f6f9",
    "#d3eef3",
    "#9cd2db",
    "#82b0b8",
    "#6b9298",
    "#537277",
    "#3e565a",
    "#283a3d",
    "#162123",
    "#0c1516",
  ],
  base: [
    "#f4f5f9",
    "#eaebf1",
    "#dddee6",
    "#c9cad4",
    "#b0adbe",
    "#6e6a82",
    "#534f66",
    "#3b3850",
    "#27243a",
    "#18172b",
    "#0f0e14",
  ],
};

function ramps(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [name, values] of Object.entries(RAMPS)) {
    RAMP_STEPS.forEach((step, index) => {
      out[`--color-${name}-${step}`] = values[index] as string;
    });
  }
  return out;
}

const LIGHT = {
  "--background": "#f4f5f9",
  "--surface": "#eaebf1",
  "--surface-raised": "#dddee6",
  "--text": "#130f23",
  "--text-muted": "#625e76",
  "--text-heading": "#2f2557",
  "--primary": "#2f2557",
  "--primary-foreground": "#ffffff",
  "--secondary": "#d9d6e6",
  "--secondary-foreground": "#2f2543",
  "--tertiary": "#d3eef3",
  "--tertiary-foreground": "#0e444e",
  "--link": "#2f2557",
  "--control": "#2f2557",
  "--control-foreground": "#ffffff",
  "--border": "#c9cad4",
  "--border-focus": "#2f2557",
  "--border-control": "#6e6a82",
  "--chart-1": "#2f2557",
  ...ramps(),
} as TokenMap;

const DARK = {
  "--background": "#0f0e14",
  "--surface": "#191820",
  "--surface-raised": "#242330",
  "--text": "#ffffff",
  "--text-muted": "#dddee6",
  "--text-heading": "#b5aeda",
  "--primary": "#564597",
  "--primary-foreground": "#fcfcfd",
  "--secondary": "#aca4c8",
  "--secondary-foreground": "#0f0e14",
  "--tertiary": "#9cd2db",
  "--tertiary-foreground": "#0c1516",
  "--link": "#9086c7",
  "--control": "#9086c7",
  "--control-foreground": "#0f0e14",
  "--border": "#2e2c3c",
  "--border-focus": "#d9d6e6",
  "--border-control": "#736f87",
  "--chart-1": "#7262b7",
  ...ramps(),
} as TokenMap;

function fixture(): ThemeTokens {
  return { light: { ...LIGHT }, dark: { ...DARK } };
}

describe("enforceContrast", () => {
  test("default setup.css theme passes unchanged", () => {
    const input = fixture();
    const { tokens, report } = enforceContrast(input);
    const failing = report.checks.filter((check) => !check.pass);
    expect(failing).toEqual([]);
    expect(report.checks.some((check) => check.adjusted)).toBe(false);
    expect(tokens).toEqual(fixture());
    expect(report.allPass).toBe(true);
  });

  test("fixes failing foregrounds, only touches foregrounds, does not mutate input", () => {
    const input = fixture();
    input.light["--text-muted"] = "#b0adbe";
    input.light["--primary-foreground"] = "#8e8aa8";
    input.dark["--border-control"] = "#242330";
    input.dark["--link"] = "#2f2557";
    const snapshot = structuredClone(input);

    const { tokens, report } = enforceContrast(input);

    expect(input).toEqual(snapshot);
    expect(report.allPass).toBe(true);
    for (const check of report.checks) {
      expect(check.ratio).toBeGreaterThanOrEqual(check.required);
    }
    expect(
      report.checks.find(
        (c) => c.mode === "light" && c.foreground === "--text-muted"
      )?.adjusted
    ).toBe(true);
    expect(
      report.checks.find(
        (c) => c.mode === "light" && c.foreground === "--primary-foreground"
      )?.adjusted
    ).toBe(true);
    expect(
      report.checks.find(
        (c) => c.mode === "dark" && c.foreground === "--border-control"
      )?.adjusted
    ).toBe(true);
    expect(
      report.checks.find((c) => c.mode === "dark" && c.foreground === "--link")
        ?.adjusted
    ).toBe(true);
    expect(tokens.light["--background"]).toBe(input.light["--background"]);
    expect(tokens.light["--primary"]).toBe(input.light["--primary"]);
    expect(tokens.light["--text-muted"]).toMatch(/^#[0-9a-f]{6}$/);
  });

  test("a token in several pairs ends up satisfying all of them", () => {
    const input = fixture();
    input.light["--text"] = "#9a98a8";
    const { report } = enforceContrast(input);
    const checks = report.checks.filter(
      (c) => c.mode === "light" && c.foreground === "--text"
    );
    expect(checks).toHaveLength(3);
    expect(checks.every((c) => c.pass && c.adjusted)).toBe(true);
  });
});

const SEEDS: Array<[string, string, string?, string?]> = [
  ["default", "#2f2557", "#d9d6e6", "#d3eef3"],
  ["eosc", "#2a7180"],
  ["elter", "#ed9632"],
  ["violet", "#6d28d9"],
  ["teal", "#0d9488"],
  ["petrol", "#2a7180"],
  ["black", "#000000"],
  ["white", "#ffffff"],
  ["yellow", "#ffff00"],
  ["green", "#00ff00"],
  ["gray", "#808080"],
];

const MODES: Appearance[] = ["light", "dark"];

function isGenerated(role: ColorRole): boolean {
  return (GENERATED_ROLES as readonly string[]).includes(role);
}

// Overrides the 7 tokens a [data-color="X"] block remaps, using the same step table as the CSS.
function withDataColor(
  base: ThemeTokens,
  role: ColorRole,
  statusScales: Record<Appearance, Record<string, string>>
): ThemeTokens {
  const out = { light: { ...base.light }, dark: { ...base.dark } };
  for (const mode of MODES) {
    for (const [token, step] of Object.entries(DATA_COLOR_REMAP)) {
      out[mode][token as keyof TokenMap] = isGenerated(role)
        ? base[mode][`--${role}-${step}` as keyof TokenMap]
        : (statusScales[mode][step] as string);
    }
  }
  return out;
}

function expectClean(tokens: ThemeTokens): void {
  const { report } = enforceContrast(tokens);
  expect(report.checks.filter((c) => !c.pass)).toEqual([]);
  expect(report.checks.filter((c) => c.adjusted)).toEqual([]);
  expect(report.allPass).toBe(true);
}

describe("generateTheme contrast matrix", () => {
  for (const [name, primary, secondary, tertiary] of SEEDS) {
    test(`${name} seeds pass in both modes`, () => {
      const { report } = generateTheme({ name, primary, secondary, tertiary });
      const failing = report.checks.filter((check) => !check.pass);
      expect(failing).toEqual([]);
      expect(report.allPass).toBe(true);
      expect(new Set(report.checks.map((check) => check.mode))).toEqual(
        new Set(["light", "dark"])
      );
    });
  }
});

describe("[data-color] remap contrast", () => {
  for (const [name, primary, secondary, tertiary] of SEEDS) {
    test(`${name} theme: every data-color passes without adjustment`, () => {
      const { tokens } = generateTheme({ name, primary, secondary, tertiary });
      for (const role of COLOR_ROLES) {
        const scales = generateColorScales(EINFRA_SEEDS[role]);
        expectClean(withDataColor(tokens, role, scales));
      }
    });
  }

  test("e-INFRA default theme: every data-color passes without adjustment", () => {
    for (const role of COLOR_ROLES) {
      const scales = generateColorScales(EINFRA_SEEDS[role]);
      // The fixtures carry no scale keys, so every role reads from its own e-INFRA scale.
      const base = fixture();
      for (const mode of MODES) {
        for (const step of Object.values(DATA_COLOR_REMAP)) {
          (base[mode] as Record<string, string>)[`--${role}-${step}`] =
            scales[mode][step];
        }
      }
      expectClean(withDataColor(base, role, scales));
    }
  });
});
