import { describe, expect, test } from "bun:test";
import {
  assertValidFigmaTokenFiles,
  generateTheme,
  toDesignTokenFiles,
  toFigmaFoundationsFiles,
  toFigmaFoundationsTree,
  toFigmaThemeFiles,
  toFigmaThemeTree,
  validateFigmaTokenFiles,
  SEMANTIC_TOKENS,
  RAMP_STEPS,
} from "../../lib/lib/theme-generator/index.ts";
import type {
  FigmaToken,
  FigmaTokenTree,
} from "../../lib/lib/theme-generator/index.ts";

const SEEDS = ["#2f2557", "#6d28d9", "#0d9488", "#ffff00"];

function flatten(tree: FigmaTokenTree, prefix = ""): string[] {
  return Object.entries(tree).flatMap(([key, node]) => {
    const path = prefix ? `${prefix}/${key}` : key;
    if ("$value" in node) return [`${path}:${(node as FigmaToken).$type}`];
    return flatten(node as FigmaTokenTree, path);
  });
}

function get(tree: FigmaTokenTree, path: string): FigmaToken {
  let node: FigmaToken | FigmaTokenTree = tree;
  for (const key of path.split("/")) node = (node as FigmaTokenTree)[key];
  return node as FigmaToken;
}

function hasKey(value: unknown, key: string): boolean {
  if (typeof value !== "object" || value === null) return false;
  return Object.entries(value).some(([k, v]) => k === key || hasKey(v, key));
}

const theme = generateTheme({ name: "mybrand", primary: "#2f2557" });

const EXPECTED_COLOR = [
  ...SEMANTIC_TOKENS.map((t) => t.slice(2)),
  "info",
  "info-foreground",
  "success",
  "success-foreground",
  "warning",
  "warning-foreground",
  "error",
  "error-foreground",
  "chart-2",
  "chart-3",
  "chart-4",
  "chart-5",
  "chart-6",
  "chart-7",
].map((n) => `color/${n}:color`);

const EXPECTED_RAMP = [
  "primary",
  "secondary",
  "tertiary",
  "base",
  "info",
  "success",
  "warning",
  "error",
].flatMap((hue) => RAMP_STEPS.map((s) => `ramp/${hue}/${String(s)}:color`));

describe("figma theme tree", () => {
  const light = toFigmaThemeTree("light", theme.tokens.light);
  const dark = toFigmaThemeTree("dark", theme.tokens.dark);

  test("path and type contract (121 variables)", () => {
    expect(flatten(light)).toEqual([...EXPECTED_COLOR, ...EXPECTED_RAMP]);
    expect(EXPECTED_COLOR.length).toBe(33);
    expect(EXPECTED_RAMP.length).toBe(88);
  });

  test("light and dark have identical paths and types", () => {
    expect(flatten(dark)).toEqual(flatten(light));
  });

  test("color/primary light for seed #2f2557", () => {
    expect(get(light, "color/primary")).toEqual({
      $type: "color",
      $value: {
        colorSpace: "srgb",
        components: [0.1843, 0.1451, 0.3412],
        alpha: 1,
        hex: "#2f2557",
      },
    });
  });

  test("generator tokens pass through", () => {
    for (const [mode, tree] of [
      ["light", light],
      ["dark", dark],
    ] as const) {
      const tokens = theme.tokens[mode];
      for (const t of SEMANTIC_TOKENS) {
        const token = get(tree, `color/${t.slice(2)}`);
        expect(token.$type === "color" && token.$value.hex).toBe(tokens[t]);
      }
      for (const hue of ["primary", "secondary", "tertiary", "base"]) {
        for (const step of RAMP_STEPS) {
          const token = get(tree, `ramp/${hue}/${String(step)}`);
          const key = `--color-${hue}-${String(step)}` as keyof typeof tokens;
          expect(token.$type === "color" && token.$value.hex).toBe(tokens[key]);
        }
      }
    }
  });

  test("fixed colors come from setup.css", () => {
    const hex = (tree: FigmaTokenTree, path: string) => {
      const t = get(tree, path);
      return t.$type === "color" ? t.$value.hex : null;
    };
    expect(hex(light, "color/chart-2")).toBe("#00688e");
    expect(hex(dark, "color/chart-2")).toBe("#1e779e");
    expect(hex(light, "ramp/info/500")).toBe("#7ecdf8");
  });

  test("no $description or $extensions anywhere", () => {
    expect(hasKey(light, "$description")).toBe(false);
    expect(hasKey(light, "$extensions")).toBe(false);
  });
});

