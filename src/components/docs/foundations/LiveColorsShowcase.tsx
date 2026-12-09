"use client";

import {
  H3,
  Lead,
  P,
  Small,
} from "../../../../lib/components/foundations/typography";
import { ThemeSelector } from "../../../components/ThemeSelector";
import { CodeBlock } from "../CodeBlock";
import { docsTypography } from "../docs-typography";
import {
  Bullets,
  InlineCode,
  RAMP_STEPS,
  RampSwatch,
  Section,
  TokenCard,
  rampFamilies,
  tokenGroups,
  useThemeVersion,
} from "./color-docs";

// ─── Code snippets (verbatim from the original colors documentation) ──────────

const SURFACE_SNIPPET = `<main className="bg-background text-text min-h-screen p-6">
  <section className="bg-surface border border-border rounded-xl p-4">
    Base content on surface

    <div className="mt-4 bg-surface-raised border border-border rounded-lg p-3 shadow-sm">
      Elevated content (popover/modal style)
    </div>
  </section>
</main>`;

const USAGE_SNIPPET = `import '@/lib_public/setup.css'

// Use CSS variables as tailwind classes
<div className="bg-primary text-primary-foreground">
  Primary color background with foreground text
</div>

<div className="bg-primary-100 text-primary-900">
  Subtle tinted background using the primary ramp
</div>

<div className="bg-surface-raised border border-border">
  Elevated panel
</div>`;

// ─── Surface hierarchy (demo + prose + snippet, all on live tokens) ───────────

function SurfaceStory() {
  return (
    <Section
      title="Surface hierarchy"
      description="The neutral surface system uses three layers to communicate elevation and visual priority:"
    >
      <Bullets>
        <li>
          <InlineCode>background</InlineCode>: Page canvas and app shell
          backdrop.
        </li>
        <li>
          <InlineCode>surface</InlineCode>: Standard containers such as cards,
          sidebars, and inputs.
        </li>
        <li>
          <InlineCode>surface-raised</InlineCode>: Floating or elevated UI such
          as dropdowns, popovers, and modals.
        </li>
      </Bullets>
      <P className={docsTypography.body}>
        Use this progression consistently so overlays feel intentionally lifted
        above base content.
      </P>

      <div className="rounded-2xl border border-border bg-background p-6">
        <div className="rounded-2xl bg-surface p-5">
          <P className="text-lg font-medium leading-tight text-text">surface</P>
          <P className="text-sm leading-tight text-text-muted">
            Card / Sidebar / Input
          </P>
          <div className="mt-4 w-fit rounded-xl bg-surface-raised p-4 shadow-sm">
            <P className="text-base font-medium leading-tight text-text">
              surface-raised
            </P>
            <P className="text-sm leading-tight text-text-muted">
              Popover / Modal
            </P>
          </div>
        </div>
      </div>

      <CodeBlock code={SURFACE_SNIPPET} language="tsx" className="my-6" />
    </Section>
  );
}

// ─── Root ────────────────────────────────────────────────────────────────────

export default function LiveColorsShowcase() {
  const version = useThemeVersion();

  return (
    <div className="space-y-12 py-4">
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className={docsTypography.h1}>Colors</h1>
        </div>
        <Lead>
          The design system uses a cohesive, token-based palette with dedicated
          light and dark mode values. Core tokens and full shade ramps are
          defined in <InlineCode>setup.css</InlineCode> and exposed as Tailwind
          utility colors.
        </Lead>
        <P className={docsTypography.body}>
          Every swatch below is painted with a live design token and reflects
          the currently active theme. Switch the theme and watch the palette
          update in place.
        </P>
        <div className="flex items-center gap-2">
          <ThemeSelector />
        </div>
      </header>

      <SurfaceStory />

      {tokenGroups.map((group) => (
        <Section
          key={group.label}
          title={group.label}
          description={group.description}
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {group.tokens.map((token) => (
              <TokenCard key={token.cssVar} token={token} version={version} />
            ))}
          </div>
        </Section>
      ))}

      <Section
        title="Shade ramps"
        description="In addition to core tokens (for example primary, success, warning), the system provides 50-950 ramps such as --color-primary-50 … --color-primary-950."
      >
        <P className={docsTypography.body}>
          Use ramps when you need nuanced states:
        </P>
        <Bullets>
          <li>Lower steps (50-200): Subtle backgrounds and soft tints.</li>
          <li>
            Mid steps (300-600): Interactive fills, hovers, and active states.
          </li>
          <li>
            Higher steps (700-950): Strong contrast accents, text on light
            tints, and emphasis.
          </li>
        </Bullets>
        <P className={`${docsTypography.caption} mb-2`}>
          Click any step to copy its live hex.
        </P>
        <div className="space-y-4">
          {rampFamilies.map((family) => (
            <div
              key={family.tokenPrefix}
              className="space-y-3 rounded-2xl border border-border bg-surface p-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <H3 className="text-base text-text">{family.name}</H3>
                  <code className={docsTypography.tokenCode}>
                    {family.tokenPrefix}-[50–950]
                  </code>
                </div>
                <Small className={docsTypography.caption}>
                  {family.description}
                </Small>
              </div>
              <div className="grid grid-cols-6 gap-2 sm:grid-cols-11">
                {RAMP_STEPS.map((step) => (
                  <RampSwatch
                    key={step}
                    cssVar={family.tokenPrefix}
                    step={step}
                    version={version}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Usage">
        <CodeBlock code={USAGE_SNIPPET} language="tsx" className="my-6" />
      </Section>
    </div>
  );
}
