import { Slot } from "@radix-ui/react-slot";
import { forwardRef } from "react";
import { cn } from "../../lib/utils";

type HeadingProps = React.HTMLAttributes<HTMLHeadingElement> & {
  asChild?: boolean;
};

// asChild decouples the semantic level from the visual size; the default
// element stays the matching h1-h6.
// H1 - Main Heading
export const H1 = forwardRef<HTMLHeadingElement, HeadingProps>(function H1(
  { className, asChild = false, ...props },
  ref
) {
  const Comp = asChild ? Slot : "h1";
  return (
    <Comp
      ref={ref}
      className={cn("text-4xl font-bold tracking-tight", className)}
      {...props}
    />
  );
});

// H2 - Section Heading
export const H2 = forwardRef<HTMLHeadingElement, HeadingProps>(function H2(
  { className, asChild = false, ...props },
  ref
) {
  const Comp = asChild ? Slot : "h2";
  return (
    <Comp
      ref={ref}
      className={cn("text-3xl font-semibold", className)}
      {...props}
    />
  );
});

// H3 - Sub-heading
export function H3({ className, asChild = false, ...props }: HeadingProps) {
  const Comp = asChild ? Slot : "h3";
  return (
    <Comp className={cn("text-2xl font-semibold", className)} {...props} />
  );
}

// H4 - Sub-section
export function H4({ className, asChild = false, ...props }: HeadingProps) {
  const Comp = asChild ? Slot : "h4";
  return <Comp className={cn("text-xl font-semibold", className)} {...props} />;
}

// H5 - Minor heading
export function H5({ className, asChild = false, ...props }: HeadingProps) {
  const Comp = asChild ? Slot : "h5";
  return <Comp className={cn("text-lg font-semibold", className)} {...props} />;
}

// H6 - Smallest heading
export function H6({ className, asChild = false, ...props }: HeadingProps) {
  const Comp = asChild ? Slot : "h6";
  return (
    <Comp className={cn("text-base font-semibold", className)} {...props} />
  );
}

// P - Body Text
export function P({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("text-base leading-7", className)} {...props} />;
}

// Lead - Larger body text for introductions
export function Lead({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-lg text-text-muted leading-8", className)}
      {...props}
    />
  );
}

// Strong - Bold Paragraph
export function Strong({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-base font-semibold leading-7", className)}
      {...props}
    />
  );
}

// Small - Small Text
export function Small({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm text-text-muted leading-6", className)}
      {...props}
    />
  );
}

// Muted - Extra Small / Caption
export function Muted({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-xs text-text-muted leading-5", className)}
      {...props}
    />
  );
}

// Code - Inline Code
export function Code({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <code
      className={cn(
        "text-sm font-mono bg-surface px-2 py-1 rounded",
        className
      )}
      {...props}
    />
  );
}

// Link - Standard Link
export function Link({
  className,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={cn("text-link underline hover:no-underline", className)}
      {...props}
    />
  );
}

// Blockquote
export function Blockquote({
  className,
  ...props
}: React.HTMLAttributes<HTMLQuoteElement>) {
  return (
    <blockquote
      className={cn("border-l-4 border-primary pl-4 italic", className)}
      {...props}
    />
  );
}

// List
export function List({
  className,
  ...props
}: React.HTMLAttributes<HTMLUListElement>) {
  return (
    <ul
      className={cn("list-disc list-inside space-y-2", className)}
      {...props}
    />
  );
}

// Ordered List
export function OrderedList({
  className,
  ...props
}: React.HTMLAttributes<HTMLOListElement>) {
  return (
    <ol
      className={cn("list-decimal list-inside space-y-2", className)}
      {...props}
    />
  );
}
