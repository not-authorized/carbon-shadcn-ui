import React from 'react';
import { cn } from '../ui/utils';

export interface CarbonButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  disabled?: boolean;
}

export const CarbonButton = React.forwardRef<HTMLButtonElement, CarbonButtonProps>(
  ({ className, variant = 'primary', size = 'md', icon, iconPosition = 'left', disabled, children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center gap-2 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0';
    
    const variants = {
      primary: 'bg-interactive-01 text-text-04 hover:bg-hover-primary active:bg-active-primary focus:ring-focus disabled:bg-ui-03 disabled:text-text-03 disabled:cursor-not-allowed',
      secondary: 'bg-interactive-02 text-text-04 hover:bg-hover-secondary active:bg-active-secondary focus:ring-focus disabled:bg-ui-03 disabled:text-text-03 disabled:cursor-not-allowed',
      tertiary: 'bg-transparent text-interactive-01 border border-interactive-01 hover:bg-hover-tertiary hover:text-text-04 active:bg-active-tertiary active:text-text-04 focus:ring-focus disabled:border-ui-03 disabled:text-text-03 disabled:cursor-not-allowed',
      ghost: 'bg-transparent text-link-01 hover:bg-hover-ui active:bg-active-ui focus:ring-focus disabled:text-text-03 disabled:cursor-not-allowed',
      danger: 'bg-support-error text-text-04 hover:bg-hover-danger active:bg-active-danger focus:ring-focus disabled:bg-ui-03 disabled:text-text-03 disabled:cursor-not-allowed',
    };
    
    const sizes = {
      sm: 'h-8 px-[var(--spacing-04)] text-xs',
      md: 'h-12 px-[var(--spacing-05)]',
      lg: 'h-14 px-[var(--spacing-06)]',
      xl: 'h-16 px-[var(--spacing-07)]',
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled}
        {...props}
      >
        {icon && iconPosition === 'left' && icon}
        {children}
        {icon && iconPosition === 'right' && icon}
      </button>
    );
  }
);

CarbonButton.displayName = 'CarbonButton';
