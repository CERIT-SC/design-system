"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  Check,
  Copy,
  Download,
  FileJson,
  Moon,
  Palette,
  RotateCcw,
  Sun,
  X,
} from "lucide-react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogClose,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  H3,
  Input,
  Label,
  Lead,
  Link,
  OrderedList,
  P,
  Small,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  ToggleGroup,
  ToggleGroupItem,
} from "../../../../lib/components/index";
import { cn } from "../../../../lib/lib/utils";
import {
  generateTheme,
  toDesignTokenFiles,
  toFigmaFoundationsFiles,
  toFigmaThemeFiles,
  type Appearance,
  type GeneratedTheme,
  type ThemeSeeds,
} from "../../../../lib/lib/theme-generator/index";
import { useCopyToClipboard } from "../../../hooks/use-copy-to-clipboard";
import { CodeBlock } from "../CodeBlock";
import { docsTypography } from "../docs-typography";
import { InlineCode, Section } from "./color-docs";
import {
  PREVIEW_THEME,
  PreviewThemeStyle,
  ThemeGeneratorPreview,
} from "./ThemeGeneratorPreview";
import {
  ThemeGeneratorContrast,
  ThemeGeneratorRamps,
  ThemeGeneratorScales,
  ThemeGeneratorTokens,
} from "./ThemeGeneratorReport";

// ─── Form model ───────────────────────────────────────────────────────────────

interface FormState {
  name: string;
  primary: string;
  secondary: string;
  tertiary: string;
  gray: string;
  bgLight: string;
  bgDark: string;
}

type ColorKey = Exclude<keyof FormState, "name">;
type FieldKey = keyof FormState;

interface ColorFieldSpec {
  key: ColorKey;
  label: string;
  required?: boolean;
  /** Shown in the native picker while the text field is empty. */
  pickerFallback: string;
  cliFlag: string;
}

const BRAND_FIELDS: ColorFieldSpec[] = [
  {
    key: "primary",
    label: "Primary",
    required: true,
    pickerFallback: "#2f2557",
    cliFlag: "--primary",
  },
  {
    key: "secondary",
    label: "Secondary",
    pickerFallback: "#d9d6e6",
    cliFlag: "--secondary",
  },
  {
    key: "tertiary",
    label: "Tertiary",
    pickerFallback: "#d3eef3",
    cliFlag: "--tertiary",
  },
];

const NEUTRAL_FIELDS: ColorFieldSpec[] = [
  {
    key: "gray",
    label: "Gray",
    pickerFallback: "#6e6a82",
    cliFlag: "--gray",
  },
  {
    key: "bgLight",
    label: "Light background",
    pickerFallback: "#f4f5f9",
    cliFlag: "--bg-light",
  },
  {
    key: "bgDark",
    label: "Dark background",
    pickerFallback: "#0f0e14",
    cliFlag: "--bg-dark",
  },
];

const ALL_COLOR_FIELDS = [...BRAND_FIELDS, ...NEUTRAL_FIELDS];

// Neutral blue accent on a cool gray, so the first view is not tied to the e-INFRA purple.
const NEUTRAL_FORM: FormState = {
  name: "mybrand",
  primary: "#3d63dd",
  secondary: "",
  tertiary: "",
  gray: "#8b8d98",
  bgLight: "#ffffff",
  bgDark: "#111111",
};

const INITIAL_FORM = NEUTRAL_FORM;

