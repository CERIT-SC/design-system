import { describe, expect, test } from "bun:test";

import fixture from "./fixtures/designsystemet-ref.json";
import { generateColorScale } from "../../lib/lib/theme-generator/scale.ts";
import { SCALE_STEPS } from "../../lib/lib/theme-generator/types.ts";
import type { Appearance } from "../../lib/lib/theme-generator/types.ts";

type Fixture = Record<string, Record<Appearance, Record<string, string>>>;

const SEEDS = fixture.seeds as Fixture;

function channels(hex: string): number[] {
  return [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
}

// Measured 2026-12-08: 0 of 608 hexes differ from the upstream fixture (19 seeds x 2 modes x 16 steps).
describe("parity with Designsystemet scale output", () => {
  for (const [seed, modes] of Object.entries(SEEDS)) {
    for (const mode of ["light", "dark"] as const) {
      test(`${seed} ${mode}: every step within 1 per channel`, () => {
        const actual = generateColorScale(seed, mode);
        for (const step of SCALE_STEPS) {
          const want = channels(modes[mode][step]);
          const got = channels(actual[step]);
          const worst = Math.max(...want.map((v, i) => Math.abs(v - got[i])));
          expect(worst, `${seed} ${mode} ${step}`).toBeLessThanOrEqual(1);
        }
      });
    }
  }
});
