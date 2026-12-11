"use client";

import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { CheckIcon } from "lucide-react";

import { cn } from "../../lib/utils";

function Checkbox({
  className,
  readOnly,
  onClick,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root> & {
  /** Blocks changes but keeps the control focusable and its value submitted. */
  readOnly?: boolean;
}) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      aria-readonly={readOnly ? true : undefined}
      data-readonly={readOnly ? "true" : undefined}
      onClick={(event) => {
        onClick?.(event);
        // Radix skips its own toggle when the default is prevented.
        if (readOnly) event.preventDefault();
      }}
      className={cn(
        "peer border-control bg-surface-raised data-[state=checked]:bg-control data-[state=checked]:text-control-foreground data-[state=checked]:border-control focus-visible:border-border-focus focus-visible:ring-border-focus aria-invalid:ring-error/20 dark:aria-invalid:ring-error/40 aria-invalid:border-error-600 dark:aria-invalid:border-error size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[readonly=true]:border-border data-[readonly=true]:bg-surface data-[readonly=true]:cursor-default",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none"
      >
        <CheckIcon className="size-3.5" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
