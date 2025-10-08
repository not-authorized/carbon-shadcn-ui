import * as React from "react";
import { Input } from "../ui/input";
import { cn } from "../ui/utils";

export interface CarbonInputGroupProps
  extends Omit<React.ComponentProps<typeof Input>, "prefix" | "suffix"> {
  label?: string;
  helperText?: string;
  error?: boolean;
  errorText?: string;
  light?: boolean;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}

export const CarbonInputGroup: React.FC<CarbonInputGroupProps> = ({
  label,
  helperText,
  error,
  errorText,
  light = false,
  prefix,
  suffix,
  className,
  disabled,
  ...props
}) => {
  return (
    <div className="space-y-[var(--spacing-02)]">
      {label && (
        <label className="block text-text-01">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {prefix && (
          <div
            className={cn(
              "absolute left-0 flex items-center justify-center h-full px-[var(--spacing-04)]",
              "text-text-03 border-r border-ui-04 bg-layer-01",
              disabled && "opacity-50"
            )}
          >
            {prefix}
          </div>
        )}
        <Input
          disabled={disabled}
          className={cn(
            "bg-field-01 border-ui-04 text-text-01 h-10",
            "hover:bg-hover-ui focus:outline-none focus:ring-2 focus:ring-focus",
            "placeholder:text-text-03",
            light && "bg-field-02",
            error && "border-support-error focus:ring-support-error",
            prefix && "pl-[calc(var(--spacing-04)*2+2.5rem)]",
            suffix && "pr-[calc(var(--spacing-04)*2+2.5rem)]",
            className
          )}
          {...props}
        />
        {suffix && (
          <div
            className={cn(
              "absolute right-0 flex items-center justify-center h-full px-[var(--spacing-04)]",
              "text-text-03 border-l border-ui-04 bg-layer-01",
              disabled && "opacity-50"
            )}
          >
            {suffix}
          </div>
        )}
      </div>
      {!error && helperText && (
        <p className="text-text-03 text-xs">{helperText}</p>
      )}
      {error && errorText && (
        <p className="text-support-error text-xs">{errorText}</p>
      )}
    </div>
  );
};
