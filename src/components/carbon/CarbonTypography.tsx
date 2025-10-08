import React from 'react';
import { cn } from '../ui/utils';

type TypographyVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body' | 'caption' | 'label' | 'code' | 'helper';
type TypographyElement = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div' | 'label' | 'code';

export interface CarbonTypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant;
  as?: TypographyElement;
}

const variantStyles: Record<TypographyVariant, string> = {
  h1: '',
  h2: '',
  h3: '',
  h4: '',
  h5: '',
  h6: '',
  body: '',
  caption: 'text-xs text-text-02',
  label: 'text-xs font-medium text-text-01',
  code: 'font-mono text-sm bg-layer-01 px-1 py-0.5 rounded',
  helper: 'text-xs text-text-02',
};

const defaultElements: Record<TypographyVariant, TypographyElement> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  h5: 'h5',
  h6: 'h6',
  body: 'p',
  caption: 'p',
  label: 'label',
  code: 'code',
  helper: 'p',
};

export const CarbonTypography = React.forwardRef<HTMLElement, CarbonTypographyProps>(
  ({ variant = 'body', as, className, children, ...props }, ref) => {
    const Component = (as || defaultElements[variant]) as any;

    return (
      <Component
        ref={ref}
        className={cn(variantStyles[variant], className)}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

CarbonTypography.displayName = 'CarbonTypography';

// Convenience components for common typography elements
export const CarbonHeading1 = React.forwardRef<HTMLHeadingElement, Omit<CarbonTypographyProps, 'variant'>>(
  ({ className, ...props }, ref) => (
    <CarbonTypography ref={ref} variant="h1" as="h1" className={className} {...props} />
  )
);
CarbonHeading1.displayName = 'CarbonHeading1';

export const CarbonHeading2 = React.forwardRef<HTMLHeadingElement, Omit<CarbonTypographyProps, 'variant'>>(
  ({ className, ...props }, ref) => (
    <CarbonTypography ref={ref} variant="h2" as="h2" className={className} {...props} />
  )
);
CarbonHeading2.displayName = 'CarbonHeading2';

export const CarbonHeading3 = React.forwardRef<HTMLHeadingElement, Omit<CarbonTypographyProps, 'variant'>>(
  ({ className, ...props }, ref) => (
    <CarbonTypography ref={ref} variant="h3" as="h3" className={className} {...props} />
  )
);
CarbonHeading3.displayName = 'CarbonHeading3';

export const CarbonBodyText = React.forwardRef<HTMLParagraphElement, Omit<CarbonTypographyProps, 'variant'>>(
  ({ className, ...props }, ref) => (
    <CarbonTypography ref={ref} variant="body" as="p" className={className} {...props} />
  )
);
CarbonBodyText.displayName = 'CarbonBodyText';

export const CarbonCaption = React.forwardRef<HTMLParagraphElement, Omit<CarbonTypographyProps, 'variant'>>(
  ({ className, ...props }, ref) => (
    <CarbonTypography ref={ref} variant="caption" as="p" className={className} {...props} />
  )
);
CarbonCaption.displayName = 'CarbonCaption';
