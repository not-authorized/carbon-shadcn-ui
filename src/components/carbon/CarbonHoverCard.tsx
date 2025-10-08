import React from 'react';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '../ui/hover-card';
import { cn } from '../ui/utils';

// Re-export base components
export const CarbonHoverCard = HoverCard;
export const CarbonHoverCardTrigger = HoverCardTrigger;

// Carbon-styled Hover Card Content
export const CarbonHoverCardContent = React.forwardRef<
  React.ElementRef<typeof HoverCardContent>,
  React.ComponentPropsWithoutRef<typeof HoverCardContent>
>(({ className, ...props }, ref) => {
  return (
    <HoverCardContent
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
CarbonHoverCardContent.displayName = 'CarbonHoverCardContent';
