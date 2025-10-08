import * as React from "react";
import { Calendar } from "../ui/calendar";
import { cn } from "../ui/utils";

export interface CarbonCalendarProps {
  selected?: Date;
  onSelect?: (date: Date | undefined) => void;
  className?: string;
  disabled?: boolean;
  mode?: "single" | "multiple" | "range";
}

export const CarbonCalendar: React.FC<CarbonCalendarProps> = ({
  selected,
  onSelect,
  className,
  disabled = false,
  mode = "single",
}) => {
  return (
    <div className={cn("bg-layer-01 border border-ui-03 inline-block", className)}>
      <Calendar
        mode={mode as any}
        selected={selected}
        onSelect={onSelect as any}
        disabled={disabled}
        className="p-0"
        classNames={{
          months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
          month: "space-y-4",
          caption: "flex justify-center pt-1 relative items-center px-[var(--spacing-05)] py-[var(--spacing-03)]",
          caption_label: "text-sm font-medium text-text-01",
          nav: "space-x-1 flex items-center",
          nav_button: cn(
            "h-8 w-8 bg-transparent p-0 opacity-50 hover:opacity-100",
            "inline-flex items-center justify-center",
            "text-text-01 hover:bg-hover-ui transition-colors",
            "disabled:pointer-events-none disabled:opacity-50"
          ),
          nav_button_previous: "absolute left-1",
          nav_button_next: "absolute right-1",
          table: "w-full border-collapse space-y-1",
          head_row: "flex",
          head_cell: "text-text-03 w-10 font-normal text-[0.8rem]",
          row: "flex w-full mt-2",
          cell: cn(
            "relative p-0 text-center text-sm focus-within:relative focus-within:z-20",
            "[&:has([aria-selected])]:bg-interactive-01",
            "[&:has([aria-selected].day-range-end)]:rounded-r-none",
            "[&:has([aria-selected].day-range-start)]:rounded-l-none",
            "[&:has([aria-selected].day-outside)]:bg-ui-03"
          ),
          day: cn(
            "h-10 w-10 p-0 font-normal",
            "inline-flex items-center justify-center",
            "text-text-01 hover:bg-hover-ui transition-colors",
            "aria-selected:bg-interactive-01 aria-selected:text-text-04 aria-selected:hover:bg-hover-primary",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus",
            "disabled:text-text-03 disabled:opacity-50 disabled:pointer-events-none"
          ),
          day_range_start: "day-range-start",
          day_range_end: "day-range-end",
          day_selected: "bg-interactive-01 text-text-04 hover:bg-hover-primary",
          day_today: "bg-layer-accent-01 text-text-01",
          day_outside: "text-text-03 opacity-50",
          day_disabled: "text-text-03 opacity-50",
          day_range_middle: "aria-selected:bg-ui-03 aria-selected:text-text-01",
          day_hidden: "invisible",
        }}
      />
    </div>
  );
};
