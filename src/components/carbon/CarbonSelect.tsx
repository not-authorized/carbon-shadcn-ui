import React from 'react';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { ChevronDown } from 'lucide-react';

export interface CarbonSelectProps {
  label?: string;
  helperText?: string;
  error?: boolean;
  errorText?: string;
  placeholder?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  children?: React.ReactNode;
  disabled?: boolean;
  light?: boolean;
}

export function CarbonSelect({
  label,
  helperText,
  error,
  errorText,
  placeholder = 'Select an option',
  value,
  onValueChange,
  children,
  disabled,
  light,
}: CarbonSelectProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block mb-[var(--spacing-02)] text-text-02">
          {label}
        </label>
      )}
      <div className="relative">
        <Select value={value} onValueChange={onValueChange} disabled={disabled}>
          <SelectTrigger
            className={`
              w-full h-10 px-[var(--spacing-04)] border-0 border-b-2 outline-none rounded-none
              ${light ? 'bg-field-02 border-ui-03' : 'bg-field-01 border-ui-03'}
              ${error ? '!border-support-error' : 'focus:border-interactive-01'}
              text-text-01 transition-colors
              hover:bg-hover-ui
              disabled:opacity-50 disabled:cursor-not-allowed
            `}
          >
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent className="bg-layer-01 border border-ui-03 shadow-lg rounded-none p-0 min-w-[8rem]">
            {children}
          </SelectContent>
        </Select>
      </div>
      {!error && helperText && (
        <p className="mt-[var(--spacing-02)] text-text-03 text-xs">{helperText}</p>
      )}
      {error && errorText && (
        <p className="mt-[var(--spacing-02)] text-support-error text-xs">{errorText}</p>
      )}
    </div>
  );
}

export function CarbonSelectGroup({ children, label }: { children: React.ReactNode; label?: string }) {
  return (
    <SelectGroup>
      {label && <CarbonSelectLabel>{label}</CarbonSelectLabel>}
      {children}
    </SelectGroup>
  );
}

export function CarbonSelectLabel({ children }: { children: React.ReactNode }) {
  return (
    <SelectLabel className="px-[var(--spacing-04)] py-[var(--spacing-02)] text-text-03 text-xs uppercase tracking-wide">
      {children}
    </SelectLabel>
  );
}

export function CarbonSelectItem({
  value,
  children,
  disabled,
}: {
  value: string;
  children: React.ReactNode;
  disabled?: boolean;
}) {
  return (
    <SelectItem
      value={value}
      disabled={disabled}
      className="
        px-[var(--spacing-04)] py-[var(--spacing-03)] text-text-01 cursor-pointer
        hover:bg-hover-ui focus:bg-hover-ui outline-none rounded-none
        data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed
        data-[state=checked]:bg-layer-accent-01
      "
    >
      {children}
    </SelectItem>
  );
}