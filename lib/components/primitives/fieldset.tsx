"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";

import { cn } from "../../lib/utils";

interface FieldsetContextValue {
  descriptionId: string;
  errorId: string;
  setHasDescription: (present: boolean) => void;
  setHasError: (present: boolean) => void;
}

const FieldsetContext = React.createContext<FieldsetContextValue | null>(null);

function useFieldsetContext(part: string) {
  const context = React.useContext(FieldsetContext);
  if (!context) {
    throw new Error(`${part} must be used within <Fieldset>`);
  }
  return context;
}

/** Report this part's presence to the enclosing Fieldset while mounted, so
 * aria-describedby only references ids that exist. */
function useRegisterInFieldset(
  register: (present: boolean) => void,
  present: boolean
) {
  React.useEffect(() => {
    if (!present) return;
    register(true);
    return () => {
      register(false);
    };
  }, [register, present]);
}

function Fieldset({
  className,
  "aria-describedby": ariaDescribedBy,
  ...props
}: React.ComponentProps<"fieldset">) {
  const baseId = React.useId();
  const [hasDescription, setHasDescription] = React.useState(false);
  const [hasError, setHasError] = React.useState(false);
  const descriptionId = `${baseId}-fieldset-description`;
  const errorId = `${baseId}-fieldset-error`;

  const value = React.useMemo(
    () => ({ descriptionId, errorId, setHasDescription, setHasError }),
    [descriptionId, errorId]
  );

  const describedBy =
    [ariaDescribedBy, hasDescription && descriptionId, hasError && errorId]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <FieldsetContext.Provider value={value}>
      <fieldset
        data-slot="fieldset"
        aria-describedby={describedBy}
        className={cn(
          "grid min-w-0 gap-3 border-0 p-0 disabled:opacity-50",
          className
        )}
        {...props}
      />
    </FieldsetContext.Provider>
  );
}

/** Renders a native legend. With `asChild`, the single child (for example a
 * heading) is placed inside the legend so the question is announced once. */
function FieldsetLegend({
  className,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"legend"> & { asChild?: boolean }) {
  const Inner = asChild ? Slot : React.Fragment;

  return (
    <legend
      data-slot="fieldset-legend"
      className={cn("text-sm leading-snug font-medium", className)}
      {...props}
    >
      <Inner>{children}</Inner>
    </legend>
  );
}

function FieldsetDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  const { descriptionId, setHasDescription } = useFieldsetContext(
    "FieldsetDescription"
  );
  useRegisterInFieldset(setHasDescription, true);

  return (
    <p
      data-slot="fieldset-description"
      id={descriptionId}
      className={cn("text-text text-sm", className)}
      {...props}
    />
  );
}

function FieldsetError({
  className,
  children,
  ...props
}: React.ComponentProps<"p">) {
  const { errorId, setHasError } = useFieldsetContext("FieldsetError");
  useRegisterInFieldset(setHasError, Boolean(children));

  if (!children) {
    return null;
  }

  return (
    <p
      data-slot="fieldset-error"
      id={errorId}
      className={cn("text-error-700 dark:text-error-300 text-sm", className)}
      {...props}
    >
      {children}
    </p>
  );
}

export { Fieldset, FieldsetLegend, FieldsetDescription, FieldsetError };
