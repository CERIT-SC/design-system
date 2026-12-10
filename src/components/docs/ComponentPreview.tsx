"use client";

import { Eye } from "lucide-react";
import { cn } from "../../../lib/lib/utils";

interface ComponentPreviewProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  /** Header text; defaults to "Preview". */
  label?: string;
}

export function ComponentPreview({
  children,
  className,
  label = "Preview",
  ...props
}: ComponentPreviewProps) {
  return (
    <div
      {...props}
      data-pagefind-ignore
      className={cn(
        "my-6 rounded-xl border border-border overflow-hidden",
        className
      )}
    >
      <div className="flex items-center rounded-none justify-between px-4 py-2.5 bg-surface border-b border-border">
        <div className="flex items-center rounded-none gap-1.5 text-text">
          <Eye className="size-3.5" />
          <span className="text-xs font-medium">{label}</span>
        </div>
      </div>

      <div
        className="min-h-50 p-8 flex items-center justify-center bg-background rounded-b-xl"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--color-border) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        <div className="w-full max-w-3xl">{children}</div>
      </div>
    </div>
  );
}

export default ComponentPreview;
