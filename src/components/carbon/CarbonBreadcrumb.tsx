import React from 'react';
import { ChevronRight } from 'lucide-react';
import { cn } from '../ui/utils';

export interface CarbonBreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  separator?: React.ReactNode;
}

export const CarbonBreadcrumb = React.forwardRef<HTMLElement, CarbonBreadcrumbProps>(
  ({ className, children, separator = <ChevronRight className="w-4 h-4" />, ...props }, ref) => {
    return (
      <nav
        ref={ref}
        aria-label="Breadcrumb"
        className={cn('flex items-center gap-[var(--spacing-02)]', className)}
        {...props}
      >
        <ol className="flex items-center gap-[var(--spacing-02)]">
          {React.Children.map(children, (child, index) => {
            const isLast = index === React.Children.count(children) - 1;
            return (
              <li className="flex items-center gap-[var(--spacing-02)]">
                {child}
                {!isLast && (
                  <span className="text-text-03" aria-hidden="true">
                    {separator}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    );
  }
);
CarbonBreadcrumb.displayName = 'CarbonBreadcrumb';

export interface CarbonBreadcrumbItemProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  current?: boolean;
}

export const CarbonBreadcrumbItem = React.forwardRef<HTMLAnchorElement, CarbonBreadcrumbItemProps>(
  ({ className, current, children, ...props }, ref) => {
    if (current) {
      return (
        <span
          className={cn('text-text-01', className)}
          aria-current="page"
        >
          {children}
        </span>
      );
    }

    return (
      <a
        ref={ref}
        className={cn(
          'text-link-01 hover:text-link-02 hover:underline transition-colors',
          className
        )}
        {...props}
      >
        {children}
      </a>
    );
  }
);
CarbonBreadcrumbItem.displayName = 'CarbonBreadcrumbItem';