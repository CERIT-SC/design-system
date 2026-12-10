import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import {
  FIXED_COLORS,
  FOUNDATION_FONT_FAMILY,
  FOUNDATION_FONT_SIZE,
  FOUNDATION_FONT_WEIGHT,
  FOUNDATION_RADIUS,
  FOUNDATION_SPACING,
  STATUS_RAMPS,
} from "../../lib/lib/theme-generator/figma-defaults.ts";
import { RAMP_STEPS } from "../../lib/lib/theme-generator/index.ts";

const setup = readFileSync("lib_public/setup.css", "utf8");
const tailwind = readFileSync("node_modules/tailwindcss/theme.css", "utf8");

const rootStart = setup.indexOf("\n:root {");
const darkStart = setup.indexOf("\n.dark {");
const root = setup.slice(rootStart, darkStart);
const dark = setup.slice(darkStart);

function hexVar(block: string, name: string): string | undefined {
  return block.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`))?.[1];
}

function rem(css: string, name: string): number {
  const m = css.match(new RegExp(`--${name}:\\s*([\\d.]+)rem`));
  if (!m) throw new Error(`--${name} not found`);
  return Number(m[1]) * 16;
}

describe("figma-defaults drift", () => {
  test("FIXED_COLORS match setup.css", () => {
    for (const [mode, block] of [
      ["light", root],
      ["dark", dark],
    ] as const) {
      for (const [name, hex] of Object.entries(FIXED_COLORS[mode])) {
        expect(hexVar(block, name)).toBe(hex);
      }
    }
  });

  test("STATUS_RAMPS match setup.css :root and .dark does not redefine them", () => {
    for (const [name, steps] of Object.entries(STATUS_RAMPS)) {
      for (const step of RAMP_STEPS) {
        expect(hexVar(root, `color-${name}-${String(step)}`)).toBe(steps[step]);
        expect(hexVar(dark, `color-${name}-${String(step)}`)).toBeUndefined();
      }
    }
  });

  test("radius", () => {
    const base = rem(root, "radius");
    expect(base).toBe(12);
    const offsets: Record<string, number> = {
      sm: -4,
      md: -2,
      lg: 0,
      xl: 4,
      "2xl": 8,
      "3xl": 12,
      "4xl": 16,
    };
    const table = Object.fromEntries(FOUNDATION_RADIUS);
    for (const [name, offset] of Object.entries(offsets)) {
      expect(table[name]).toBe(base + offset);
    }
    expect(table.xs).toBe(rem(tailwind, "radius-xs"));
    expect(table.none).toBe(0);
    expect(table.full).toBe(9999);
  });

  test("spacing is --spacing times step", () => {
    const unit = rem(tailwind, "spacing");
    for (const [name, px] of FOUNDATION_SPACING) {
      if (name === "px") expect(px).toBe(1);
      else expect(px).toBe(Number(name.replace("-", ".")) * unit);
    }
  });

  test("font sizes and weights match Tailwind", () => {
    for (const [name, px] of FOUNDATION_FONT_SIZE) {
      expect(px).toBe(rem(tailwind, `text-${name}`));
    }
    for (const [name, weight] of FOUNDATION_FONT_WEIGHT) {
      const m = tailwind.match(new RegExp(`--font-weight-${name}:\\s*(\\d+)`));
      expect(Number(m?.[1])).toBe(weight);
    }
  });

  test("font families are the first quoted family in setup.css", () => {
    for (const [role, family] of FOUNDATION_FONT_FAMILY) {
      const block = setup.match(new RegExp(`--font-${role}:([^;]*);`))?.[1];
      expect(block?.match(/"([^"]+)"/)?.[1]).toBe(family);
    }
  });
});
