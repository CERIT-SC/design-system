// ─────────────────────────────────────────────────────────────────────────────
// MDXComponents — auto-generated component registry for MDX docs pages.
//
// HOW IT WORKS
// ──────────────────────────────────────────────────────────────────────────────
// 1. Every capitalized named export from `lib/components` (the library barrel)
//    is discovered at build time and registered as an MDX component.
//    → Add a new component to `lib/components/index.ts` and it will
//      automatically be usable inside any `.mdx` file. No changes here needed.
//
// 2. A "*Preview" placeholder stub is auto-generated for every discovered
//    component (e.g. ButtonPreview, CardPreview). Replace a stub with a real
//    interactive preview by wrapping JSX inside a <ComponentPreview> block
//    directly in the MDX file.
//
// 3. HTML element overrides (h1, p, table, …) provide consistent typography
//    and layout styling across all doc pages.
// ─────────────────────────────────────────────────────────────────────────────

import type { MDXComponents } from "mdx/types";
import Link from "next/link";

import { cn } from "../../../lib/lib/utils";
import { CodeBlock } from "./CodeBlock";
import { ComponentPreview } from "./ComponentPreview";
import { docsTypography } from "./docs-typography";

// ─── Component registry ───────────────────────────────────────────────────────
// A plain JS object (not a module namespace Proxy) — safe to iterate with
// Object.keys/entries in all bundlers including Turbopack.
// To add a new component: update src/lib/component-registry.ts only.
import { componentRegistry } from "../../lib/component-registry";

// ─── Foundation preview components ───────────────────────────────────────────
// next-mdx-remote does NOT process ES import statements written inside .mdx
// files. Every component used in MDX must be registered here instead.
import ThemeColorsPreview from "./foundations/ThemeColorsPreview";

// ─── Interactive preview components ──────────────────────────────────────────
// MDX is compiled in a Server Component, so event handlers cannot be written
// inline in .mdx. Previews that need callbacks live in a "use client" wrapper
// here and are used as a single self-contained tag inside <ComponentPreview>.
// Icons used inside MDX previews must be registered here too.
import {
  ChevronDown as ChevronDownIcon,
  CircleCheck,
  CircleX,
} from "lucide-react";

import ButtonLoadingPreview from "./previews/ButtonLoadingPreview";
import ChatPreview from "./previews/ChatPreview";
import CookiesBannerPreview from "./previews/CookiesBannerPreview";
import FeedbackFormPreview from "./previews/FeedbackFormPreview";
import MessageActionsPreview from "./previews/MessageActionsPreview";
import MessageInputPreview from "./previews/MessageInputPreview";
import MessageScrollerPreview from "./previews/MessageScrollerPreview";
import Image from "next/image";
import { Children } from "react";

const libraryComponents = componentRegistry as MDXComponents;

// Default exported components for MDX usage
export { CodeBlock, ComponentPreview };

