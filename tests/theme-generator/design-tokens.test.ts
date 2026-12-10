import { describe, expect, test } from "bun:test";
import {
  generateTheme,
  RAMP_STEPS,
  SEMANTIC_TOKENS,
  toDesignTokenFiles,
  toDesignTokens,
  type DesignTokenColor,
  type DesignTokenGroup,
} from "../../lib/lib/theme-generator/index.ts";

const theme = generateTheme({
  name: "mybrand",
  primary: "#2f2557",
  secondary: "#d9d6e6",
  tertiary: "#d3eef3",
});

function leaves(group: DesignTokenGroup): DesignTokenColor[] {
  return Object.entries(group)
    .filter(([key]) => !key.startsWith("$"))
    .flatMap(([, value]) =>
      "$value" in value
        ? [value as DesignTokenColor]
        : leaves(value as DesignTokenGroup)
    );
}

describe("toDesignTokens", () => {
  const tree = toDesignTokens("mybrand", "light", theme.tokens.light);

  test("emits every semantic token and ramp step", () => {
    const color = tree.color as DesignTokenGroup;
    const ramp = tree.ramp as Record<string, DesignTokenGroup>;
    expect(Object.keys(color)).toEqual(SEMANTIC_TOKENS.map((t) => t.slice(2)));
    for (const name of ["primary", "secondary", "tertiary", "base"]) {
      expect(Object.keys(ramp[name])).toEqual(RAMP_STEPS.map(String));
    }
    expect(leaves(tree)).toHaveLength(SEMANTIC_TOKENS.length + 4 * 11);
  });

  test("uses the DTCG 2025.10 color object", () => {
    const primary = (tree.color as Record<string, DesignTokenColor>).primary;
    expect(primary).toEqual({
      $type: "color",
      $value: {
        colorSpace: "srgb",
        components: [0.1843, 0.1451, 0.3412],
        alpha: 1,
        hex: "#2f2557",
      },
    });
  });

  test("components round-trip to the hex value", () => {
    for (const token of leaves(tree)) {
      const hex = token.$value.components
        .map((c) =>
          Math.round(c * 255)
            .toString(16)
            .padStart(2, "0")
        )
        .join("");
      expect(`#${hex}`).toBe(token.$value.hex);
    }
  });
});

describe("toDesignTokenFiles", () => {
  test("writes one parseable file per mode", () => {
    const files = toDesignTokenFiles("mybrand", theme.tokens);
    expect(Object.keys(files)).toEqual([
      "mybrand.light.tokens.json",
      "mybrand.dark.tokens.json",
    ]);
    const dark = JSON.parse(files["mybrand.dark.tokens.json"]) as {
      color: Record<string, DesignTokenColor>;
    };
    expect(dark.color.background.$value.hex).toBe(
      theme.tokens.dark["--background"]
    );
  });
});
