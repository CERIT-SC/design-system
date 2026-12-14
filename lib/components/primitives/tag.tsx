import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

// Tinted fills keep `text-text` readable in every brand and mode, like Alert.
const tagVariants = cva(
  "inline-flex w-fit shrink-0 items-center gap-1 rounded-md border px-2 py-0.5 font-medium whitespace-nowrap text-text [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        neutral: "border-border",
        info: "border-info",
        success: "border-success",
        warning: "border-warning",
        error: "border-error",
      },
      appearance: {
        subtle: "",
        outline: "bg-transparent",
      },
      size: {
        sm: "text-xs",
        default: "text-sm",
      },
    },
    compoundVariants: [
      {
        variant: "neutral",
        appearance: "subtle",
        className: "bg-surface-raised",
      },
      { variant: "info", appearance: "subtle", className: "bg-info/30" },
      { variant: "success", appearance: "subtle", className: "bg-success/30" },
      { variant: "warning", appearance: "subtle", className: "bg-warning/30" },
      { variant: "error", appearance: "subtle", className: "bg-error/30" },
    ],
    defaultVariants: {
      variant: "neutral",
      appearance: "subtle",
      size: "default",
    },
  }
);

function Tag({
  className,
  variant,
  appearance,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof tagVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span";

  return (
    <Comp
      data-slot="tag"
      className={cn(tagVariants({ variant, appearance, size }), className)}
      {...props}
    />
  );
}

export { Tag, tagVariants };
