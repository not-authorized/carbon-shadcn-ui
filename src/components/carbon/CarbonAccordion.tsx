import React from 'react';
import * as AccordionPrimitive from '@radix-ui/react-accordion@1.2.2';
import { ChevronDown } from 'lucide-react';
import { cn } from '../ui/utils';

const CarbonAccordion = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Root>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Root
    ref={ref}
    className={cn('w-full divide-y divide-border-subtle', className)}
    {...props}
  />
));
CarbonAccordion.displayName = 'CarbonAccordion';

const CarbonAccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn('border-b border-border-subtle last:border-0', className)}
    {...props}
  />
));
CarbonAccordionItem.displayName = 'CarbonAccordionItem';

const CarbonAccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        'flex flex-1 items-center justify-between py-[var(--spacing-05)] px-[var(--spacing-05)]',
        'text-left transition-all hover:bg-hover-ui',
        'text-text-01 focus:outline-none focus:ring-2 focus:ring-focus focus:ring-inset',
        '[&[data-state=open]>svg]:rotate-180',
        className
      )}
      {...props}
    >
      {children}
      <ChevronDown className="h-5 w-5 shrink-0 text-icon-01 transition-transform duration-200" />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
CarbonAccordionTrigger.displayName = 'CarbonAccordionTrigger';

const CarbonAccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="overflow-hidden transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
    {...props}
  >
    <div className={cn('px-[var(--spacing-05)] pb-[var(--spacing-05)] text-text-02', className)}>
      {children}
    </div>
  </AccordionPrimitive.Content>
));
CarbonAccordionContent.displayName = 'CarbonAccordionContent';

export { CarbonAccordion, CarbonAccordionItem, CarbonAccordionTrigger, CarbonAccordionContent };
