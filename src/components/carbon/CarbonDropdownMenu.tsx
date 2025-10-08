import React from 'react';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuGroup,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from '../ui/dropdown-menu';

export { DropdownMenu as CarbonDropdownMenu, DropdownMenuTrigger as CarbonDropdownMenuTrigger };

export function CarbonDropdownMenuContent({
  children,
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuContent>) {
  return (
    <DropdownMenuContent
      className={`
        bg-layer-01 border border-ui-03 shadow-lg rounded-none
        min-w-[12rem] p-[var(--spacing-01)] overflow-hidden
        ${className || ''}
      `}
      {...props}
    >
      {children}
    </DropdownMenuContent>
  );
}

export function CarbonDropdownMenuItem({
  children,
  variant = 'default',
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuItem>) {
  return (
    <DropdownMenuItem
      variant={variant}
      className={`
        px-[var(--spacing-04)] py-[var(--spacing-03)] rounded-none
        text-text-01 cursor-pointer transition-colors outline-none
        ${variant === 'destructive' 
          ? 'text-support-error hover:bg-support-error/10 focus:bg-support-error/10' 
          : 'hover:bg-hover-ui focus:bg-hover-ui'
        }
        data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed
        ${className || ''}
      `}
      {...props}
    >
      {children}
    </DropdownMenuItem>
  );
}

export function CarbonDropdownMenuCheckboxItem({
  children,
  checked,
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuCheckboxItem>) {
  return (
    <DropdownMenuCheckboxItem
      checked={checked}
      className={`
        px-[var(--spacing-04)] py-[var(--spacing-03)] rounded-none
        text-text-01 cursor-pointer transition-colors outline-none
        hover:bg-hover-ui focus:bg-hover-ui
        data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed
        ${className || ''}
      `}
      {...props}
    >
      {children}
    </DropdownMenuCheckboxItem>
  );
}

export function CarbonDropdownMenuRadioGroup({
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuRadioGroup>) {
  return <DropdownMenuRadioGroup {...props}>{children}</DropdownMenuRadioGroup>;
}

export function CarbonDropdownMenuRadioItem({
  children,
  value,
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuRadioItem>) {
  return (
    <DropdownMenuRadioItem
      value={value}
      className={`
        px-[var(--spacing-04)] py-[var(--spacing-03)] rounded-none
        text-text-01 cursor-pointer transition-colors outline-none
        hover:bg-hover-ui focus:bg-hover-ui
        data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed
        ${className || ''}
      `}
      {...props}
    >
      {children}
    </DropdownMenuRadioItem>
  );
}

export function CarbonDropdownMenuLabel({
  children,
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuLabel>) {
  return (
    <DropdownMenuLabel
      className={`
        px-[var(--spacing-04)] py-[var(--spacing-02)]
        text-text-03 text-xs uppercase tracking-wide
        ${className || ''}
      `}
      {...props}
    >
      {children}
    </DropdownMenuLabel>
  );
}

export function CarbonDropdownMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuSeparator>) {
  return (
    <DropdownMenuSeparator
      className={`bg-ui-03 my-[var(--spacing-01)] h-px ${className || ''}`}
      {...props}
    />
  );
}

export function CarbonDropdownMenuShortcut({
  children,
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuShortcut>) {
  return (
    <DropdownMenuShortcut
      className={`text-text-03 text-xs ${className || ''}`}
      {...props}
    >
      {children}
    </DropdownMenuShortcut>
  );
}

export function CarbonDropdownMenuGroup({
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuGroup>) {
  return <DropdownMenuGroup {...props}>{children}</DropdownMenuGroup>;
}

export function CarbonDropdownMenuSub({
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuSub>) {
  return <DropdownMenuSub {...props}>{children}</DropdownMenuSub>;
}

export function CarbonDropdownMenuSubTrigger({
  children,
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuSubTrigger>) {
  return (
    <DropdownMenuSubTrigger
      className={`
        px-[var(--spacing-04)] py-[var(--spacing-03)] rounded-none
        text-text-01 cursor-pointer transition-colors outline-none
        hover:bg-hover-ui focus:bg-hover-ui
        data-[state=open]:bg-hover-ui
        ${className || ''}
      `}
      {...props}
    >
      {children}
    </DropdownMenuSubTrigger>
  );
}

export function CarbonDropdownMenuSubContent({
  children,
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuSubContent>) {
  return (
    <DropdownMenuSubContent
      className={`
        bg-layer-01 border border-ui-03 shadow-lg rounded-none
        min-w-[12rem] p-[var(--spacing-01)] overflow-hidden
        ${className || ''}
      `}
      {...props}
    >
      {children}
    </DropdownMenuSubContent>
  );
}