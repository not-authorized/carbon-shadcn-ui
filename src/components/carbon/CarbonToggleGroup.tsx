import * as React from "react";
import { ToggleGroup, ToggleGroupItem } from "../ui/toggle-group";
import { cn } from "../ui/utils";

export interface CarbonToggleGroupProps
  extends React.ComponentProps<typeof ToggleGroup> {
  label?: string;
  helperText?: string;
  size?: "sm" | "md" | "lg";
}

export const CarbonToggleGroup: React.FC<CarbonToggleGroupProps> = ({
  label,
  helperText,
  size = "md",
  className,
  children,
  ...props
}) => {
  const sizeClasses = {
    sm: "h-8",
    md: "h-10",
    lg: "h-12",
  };

  return (
    <div className="space-y-[var(--spacing-02)]">
      {label && (
        <label className="block text-text-01">
          {label}
        </label>
      )}
      <ToggleGroup
        className={cn("gap-0 bg-layer-01 border border-ui-03", className)}
        {...props}
      >
        {children}
      </ToggleGroup>
      {helperText && (
        <p className="text-text-03 text-xs">{helperText}</p>
      )}
    </div>
  );
};

export interface CarbonToggleGroupItemProps
  extends React.ComponentProps<typeof ToggleGroupItem> {
  size?: "sm" | "md" | "lg";
}

export const CarbonToggleGroupItem: React.FC<CarbonToggleGroupItemProps> = ({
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
    <ToggleGroupItem
      className={cn(
        "bg-transparent border-r border-ui-03 last:border-r-0 text-text-01",
        "hover:bg-hover-ui",
        "data-[state=on]:bg-interactive-01 data-[state=on]:text-text-04",
        "data-[state=on]:hover:bg-hover-primary",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:z-10",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        "transition-colors",
        sizeClasses[size],
        className
      )}
      {...props}
    />
  );
};
