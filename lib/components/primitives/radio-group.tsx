"use client";

import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { CircleIcon } from "lucide-react";

import { cn } from "../../lib/utils";

const ReadOnlyContext = React.createContext(false);

function RadioGroup({
  className,
  readOnly = false,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root> & {
  /** Blocks changes but keeps the items focusable and the value submitted. */
  readOnly?: boolean;
}) {
  return (
    <ReadOnlyContext.Provider value={readOnly}>
      <RadioGroupPrimitive.Root
        data-slot="radio-group"
        aria-readonly={readOnly ? true : undefined}
        data-readonly={readOnly ? "true" : undefined}
        className={cn("group grid gap-3", className)}
        {...props}
      />
    </ReadOnlyContext.Provider>
  );
}

function RadioGroupItem({
  className,
  onClick,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  const readOnly = React.useContext(ReadOnlyContext);
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      onClick={(event) => {
        onClick?.(event);
        // Radix skips its own check when the default is prevented.
        if (readOnly) event.preventDefault();
      }}
      className={cn(
        "border-border-control text-control focus-visible:border-border-focus focus-visible:ring-border-focus aria-invalid:ring-error/20 dark:aria-invalid:ring-error/40 aria-invalid:border-error-600 dark:aria-invalid:border-error dark:bg-surface aspect-square size-4 shrink-0 rounded-full border shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 group-data-[readonly=true]:border-border",
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="relative flex items-center justify-center"
      >
        <CircleIcon className="fill-control absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
}

export { RadioGroup, RadioGroupItem };
