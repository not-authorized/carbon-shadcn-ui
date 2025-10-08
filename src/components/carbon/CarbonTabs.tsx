import React from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../ui/tabs';
import { cn } from '../ui/utils';

export function CarbonTabs({
  children,
  defaultValue,
  value,
  onValueChange,
  className,
  ...props
}: React.ComponentProps<typeof Tabs>) {
  return (
    <Tabs
      defaultValue={defaultValue}
      value={value}
      onValueChange={onValueChange}
      className={cn('w-full', className)}
      {...props}
    >
      {children}
    </Tabs>
  );
}

export function CarbonTabsList({
  children,
  className,
  ...props
}: React.ComponentProps<typeof TabsList>) {
  return (
    <TabsList
      className={cn(
        'h-auto p-0 bg-transparent border-b-2 border-ui-03 rounded-none w-full justify-start',
        className
      )}
      {...props}
    >
      {children}
    </TabsList>
  );
}

export function CarbonTabsTrigger({
  children,
  className,
  value,
  ...props
}: React.ComponentProps<typeof TabsTrigger>) {
  return (
    <TabsTrigger
      value={value}
      className={cn(
        'relative px-[var(--spacing-05)] py-[var(--spacing-04)] rounded-none',
        'bg-transparent text-text-02 border-b-2 border-transparent -mb-[2px]',
        'hover:text-text-01 hover:bg-hover-ui',
        'data-[state=active]:text-text-01 data-[state=active]:border-interactive-01',
        'focus:outline-none focus:ring-2 focus:ring-inset focus:ring-focus',
        'transition-colors',
        className
      )}
      {...props}
    >
      {children}
    </TabsTrigger>
  );
}

export function CarbonTabsContent({
  children,
  className,
  value,
  ...props
}: React.ComponentProps<typeof TabsContent>) {
  return (
    <TabsContent
      value={value}
      className={cn('mt-[var(--spacing-05)] focus:outline-none', className)}
      {...props}
    >
      {children}
    </TabsContent>
  );
}