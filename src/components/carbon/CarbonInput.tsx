import React from 'react';
import { cn } from '../ui/utils';

export interface CarbonInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  helperText?: string;
  error?: boolean;
  errorText?: string;
  light?: boolean;
}

export const CarbonInput = React.forwardRef<HTMLInputElement, CarbonInputProps>(
  ({ className, label, helperText, error, errorText, light, disabled, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block mb-[var(--spacing-02)] text-text-02">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            'w-full h-10 px-[var(--spacing-04)] border-0 border-b-2 outline-none',
            light ? 'bg-field-02' : 'bg-field-01',
            error ? 'border-support-error' : 'border-ui-03 focus:border-interactive-01',
            'text-text-01 placeholder:text-text-03',
            'transition-colors',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            className
          )}
          disabled={disabled}
          {...props}
        />
        {!error && helperText && (
          <p className="mt-[var(--spacing-02)] text-text-03 text-xs">{helperText}</p>
        )}
        {error && errorText && (
          <p className="mt-[var(--spacing-02)] text-support-error text-xs">{errorText}</p>
        )}
      </div>
    );
  }
);

CarbonInput.displayName = 'CarbonInput';