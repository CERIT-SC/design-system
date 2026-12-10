import type { Metadata } from "next";

import ThemeGenerator from "../../../../components/docs/foundations/ThemeGenerator";
import { pagefindBodyAttrs } from "../../../../lib/docs-search";

export const metadata: Metadata = {
  title: "Theme Generator | e-INFRA CZ Design System",
  description:
    "Generate a custom light and dark theme from one brand colour. Live component preview, WCAG 2.2 AA contrast report and drop-in CSS export.",
};

export default function ThemeGeneratorPage() {
  return (
    <article {...pagefindBodyAttrs("Foundations")}>
      <ThemeGenerator />
    </article>
  );
}
