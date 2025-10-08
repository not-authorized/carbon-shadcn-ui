import React from 'react';
import { cn } from '../ui/utils';

export interface CarbonBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'info' | 'success' | 'warning' | 'error' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

const variantStyles = {
  default: 'bg-ui-04 text-text-04',
  info: 'bg-support-info text-text-04',
  success: 'bg-support-success text-text-04',
  warning: 'bg-support-warning text-text-04',
  error: 'bg-support-error text-text-04',
  outline: 'border border-ui-04 text-text-01 bg-transparent',
};

const sizeStyles = {
  sm: 'px-[var(--spacing-02)] py-[var(--spacing-01)] text-xs',
  md: 'px-[var(--spacing-03)] py-[var(--spacing-02)] text-sm',
  lg: 'px-[var(--spacing-04)] py-[var(--spacing-02)]',
};

export const CarbonBadge = React.forwardRef<HTMLSpanElement, CarbonBadgeProps>(
  ({ className, variant = 'default', size = 'md', children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-sm font-medium transition-colors',
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

CarbonBadge.displayName = 'CarbonBadge';
