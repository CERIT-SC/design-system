import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import {
  generateTheme,
  toDesignTokenFiles,
  toFigmaFoundationsFiles,
  toFigmaThemeFiles,
} from "../lib/lib/theme-generator/index.ts";
import type { ThemeSeeds } from "../lib/lib/theme-generator/index.ts";

const USAGE = `Usage: bun scripts/generate-theme.ts --name <name> --primary <hex> [options]

Options:
  --name <name>        Theme name, used in [data-theme="<name>"] (required)
  --primary <hex>      Primary brand color (required)
  --secondary <hex>    Secondary color
  --tertiary <hex>     Tertiary color
  --gray <hex>         Neutral scale seed (--gray kept for compatibility)
  --bg-light <hex>     Pin --background in light mode (default: neutral scale)
  --bg-dark <hex>      Pin --background in dark mode (default: neutral scale)
  --out <path>         Write CSS to a file instead of stdout
  --json               Print { tokens, report } as JSON instead of CSS
  --tokens-dir <dir>   Also write Figma / W3C design tokens (DTCG) JSON,
                       <name>.light.tokens.json and <name>.dark.tokens.json
  --figma-dir <dir>    Also write Figma variables import files,
                       <name>.figma.light.tokens.json, <name>.figma.dark.tokens.json
                       and e-infra.figma.foundations.tokens.json
  --help               Show this help

Exit codes: 0 ok, 1 contrast checks failed, 2 bad arguments,
3 Figma export validation failed.`;

function fail(message: string): never {
  console.error(`${message}\n\n${USAGE}`);
  process.exit(2);
}

let values;
try {
  ({ values } = parseArgs({
    options: {
      name: { type: "string" },
      primary: { type: "string" },
      secondary: { type: "string" },
      tertiary: { type: "string" },
      gray: { type: "string" },
      "bg-light": { type: "string" },
      "bg-dark": { type: "string" },
      out: { type: "string" },
      json: { type: "boolean", default: false },
      "tokens-dir": { type: "string" },
      "figma-dir": { type: "string" },
      help: { type: "boolean", default: false },
    },
    strict: true,
  }));
} catch (error) {
  fail(error instanceof Error ? error.message : String(error));
}

if (values.help) {
  console.log(USAGE);
  process.exit(0);
}
if (!values.name || !values.primary) fail("--name and --primary are required.");

const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;
for (const key of ["primary", "secondary", "tertiary", "gray", "bg-light", "bg-dark"] as const) {
  const v = values[key];
  if (v !== undefined && !HEX.test(v)) fail(`--${key} must be a hex color, got "${v}".`);
}

const seeds: ThemeSeeds = {
  name: values.name,
  primary: values.primary,
  secondary: values.secondary,
  tertiary: values.tertiary,
  gray: values.gray,
  background:
    values["bg-light"] || values["bg-dark"] ? { light: values["bg-light"], dark: values["bg-dark"] } : undefined,
};

let theme;
try {
  theme = generateTheme(seeds);
} catch (error) {
  fail(error instanceof Error ? error.message : String(error));
}

const output = values.json ? `${JSON.stringify({ tokens: theme.tokens, report: theme.report }, null, 2)}\n` : theme.css;
if (values.out) {
  writeFileSync(values.out, output);
  console.error(`Wrote ${values.out}`);
} else {
  process.stdout.write(output);
}

const tokensDir = values["tokens-dir"];
if (tokensDir) {
  mkdirSync(tokensDir, { recursive: true });
  for (const [file, json] of Object.entries(toDesignTokenFiles(theme.name, theme.tokens))) {
    writeFileSync(join(tokensDir, file), json);
    console.error(`Wrote ${join(tokensDir, file)}`);
  }
}

const figmaDir = values["figma-dir"];
if (figmaDir) {
  let figmaFiles;
  try {
    figmaFiles = {
      ...toFigmaThemeFiles(theme.name, theme.tokens),
      ...toFigmaFoundationsFiles(),
    };
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exit(3);
  }
  mkdirSync(figmaDir, { recursive: true });
  for (const [file, json] of Object.entries(figmaFiles)) {
    writeFileSync(join(figmaDir, file), json);
    console.error(`Wrote ${join(figmaDir, file)}`);
  }
}

const failing = theme.report.checks.filter((c) => !c.pass);
console.error(
  `Contrast: ${theme.report.checks.length - failing.length}/${theme.report.checks.length} checks pass, ` +
    `${theme.report.checks.filter((c) => c.adjusted).length} adjusted.`,
);
for (const c of failing) {
  console.error(
    `  FAIL ${c.mode} ${c.foreground} on ${c.background}: ${c.ratio}:1 (needs ${c.required}:1)`,
  );
}
process.exit(theme.report.allPass ? 0 : 1);
