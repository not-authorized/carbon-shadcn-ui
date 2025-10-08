import React from 'react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '../ui/popover';
import { cn } from '../ui/utils';

// Re-export base components
export const CarbonPopover = Popover;
export const CarbonPopoverTrigger = PopoverTrigger;

// Carbon-styled Popover Content
export const CarbonPopoverContent = React.forwardRef<
  React.ElementRef<typeof PopoverContent>,
  React.ComponentPropsWithoutRef<typeof PopoverContent>
>(({ className, ...props }, ref) => {
  return (
    <PopoverContent
      ref={ref}
      className={cn(
        'bg-layer-01 border border-ui-03 shadow-lg',
        'text-text-01 p-[var(--spacing-04)]',
        'w-80',
        className
      )}
      {...props}
    />
  );
});
CarbonPopoverContent.displayName = 'CarbonPopoverContent';
