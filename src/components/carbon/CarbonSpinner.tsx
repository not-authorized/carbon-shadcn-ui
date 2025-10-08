import * as React from "react";
import { cn } from "../ui/utils";

export interface CarbonSpinnerProps {
  size?: "sm" | "md" | "lg" | "xl";
  label?: string;
  className?: string;
}

export const CarbonSpinner: React.FC<CarbonSpinnerProps> = ({
  size = "md",
  label,
  className,
}) => {
  const sizeClasses = {
    sm: "w-4 h-4 border-2",
    md: "w-8 h-8 border-2",
    lg: "w-12 h-12 border-[3px]",
    xl: "w-16 h-16 border-4",
  };

  return (
    <div className={cn("flex flex-col items-center gap-[var(--spacing-03)]", className)}>
      <div
        className={cn(
          "animate-spin rounded-full border-interactive-01 border-t-transparent",
          sizeClasses[size]
        )}
        role="status"
        aria-label={label || "Loading"}
      />
      {label && <span className="text-text-02 text-sm">{label}</span>}
    </div>
  );
};
