import React from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox@1.1.2';
import { Check, Minus } from 'lucide-react';
import { cn } from '../ui/utils';

export interface CarbonCheckboxProps extends Omit<React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>, 'id'> {
  id: string;
  label?: string;
  helperText?: string;
  error?: boolean;
  errorText?: string;
  indeterminate?: boolean;
}

export const CarbonCheckbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CarbonCheckboxProps
>(({ className, id, label, helperText, error, errorText, indeterminate, ...props }, ref) => {
  return (
    <div className="flex flex-col gap-[var(--spacing-02)]">
      <div className="flex items-start gap-[var(--spacing-03)]">
        <CheckboxPrimitive.Root
          ref={ref}
          id={id}
          className={cn(
            'peer h-4 w-4 shrink-0 border border-ui-04 bg-field-01',
            'focus:outline-none focus:ring-2 focus:ring-focus focus:ring-offset-0',
            'disabled:cursor-not-allowed disabled:opacity-50',
            'data-[state=checked]:bg-interactive-01 data-[state=checked]:border-interactive-01',
            'data-[state=indeterminate]:bg-interactive-01 data-[state=indeterminate]:border-interactive-01',
            error && 'border-support-error',
            className
          )}
          {...props}
          checked={indeterminate ? 'indeterminate' : props.checked}
        >
          <CheckboxPrimitive.Indicator className={cn('flex items-center justify-center text-text-04')}>
            {indeterminate ? (
              <Minus className="h-3 w-3" />
            ) : (
              <Check className="h-3 w-3" />
            )}
          </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>
        {label && (
          <label
            htmlFor={id}
            className={cn(
              'text-text-01 text-sm cursor-pointer select-none',
              'peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
              error && 'text-support-error'
            )}
          >
            {label}
          </label>
        )}
      </div>
      {helperText && !error && (
        <p className="text-text-02 text-xs ml-7">{helperText}</p>
      )}
      {error && errorText && (
        <p className="text-support-error text-xs ml-7">{errorText}</p>
      )}
    </div>
  );
});

CarbonCheckbox.displayName = 'CarbonCheckbox';
