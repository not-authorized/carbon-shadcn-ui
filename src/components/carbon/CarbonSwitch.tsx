import * as React from "react";
import { Switch } from "../ui/switch";
import { cn } from "../ui/utils";

export interface CarbonSwitchProps
  extends Omit<React.ComponentProps<typeof Switch>, "size"> {
  label?: string;
  helperText?: string;
  size?: "sm" | "md";
}

export const CarbonSwitch: React.FC<CarbonSwitchProps> = ({
  label,
  helperText,
  size = "md",
  className,
  disabled,
  ...props
}) => {
  const sizeClasses = {
    sm: "h-4 w-7",
    md: "h-[1.15rem] w-8",
  };

  const thumbSizeClasses = {
    sm: "size-3",
    md: "size-4",
  };

  return (
    <div className={cn("flex items-start gap-[var(--spacing-03)]", className)}>
      <Switch
        className={cn(
          "bg-ui-04 data-[state=checked]:bg-interactive-01",
          "hover:data-[state=checked]:bg-hover-primary",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          sizeClasses[size]
        )}
        disabled={disabled}
        {...props}
      />
      {(label || helperText) && (
        <div className="flex-1 space-y-[var(--spacing-01)]">
          {label && (
            <label
              className={cn(
                "text-text-01 cursor-pointer",
                disabled && "opacity-50 cursor-not-allowed"
              )}
            >
              {label}
            </label>
          )}
          {helperText && <p className="text-text-03 text-xs">{helperText}</p>}
        </div>
      )}
    </div>
  );
};
