import * as React from "react";
import { cn } from "../ui/utils";

export interface CarbonEmptyProps {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  action?: React.ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const CarbonEmpty: React.FC<CarbonEmptyProps> = ({
  icon,
  title = "No data",
  description,
  action,
  size = "md",
  className,
}) => {
  const sizeClasses = {
    sm: "py-[var(--spacing-06)]",
    md: "py-[var(--spacing-08)]",
    lg: "py-[var(--spacing-10)]",
  };

  const iconSizes = {
    sm: "w-12 h-12",
    md: "w-16 h-16",
    lg: "w-20 h-20",
  };

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center",
        sizeClasses[size],
        className
      )}
    >
      {icon && (
        <div className={cn("text-text-03 mb-[var(--spacing-04)]", iconSizes[size])}>
          {icon}
        </div>
      )}
      <h5 className="text-text-01 mb-[var(--spacing-02)]">{title}</h5>
      {description && (
        <p className="text-text-02 max-w-sm mb-[var(--spacing-05)]">
          {description}
        </p>
      )}
      {action && <div>{action}</div>}
    </div>
  );
};
