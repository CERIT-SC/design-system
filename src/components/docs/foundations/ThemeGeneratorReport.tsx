"use client";

import { CircleCheck, CircleX } from "lucide-react";
import { Card, CardContent, Separator } from "../../../../lib/components/index";
import { cn } from "../../../../lib/lib/utils";
import {
  GENERATED_ROLES,
  LEGACY_MAP,
  RAMP_STEPS,
  SCALE_STEPS,
  type Appearance,
  type ContrastCheck,
  type ContrastReport,
  type RampName,
  type RampToken,
  type ScaleToken,
  type SemanticToken,
  type TokenMap,
} from "../../../../lib/lib/theme-generator/index";
import { useCopyToClipboard } from "../../../hooks/use-copy-to-clipboard";

// Column groups name what each token is for, so a designer can find the right token by purpose.
const TOKEN_GROUPS: { label: string; tokens: SemanticToken[] }[] = [
  {
    label: "Surfaces",
    tokens: ["--background", "--surface", "--surface-raised"],
  },
  {
    label: "Borders",
    tokens: ["--border", "--border-control", "--border-focus"],
  },
  { label: "Brand fills", tokens: ["--primary", "--secondary", "--tertiary"] },
  {
    label: "Text",
    tokens: ["--text-muted", "--text", "--text-heading", "--link"],
  },
];

const RAMPS: { name: RampName; label: string }[] = [
  { name: "primary", label: "Primary" },
  { name: "secondary", label: "Secondary" },
  { name: "tertiary", label: "Tertiary" },
  { name: "base", label: "Base" },
];

function Swatch({
  token,
  hex,
  usedBy = [],
  outline,
}: {
  token: string;
  hex: string;
  usedBy?: string[];
  outline?: string;
}) {
  const { copied, copy } = useCopyToClipboard(1200);
  const used = usedBy.length > 0 ? `, used by ${usedBy.join(", ")}` : "";
  return (
    <button
      type="button"
      onClick={() => {
        copy(hex);
      }}
      aria-label={`Copy ${token} (${hex})${used}`}
      title={`${token} · ${hex}${used} (click to copy)`}
      className={cn(
        "relative flex h-10 w-full cursor-pointer items-center justify-center rounded-md border border-border/50 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-border-focus",
        outline && cn("outline-2 outline-solid", outline)
      )}
      style={{ backgroundColor: hex }}
    >
      <span aria-live="polite" className="sr-only">
        {copied ? `Copied ${hex}` : ""}
      </span>
    </button>
  );
}