export const mdxComponents: MDXComponents = {
  // ── Headings ──────────────────────────────────────────────────────────────
  h1: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1 className={cn(docsTypography.h1, className)} {...props} />
  ),
  h2: ({
    className,
    children,
    ...props
  }: React.HTMLAttributes<HTMLHeadingElement>) => {
    const guidance =
      children === "When to use"
        ? "do"
        : children === "When not to use"
          ? "dont"
          : null;
    if (!guidance) {
      return (
        <h2 className={cn(docsTypography.h2, className)} {...props}>
          {children}
        </h2>
      );
    }
    const Icon = guidance === "do" ? CircleCheck : CircleX;
    return (
      <h2
        className={cn(docsTypography.h2, "flex items-center gap-2", className)}
        {...props}
      >
        <Icon
          aria-hidden="true"
          className={cn(
            "size-6 shrink-0",
            guidance === "do"
              ? "text-success-800 dark:text-success-300"
              : "text-error-700 dark:text-error-300"
          )}
        />
        {children}
      </h2>
    );
  },
  h3: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className={cn(docsTypography.h3, className)} {...props} />
  ),
  h4: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h4 className={cn(docsTypography.h4, className)} {...props} />
  ),
  h5: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h5 className={cn(docsTypography.h5, className)} {...props} />
  ),
  h6: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h6 className={cn(docsTypography.h6, className)} {...props} />
  ),

  // ── Text & inline ──────────────────────────────────────────────────────────
  p: ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className={cn(docsTypography.bodySpaced, className)} {...props} />
  ),
  a: ({
    className,
    href,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
    const classes = cn(docsTypography.link, className);
    // Internal app paths go through next/link for client-side navigation;
    // external URLs, mailto:, and same-page #hash links stay plain anchors.
    if (href?.startsWith("/") && !href.startsWith("//")) {
      return <Link href={href} className={classes} {...props} />;
    }
    return <a href={href} className={classes} {...props} />;
  },
  code: ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => (
    <code className={cn(docsTypography.inlineCode, className)} {...props} />
  ),
  pre: ({ children }: React.HTMLAttributes<HTMLPreElement>) => {
    // MDX compiles ```lang\n...\n``` into <pre><code className="language-lang">…</code></pre>.
    // Extract the language and text so we can hand off to our styled CodeBlock.
    const codeEl = Children.only(children) as React.ReactElement<{
      className?: string;
      children?: React.ReactNode;
    }>;
    const language = codeEl.props.className?.replace("language-", "") ?? "tsx";
    const code =
      typeof codeEl.props.children === "string"
        ? codeEl.props.children.trimEnd()
        : "";
    return <CodeBlock code={code} language={language} className="my-6" />;
  },

  // ── Block ──────────────────────────────────────────────────────────────────
  blockquote: ({
    className,
    ...props
  }: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className={cn(
        "mt-6 border-l-2 border-border pl-6 italic text-text",
        className
      )}
      {...props}
    />
  ),
  ul: ({ className, ...props }: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className={cn("my-6 ml-6 list-disc text-text", className)} {...props} />
  ),
  ol: ({ className, ...props }: React.HTMLAttributes<HTMLOListElement>) => (
    <ol
      className={cn("my-6 ml-6 list-decimal text-text", className)}
      {...props}
    />
  ),
  li: ({ className, ...props }: React.HTMLAttributes<HTMLLIElement>) => (
    <li className={cn("mt-2 text-text", className)} {...props} />
  ),
  hr: ({ className, ...props }: React.HTMLAttributes<HTMLHRElement>) => (
    <hr className={cn("my-8 border-border", className)} {...props} />
  ),

  // ── Table ──────────────────────────────────────────────────────────────────
  table: ({ className, ...props }: React.HTMLAttributes<HTMLTableElement>) => (
    <div className="my-6 w-full overflow-y-auto">
      <table
        className={cn("w-full text-sm leading-relaxed text-text", className)}
        {...props}
      />
    </div>
  ),
  thead: ({
    className,
    ...props
  }: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <thead
      className={cn(
        "border-b border-border bg-surface text-link [&>tr]:border-b",
        className
      )}
      {...props}
    />
  ),
  tbody: ({
    className,
    ...props
  }: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <tbody className={cn("[&>tr:last-child]:border-0", className)} {...props} />
  ),
  tfoot: ({
    className,
    ...props
  }: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <tfoot
      className={cn(
        "border-t bg-surface font-medium [&>tr]:border-t",
        className
      )}
      {...props}
    />
  ),
  tr: ({ className, ...props }: React.HTMLAttributes<HTMLTableRowElement>) => (
    <tr
      className={cn(
        "border-b border-border transition-colors hover:bg-surface/60 data-[state=selected]:bg-surface",
        className
      )}
      {...props}
    />
  ),
  th: ({ className, ...props }: React.HTMLAttributes<HTMLTableCellElement>) => (
    <th
      className={cn(
        "h-12 px-4 text-left align-middle font-medium text-link [&:has([role=checkbox])]:pr-0",
        className
      )}
      {...props}
    />
  ),
  td: ({ className, ...props }: React.HTMLAttributes<HTMLTableCellElement>) => (
    <td
      className={cn(
        "p-4 align-middle text-text [&:has([role=checkbox])]:pr-0",
        className
      )}
      {...props}
    />
  ),

  // ── Media ──────────────────────────────────────────────────────────────────
  img: ({
    className,
    alt,
    ...props
  }: React.ImgHTMLAttributes<HTMLImageElement>) => (
    // @ts-expect-error next/image doesn't support all img props, but we want to allow them in MDX
    <Image
      className={cn("rounded-md border border-border", className)}
      alt={alt ?? ""}
      {...props}
      width={200}
      height={200}
    />
  ),
  ComponentPreview,
  CodeBlock,
  ThemeColorsPreview,
  ...libraryComponents,
  ChevronDownIcon,
  ChatPreview,
  ButtonLoadingPreview,
  CookiesBannerPreview,
  FeedbackFormPreview,
  MessageActionsPreview,
  MessageInputPreview,
  MessageScrollerPreview,
};

export default mdxComponents;
