/**
 * Rule checker for the DTCG subset Figma's variable import accepts. Rules are
 * from plans/figma-export/format-research.md; the exporter runs it on every
 * file it returns so an invalid file can never reach a download.
 */

interface FigmaTokenIssue {
  file: string;
  path: string;
  message: string;
}

const KEY_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const HEX_PATTERN = /^#[0-9a-f]{6}$/;
const ALLOWED_TYPES = ["color", "number", "fontFamily", "string"];
const ALLOWED_TOKEN_KEYS = ["$type", "$value", "$extensions"];
const ALLOWED_EXTENSIONS = [
  "com.figma.scopes",
  "com.figma.hiddenFromPublishing",
  "com.figma.type",
];
const MAX_MODES = 10;

type Json = Record<string, unknown>;

function isObject(value: unknown): value is Json {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isUnit(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isFinite(value) &&
    value >= 0 &&
    value <= 1
  );
}

function checkColor(value: unknown): string | null {
  if (!isObject(value)) return "color $value must be an object";
  const keys = Object.keys(value).sort().join(",");
  if (keys !== "alpha,colorSpace,components,hex") {
    return "color $value must have exactly colorSpace, components, alpha, hex";
  }
  if (value.colorSpace !== "srgb") return 'colorSpace must be "srgb"';
  const { components, alpha, hex } = value;
  if (
    !Array.isArray(components) ||
    components.length !== 3 ||
    !components.every(isUnit)
  ) {
    return "components must be 3 numbers in [0, 1]";
  }
  if (!isUnit(alpha)) return "alpha must be a number in [0, 1]";
  if (typeof hex !== "string" || !HEX_PATTERN.test(hex)) {
    return "hex must match #rrggbb (lowercase)";
  }
  const fromComponents = components
    .map((c) =>
      Math.round(c * 255)
        .toString(16)
        .padStart(2, "0")
    )
    .join("");
  if (`#${fromComponents}` !== hex) return "components do not match hex";
  return null;
}

function checkExtensions(value: unknown, type: unknown): string | null {
  if (!isObject(value)) return "$extensions must be an object";
  for (const [key, ext] of Object.entries(value)) {
    if (!ALLOWED_EXTENSIONS.includes(key)) {
      return `unsupported extension "${key}"`;
    }
    if (
      key === "com.figma.scopes" &&
      !(Array.isArray(ext) && ext.every((s) => typeof s === "string"))
    ) {
      return "com.figma.scopes must be a string array";
    }
    if (key === "com.figma.hiddenFromPublishing" && typeof ext !== "boolean") {
      return "com.figma.hiddenFromPublishing must be a boolean";
    }
    if (key === "com.figma.type" && (ext !== "boolean" || type !== "number")) {
      return 'com.figma.type must be "boolean" and only on number tokens';
    }
  }
  return null;
}

function checkToken(node: Json): string | null {
  for (const key of Object.keys(node)) {
    if (!ALLOWED_TOKEN_KEYS.includes(key)) {
      return key.startsWith("$")
        ? `unsupported token key "${key}"`
        : "a token cannot contain child groups";
    }
  }
  const type = node.$type;
  if (typeof type !== "string") return "missing $type";
  if (!ALLOWED_TYPES.includes(type)) return `unsupported $type "${type}"`;
  const value = node.$value;
  if (type === "color") {
    const colorIssue = checkColor(value);
    if (colorIssue) return colorIssue;
  } else if (type === "number") {
    if (typeof value !== "number" || !Number.isFinite(value)) {
      return "number $value must be a finite number";
    }
  } else if (typeof value !== "string" || value === "") {
    return `${type} $value must be a non-empty string`;
  } else if (type === "fontFamily" && value.includes(",")) {
    return "fontFamily must be a single family name";
  }
  if ("$extensions" in node) return checkExtensions(node.$extensions, type);
  return null;
}

