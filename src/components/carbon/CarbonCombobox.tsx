import React from 'react';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '../ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Check, ChevronDown } from 'lucide-react';
import { cn } from '../ui/utils';
import { CarbonButton } from './CarbonButton';

export interface CarbonComboboxOption {
  value: string;
  label: string;
}

export interface CarbonComboboxProps {
  options: CarbonComboboxOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  label?: string;
  helperText?: string;
  error?: boolean;
  errorText?: string;
  disabled?: boolean;
  className?: string;
}

export const CarbonCombobox: React.FC<CarbonComboboxProps> = ({
  options,
  value,
  onValueChange,
  placeholder = 'Select option...',
  searchPlaceholder = 'Search...',
  emptyText = 'No option found.',
  label,
  helperText,
  error,
  errorText,
  disabled,
  className,
}) => {
  const [open, setOpen] = React.useState(false);

  const selectedOption = options.find((option) => option.value === value);

  return (
    <div className={cn('w-full', className)}>
      {label && (
        <label className="block mb-[var(--spacing-02)] text-text-02">
          {label}
        </label>
      )}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            role="combobox"
            aria-expanded={open}
            disabled={disabled}
            className={cn(
              'w-full h-10 px-[var(--spacing-04)] flex items-center justify-between bg-field-01 border-b-2 transition-colors',
              'text-text-01 hover:bg-hover-ui focus:outline-none',
              error
                ? 'border-support-error'
                : open
                ? 'border-interactive-01'
                : 'border-ui-04',
              disabled && 'opacity-50 cursor-not-allowed',
              !selectedOption && 'text-text-03'
            )}
          >
            <span className="truncate">
              {selectedOption ? selectedOption.label : placeholder}
            </span>
            <ChevronDown className={cn('ml-2 h-4 w-4 shrink-0 opacity-50 transition-transform', open && 'rotate-180')} />
          </button>
        </PopoverTrigger>
        <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0 bg-layer-01 border border-ui-03 shadow-lg">
          <Command className="bg-transparent">
            <CommandInput 
              placeholder={searchPlaceholder} 
              className="h-10 bg-field-01 border-b border-ui-03 text-text-01 placeholder:text-text-03"
            />
            <CommandList className="max-h-[300px] overflow-auto">
              <CommandEmpty className="py-[var(--spacing-04)] text-center text-text-03">
                {emptyText}
              </CommandEmpty>
              <CommandGroup>
                {options.map((option) => (
                  <CommandItem
                    key={option.value}
                    value={option.value}
                    onSelect={(currentValue) => {
                      onValueChange?.(currentValue === value ? '' : currentValue);
                      setOpen(false);
                    }}
                    className={cn(
                      'flex items-center px-[var(--spacing-04)] py-[var(--spacing-03)] cursor-pointer',
                      'text-text-01 hover:bg-hover-ui',
                      value === option.value && 'bg-layer-accent-01'
                    )}
                  >
                    <Check
                      className={cn(
                        'mr-2 h-4 w-4',
                        value === option.value ? 'opacity-100 text-interactive-01' : 'opacity-0'
                      )}
                    />
                    {option.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      {error && errorText ? (
        <p className="mt-[var(--spacing-02)] text-text-error text-xs">{errorText}</p>
      ) : helperText ? (
        <p className="mt-[var(--spacing-02)] text-text-03 text-xs">{helperText}</p>
      ) : null}
    </div>
  );
};

CarbonCombobox.displayName = 'CarbonCombobox';
