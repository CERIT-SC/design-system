import { describe, expect, test } from "bun:test";

import fixture from "./fixtures/designsystemet-ref.json";
import { EINFRA_SEEDS } from "../../lib/lib/theme-generator/brands.ts";
import {
  STEP_SPECS,
  contrastRatio,
  generateColorScale,
  normalizeHex,
  relativeLuminance,
} from "../../lib/lib/theme-generator/scale.ts";
import { SCALE_STEPS } from "../../lib/lib/theme-generator/types.ts";
import type { Appearance } from "../../lib/lib/theme-generator/types.ts";

const SEEDS = Object.keys(fixture.seeds);
const MODES: Appearance[] = ["light", "dark"];
const FIXED_STEPS = SCALE_STEPS.filter((s) => STEP_SPECS[s].luminance);

function bound(target: number): number {
  return Math.max(0.005, 0.02 * target);
}

// Measured on the 19 fixture seeds: max |deltaY| is 0.0037 (29% of the allowed bound).
describe("scale luminance", () => {
  for (const mode of MODES) {
    for (const step of FIXED_STEPS) {
      const target = STEP_SPECS[step].luminance![mode];
      test(`${mode} ${step}: every seed hits Y ${String(target)}`, () => {
        const ys = SEEDS.map((seed) =>
          relativeLuminance(generateColorScale(seed, mode)[step])
        );
        for (const y of ys) {
          expect(Math.abs(y - target)).toBeLessThanOrEqual(bound(target));
        }
        expect(Math.max(...ys) - Math.min(...ys)).toBeLessThanOrEqual(
          2 * bound(target)
        );
      });
    }
  }
});

describe("scale contrast", () => {
  test("non-base minContrast pairs hold for every seed", () => {
    for (const seed of SEEDS) {
      for (const mode of MODES) {
        const scale = generateColorScale(seed, mode);
        for (const step of FIXED_STEPS) {
          for (const { ratio, against } of STEP_SPECS[step].minContrast) {
            for (const other of against) {
              expect(
                contrastRatio(scale[step], scale[other]),
                `${seed} ${mode} ${step} vs ${other}`
              ).toBeGreaterThanOrEqual(ratio);
            }
          }
        }
      }
    }
  });

  test("base-contrast-default reaches 4.5 on base-default and base-hover for e-INFRA seeds", () => {
    for (const [role, seed] of Object.entries(EINFRA_SEEDS)) {
      for (const mode of MODES) {
        const scale = generateColorScale(seed, mode);
        for (const base of ["base-default", "base-hover"] as const) {
          expect(
            contrastRatio(scale["base-contrast-default"], scale[base]),
            `${role} ${mode} ${base}`
          ).toBeGreaterThanOrEqual(4.5);
        }
      }
    }
  });
});

describe("scale shape", () => {
  test("light base-default is the exact seed", () => {
    for (const seed of SEEDS) {
      expect(generateColorScale(seed, "light")["base-default"]).toBe(
        normalizeHex(seed)
      );
    }
  });

  test("output is deterministic lowercase #rrggbb", () => {
    for (const seed of SEEDS) {
      for (const mode of MODES) {
        const a = generateColorScale(seed, mode);
        expect(generateColorScale(seed, mode)).toEqual(a);
        for (const step of SCALE_STEPS)
          expect(a[step]).toMatch(/^#[0-9a-f]{6}$/);
      }
    }
  });

  test("gray seeds stay gray in every step", () => {
    for (const seed of ["#000000", "#ffffff", "#808080"]) {
      for (const mode of MODES) {
        const scale = generateColorScale(seed, mode);
        for (const step of SCALE_STEPS) {
          const [r, g, b] = [1, 3, 5].map((i) => scale[step].slice(i, i + 2));
          expect(r === g && g === b, `${seed} ${mode} ${step}`).toBe(true);
        }
      }
    }
  });
});