describe("figma foundations", () => {
  test("path and type contract", () => {
    const flat = flatten(toFigmaFoundationsTree());
    expect(flat.filter((p) => p.startsWith("spacing/")).length).toBe(35);
    expect(flat).toContain("spacing/0-5:number");
    expect(flat).toContain("radius/full:number");
    expect(flat.filter((p) => p.startsWith("radius/"))).toEqual(
      ["none", "xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl", "full"].map(
        (n) => `radius/${n}:number`
      )
    );
    expect(flat.filter((p) => p.startsWith("font/"))).toEqual([
      "font/family/sans:fontFamily",
      "font/family/heading:fontFamily",
      "font/family/mono:fontFamily",
      ...["xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl"].map(
        (n) => `font/size/${n}:number`
      ),
      ...["normal", "medium", "semibold", "bold"].map(
        (n) => `font/weight/${n}:number`
      ),
    ]);
  });

  test("radius lg is 12 and sans is a single family", () => {
    const tree = toFigmaFoundationsTree();
    expect(get(tree, "radius/lg")).toEqual({ $type: "number", $value: 12 });
    expect(get(tree, "font/family/sans")).toEqual({
      $type: "fontFamily",
      $value: "Source Sans 3",
    });
  });
});

describe("figma files", () => {
  test("file names", () => {
    expect(Object.keys(toFigmaThemeFiles("mybrand", theme.tokens))).toEqual([
      "mybrand.figma.light.tokens.json",
      "mybrand.figma.dark.tokens.json",
    ]);
    expect(Object.keys(toFigmaFoundationsFiles())).toEqual([
      "e-infra.figma.foundations.tokens.json",
    ]);
  });

  test.each(SEEDS)("seed %s validates", (primary) => {
    const t = generateTheme({ name: "mybrand", primary });
    expect(
      validateFigmaTokenFiles(toFigmaThemeFiles("mybrand", t.tokens))
    ).toEqual([]);
  });

  test("foundations validate", () => {
    expect(validateFigmaTokenFiles(toFigmaFoundationsFiles())).toEqual([]);
  });

  test("components round-trip to hex", () => {
    const files = toFigmaThemeFiles("mybrand", theme.tokens);
    const tree = JSON.parse(files["mybrand.figma.dark.tokens.json"]);
    for (const path of flatten(tree)) {
      const token = get(tree, path.split(":")[0]);
      if (token.$type !== "color") continue;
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

  test("generic exporter fails only on root metadata", () => {
    const issues = validateFigmaTokenFiles(
      toDesignTokenFiles("mybrand", theme.tokens)
    );
    expect(issues.length).toBeGreaterThan(0);
    expect(issues.every((i) => i.path.startsWith("$"))).toBe(true);
  });
});

describe("validator negatives", () => {
  const good = {
    $type: "color",
    $value: {
      colorSpace: "srgb",
      components: [1, 1, 1],
      alpha: 1,
      hex: "#ffffff",
    },
  };
  const file = (tree: unknown) => ({
    "a.tokens.json": JSON.stringify(tree),
  });
  const messages = (files: Record<string, string>) =>
    validateFigmaTokenFiles(files).map((i) => `${i.path}: ${i.message}`);
  const expectIssue = (files: Record<string, string>, text: string) =>
    expect(messages(files).join("\n")).toContain(text);

  test("accepts a minimal valid file", () => {
    expect(messages(file({ color: { white: good } }))).toEqual([]);
  });
  test("flat key with slash", () => {
    expectIssue(file({ "color/primary": good }), "invalid key");
  });
  test("key with dot", () => {
    expectIssue(file({ color: { "a.b": good } }), "invalid key");
  });
  test("uppercase key", () => {
    expectIssue(file({ color: { Primary: good } }), "invalid key");
  });
  test("missing $type", () => {
    expectIssue(file({ c: { x: { $value: good.$value } } }), "missing $type");
  });
  test("dimension type", () => {
    expectIssue(
      file({ c: { x: { $type: "dimension", $value: 1 } } }),
      "unsupported $type"
    );
  });
  test("hex string as color value", () => {
    expectIssue(
      file({ c: { x: { $type: "color", $value: "#fff" } } }),
      "must be an object"
    );
  });
  test("components out of range", () => {
    const bad = { ...good.$value, components: [2, 1, 1] };
    expectIssue(file({ c: { x: { ...good, $value: bad } } }), "[0, 1]");
  });
  test("components not matching hex", () => {
    const bad = { ...good.$value, hex: "#000000" };
    expectIssue(file({ c: { x: { ...good, $value: bad } } }), "do not match");
  });
  test("display-p3", () => {
    const bad = { ...good.$value, colorSpace: "display-p3" };
    expectIssue(file({ c: { x: { ...good, $value: bad } } }), "srgb");
  });
  test("alpha missing", () => {
    const { alpha: _alpha, ...bad } = good.$value;
    expectIssue(file({ c: { x: { ...good, $value: bad } } }), "exactly");
  });
  test("number as string", () => {
    expectIssue(
      file({ c: { x: { $type: "number", $value: "12px" } } }),
      "finite number"
    );
  });
  test("NaN number", () => {
    // JSON.stringify turns NaN into null.
    expectIssue(
      file({ c: { x: { $type: "number", $value: Number.NaN } } }),
      "finite number"
    );
  });
  test("fontFamily with comma", () => {
    expectIssue(
      file({ c: { x: { $type: "fontFamily", $value: "A, B" } } }),
      "single family"
    );
  });
  test("array fontFamily", () => {
    expectIssue(
      file({ c: { x: { $type: "fontFamily", $value: ["A"] } } }),
      "non-empty string"
    );
  });
  test("$description on a token", () => {
    expectIssue(
      file({ c: { x: { ...good, $description: "d" } } }),
      '"$description"'
    );
  });
  test("root $extensions", () => {
    expectIssue(file({ $extensions: {}, c: { x: good } }), "root key");
  });
  test("unknown extension namespace", () => {
    expectIssue(
      file({ c: { x: { ...good, $extensions: { "cz.e-infra.theme": {} } } } }),
      "unsupported extension"
    );
  });
  test("com.figma.type on a color", () => {
    expectIssue(
      file({
        c: { x: { ...good, $extensions: { "com.figma.type": "boolean" } } },
      }),
      "only on number"
    );
  });
  test("allowed extensions pass", () => {
    expect(
      messages(
        file({
          c: {
            x: {
              ...good,
              $extensions: {
                "com.figma.scopes": ["ALL_SCOPES"],
                "com.figma.hiddenFromPublishing": true,
              },
            },
          },
        })
      )
    ).toEqual([]);
  });
  test("path missing in one mode", () => {
    expectIssue(
      {
        "a.tokens.json": JSON.stringify({ c: { x: good, y: good } }),
        "b.tokens.json": JSON.stringify({ c: { x: good } }),
      },
      "missing, present in"
    );
  });
  test("type differs between modes", () => {
    expectIssue(
      {
        "a.tokens.json": JSON.stringify({ c: { x: good } }),
        "b.tokens.json": JSON.stringify({
          c: { x: { $type: "number", $value: 1 } },
        }),
      },
      "type differs"
    );
  });
  test("invalid JSON", () => {
    expectIssue({ "a.tokens.json": "{" }, "invalid JSON");
  });
  test("wrong file suffix", () => {
    expectIssue(
      { "a.json": JSON.stringify({ c: { x: good } }) },
      ".tokens.json"
    );
  });
  test("assert throws listing all issues", () => {
    expect(() =>
      assertValidFigmaTokenFiles({
        "a.json": JSON.stringify({ A: good, "b/c": good }),
      })
    ).toThrow(/a\.json[\s\S]*invalid key/);
  });
});