const PRESETS: { label: string; form: FormState }[] = [
  { label: "Neutral", form: { ...NEUTRAL_FORM, name: "neutral" } },
  {
    label: "e-INFRA CZ",
    form: {
      ...INITIAL_FORM,
      name: "einfra-copy",
      primary: "#2f2557",
      secondary: "#d9d6e6",
      tertiary: "#d3eef3",
    },
  },
  // Seeds copied from lib_public/eosc_setup.css and elter_setup.css; gray is each theme's --text-muted.
  {
    label: "EOSC",
    form: {
      name: "eosc-copy",
      primary: "#2a7180",
      secondary: "#c5e5eb",
      tertiary: "#ac2d68",
      gray: "#3a5860",
      bgLight: "#f1f6f6",
      bgDark: "#091013",
    },
  },
  {
    label: "eLTER",
    form: {
      name: "elter-copy",
      primary: "#ed9632",
      secondary: "#badffd",
      tertiary: "#0879c0",
      gray: "#1a3e5d",
      bgLight: "#f0f0f5",
      bgDark: "#0a2033",
    },
  },
  {
    label: "Neutral gray",
    form: {
      ...INITIAL_FORM,
      name: "neutral-gray",
      primary: "#3f3f46",
      secondary: "#e4e4e7",
      tertiary: "#f4f4f5",
      gray: "#71717a",
    },
  },
];

const NAME_PATTERN = /^[a-z][a-z0-9-]*$/;

// Theme-independent, so built once at module load.
const FOUNDATIONS_FILES = toFigmaFoundationsFiles();
const HEX_PATTERN = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;
const FALLBACK_NAME = PREVIEW_THEME;
const DEBOUNCE_MS = 200;

/** "0D7" / "#0d7" / "#0D7377" → "#0d7377". Assumes HEX_PATTERN already passed. */
function normalizeHex(value: string): string {
  const raw = value.trim().replace(/^#/, "").toLowerCase();
  const full =
    raw.length === 3
      ? raw
          .split("")
          .map((c) => c + c)
          .join("")
      : raw;
  return `#${full}`;
}

function validateField(key: FieldKey, value: string): string | null {
  const v = value.trim();
  if (key === "name") {
    if (!v) return "Enter a theme name, for example mybrand.";
    if (!NAME_PATTERN.test(v)) {
      return "Theme name must start with a lowercase letter and use only lowercase letters, digits and dashes.";
    }
    return null;
  }
  const spec = ALL_COLOR_FIELDS.find((f) => f.key === key);
  const label = spec?.label ?? key;
  if (!v) {
    return spec?.required
      ? `Enter a ${label.toLowerCase()} color as a hex value, for example #0d7377.`
      : null;
  }
  if (!HEX_PATTERN.test(v)) {
    return `${label} color must be a hex value such as #0d7377 or #0d7.`;
  }
  return null;
}

function validateForm(form: FormState): Partial<Record<FieldKey, string>> {
  const errors: Partial<Record<FieldKey, string>> = {};
  for (const key of Object.keys(form) as FieldKey[]) {
    const error = validateField(key, form[key]);
    if (error) errors[key] = error;
  }
  return errors;
}

function optionalHex(value: string): string | undefined {
  return value.trim() ? normalizeHex(value) : undefined;
}

function toSeeds(form: FormState): ThemeSeeds {
  const bgLight = optionalHex(form.bgLight);
  const bgDark = optionalHex(form.bgDark);
  return {
    // The preview does not depend on the name, so keep it live while the name is invalid.
    name: NAME_PATTERN.test(form.name.trim())
      ? form.name.trim()
      : FALLBACK_NAME,
    primary: normalizeHex(form.primary),
    secondary: optionalHex(form.secondary),
    tertiary: optionalHex(form.tertiary),
    gray: optionalHex(form.gray),
    background:
      bgLight || bgDark ? { light: bgLight, dark: bgDark } : undefined,
  };
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

interface GenerationState {
  theme: GeneratedTheme | null;
  error: string | null;
}

function runGenerator(
  form: FormState,
  previous: GeneratedTheme | null
): GenerationState {
  try {
    return { theme: generateTheme(toSeeds(form)), error: null };
  } catch (error) {
    // Keep the last good theme on screen; the page must never crash on bad input.
    return { theme: previous, error: errorMessage(error) };
  }
}

function useDebounced<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounced(value);
    }, delay);
    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);
  return debounced;
}

function shellQuote(value: string): string {
  // "#" starts a comment in POSIX shells, so hex values must be quoted.
  return `"${value}"`;
}

