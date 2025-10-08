import React from 'react';
import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuGroup,
  ContextMenuSub,
  ContextMenuSubTrigger,
  ContextMenuSubContent,
} from '../ui/context-menu';

export { ContextMenu as CarbonContextMenu, ContextMenuTrigger as CarbonContextMenuTrigger };

export function CarbonContextMenuContent({
  children,
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuContent>) {
  return (
    <ContextMenuContent
      className={`
        bg-layer-01 border border-ui-03 shadow-lg rounded-none
        min-w-[12rem] p-[var(--spacing-01)] overflow-hidden
        ${className || ''}
      `}
      {...props}
    >
      {children}
    </ContextMenuContent>
  );
}

export function CarbonContextMenuItem({
  children,
  variant = 'default',
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuItem>) {
  return (
    <ContextMenuItem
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
    </ContextMenuItem>
  );
}

export function CarbonContextMenuCheckboxItem({
  children,
  checked,
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuCheckboxItem>) {
  return (
    <ContextMenuCheckboxItem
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
    </ContextMenuCheckboxItem>
  );
}

export function CarbonContextMenuRadioGroup({
  children,
  ...props
}: React.ComponentProps<typeof ContextMenuRadioGroup>) {
  return <ContextMenuRadioGroup {...props}>{children}</ContextMenuRadioGroup>;
}

export function CarbonContextMenuRadioItem({
  children,
  value,
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuRadioItem>) {
  return (
    <ContextMenuRadioItem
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
    </ContextMenuRadioItem>
  );
}

export function CarbonContextMenuLabel({
  children,
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuLabel>) {
  return (
    <ContextMenuLabel
      className={`
        px-[var(--spacing-04)] py-[var(--spacing-02)]
        text-text-03 text-xs uppercase tracking-wide
        ${className || ''}
      `}
      {...props}
    >
      {children}
    </ContextMenuLabel>
  );
}

export function CarbonContextMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuSeparator>) {
  return (
    <ContextMenuSeparator
      className={`bg-ui-03 my-[var(--spacing-01)] h-px ${className || ''}`}
      {...props}
    />
  );
}

export function CarbonContextMenuShortcut({
  children,
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuShortcut>) {
  return (
    <ContextMenuShortcut
      className={`text-text-03 text-xs ${className || ''}`}
      {...props}
    >
      {children}
    </ContextMenuShortcut>
  );
}

export function CarbonContextMenuGroup({
  children,
  ...props
}: React.ComponentProps<typeof ContextMenuGroup>) {
  return <ContextMenuGroup {...props}>{children}</ContextMenuGroup>;
}

export function CarbonContextMenuSub({
  children,
  ...props
}: React.ComponentProps<typeof ContextMenuSub>) {
  return <ContextMenuSub {...props}>{children}</ContextMenuSub>;
}

export function CarbonContextMenuSubTrigger({
  children,
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuSubTrigger>) {
  return (
    <ContextMenuSubTrigger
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
    </ContextMenuSubTrigger>
  );
}

export function CarbonContextMenuSubContent({
  children,
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuSubContent>) {
  return (
    <ContextMenuSubContent
      className={`
        bg-layer-01 border border-ui-03 shadow-lg rounded-none
        min-w-[12rem] p-[var(--spacing-01)] overflow-hidden
        ${className || ''}
      `}
      {...props}
    >
      {children}
    </ContextMenuSubContent>
  );
}