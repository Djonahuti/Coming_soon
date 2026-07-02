import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "glass" | "outline";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors",
        {
          default: "bg-ats-red/20 text-ats-red-light border border-ats-red/30",
          glass: "liquid-glass text-white/80 border border-white/10",
          outline: "border border-white/20 text-white/70",
        }[variant],
        className,
      )}
      {...props}
    />
  );
}

export { Badge };
