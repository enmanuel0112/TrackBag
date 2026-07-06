import * as React from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "green" | "yellow" | "red" | "blue" | "slate" | "orange";

const variants: Record<BadgeVariant, string> = {
  default: "border-slate-200 bg-slate-50 text-slate-700",
  green: "border-green-200 bg-green-50 text-green-700",
  yellow: "border-amber-200 bg-amber-50 text-amber-700",
  red: "border-red-200 bg-red-50 text-red-700",
  blue: "border-blue-200 bg-blue-50 text-blue-700",
  slate: "border-slate-200 bg-slate-100 text-slate-700",
  orange: "border-orange-200 bg-orange-50 text-orange-700",
};

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: BadgeVariant }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
