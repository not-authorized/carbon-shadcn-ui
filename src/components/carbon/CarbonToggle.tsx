import * as React from "react";
import { Toggle } from "../ui/toggle";
import { cn } from "../ui/utils";

export interface CarbonToggleProps
  extends Omit<React.ComponentProps<typeof Toggle>, "variant" | "size"> {
  variant?: "default" | "outline";
  size?: "sm" | "md" | "lg";
}

export const CarbonToggle: React.FC<CarbonToggleProps> = ({
  variant = "default",
  size = "md",
  className,
  ...props
}) => {
  const sizeClasses = {
    sm: "h-8 px-[var(--spacing-03)]",
    md: "h-10 px-[var(--spacing-04)]",
    lg: "h-12 px-[var(--spacing-05)]",
  };

  return (
    <Toggle
      className={cn(
        "bg-transparent border border-ui-04 text-text-01",
        "hover:bg-hover-ui",
        "data-[state=on]:bg-interactive-01 data-[state=on]:text-text-04 data-[state=on]:border-interactive-01",
        "data-[state=on]:hover:bg-hover-primary",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        "transition-colors",
        sizeClasses[size],
        variant === "outline" && "bg-transparent",
        className
      )}
      {...props}
    />
  );
};
