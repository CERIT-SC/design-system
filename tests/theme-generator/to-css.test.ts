import { describe, expect, test } from "bun:test";
import { LEGACY_MAP } from "../../lib/lib/theme-generator/map-to-tokens.ts";
import { toCss } from "../../lib/lib/theme-generator/to-css.ts";
import {
  GENERATED_ROLES,
  RAMP_STEPS,
  SCALE_STEPS,
  SEMANTIC_TOKENS,
} from "../../lib/lib/theme-generator/types.ts";
import type {
  ContrastReport,
  RampName,
  ThemeTokens,
  TokenMap,
  TokenName,
} from "../../lib/lib/theme-generator/types.ts";

const RAMPS: RampName[] = ["primary", "secondary", "tertiary", "base"];
const SCALE_TOKENS: TokenName[] = GENERATED_ROLES.flatMap((role) =>
  SCALE_STEPS.map((step) => `--${role}-${step}` as TokenName)
);
const ALL_TOKENS: TokenName[] = [
  ...SCALE_TOKENS,
  ...SEMANTIC_TOKENS,
  ...RAMPS.flatMap((r) =>
    RAMP_STEPS.map((s) => `--color-${r}-${s}` as TokenName)
  ),
];

function buildMap(
  semantic: Record<(typeof SEMANTIC_TOKENS)[number], string>,
  ramp: string
): TokenMap {
  const map = { ...semantic } as Record<string, string>;
  for (const r of RAMPS)
    for (const s of RAMP_STEPS) map[`--color-${r}-${s}`] = ramp;
  GENERATED_ROLES.forEach((role, i) => {
    SCALE_STEPS.forEach((step, j) => {
      map[`--${role}-${step}`] =
        `#${(i * 16 + j + 16).toString(16).padStart(2, "0").repeat(3)}`;
    });
  });
  return map as TokenMap;
}

const tokens: ThemeTokens = {
  light: buildMap(
    {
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
    },
    "#aaaaaa"
  ),
  dark: buildMap(
    {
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
    },
    "#bbbbbb"
  ),
};

function blockOf(css: string, selector: string): string {
  const start = css.indexOf(`${selector} {`);
  expect(start).toBeGreaterThanOrEqual(0);
  return css.slice(start, css.indexOf("\n}", start) + 2);
}

describe("toCss", () => {
  const css = toCss("mybrand", tokens);
  const light = blockOf(css, '[data-theme="mybrand"]');
  const dark = blockOf(css, '[data-theme="mybrand"].dark');

  test("emits both selectors", () => {
    expect(light.startsWith('[data-theme="mybrand"] {')).toBe(true);
    expect(dark.startsWith('[data-theme="mybrand"].dark {')).toBe(true);
  });

  test("dark block also applies when .dark is on an ancestor or a descendant", () => {
    expect(css).toContain(
      [
        ':where([data-theme="mybrand"]) .dark,',
        '.dark :where([data-theme="mybrand"]),',
        '[data-theme="mybrand"].dark {',
      ].join("\n")
    );
  });

  test("every token appears exactly once per block, as hex or its scale alias", () => {
    for (const [block, map, mode] of [
      [light, tokens.light, "light"],
      [dark, tokens.dark, "dark"],
    ] as const) {
      for (const name of ALL_TOKENS) {
        const matches =
          block.match(
            new RegExp(
              `^\\s+${name}:\\s+(#[0-9a-f]{6}|var\\(--[a-z-]+\\));$`,
              "gm"
            )
          ) ?? [];
        expect(matches.length).toBe(1);
        const ref = (
          LEGACY_MAP as Record<
            string,
            Record<string, { role: string; step: string }>
          >
        )[name]?.[mode];
        const alias = ref ? `--${ref.role}-${ref.step}` : undefined;
        const aliased =
          alias !== undefined && map[name] === map[alias as TokenName];
        expect(matches[0]).toContain(aliased ? `var(${alias})` : map[name]);
      }
    }
  });

  test("alias only while the token still equals its mapped step", () => {
    const custom: ThemeTokens = structuredClone(tokens);
    custom.light["--text"] = custom.light["--neutral-text-default"];
    custom.light["--text-muted"] = "#123456";
    const out = blockOf(toCss("mybrand", custom), '[data-theme="mybrand"]');
    expect(out).toMatch(/--text:\s+var\(--neutral-text-default\);/);
    expect(out).toMatch(/--text-muted:\s+#123456;/);
  });

  test("each scale token is declared once per block", () => {
    for (const block of [light, dark]) {
      expect(SCALE_TOKENS).toHaveLength(64);
      for (const name of SCALE_TOKENS) {
        expect(block.split(`${name}:`).length).toBe(2);
      }
    }
  });

  test("output is ASCII", () => {
    // eslint-disable-next-line no-control-regex
    expect(/^[\x00-\x7f]*$/.test(css)).toBe(true);
  });

  test("braces are balanced and comments are closed", () => {
    expect(css.split("{").length).toBe(css.split("}").length);
    expect(css.split("/*").length).toBe(css.split("*/").length);
    expect(css.endsWith("\n")).toBe(true);
  });

  test("keeps template group headings in order", () => {
    const order = [
      "Color scales",
      "Surfaces",
      "Text",
      "Brand",
      "Links and form-control",
      "Borders",
      "First chart series",
      "Shade ramps",
    ];
    const positions = order.map((h) => light.indexOf(h));
    expect(positions.every((p) => p >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });

  test("no report comments without a report", () => {
    expect(css).not.toContain("FAIL");
    expect(css).not.toContain("adjusted");
  });

  test("lists failing and adjusted checks", () => {
    const report: ContrastReport = {
      allPass: false,
      checks: [
        {
          mode: "light",
          foreground: "--text",
          background: "--background",
          foregroundValue: "#130f23",
          backgroundValue: "#f4f5f9",
          ratio: 2.1,
          required: 4.5,
          pass: false,
          adjusted: false,
        },
        {
          mode: "dark",
          foreground: "--link",
          background: "--background",
          foregroundValue: "#9086c7",
          backgroundValue: "#0f0e14",
          ratio: 5.2,
          required: 4.5,
          pass: true,
          adjusted: true,
        },
      ],
    };
    const out = toCss("mybrand", tokens, report);
    expect(out).toContain("Contrast checks that FAIL");
    expect(out).toContain("2.10:1");
    expect(out).toContain("Tokens adjusted");
    expect(out.split("/*").length).toBe(out.split("*/").length);
  });

  test("passing, unadjusted report adds nothing", () => {
    expect(toCss("mybrand", tokens, { allPass: true, checks: [] })).toBe(css);
  });
});
