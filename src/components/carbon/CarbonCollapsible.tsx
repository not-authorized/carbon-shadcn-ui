import React from 'react';
import * as CollapsiblePrimitive from '@radix-ui/react-collapsible@1.1.1';
import { ChevronDown } from 'lucide-react';
import { cn } from '../ui/utils';

const CarbonCollapsible = CollapsiblePrimitive.Root;

const CarbonCollapsibleTrigger = React.forwardRef<
  React.ElementRef<typeof CollapsiblePrimitive.CollapsibleTrigger>,
  React.ComponentPropsWithoutRef<typeof CollapsiblePrimitive.CollapsibleTrigger>
>(({ className, children, ...props }, ref) => (
  <CollapsiblePrimitive.CollapsibleTrigger
    ref={ref}
    className={cn(
      'flex w-full items-center justify-between py-[var(--spacing-04)] px-[var(--spacing-05)]',
      'text-left text-text-01 hover:bg-hover-ui transition-colors',
      'focus:outline-none focus:ring-2 focus:ring-focus focus:ring-inset',
      '[&[data-state=open]>svg]:rotate-180',
      className
    )}
    {...props}
  >
    {children}
    <ChevronDown className="h-5 w-5 text-icon-01 transition-transform duration-200" />
  </CollapsiblePrimitive.CollapsibleTrigger>
));
CarbonCollapsibleTrigger.displayName = CollapsiblePrimitive.CollapsibleTrigger.displayName;

const CarbonCollapsibleContent = React.forwardRef<
  React.ElementRef<typeof CollapsiblePrimitive.CollapsibleContent>,
  React.ComponentPropsWithoutRef<typeof CollapsiblePrimitive.CollapsibleContent>
>(({ className, children, ...props }, ref) => (
  <CollapsiblePrimitive.CollapsibleContent
    ref={ref}
    className="overflow-hidden transition-all data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down"
    {...props}
  >
    <div className={cn('px-[var(--spacing-05)] pb-[var(--spacing-05)] text-text-02', className)}>
      {children}
    </div>
  </CollapsiblePrimitive.CollapsibleContent>
));
CarbonCollapsibleContent.displayName = CollapsiblePrimitive.CollapsibleContent.displayName;

export { CarbonCollapsible, CarbonCollapsibleTrigger, CarbonCollapsibleContent };
