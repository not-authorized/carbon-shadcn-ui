import * as React from "react";
import { Textarea } from "../ui/textarea";
import { cn } from "../ui/utils";

export interface CarbonTextareaProps
  extends React.ComponentProps<typeof Textarea> {
  label?: string;
  helperText?: string;
  error?: boolean;
  errorText?: string;
  light?: boolean;
  showCount?: boolean;
  maxLength?: number;
}

export const CarbonTextarea: React.FC<CarbonTextareaProps> = ({
  label,
  helperText,
  error,
  errorText,
  light = false,
  showCount = false,
  maxLength,
  value,
  className,
  ...props
}) => {
  const currentLength = typeof value === "string" ? value.length : 0;

  return (
    <div className="space-y-[var(--spacing-02)]">
      {label && (
        <label className="block text-text-01">
          {label}
        </label>
      )}
      <Textarea
        value={value}
        maxLength={maxLength}
        className={cn(
          "bg-field-01 border-ui-04 text-text-01",
          "hover:bg-hover-ui focus:outline-none focus:ring-2 focus:ring-focus",
          "placeholder:text-text-03",
          "resize-none",
          light && "bg-field-02",
          error && "border-support-error focus:ring-support-error",
          className
        )}
        {...props}
      />
      <div className="flex justify-between items-start">
        <div className="flex-1">
          {!error && helperText && (
            <p className="text-text-03 text-xs">{helperText}</p>
          )}
          {error && errorText && (
            <p className="text-support-error text-xs">{errorText}</p>
          )}
        </div>
        {showCount && maxLength && (
          <p className="text-text-03 text-xs">
            {currentLength}/{maxLength}
          </p>
        )}
      </div>
    </div>
  );
};
