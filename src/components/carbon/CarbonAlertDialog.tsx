import React from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../ui/alert-dialog';
import { cn } from '../ui/utils';

// Re-export base components
export const CarbonAlertDialog = AlertDialog;
export const CarbonAlertDialogTrigger = AlertDialogTrigger;

// Carbon-styled Alert Dialog Content
export const CarbonAlertDialogContent = React.forwardRef<
  React.ElementRef<typeof AlertDialogContent>,
  React.ComponentPropsWithoutRef<typeof AlertDialogContent>
>(({ className, children, ...props }, ref) => {
  return (
    <AlertDialogContent
      ref={ref}
      className={cn(
        'bg-layer-01 border border-ui-03 shadow-lg',
        'text-text-01 max-w-lg',
        className
      )}
      {...props}
    >
      {children}
    </AlertDialogContent>
  );
});
CarbonAlertDialogContent.displayName = 'CarbonAlertDialogContent';

// Carbon-styled Alert Dialog Header
export const CarbonAlertDialogHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <AlertDialogHeader
      ref={ref}
      className={cn('pb-[var(--spacing-04)] border-b border-ui-03', className)}
      {...props}
    />
  );
});
CarbonAlertDialogHeader.displayName = 'CarbonAlertDialogHeader';

// Carbon-styled Alert Dialog Footer
export const CarbonAlertDialogFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <AlertDialogFooter
      ref={ref}
      className={cn(
        'pt-[var(--spacing-04)] border-t border-ui-03 flex-row gap-[var(--spacing-03)] justify-end',
        className
      )}
      {...props}
    />
  );
});
CarbonAlertDialogFooter.displayName = 'CarbonAlertDialogFooter';

// Carbon-styled Alert Dialog Title
export const CarbonAlertDialogTitle = React.forwardRef<
  React.ElementRef<typeof AlertDialogTitle>,
  React.ComponentPropsWithoutRef<typeof AlertDialogTitle>
>(({ className, ...props }, ref) => {
  return (
    <AlertDialogTitle
      ref={ref}
      className={cn('text-text-01', className)}
      {...props}
    />
  );
});
CarbonAlertDialogTitle.displayName = 'CarbonAlertDialogTitle';

// Carbon-styled Alert Dialog Description
export const CarbonAlertDialogDescription = React.forwardRef<
  React.ElementRef<typeof AlertDialogDescription>,
  React.ComponentPropsWithoutRef<typeof AlertDialogDescription>
>(({ className, ...props }, ref) => {
  return (
    <AlertDialogDescription
      ref={ref}
      className={cn('text-text-02', className)}
      {...props}
    />
  );
});
CarbonAlertDialogDescription.displayName = 'CarbonAlertDialogDescription';

// Carbon-styled Alert Dialog Body
export const CarbonAlertDialogBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn('py-[var(--spacing-05)] text-text-02', className)}
      {...props}
    />
  );
});
CarbonAlertDialogBody.displayName = 'CarbonAlertDialogBody';

// Carbon-styled Alert Dialog Action (Danger button)
export const CarbonAlertDialogAction = React.forwardRef<
  React.ElementRef<typeof AlertDialogAction>,
  React.ComponentPropsWithoutRef<typeof AlertDialogAction>
>(({ className, ...props }, ref) => {
  return (
    <AlertDialogAction
      ref={ref}
      className={cn(
        'h-12 px-[var(--spacing-05)] rounded-none',
        'bg-support-error text-text-04 hover:bg-hover-danger active:bg-active-danger',
        'focus:outline-none focus:ring-2 focus:ring-focus focus:ring-offset-0',
        'transition-colors',
        className
      )}
      {...props}
    />
  );
});
CarbonAlertDialogAction.displayName = 'CarbonAlertDialogAction';

// Carbon-styled Alert Dialog Cancel
export const CarbonAlertDialogCancel = React.forwardRef<
  React.ElementRef<typeof AlertDialogCancel>,
  React.ComponentPropsWithoutRef<typeof AlertDialogCancel>
>(({ className, ...props }, ref) => {
  return (
    <AlertDialogCancel
      ref={ref}
      className={cn(
        'h-12 px-[var(--spacing-05)] rounded-none',
        'bg-interactive-02 text-text-04 hover:bg-hover-secondary active:bg-active-secondary',
        'focus:outline-none focus:ring-2 focus:ring-focus focus:ring-offset-0',
        'transition-colors',
        className
      )}
      {...props}
    />
  );
});
CarbonAlertDialogCancel.displayName = 'CarbonAlertDialogCancel';