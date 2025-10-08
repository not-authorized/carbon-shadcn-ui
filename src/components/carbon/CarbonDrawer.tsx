import React from 'react';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '../ui/drawer';
import { cn } from '../ui/utils';

// Re-export base components
export const CarbonDrawer = Drawer;
export const CarbonDrawerTrigger = DrawerTrigger;
export const CarbonDrawerClose = DrawerClose;

// Carbon-styled Drawer Content
export const CarbonDrawerContent = React.forwardRef<
  React.ElementRef<typeof DrawerContent>,
  React.ComponentPropsWithoutRef<typeof DrawerContent>
>(({ className, children, ...props }, ref) => {
  return (
    <DrawerContent
      ref={ref}
      className={cn(
        'bg-layer-01 border-t border-ui-03',
        'text-text-01',
        className
      )}
      {...props}
    >
      {children}
    </DrawerContent>
  );
});
CarbonDrawerContent.displayName = 'CarbonDrawerContent';

// Carbon-styled Drawer Header
export const CarbonDrawerHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <DrawerHeader
      ref={ref}
      className={cn('pb-[var(--spacing-04)] border-b border-ui-03', className)}
      {...props}
    />
  );
});
CarbonDrawerHeader.displayName = 'CarbonDrawerHeader';

// Carbon-styled Drawer Footer
export const CarbonDrawerFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <DrawerFooter
      ref={ref}
      className={cn(
        'pt-[var(--spacing-04)] border-t border-ui-03 flex-row gap-[var(--spacing-03)] justify-end',
        className
      )}
      {...props}
    />
  );
});
CarbonDrawerFooter.displayName = 'CarbonDrawerFooter';

// Carbon-styled Drawer Title
export const CarbonDrawerTitle = React.forwardRef<
  React.ElementRef<typeof DrawerTitle>,
  React.ComponentPropsWithoutRef<typeof DrawerTitle>
>(({ className, ...props }, ref) => {
  return (
    <DrawerTitle
      ref={ref}
      className={cn('text-text-01', className)}
      {...props}
    />
  );
});
CarbonDrawerTitle.displayName = 'CarbonDrawerTitle';

// Carbon-styled Drawer Description
export const CarbonDrawerDescription = React.forwardRef<
  React.ElementRef<typeof DrawerDescription>,
  React.ComponentPropsWithoutRef<typeof DrawerDescription>
>(({ className, ...props }, ref) => {
  return (
    <DrawerDescription
      ref={ref}
      className={cn('text-text-02', className)}
      {...props}
    />
  );
});
CarbonDrawerDescription.displayName = 'CarbonDrawerDescription';

// Carbon-styled Drawer Body
export const CarbonDrawerBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn('py-[var(--spacing-05)] px-[var(--spacing-05)] text-text-02', className)}
      {...props}
    />
  );
});
CarbonDrawerBody.displayName = 'CarbonDrawerBody';