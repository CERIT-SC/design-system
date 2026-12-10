"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";

import { cn } from "../../lib/utils";

interface ErrorSummaryContextValue {
  headingId: string;
}

const ErrorSummaryContext =
  React.createContext<ErrorSummaryContextValue | null>(null);

function useErrorSummaryContext(part: string) {
  const context = React.useContext(ErrorSummaryContext);
  if (!context) {
    throw new Error(`${part} must be used within <ErrorSummary>`);
  }
  return context;
}

/** Deliberately not a live region: the whole list would be read out and the
 * links could not be acted on. Focus moves to the summary instead. */
function ErrorSummary({
  className,
  focusOnMount = true,
  ...props
}: React.ComponentProps<"div"> & {
  /** Move focus to the summary when it mounts. Default: true. */
  focusOnMount?: boolean;
}) {
  const headingId = React.useId();
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (focusOnMount) {
      ref.current?.focus();
    }
  }, [focusOnMount]);

  const value = React.useMemo(() => ({ headingId }), [headingId]);

  return (
    <ErrorSummaryContext.Provider value={value}>
      <div
        ref={ref}
        data-slot="error-summary"
        role="group"
        tabIndex={-1}
        aria-labelledby={headingId}
        className={cn(
          "bg-error/50 border-error supports-backdrop-filter:bg-error/60 dark:bg-error/40 dark:supports-backdrop-filter:bg-error/40 grid w-full gap-2 rounded-lg border px-4 py-3 text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-border-focus",
          className
        )}
        {...props}
      />
    </ErrorSummaryContext.Provider>
  );
}

function ErrorSummaryHeading({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"h2"> & { asChild?: boolean }) {
  const { headingId } = useErrorSummaryContext("ErrorSummaryHeading");
  const Comp = asChild ? Slot : "h2";

  return (
    <Comp
      data-slot="error-summary-heading"
      id={headingId}
      className={cn("font-medium tracking-tight", className)}
      {...props}
    />
  );
}

function ErrorSummaryList({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="error-summary-list"
      className={cn("list-disc space-y-1 ps-5", className)}
      {...props}
    />
  );
}

function ErrorSummaryItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li data-slot="error-summary-item" className={cn(className)} {...props} />
  );
}

function ErrorSummaryLink({
  className,
  href,
  onClick,
  ...props
}: React.ComponentProps<"a">) {
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || !href?.startsWith("#") || href.length < 2) {
      return;
    }
    // Hash navigation does not reliably move keyboard focus into the field.
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    event.preventDefault();
    target.focus();
    target.scrollIntoView({ block: "center" });
  };

  return (
    <a
      data-slot="error-summary-link"
      href={href}
      onClick={handleClick}
      className={cn(
        "rounded-xs text-inherit underline underline-offset-2 outline-none hover:no-underline focus-visible:ring-[3px] focus-visible:ring-border-focus",
        className
      )}
      {...props}
    />
  );
}

export {
  ErrorSummary,
  ErrorSummaryHeading,
  ErrorSummaryList,
  ErrorSummaryItem,
  ErrorSummaryLink,
};
