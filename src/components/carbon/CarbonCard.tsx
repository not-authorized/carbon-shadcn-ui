import React from 'react';
import { cn } from '../ui/utils';

export interface CarbonCardProps extends React.HTMLAttributes<HTMLDivElement> {
  clickable?: boolean;
  elevated?: boolean;
}

export const CarbonCard = React.forwardRef<HTMLDivElement, CarbonCardProps>(
  ({ className, clickable, elevated, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'bg-layer-01 border border-ui-03',
          clickable && 'cursor-pointer hover:bg-hover-ui transition-colors',
          elevated && 'shadow-md',
          className
        )}
        {...props}
      />
    );
  }
);
CarbonCard.displayName = 'CarbonCard';

export const CarbonCardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('px-[var(--spacing-05)] py-[var(--spacing-05)] border-b border-ui-03', className)}
    {...props}
  />
));
CarbonCardHeader.displayName = 'CarbonCardHeader';

export const CarbonCardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn('text-text-01', className)}
    {...props}
  />
));
CarbonCardTitle.displayName = 'CarbonCardTitle';

export const CarbonCardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn('text-text-02 mt-[var(--spacing-02)]', className)}
    {...props}
  />
));
CarbonCardDescription.displayName = 'CarbonCardDescription';

export const CarbonCardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('px-[var(--spacing-05)] py-[var(--spacing-05)]', className)}
    {...props}
  />
));
CarbonCardContent.displayName = 'CarbonCardContent';

export const CarbonCardActions = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'px-[var(--spacing-05)] py-[var(--spacing-04)] border-t border-ui-03',
      'flex items-center justify-end gap-[var(--spacing-03)]',
      className
    )}
    {...props}
  />
));
CarbonCardActions.displayName = 'CarbonCardActions';