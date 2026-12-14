import { cn } from "../../lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "border-border-control placeholder:text-text-muted focus-visible:border-border-focus focus-visible:ring-border-focus aria-invalid:ring-error/20 dark:aria-invalid:ring-error/40 aria-invalid:border-error-600 dark:aria-invalid:border-error dark:bg-surface/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 read-only:not-disabled:border-border read-only:not-disabled:bg-surface md:text-sm",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
