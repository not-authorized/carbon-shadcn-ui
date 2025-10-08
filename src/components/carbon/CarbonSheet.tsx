import React from 'react';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../ui/sheet';
import { cn } from '../ui/utils';

// Re-export base components
export const CarbonSheet = Sheet;
export const CarbonSheetTrigger = SheetTrigger;
export const CarbonSheetClose = SheetClose;

// Carbon-styled Sheet Content
export const CarbonSheetContent = React.forwardRef<
  React.ElementRef<typeof SheetContent>,
  React.ComponentPropsWithoutRef<typeof SheetContent>
>(({ className, children, ...props }, ref) => {
  return (
    <SheetContent
      ref={ref}
      className={cn(
        'bg-layer-01 border-l border-ui-03',
        'text-text-01',
        className
      )}
      {...props}
    >
      {children}
    </SheetContent>
  );
});
CarbonSheetContent.displayName = 'CarbonSheetContent';

// Carbon-styled Sheet Header
export const CarbonSheetHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <SheetHeader
      ref={ref}
      className={cn('pb-[var(--spacing-04)] border-b border-ui-03', className)}
      {...props}
    />
  );
});
CarbonSheetHeader.displayName = 'CarbonSheetHeader';

// Carbon-styled Sheet Footer
export const CarbonSheetFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <SheetFooter
      ref={ref}
      className={cn(
        'pt-[var(--spacing-04)] border-t border-ui-03 flex-row gap-[var(--spacing-03)] justify-end',
        className
      )}
      {...props}
    />
  );
});
CarbonSheetFooter.displayName = 'CarbonSheetFooter';

// Carbon-styled Sheet Title
export const CarbonSheetTitle = React.forwardRef<
  React.ElementRef<typeof SheetTitle>,
  React.ComponentPropsWithoutRef<typeof SheetTitle>
>(({ className, ...props }, ref) => {
  return (
    <SheetTitle
      ref={ref}
      className={cn('text-text-01', className)}
      {...props}
    />
  );
});
CarbonSheetTitle.displayName = 'CarbonSheetTitle';

// Carbon-styled Sheet Description
export const CarbonSheetDescription = React.forwardRef<
  React.ElementRef<typeof SheetDescription>,
  React.ComponentPropsWithoutRef<typeof SheetDescription>
>(({ className, ...props }, ref) => {
  return (
    <SheetDescription
      ref={ref}
      className={cn('text-text-02', className)}
      {...props}
    />
  );
});
CarbonSheetDescription.displayName = 'CarbonSheetDescription';

// Carbon-styled Sheet Body
export const CarbonSheetBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn('py-[var(--spacing-05)] flex-1 overflow-y-auto text-text-02', className)}
      {...props}
    />
  );
});
CarbonSheetBody.displayName = 'CarbonSheetBody';