/** The semantic tokens of one mode, grouped by role. */
function ThemeGeneratorTokens({ tokens }: { tokens: TokenMap }) {
  return (
    <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
      {TOKEN_GROUPS.map((group) => (
        <div
          key={group.label}
          role="group"
          aria-label={group.label}
          className="space-y-3"
        >
          <p className="border-b border-border pb-1.5 text-sm font-semibold text-text-heading">
            {group.label}
          </p>
          <div className="flex gap-2">
            {group.tokens.map((token) => (
              <div key={token} className="min-w-0 flex-1 space-y-1.5">
                <Swatch token={token} hex={tokens[token]} />
                <code
                  className="block text-center font-mono text-xs leading-snug text-text"
                  title={token}
                >
                  {token.slice(2)}
                </code>
                <span className="block text-center font-mono text-xs text-text-muted">
                  {tokens[token]}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** The 50-950 ramps; identical in light and dark. */
function ThemeGeneratorRamps({ tokens }: { tokens: TokenMap }) {
  return (
    <div className="overflow-x-auto pb-2">
      <div className="grid min-w-160 grid-cols-[6.5rem_repeat(11,minmax(0,1fr))] items-center gap-1">
        <span />
        {RAMP_STEPS.map((step) => (
          <span
            key={step}
            className="text-center text-sm font-medium text-text-muted"
          >
            {step}
          </span>
        ))}
        {RAMPS.map((ramp) => (
          <div
            key={ramp.name}
            role="group"
            aria-label={`${ramp.label} ramp`}
            className="contents"
          >
            <span className="text-base font-semibold text-text-heading">
              {ramp.label}
            </span>
            {RAMP_STEPS.map((step) => {
              const token = `--color-${ramp.name}-${String(step)}` as RampToken;
              return <Swatch key={step} token={token} hex={tokens[token]} />;
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

/** The 16-step Designsystemet scales of one mode, one row per generated color. */
const OTHER_GROUP = "Foregrounds and controls";

// One vivid outline color per token group, fixed so it never blends into the theme being edited.
const GROUP_OUTLINE: Record<string, string> = {
  "Brand fills": "outline-fuchsia-500",
  Text: "outline-sky-500",
  Borders: "outline-amber-500",
  Surfaces: "outline-emerald-500",
  [OTHER_GROUP]: "outline-violet-400",
};

// A step read by several groups shows the first group in this order; the tooltip lists every token.
const GROUP_PRIORITY = [
  "Brand fills",
  "Text",
  "Borders",
  "Surfaces",
  OTHER_GROUP,
];

function groupOf(token: SemanticToken): string {
  return (
    TOKEN_GROUPS.find((group) => group.tokens.includes(token))?.label ??
    OTHER_GROUP
  );
}

// Which scale steps the theme tokens read by default, so the grid can show where --primary etc. come from.
function usedSteps(mode: Appearance): Map<ScaleToken, SemanticToken[]> {
  const used = new Map<ScaleToken, SemanticToken[]>();
  for (const [token, refs] of Object.entries(LEGACY_MAP) as [
    SemanticToken,
    (typeof LEGACY_MAP)[SemanticToken],
  ][]) {
    const { role, step } = refs[mode];
    const key: ScaleToken = `--${role}-${step}`;
    used.set(key, [...(used.get(key) ?? []), token]);
  }
  return used;
}

function outlineFor(tokens: SemanticToken[] | undefined): string | undefined {
  if (!tokens) return undefined;
  const groups = new Set(tokens.map(groupOf));
  const group = GROUP_PRIORITY.find((label) => groups.has(label));
  return group ? GROUP_OUTLINE[group] : undefined;
}

function ThemeGeneratorScales({
  tokens,
  mode,
}: {
  tokens: TokenMap;
  mode: Appearance;
}) {
  const used = usedSteps(mode);
  // -m-1 p-1 leaves room for the outlines without shifting the grid out of line with the ramps.
  return (
    <div className="-m-1 overflow-x-auto p-1 pb-3">
      <div className="grid min-w-240 grid-cols-[6.5rem_repeat(16,minmax(0,1fr))] items-center gap-1.5">
        <span />
        {SCALE_STEPS.map((step, i) => (
          <span
            key={step}
            title={step}
            className="text-center text-sm font-medium text-text-muted"
          >
            {i + 1}
          </span>
        ))}
        {GENERATED_ROLES.map((role) => (
          <div
            key={role}
            role="group"
            aria-label={`${role} scale`}
            className="contents"
          >
            <span className="text-base font-semibold capitalize text-text-heading">
              {role}
            </span>
            {SCALE_STEPS.map((step) => {
              const token: ScaleToken = `--${role}-${step}`;
              return (
                <Swatch
                  key={step}
                  token={token}
                  hex={tokens[token]}
                  usedBy={used.get(token)}
                  outline={outlineFor(used.get(token))}
                />
              );
            })}
          </div>
        ))}
      </div>
      <div className="mt-4 space-y-2 text-sm text-text-muted">
        <p>
          Default colors: the steps the theme tokens use. Hover a swatch to see
          which token.
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {GROUP_PRIORITY.map((group) => (
            <li key={group} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={cn(
                  "inline-block size-3.5 rounded-sm border border-border/50 outline-2 outline-solid",
                  GROUP_OUTLINE[group]
                )}
              />
              {group}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function PassIcon({ pass }: { pass: boolean }) {
  // Same icons and colors as the "When to use" / "When not to use" docs headings.
  const Icon = pass ? CircleCheck : CircleX;
  return (
    <Icon
      aria-hidden="true"
      className={cn(
        "size-5 shrink-0",
        pass
          ? "text-success-800 dark:text-success-300"
          : "text-error-700 dark:text-error-300"
      )}
    />
  );
}

function ContrastCard({ check }: { check: ContrastCheck }) {
  const isText = check.required === 4.5;
  const verdict = check.pass ? "Passes" : "Fails";

  return (
    <li>
      <Card className="h-full gap-3 overflow-hidden pt-0 pb-4">
        <div
          className="flex h-16 items-center justify-center rounded-t-md border-b border-border"
          style={{ backgroundColor: check.backgroundValue }}
        >
          {isText ? (
            <span
              aria-hidden="true"
              className="text-2xl font-semibold"
              style={{ color: check.foregroundValue }}
            >
              Aa
            </span>
          ) : (
            <span
              aria-hidden="true"
              className="h-6 w-14 rounded-md border-2"
              style={{ borderColor: check.foregroundValue }}
            />
          )}
        </div>
        <CardContent className="space-y-3 px-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-base font-semibold tabular-nums text-text-heading">
              {check.ratio.toFixed(2)}:1
            </span>
            <span className="flex items-center gap-1.5 text-sm text-text">
              <PassIcon pass={check.pass} />
              <span className="sr-only">{verdict}</span>
              <span aria-hidden="true">
                {check.adjusted ? "Adjusted" : verdict}
              </span>
            </span>
          </div>
          <Separator />
          <p className="min-w-0 space-y-0.5 text-xs text-text-muted">
            <code className="block truncate font-mono text-text">
              {check.foreground}
            </code>
            <span className="block truncate">
              on <code className="font-mono">{check.background}</code>
            </span>
          </p>
        </CardContent>
      </Card>
    </li>
  );
}

const CHECK_GROUPS = [
  { required: 4.5, title: "Text", needs: "4.5:1" },
  { required: 3, title: "Borders and controls", needs: "3:1" },
] as const;

/** Contrast checks for one mode, one card per pair. */
function ThemeGeneratorContrast({
  report,
  mode,
}: {
  report: ContrastReport;
  mode: Appearance;
}) {
  const checks = report.checks.filter((c) => c.mode === mode);
  const passed = checks.filter((c) => c.pass).length;
  const adjusted = checks.filter((c) => c.pass && c.adjusted).length;
  const allPass = passed === checks.length;

  return (
    <div className="space-y-8">
      <p role="status" className="flex items-center gap-2 text-text">
        <PassIcon pass={allPass} />
        <span>
          {String(passed)} of {String(checks.length)} pairs pass in {mode} mode
          {adjusted > 0 && `, ${String(adjusted)} after adjustment`}.
        </span>
      </p>

      {CHECK_GROUPS.map((group) => {
        const groupChecks = checks.filter((c) => c.required === group.required);
        if (groupChecks.length === 0) return null;
        return (
          <div key={group.title} className="space-y-4">
            <h3 className="text-lg font-semibold text-text-heading">
              {group.title}{" "}
              <span className="text-base font-normal text-text-muted">
                needs {group.needs}
              </span>
            </h3>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {groupChecks.map((check) => (
                <ContrastCard
                  key={`${check.foreground}-${check.background}`}
                  check={check}
                />
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

export {
  ThemeGeneratorContrast,
  ThemeGeneratorRamps,
  ThemeGeneratorScales,
  ThemeGeneratorTokens,
};
