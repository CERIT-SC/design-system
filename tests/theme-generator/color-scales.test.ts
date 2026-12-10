import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { EINFRA_SEEDS } from "../../lib/lib/theme-generator/brands.ts";
import { DATA_COLOR_REMAP } from "../../lib/lib/theme-generator/map-to-tokens.ts";
import { toColorScalesCss } from "../../lib/lib/theme-generator/to-css.ts";
import { COLOR_ROLES } from "../../lib/lib/theme-generator/types.ts";

const file = readFileSync("lib_public/color-scales.css", "utf8");
const setup = readFileSync("lib_public/setup.css", "utf8");

const rootStart = file.indexOf("\n:root {");
const darkStart = file.indexOf("\n.dark {");
const dataColorStart = file.indexOf("/* --- data-color --- */");
const rootBlock = file.slice(rootStart, darkStart);
const darkBlock = file.slice(darkStart, dataColorStart);
const dataColor = file.slice(dataColorStart);

function declared(block: string): Set<string> {
  return new Set([...block.matchAll(/^\s+(--[a-z-]+):/gm)].map((m) => m[1]));
}

describe("color-scales.css", () => {
  test("matches the generator output (no drift)", () => {
    expect(file).toBe(toColorScalesCss(EINFRA_SEEDS));
  });

  test("is ASCII only", () => {
    // eslint-disable-next-line no-control-regex
    expect(/^[\x00-\x7f]*$/.test(file)).toBe(true);
  });

  test("declares 8 colors x 16 steps in both modes", () => {
    expect(declared(rootBlock).size).toBe(COLOR_ROLES.length * 16);
    expect(declared(darkBlock)).toEqual(declared(rootBlock));
  });

  test("every var() reference is declared in both modes", () => {
    const used = new Set(
      [...file.matchAll(/var\((--[a-z-]+)\)/g)].map((m) => m[1])
    );
    expect(used.size).toBeGreaterThan(0);
    for (const name of used) {
      expect(declared(rootBlock).has(name)).toBe(true);
      expect(declared(darkBlock).has(name)).toBe(true);
    }
  });

  test("each data-color block remaps exactly the 7 tokens", () => {
    for (const role of COLOR_ROLES) {
      const start = dataColor.indexOf(`\n[data-color="${role}"],`);
      expect(start).toBeGreaterThanOrEqual(0);
      const block = dataColor.slice(start, dataColor.indexOf("\n}", start));
      expect([...declared(block)].sort()).toEqual(
        Object.keys(DATA_COLOR_REMAP).sort()
      );
      for (const [token, step] of Object.entries(DATA_COLOR_REMAP)) {
        expect(block).toMatch(
          new RegExp(`${token}:\\s+var\\(--${role}-${step}\\);`)
        );
      }
    }
  });

  test("EINFRA_SEEDS mirror the setup.css :root values", () => {
    const root = setup.slice(
      setup.indexOf("\n:root {"),
      setup.indexOf("\n.dark {")
    );
    const hex = (name: string): string | undefined =>
      root.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`))?.[1];
    expect(EINFRA_SEEDS).toEqual({
      neutral: hex("text-muted"),
      primary: hex("primary"),
      secondary: hex("secondary"),
      tertiary: hex("tertiary"),
      info: hex("info"),
      success: hex("success"),
      warning: hex("warning"),
      error: hex("error"),
    });
  });

  test("setup.css imports it before @custom-variant", () => {
    const at = setup.indexOf('@import "./color-scales.css";');
    expect(at).toBeGreaterThanOrEqual(0);
    expect(at).toBeLessThan(setup.indexOf("@custom-variant"));
  });
});
