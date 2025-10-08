import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '../ui/dialog';
import { cn } from '../ui/utils';

// Re-export base components
export const CarbonDialog = Dialog;
export const CarbonDialogTrigger = DialogTrigger;
export const CarbonDialogClose = DialogClose;

// Carbon-styled Dialog Content
export const CarbonDialogContent = React.forwardRef<
  React.ElementRef<typeof DialogContent>,
  React.ComponentPropsWithoutRef<typeof DialogContent>
>(({ className, children, ...props }, ref) => {
  return (
    <DialogContent
      ref={ref}
      className={cn(
        'bg-layer-01 border border-ui-03 shadow-lg',
        'text-text-01 max-w-lg',
        className
      )}
      {...props}
    >
      {children}
    </DialogContent>
  );
});
CarbonDialogContent.displayName = 'CarbonDialogContent';

// Carbon-styled Dialog Header
export const CarbonDialogHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <DialogHeader
      ref={ref}
      className={cn('pb-[var(--spacing-04)] border-b border-ui-03', className)}
      {...props}
    />
  );
});
CarbonDialogHeader.displayName = 'CarbonDialogHeader';

// Carbon-styled Dialog Footer
export const CarbonDialogFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <DialogFooter
      ref={ref}
      className={cn(
        'pt-[var(--spacing-04)] border-t border-ui-03 flex-row gap-[var(--spacing-03)] justify-end',
        className
      )}
      {...props}
    />
  );
});
CarbonDialogFooter.displayName = 'CarbonDialogFooter';

// Carbon-styled Dialog Title
export const CarbonDialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogTitle>,
  React.ComponentPropsWithoutRef<typeof DialogTitle>
>(({ className, ...props }, ref) => {
  return (
    <DialogTitle
      ref={ref}
      className={cn('text-text-01', className)}
      {...props}
    />
  );
});
CarbonDialogTitle.displayName = 'CarbonDialogTitle';

// Carbon-styled Dialog Description
export const CarbonDialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogDescription>,
  React.ComponentPropsWithoutRef<typeof DialogDescription>
>(({ className, ...props }, ref) => {
  return (
    <DialogDescription
      ref={ref}
      className={cn('text-text-02', className)}
      {...props}
    />
  );
});
CarbonDialogDescription.displayName = 'CarbonDialogDescription';

// Carbon-styled Dialog Body
export const CarbonDialogBody = React.forwardRef<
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
CarbonDialogBody.displayName = 'CarbonDialogBody';
