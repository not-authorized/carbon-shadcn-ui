import React from 'react';
import { cn } from '../ui/utils';

export interface CarbonListProps {
  children: React.ReactNode;
  variant?: 'default' | 'divided' | 'condensed';
  className?: string;
}

export function CarbonList({
  children,
  variant = 'default',
  className,
}: CarbonListProps) {
  return (
    <ul
      className={cn(
        'bg-layer-01 border border-ui-03',
        variant === 'divided' && 'divide-y divide-ui-03',
        variant === 'condensed' && 'text-sm',
        className
      )}
      role="list"
    >
      {children}
    </ul>
  );
}

export interface CarbonListItemProps {
  children: React.ReactNode;
  clickable?: boolean;
  disabled?: boolean;
  active?: boolean;
  icon?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function CarbonListItem({
  children,
  clickable = false,
  disabled = false,
  active = false,
  icon,
  actions,
  className,
  onClick,
}: CarbonListItemProps) {
  const Component = clickable ? 'button' : 'li';

  return (
    <Component
      className={cn(
        'w-full flex items-center gap-[var(--spacing-04)] px-[var(--spacing-05)] py-[var(--spacing-04)]',
        'text-text-01 text-left transition-colors',
        clickable && 'cursor-pointer hover:bg-hover-ui focus:bg-hover-ui focus:outline-none',
        active && 'bg-layer-accent-01 border-l-4 border-interactive-01',
        disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
        className
      )}
      onClick={onClick}
      disabled={disabled}
      role={clickable ? 'button' : 'listitem'}
      aria-disabled={disabled}
    >
      {icon && <span className="flex-shrink-0 text-icon-01">{icon}</span>}
      <span className="flex-1 min-w-0">{children}</span>
      {actions && <span className="flex-shrink-0">{actions}</span>}
    </Component>
  );
}

export interface CarbonListHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export function CarbonListHeader({ children, className }: CarbonListHeaderProps) {
  return (
    <li
      className={cn(
        'px-[var(--spacing-05)] py-[var(--spacing-03)] bg-ui-01',
        'text-text-03 text-xs uppercase tracking-wide',
        'border-b border-ui-03',
        className
      )}
      role="presentation"
    >
      {children}
    </li>
  );
}

export interface CarbonListDividerProps {
  className?: string;
}

export function CarbonListDivider({ className }: CarbonListDividerProps) {
  return (
    <li
      className={cn('h-px bg-ui-03', className)}
      role="separator"
      aria-hidden="true"
    />
  );
}