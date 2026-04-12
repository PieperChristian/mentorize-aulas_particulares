import * as React from "react";
import { cn } from "@/lib/utils";

export const Checkbox = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      type="checkbox"
      ref={ref}
      className={cn(
        "peer h-4 w-4 shrink-0 rounded-sm border border-slate-300 focus:outline-none focus:ring-2 focus:ring-mentorize-blue focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 text-mentorize-blue",
        className
      )}
      {...props}
    />
  )
);
Checkbox.displayName = "Checkbox";
