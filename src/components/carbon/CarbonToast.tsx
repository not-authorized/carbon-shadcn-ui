import React from 'react';
import { Toaster as Sonner, toast as sonnerToast } from 'sonner@2.0.3';
import { cn } from '../ui/utils';

export interface CarbonToasterProps {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'top-center' | 'bottom-center';
  className?: string;
}

export const CarbonToaster: React.FC<CarbonToasterProps> = ({
  position = 'bottom-right',
  className,
}) => {
  return (
    <Sonner
      position={position}
      className={cn('toaster', className)}
      toastOptions={{
        classNames: {
          toast: 'bg-layer-01 border border-ui-03 text-text-01 shadow-lg',
          title: 'text-text-01',
          description: 'text-text-02',
          actionButton: 'bg-interactive-01 text-text-04 hover:bg-hover-primary',
          cancelButton: 'bg-interactive-02 text-text-04 hover:bg-hover-secondary',
          closeButton: 'bg-ui-01 border border-ui-03 text-icon-01 hover:bg-hover-ui',
          success: 'border-l-4 border-l-support-success',
          error: 'border-l-4 border-l-support-error',
          warning: 'border-l-4 border-l-support-warning',
          info: 'border-l-4 border-l-support-info',
        },
      }}
    />
  );
};
CarbonToaster.displayName = 'CarbonToaster';

// Export toast functions
export const toast = {
  message: (message: string, options?: any) => sonnerToast(message, options),
  success: (message: string, options?: any) => sonnerToast.success(message, options),
  error: (message: string, options?: any) => sonnerToast.error(message, options),
  warning: (message: string, options?: any) => sonnerToast.warning(message, options),
  info: (message: string, options?: any) => sonnerToast.info(message, options),
  promise: sonnerToast.promise,
  loading: (message: string, options?: any) => sonnerToast.loading(message, options),
  dismiss: sonnerToast.dismiss,
};
