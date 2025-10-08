import React from 'react';
import { cn } from '../ui/utils';

export interface CarbonDataTableProps extends React.HTMLAttributes<HTMLTableElement> {
  zebra?: boolean;
  compact?: boolean;
}

export const CarbonDataTable = React.forwardRef<HTMLTableElement, CarbonDataTableProps>(
  ({ className, zebra, compact, ...props }, ref) => {
    return (
      <div className="w-full overflow-auto border border-ui-03">
        <table
          ref={ref}
          className={cn('w-full border-collapse', className)}
          {...props}
        />
      </div>
    );
  }
);
CarbonDataTable.displayName = 'CarbonDataTable';

export const CarbonDataTableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <thead
    ref={ref}
    className={cn('bg-layer-02 border-b border-ui-03', className)}
    {...props}
  />
));
CarbonDataTableHeader.displayName = 'CarbonDataTableHeader';

export interface CarbonDataTableBodyProps extends React.HTMLAttributes<HTMLTableSectionElement> {
  zebra?: boolean;
}

export const CarbonDataTableBody = React.forwardRef<HTMLTableSectionElement, CarbonDataTableBodyProps>(
  ({ className, zebra, ...props }, ref) => (
    <tbody
      ref={ref}
      className={cn(zebra && '[&>*:nth-child(odd)]:bg-layer-01 [&>*:nth-child(even)]:bg-ui-01', className)}
      {...props}
    />
  )
);
CarbonDataTableBody.displayName = 'CarbonDataTableBody';

export const CarbonDataTableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement>
>(({ className, ...props }, ref) => (
  <tr
    ref={ref}
    className={cn('border-b border-ui-03 hover:bg-hover-row transition-colors', className)}
    {...props}
  />
));
CarbonDataTableRow.displayName = 'CarbonDataTableRow';

export const CarbonDataTableHead = React.forwardRef<
  HTMLTableCellElement,
  React.ThHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <th
    ref={ref}
    className={cn(
      'text-left px-[var(--spacing-05)] py-[var(--spacing-04)]',
      'text-text-01 text-xs uppercase tracking-wide',
      className
    )}
    {...props}
  />
));
CarbonDataTableHead.displayName = 'CarbonDataTableHead';

export const CarbonDataTableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <td
    ref={ref}
    className={cn('px-[var(--spacing-05)] py-[var(--spacing-04)] text-text-01', className)}
    {...props}
  />
));
CarbonDataTableCell.displayName = 'CarbonDataTableCell';