import * as React from "react";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Label } from "../ui/label";
import { cn } from "../ui/utils";

export interface CarbonRadioOption {
  value: string;
  label: string;
  helperText?: string;
  disabled?: boolean;
}

export interface CarbonRadioGroupProps
  extends Omit<React.ComponentProps<typeof RadioGroup>, "children"> {
  label?: string;
  helperText?: string;
  error?: boolean;
  errorText?: string;
  options: CarbonRadioOption[];
  orientation?: "vertical" | "horizontal";
}

export const CarbonRadioGroup: React.FC<CarbonRadioGroupProps> = ({
  label,
  helperText,
  error,
  errorText,
  options,
  orientation = "vertical",
  className,
  ...props
}) => {
  return (
    <div className={cn("space-y-[var(--spacing-03)]", className)}>
      {label && (
        <label className="block text-text-01">
          {label}
        </label>
      )}
      <RadioGroup
        className={cn(
          "gap-[var(--spacing-04)]",
          orientation === "horizontal" && "flex flex-row"
        )}
        {...props}
      >
        {options.map((option) => (
          <div key={option.value} className="flex items-start gap-[var(--spacing-03)]">
            <RadioGroupItem
              value={option.value}
              id={option.value}
              disabled={option.disabled}
              className={cn(
                "border-ui-04 text-interactive-01",
                "data-[state=checked]:border-interactive-01",
                "focus:ring-2 focus:ring-focus",
                "disabled:opacity-50 disabled:cursor-not-allowed"
              )}
            />
            <div className="flex-1 space-y-[var(--spacing-01)]">
              <Label
                htmlFor={option.value}
                className={cn(
                  "text-text-01 cursor-pointer",
                  option.disabled && "opacity-50 cursor-not-allowed"
                )}
              >
                {option.label}
              </Label>
              {option.helperText && (
                <p className="text-text-03 text-xs">{option.helperText}</p>
              )}
            </div>
          </div>
        ))}
      </RadioGroup>
      {!error && helperText && (
        <p className="text-text-03 text-xs">{helperText}</p>
      )}
      {error && errorText && (
        <p className="text-support-error text-xs">{errorText}</p>
      )}
    </div>
  );
};
