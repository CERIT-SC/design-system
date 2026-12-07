import { cn } from "../../lib/utils";

type SkipLinkProps = Omit<React.ComponentProps<"a">, "href"> & {
  /** Fragment of the element that receives focus, for example `#main`. */
  href: string;
};

// Hidden off-screen until focused; z-[60] keeps it above the sticky Header (z-50).
function SkipLink({
  className,
  children = "Skip to main content",
  ...props
}: SkipLinkProps) {
  return (
    <a
      data-slot="skip-link"
      className={cn(
        "sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] bg-surface-raised text-link rounded-md border border-border px-4 py-2 text-sm font-medium underline outline-none focus:border-border-focus focus:ring-border-focus focus:ring-[3px]",
        className
      )}
      {...props}
    >
      {children}
    </a>
  );
}

export { SkipLink };
export type { SkipLinkProps };
