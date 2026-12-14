import { readFileSync, writeFileSync } from "node:fs";

import { EINFRA_SEEDS } from "../lib/lib/theme-generator/brands";
import { toColorScalesCss } from "../lib/lib/theme-generator/to-css";

const OUT = new URL("../lib_public/color-scales.css", import.meta.url);
const css = toColorScalesCss(EINFRA_SEEDS);

if (process.argv.includes("--check")) {
  let current = "";
  try {
    current = readFileSync(OUT, "utf8");
  } catch {
    // A missing file counts as drift.
  }
  if (current !== css) {
    console.error(
      "lib_public/color-scales.css is out of date: run `bun run generate:color-scales`."
    );
    process.exit(1);
  }
} else {
  writeFileSync(OUT, css);
  console.log("Wrote lib_public/color-scales.css");
}
