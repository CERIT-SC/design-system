import * as TabsPrimitive from "@radix-ui/react-tabs";

import { cn } from "../../lib/utils";

function Tabs({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  );
}

function TabsList({
  className,
  variant = "underline",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> & {
  variant?: "underline" | "segmented";
}) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(
        "group/tabs-list text-text inline-flex items-center",
        variant === "underline" &&
          "border-border w-full justify-start gap-1 border-b",
        variant === "segmented" &&
          "bg-surface h-9 w-fit justify-center rounded-lg p-[3px]",
        className
      )}
      {...props}
    />
  );
}

const tabsTriggerBase =
  "inline-flex items-center justify-center gap-1.5 text-sm font-medium whitespace-nowrap focus-visible:ring-border-focus focus-visible:outline-border-focus focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";

// The bar is a pseudo-element so the active tab does not change width or shift its neighbours.
const tabsTriggerUnderline =
  "group-data-[variant=underline]/tabs-list:text-text-muted group-data-[variant=underline]/tabs-list:hover:text-text group-data-[variant=underline]/tabs-list:data-[state=active]:text-text group-data-[variant=underline]/tabs-list:relative group-data-[variant=underline]/tabs-list:-mb-px group-data-[variant=underline]/tabs-list:h-10 group-data-[variant=underline]/tabs-list:rounded-t-md group-data-[variant=underline]/tabs-list:px-3 group-data-[variant=underline]/tabs-list:transition-colors group-data-[variant=underline]/tabs-list:after:absolute group-data-[variant=underline]/tabs-list:after:inset-x-0 group-data-[variant=underline]/tabs-list:after:bottom-0 group-data-[variant=underline]/tabs-list:after:h-0.5 group-data-[variant=underline]/tabs-list:after:rounded-full group-data-[variant=underline]/tabs-list:hover:after:bg-border group-data-[variant=underline]/tabs-list:data-[state=active]:after:bg-link";

const tabsTriggerSegmented =
  "group-data-[variant=segmented]/tabs-list:text-text group-data-[variant=segmented]/tabs-list:h-[calc(100%-1px)] group-data-[variant=segmented]/tabs-list:flex-1 group-data-[variant=segmented]/tabs-list:rounded-md group-data-[variant=segmented]/tabs-list:border group-data-[variant=segmented]/tabs-list:border-transparent group-data-[variant=segmented]/tabs-list:px-2 group-data-[variant=segmented]/tabs-list:py-1 group-data-[variant=segmented]/tabs-list:transition-[color,box-shadow] group-data-[variant=segmented]/tabs-list:data-[state=active]:bg-background group-data-[variant=segmented]/tabs-list:data-[state=active]:shadow-sm dark:group-data-[variant=segmented]/tabs-list:data-[state=active]:border-border dark:group-data-[variant=segmented]/tabs-list:data-[state=active]:bg-surface/30";

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        tabsTriggerBase,
        tabsTriggerUnderline,
        tabsTriggerSegmented,
        className
      )}
      {...props}
    />
  );
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 outline-none", className)}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
