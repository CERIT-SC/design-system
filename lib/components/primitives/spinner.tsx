import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";

import { cn } from "../../lib/utils";

const spinnerVariants = cva(
  "animate-spin motion-reduce:[animation-duration:6s] shrink-0",
  {
    variants: {
      size: {
        sm: "size-4",
        default: "size-6",
        lg: "size-10",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

type SpinnerProps = Omit<React.ComponentProps<typeof Loader2>, "size"> &
  VariantProps<typeof spinnerVariants> & {
    /** Accessible name. Without it the spinner is hidden from assistive tech. */
    label?: string;
  };

function Spinner({
  className,
  size = "default",
  label,
  ...props
}: SpinnerProps) {
  const a11yProps = label
    ? ({ role: "img", "aria-label": label } as const)
    : ({ "aria-hidden": true } as const);

  return (
    <Loader2
      data-slot="spinner"
      data-size={size}
      className={cn(spinnerVariants({ size }), className)}
      {...a11yProps}
      {...props}
    />
  );
}

export { Spinner, spinnerVariants };
export type { SpinnerProps };