/** Walks one file; returns issues and fills `tokens` with path -> $type. */
function walk(
  file: string,
  node: Json,
  segments: string[],
  tokens: Map<string, string>,
  issues: FigmaTokenIssue[]
): void {
  const path = segments.join("/");
  if ("$value" in node) {
    const issue = checkToken(node);
    if (issue) issues.push({ file, path, message: issue });
    else if (tokens.has(path)) {
      issues.push({ file, path, message: "duplicate token path" });
    } else tokens.set(path, node.$type as string);
    return;
  }
  const keys = Object.keys(node);
  const dollar = keys.find((key) => key.startsWith("$"));
  if (dollar) {
    issues.push({
      file,
      path,
      message: `group cannot have "${dollar}" (no group-level metadata)`,
    });
  }
  if (keys.length === 0) {
    issues.push({ file, path, message: "empty group" });
  }
  for (const key of keys) {
    if (key.startsWith("$")) continue;
    const childPath = [...segments, key].join("/");
    if (!KEY_PATTERN.test(key)) {
      issues.push({
        file,
        path: childPath,
        message: `invalid key "${key}": use lowercase letters, digits and single dashes`,
      });
      continue;
    }
    const child = node[key];
    if (!isObject(child)) {
      issues.push({ file, path: childPath, message: "expected an object" });
      continue;
    }
    walk(file, child, [...segments, key], tokens, issues);
  }
}

/** All files of ONE collection (one file per mode). Pure; never throws. */
function validateFigmaTokenFiles(
  files: Record<string, string>
): FigmaTokenIssue[] {
  const issues: FigmaTokenIssue[] = [];
  const names = Object.keys(files);
  if (names.length === 0) {
    return [{ file: "", path: "", message: "no files" }];
  }
  if (names.length > MAX_MODES) {
    issues.push({
      file: "",
      path: "",
      message: `at most ${String(MAX_MODES)} files (modes) per collection`,
    });
  }

  const perFile = new Map<string, Map<string, string>>();
  for (const file of names) {
    if (!file.endsWith(".tokens.json")) {
      issues.push({
        file,
        path: "",
        message: "file name must end in .tokens.json",
      });
    }
    let root: unknown;
    try {
      root = JSON.parse(files[file]);
    } catch {
      issues.push({ file, path: "", message: "invalid JSON" });
      continue;
    }
    if (!isObject(root)) {
      issues.push({ file, path: "", message: "root must be an object" });
      continue;
    }
    for (const key of Object.keys(root)) {
      if (key.startsWith("$")) {
        issues.push({
          file,
          path: key,
          message: `root key "${key}" is not allowed`,
        });
      }
    }
    const tokens = new Map<string, string>();
    for (const [key, child] of Object.entries(root)) {
      if (key.startsWith("$")) continue;
      if (!KEY_PATTERN.test(key)) {
        issues.push({
          file,
          path: key,
          message: `invalid key "${key}": use lowercase letters, digits and single dashes`,
        });
        continue;
      }
      if (!isObject(child)) {
        issues.push({ file, path: key, message: "expected an object" });
        continue;
      }
      walk(file, child, [key], tokens, issues);
    }
    perFile.set(file, tokens);
  }

  const entries = [...perFile.entries()];
  if (entries.length > 1) {
    const [firstFile, first] = entries[0];
    for (const [file, tokens] of perFile) {
      if (file === firstFile) continue;
      for (const [path, type] of first) {
        if (!tokens.has(path)) {
          issues.push({
            file,
            path,
            message: `missing, present in ${firstFile}`,
          });
        } else if (tokens.get(path) !== type) {
          issues.push({
            file,
            path,
            message: `type differs from ${firstFile} (${type} vs ${tokens.get(path) ?? "none"})`,
          });
        }
      }
      for (const path of tokens.keys()) {
        if (!first.has(path)) {
          issues.push({ file, path, message: `missing in ${firstFile}` });
        }
      }
    }
  }
  return issues;
}

/** Throws Error whose message lists every issue as "<file> <path>: <message>". */
function assertValidFigmaTokenFiles(files: Record<string, string>): void {
  const issues = validateFigmaTokenFiles(files);
  if (issues.length > 0) {
    throw new Error(
      `Invalid Figma token files:\n${issues
        .map((i) => `${i.file} ${i.path}: ${i.message}`)
        .join("\n")}`
    );
  }
}

export { assertValidFigmaTokenFiles, validateFigmaTokenFiles };
export type { FigmaTokenIssue };