function buildCliCommand(form: FormState, name: string): string {
  const parts = [`bun run generate:theme -- --name ${name}`];
  for (const field of ALL_COLOR_FIELDS) {
    const value = form[field.key].trim();
    if (value && HEX_PATTERN.test(value)) {
      parts.push(`${field.cliFlag} ${shellQuote(normalizeHex(value))}`);
    }
  }
  parts.push(`--out ${name}.css`);
  return parts.join(" \\\n  ");
}

function downloadFile(content: string, fileName: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function FileButton({
  fileName,
  json,
  label,
  variant = "outline",
}: {
  fileName: string;
  json: string;
  label: string;
  variant?: "default" | "outline";
}) {
  return (
    <Button
      type="button"
      size="sm"
      variant={variant}
      title={fileName}
      onClick={() => {
        downloadFile(json, fileName, "application/json");
      }}
    >
      <Download aria-hidden="true" className="size-4" />
      {label}
    </Button>
  );
}

function FigmaExportDialog({
  figmaFiles,
  dtcgFiles,
}: {
  figmaFiles: Record<string, string> | null;
  dtcgFiles: Record<string, string> | null;
}) {
  const themeFiles = figmaFiles ? Object.entries(figmaFiles) : [];
  const [foundationsName, foundationsJson] =
    Object.entries(FOUNDATIONS_FILES)[0];
  const modeLabel = (fileName: string) =>
    fileName.includes(".dark.") ? "Dark" : "Light";

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="outline"
          disabled={!figmaFiles && !dtcgFiles}
        >
          <FileJson aria-hidden="true" className="size-4" />
          Figma tokens
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Import the theme into Figma</DialogTitle>
          <DialogDescription>
            The files become Figma variables, with one collection that has a
            Light and a Dark mode. Importing variables needs a Figma
            Professional plan or higher.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <P className="font-medium">1. Download the files</P>
          <div className="flex flex-wrap gap-2">
            {themeFiles.map(([fileName, json]) => (
              <FileButton
                key={fileName}
                fileName={fileName}
                json={json}
                label={`${modeLabel(fileName)} mode`}
                variant="default"
              />
            ))}
            <FileButton
              fileName={foundationsName}
              json={foundationsJson}
              label="Foundations"
            />
          </div>
          <Small className="text-text-muted block">
            Foundations holds spacing, radius and fonts. It is the same for
            every theme, so you only need it once.
          </Small>
        </div>

        <div className="space-y-3">
          <P className="font-medium">2. Import them in Figma</P>
          <Tabs defaultValue="new">
            <TabsList>
              <TabsTrigger value="new">New file</TabsTrigger>
              <TabsTrigger value="update">Update a master file</TabsTrigger>
            </TabsList>
            <TabsContent value="new" className="pt-3">
              <OrderedList className="text-sm">
                <li>
                  Open the file, click an empty spot on the canvas and open
                  Local variables in the right sidebar.
                </li>
                <li>
                  Drop the light and the dark file onto the Variables panel
                  together. Figma creates one collection with both modes.
                </li>
                <li>
                  Drop the foundations file to add it as a second collection.
                </li>
              </OrderedList>
            </TabsContent>
            <TabsContent value="update" className="pt-3">
              <OrderedList className="text-sm">
                <li>Duplicate the master file and open the copy.</li>
                <li>
                  Open the Variables panel, right-click the Light mode and
                  choose Import mode, then pick the light file.
                </li>
                <li>Repeat for the Dark mode with the dark file.</li>
              </OrderedList>
              <Small className="text-text-muted mt-3 block">
                Variables are matched by name and type, such as{" "}
                <InlineCode>color/primary</InlineCode> and{" "}
                <InlineCode>ramp/primary/600</InlineCode>.
              </Small>
            </TabsContent>
          </Tabs>
        </div>

        {dtcgFiles && (
          <div className="space-y-3 border-t pt-4">
            <P className="font-medium">
              Using Tokens Studio or another plugin?
            </P>
            <Small className="text-text-muted block">
              These generic design tokens (DTCG) files suit plugins such as
              TokensBrücke.
            </Small>
            <div className="flex flex-wrap gap-2">
              {Object.entries(dtcgFiles).map(([fileName, json]) => (
                <FileButton
                  key={fileName}
                  fileName={fileName}
                  json={json}
                  label={`${modeLabel(fileName)} DTCG`}
                />
              ))}
            </div>
          </div>
        )}

        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Close
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Fields ───────────────────────────────────────────────────────────────────

function FieldError({ id, message }: { id: string; message: string | null }) {
  if (!message) return null;
  return (
    <p id={id} className="text-sm text-error-700 dark:text-error-300">
      {message}
    </p>
  );
}

interface ColorFieldProps {
  spec: ColorFieldSpec;
  /** Overrides spec.label, e.g. "Background" for the mode-bound background field. */
  label?: string;
  value: string;
  error: string | null;
  onChange: (value: string) => void;
  onBlur: () => void;
}

function ColorField({
  spec,
  label = spec.label,
  value,
  error,
  onChange,
  onBlur,
}: ColorFieldProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = `${id}-hex`;
  const errorId = `${id}-error`;
  const trimmed = value.trim();
  const pickerValue =
    trimmed && HEX_PATTERN.test(trimmed)
      ? normalizeHex(trimmed)
      : spec.pickerFallback;

  return (
    <div className="min-w-0 space-y-2">
      <Label htmlFor={inputId}>{label}</Label>
      <div className="flex items-center gap-2">
        <input
          type="color"
          aria-label={`Pick ${label.toLowerCase()} color`}
          value={pickerValue}
          onChange={(event) => {
            onChange(event.target.value);
          }}
          className={cn(
            "h-9 w-11 shrink-0 cursor-pointer rounded-md border border-border-control bg-surface p-1",
            "outline-none focus-visible:border-border-focus focus-visible:ring-[3px] focus-visible:ring-border-focus",
            !trimmed && "opacity-60"
          )}
        />
        <div className="relative min-w-0 flex-1">
          <Input
            ref={inputRef}
            id={inputId}
            value={value}
            spellCheck={false}
            autoComplete="off"
            placeholder={spec.required ? "#0d7377" : "Auto"}
            aria-describedby={error ? errorId : undefined}
            aria-invalid={error ? true : undefined}
            aria-required={spec.required ? true : undefined}
            onChange={(event) => {
              onChange(event.target.value);
            }}
            onBlur={onBlur}
            className={cn("font-mono", !spec.required && "pr-9")}
          />
          {!spec.required && trimmed && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={`Clear ${label.toLowerCase()} color`}
              className="absolute top-1/2 right-1 size-7 -translate-y-1/2"
              onClick={() => {
                onChange("");
                // The button unmounts once the field is empty; keep focus in the field.
                inputRef.current?.focus();
              }}
            >
              <X aria-hidden="true" className="size-4" />
            </Button>
          )}
        </div>
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

const MODE_OPTIONS: { value: Appearance; label: string; Icon: typeof Sun }[] = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
];

export default function ThemeGenerator() {
  const nameId = useId();
  const [mode, setMode] = useState<Appearance>("light");
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>(
    {}
  );
  const [generation, setGeneration] = useState<GenerationState>(() =>
    runGenerator(INITIAL_FORM, null)
  );
  const { copied, copy } = useCopyToClipboard(2000);

  const debouncedForm = useDebounced(form, DEBOUNCE_MS);
  const errors = useMemo(() => validateForm(form), [form]);
  const debouncedErrors = useMemo(
    () => validateForm(debouncedForm),
    [debouncedForm]
  );
  const colorsValid = ALL_COLOR_FIELDS.every((f) => !debouncedErrors[f.key]);

  useEffect(() => {
    if (!colorsValid) return;
    // Deferred so generation never runs inside the render that changed the input.
    const frame = requestAnimationFrame(() => {
      setGeneration((prev) => runGenerator(debouncedForm, prev.theme));
    });
    return () => {
      cancelAnimationFrame(frame);
    };
  }, [debouncedForm, colorsValid]);

  const setField = (key: FieldKey, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };
  const markTouched = (key: FieldKey) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
  };
  const visibleError = (key: FieldKey): string | null =>
    touched[key] ? (errors[key] ?? null) : null;

  const loadForm = (next: FormState) => {
    setForm(next);
    setTouched({});
  };

  const name = form.name.trim();
  const nameValid = NAME_PATTERN.test(name);
  const exportName = nameValid ? name : "mybrand";
  const { theme, error: engineError } = generation;
  const exportCss =
    theme && nameValid && theme.name === name ? theme.css : null;
  const figmaFiles = useMemo(() => {
    if (!(theme && nameValid && theme.name === name)) return null;
    try {
      return toFigmaThemeFiles(name, theme.tokens);
    } catch {
      return null;
    }
  }, [theme, nameValid, name]);
  const dtcgFiles = useMemo(
    () =>
      theme && nameValid && theme.name === name
        ? toDesignTokenFiles(name, theme.tokens)
        : null,
    [theme, nameValid, name]
  );
  const cliCommand = buildCliCommand(form, exportName);
  const nameError = visibleError("name");

  // One Background field edits the background of the mode on screen.
  const backgroundKey: ColorKey = mode === "light" ? "bgLight" : "bgDark";
  const rowFields = [
    ...BRAND_FIELDS,
    ...NEUTRAL_FIELDS.filter(
      (f) => f.key === "gray" || f.key === backgroundKey
    ),
  ];

  return (
    <div className="space-y-12 py-4">
      {theme && <PreviewThemeStyle tokens={theme.tokens} />}

      <header className="space-y-4">
        <h1 className={docsTypography.h1}>Theme Generator</h1>
        <Lead>
          Generate a complete light and dark theme from your brand colors. The
          scales follow the Designsystemet color logic (16 steps per color with
          fixed luminance), and every text and control pair is checked against
          WCAG 2.2 AA.
        </Lead>
        <P className={docsTypography.body}>
          The result is a <InlineCode>[data-theme]</InlineCode> block that
          overrides the tokens from <InlineCode>setup.css</InlineCode>. See{" "}
          <Link href="/docs/foundations/colors">Colors</Link> for what each
          token does and <Link href="/docs/foundations/themes">Themes</Link> for
          how themes are switched.
        </P>
      </header>

      <section aria-label="Generator" className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <ToggleGroup
            type="single"
            variant="outline"
            value={mode}
            aria-label="Mode"
            onValueChange={(value) => {
              if (value === "light" || value === "dark") setMode(value);
            }}
          >
            {MODE_OPTIONS.map(({ value, label, Icon }) => (
              <ToggleGroupItem key={value} value={value} className="px-3">
                <Icon aria-hidden="true" className="size-4" />
                {label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={!exportCss}
              onClick={() => {
                if (exportCss) copy(exportCss);
              }}
            >
              {copied ? (
                <Check aria-hidden="true" className="size-4" />
              ) : (
                <Copy aria-hidden="true" className="size-4" />
              )}
              {copied ? "Copied" : "Copy CSS"}
            </Button>
            <Button
              type="button"
              disabled={!exportCss}
              onClick={() => {
                if (exportCss)
                  downloadFile(exportCss, `${name}.css`, "text/css");
              }}
            >
              <Download aria-hidden="true" className="size-4" />
              Download CSS
            </Button>
            <FigmaExportDialog figmaFiles={figmaFiles} dtcgFiles={dtcgFiles} />
            <span role="status" className="sr-only">
              {copied ? "CSS copied to clipboard" : ""}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Small className="text-sm text-text-muted">Start from</Small>
            {PRESETS.map((preset) => (
              <Button
                key={preset.label}
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  loadForm(preset.form);
                }}
              >
                {preset.label}
              </Button>
            ))}
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => {
                loadForm(INITIAL_FORM);
              }}
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              Reset
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 md:grid-cols-3">
            <div className="min-w-0 space-y-2">
              <Label htmlFor={nameId}>Theme name</Label>
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-11 shrink-0 items-center justify-center rounded-md border border-border-control bg-surface text-text-muted"
                >
                  <Palette className="size-4" />
                </span>
                <Input
                  id={nameId}
                  value={form.name}
                  spellCheck={false}
                  autoComplete="off"
                  aria-required
                  aria-invalid={nameError ? true : undefined}
                  aria-describedby={nameError ? `${nameId}-error` : undefined}
                  onChange={(event) => {
                    setField("name", event.target.value);
                  }}
                  onBlur={() => {
                    markTouched("name");
                  }}
                  className="min-w-0 flex-1 font-mono"
                />
              </div>
              <FieldError id={`${nameId}-error`} message={nameError} />
            </div>
            {rowFields.map((spec) => (
              <ColorField
                key={spec.key}
                spec={spec}
                label={spec.key === backgroundKey ? "Background" : undefined}
                value={form[spec.key]}
                error={visibleError(spec.key)}
                onChange={(value) => {
                  setField(spec.key, value);
                }}
                onBlur={() => {
                  markTouched(spec.key);
                }}
              />
            ))}
          </div>
        </div>

        {engineError && (
          <Alert variant="error">
            <AlertTitle>The theme could not be generated</AlertTitle>
            <AlertDescription>
              <p>{engineError}</p>
              <p>
                {theme
                  ? "The page shows the last theme that worked. Change the colors to try again."
                  : "Change the colors to try again."}
              </p>
            </AlertDescription>
          </Alert>
        )}
        {!colorsValid && theme && (
          <Small className={docsTypography.caption}>
            Showing the last valid theme until every color is a valid hex value.
          </Small>
        )}
        {!nameValid && (
          <Small className={docsTypography.caption}>
            Enter a valid theme name to copy or download the CSS.
          </Small>
        )}

        {theme && (
          <>
            <ThemeGeneratorTokens tokens={theme.tokens[mode]} />
            <ThemeGeneratorScales tokens={theme.tokens[mode]} mode={mode} />
            <ThemeGeneratorRamps tokens={theme.tokens.light} />
            <ThemeGeneratorPreview mode={mode} />
          </>
        )}
      </section>

      {theme ? (
        <>
          <Section
            title="Contrast"
            description="Text needs 4.5:1, borders and controls need 3:1 against the surfaces they sit on. Pairs that fall short are darkened or lightened until they pass."
          >
            <ThemeGeneratorContrast report={theme.report} mode={mode} />
          </Section>

          <Section title="Usage">
            <P className={docsTypography.body}>
              Save the generated CSS as{" "}
              <InlineCode>{exportName}.css</InlineCode>, load it after{" "}
              <InlineCode>setup.css</InlineCode>, and set{" "}
              <InlineCode>data-theme</InlineCode> on{" "}
              <InlineCode>&lt;html&gt;</InlineCode>.
            </P>
            <CodeBlock
              language="tsx"
              className="my-6"
              code={`// index.tsx (in globals.css: @import "./${exportName}.css"; after setup.css)
import '@e-infra/design-system/setup.css';
import './${exportName}.css';

<html data-theme="${exportName}">              {/* light */}
<html data-theme="${exportName}" class="dark"> {/* dark  */}`}
            />
            {exportCss && (
              <CodeBlock code={exportCss} language="css" className="my-6" />
            )}

            <H3 className={docsTypography.h3}>Figma</H3>
            <P className={docsTypography.body}>
              <strong>Figma tokens</strong> opens the download with step-by-step
              import instructions. The palette becomes Figma variables, one file
              per mode, plus a foundations file with spacing, radius and fonts.
              Generic DTCG files for plugins are there too.
            </P>

            <H3 className={docsTypography.h3}>Command line</H3>
            <P className={docsTypography.body}>
              The same generator runs as a script in this repository. It exits
              with code 1 when a contrast check fails. Add{" "}
              <InlineCode>--figma-dir</InlineCode> to also write the Figma
              variables files, or <InlineCode>--tokens-dir</InlineCode> for the
              generic DTCG files.
            </P>
            <CodeBlock language="bash" className="my-6" code={cliCommand} />
          </Section>
        </>
      ) : (
        !engineError && (
          <Small role="status" className={docsTypography.caption}>
            Generating theme.
          </Small>
        )
      )}
    </div>
  );
}
