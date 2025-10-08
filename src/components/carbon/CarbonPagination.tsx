import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../ui/utils';

export interface CarbonPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
  itemsPerPage?: number;
  totalItems?: number;
  onItemsPerPageChange?: (itemsPerPage: number) => void;
  itemsPerPageOptions?: number[];
}

export const CarbonPagination = ({
  currentPage,
  totalPages,
  onPageChange,
  className,
  itemsPerPage,
  totalItems,
  onItemsPerPageChange,
  itemsPerPageOptions = [10, 20, 30, 40, 50],
}: CarbonPaginationProps) => {
  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  const startItem = totalItems ? (currentPage - 1) * (itemsPerPage || 10) + 1 : 0;
  const endItem = totalItems ? Math.min(currentPage * (itemsPerPage || 10), totalItems) : 0;

  return (
    <div className={cn("flex items-center justify-between bg-layer-01 border-t border-ui-03 px-[var(--spacing-05)] py-[var(--spacing-04)]", className)}>
      <div className="flex items-center gap-[var(--spacing-05)]">
        {itemsPerPage && onItemsPerPageChange && (
          <div className="flex items-center gap-[var(--spacing-03)]">
            <span className="text-text-02 text-sm">Items per page:</span>
            <select
              value={itemsPerPage}
              onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
              className="bg-field-01 text-text-01 border-b-2 border-ui-04 px-[var(--spacing-03)] py-[var(--spacing-02)] focus:outline-none focus:border-focus"
            >
              {itemsPerPageOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        )}
        
        {totalItems && (
          <span className="text-text-02 text-sm">
            {startItem}–{endItem} of {totalItems} items
          </span>
        )}
      </div>

      <div className="flex items-center gap-[var(--spacing-02)]">
        <span className="text-text-02 text-sm mr-[var(--spacing-03)]">
          Page {currentPage} of {totalPages}
        </span>
        
        <button
          onClick={handlePrevious}
          disabled={currentPage === 1}
          className={cn(
            "p-[var(--spacing-02)] text-text-01 hover:bg-hover-ui transition-colors",
            "focus:outline-none focus:ring-2 focus:ring-focus",
            "disabled:text-text-03 disabled:cursor-not-allowed disabled:hover:bg-transparent"
          )}
          aria-label="Previous page"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className={cn(
            "p-[var(--spacing-02)] text-text-01 hover:bg-hover-ui transition-colors",
            "focus:outline-none focus:ring-2 focus:ring-focus",
            "disabled:text-text-03 disabled:cursor-not-allowed disabled:hover:bg-transparent"
          )}
          aria-label="Next page"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
