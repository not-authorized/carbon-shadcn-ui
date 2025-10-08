import * as React from "react";
import { Slider } from "../ui/slider";
import { cn } from "../ui/utils";

export interface CarbonSliderProps
  extends Omit<React.ComponentProps<typeof Slider>, "value" | "onValueChange"> {
  label?: string;
  helperText?: string;
  value?: number[];
  onValueChange?: (value: number[]) => void;
  showValue?: boolean;
}

export const CarbonSlider: React.FC<CarbonSliderProps> = ({
  label,
  helperText,
  value,
  onValueChange,
  showValue = false,
  className,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  ...props
}) => {
  return (
    <div className={cn("space-y-[var(--spacing-03)]", className)}>
      {(label || showValue) && (
        <div className="flex justify-between items-center">
          {label && <label className="text-text-01">{label}</label>}
          {showValue && value && (
            <span className="text-text-02 text-sm">{value[0]}</span>
          )}
        </div>
      )}
      <Slider
        value={value}
        onValueChange={onValueChange}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        className={cn(
          "[&_[role=slider]]:bg-interactive-01",
          "[&_[role=slider]]:border-interactive-01",
          "[&_[role=slider]]:hover:bg-hover-primary",
          "[&_.bg-primary]:bg-interactive-01"
        )}
        {...props}
      />
      {helperText && <p className="text-text-03 text-xs">{helperText}</p>}
    </div>
  );
};
