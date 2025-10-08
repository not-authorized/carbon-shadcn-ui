import * as React from "react";
import { Calendar as CalendarIcon } from "lucide-react";
import { cn } from "../ui/utils";
import { Button } from "../ui/button";
import { Calendar } from "../ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../ui/popover";

const formatDate = (date: Date) => {
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
};

export interface CarbonDatePickerProps {
  label?: string;
  helperText?: string;
  error?: boolean;
  errorText?: string;
  value?: Date;
  onChange?: (date: Date | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  light?: boolean;
  className?: string;
}

export const CarbonDatePicker: React.FC<CarbonDatePickerProps> = ({
  label,
  helperText,
  error,
  errorText,
  value,
  onChange,
  placeholder = "Pick a date",
  disabled = false,
  light = false,
  className,
}) => {
  const [open, setOpen] = React.useState(false);

  return (
    <div className={cn("space-y-[var(--spacing-02)]", className)}>
      {label && (
        <label className="block text-text-01">
          {label}
        </label>
      )}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            disabled={disabled}
            className={cn(
              "w-full justify-start text-left font-normal h-10 px-[var(--spacing-04)]",
              "bg-field-01 border border-ui-04 text-text-01",
              "hover:bg-hover-ui focus:outline-none focus:ring-2 focus:ring-focus",
              light && "bg-field-02",
              error && "border-support-error focus:ring-support-error",
              !value && "text-text-03"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {value ? formatDate(value) : <span>{placeholder}</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0 bg-layer-01 border border-ui-03" align="start">
          <Calendar
            mode="single"
            selected={value}
            onSelect={(date) => {
              onChange?.(date);
              setOpen(false);
            }}
            disabled={disabled}
            initialFocus
            classNames={{
              months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
              month: "space-y-4",
              caption: "flex justify-center pt-1 relative items-center px-[var(--spacing-05)] py-[var(--spacing-03)]",
              caption_label: "text-sm font-medium text-text-01",
              nav: "space-x-1 flex items-center",
              nav_button: cn(
                "h-8 w-8 bg-transparent p-0 opacity-50 hover:opacity-100",
                "inline-flex items-center justify-center",
                "text-text-01 hover:bg-hover-ui transition-colors"
              ),
              nav_button_previous: "absolute left-1",
              nav_button_next: "absolute right-1",
              table: "w-full border-collapse space-y-1",
              head_row: "flex",
              head_cell: "text-text-03 w-10 font-normal text-[0.8rem]",
              row: "flex w-full mt-2",
              cell: "relative p-0 text-center text-sm focus-within:relative focus-within:z-20",
              day: cn(
                "h-10 w-10 p-0 font-normal",
                "inline-flex items-center justify-center",
                "text-text-01 hover:bg-hover-ui transition-colors",
                "aria-selected:bg-interactive-01 aria-selected:text-text-04 aria-selected:hover:bg-hover-primary",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              ),
              day_selected: "bg-interactive-01 text-text-04 hover:bg-hover-primary",
              day_today: "bg-layer-accent-01 text-text-01",
              day_outside: "text-text-03 opacity-50",
              day_disabled: "text-text-03 opacity-50",
              day_hidden: "invisible",
            }}
          />
        </PopoverContent>
      </Popover>
      {!error && helperText && (
        <p className="text-text-03 text-xs">{helperText}</p>
      )}
      {error && errorText && (
        <p className="text-support-error text-xs">{errorText}</p>
      )}
    </div>
  );
};
