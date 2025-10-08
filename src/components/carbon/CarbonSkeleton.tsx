import React from 'react';
import { Skeleton } from '../ui/skeleton';
import { cn } from '../ui/utils';

export interface CarbonSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'rect' | 'circle';
  width?: string | number;
  height?: string | number;
}

export const CarbonSkeleton = React.forwardRef<HTMLDivElement, CarbonSkeletonProps>(
  ({ className, variant = 'text', width, height, style, ...props }, ref) => {
    const variants = {
      text: 'h-4 w-full rounded-xs',
      rect: 'h-32 w-full rounded-xs',
      circle: 'h-12 w-12 rounded-full',
    };

    const customStyle = {
      ...style,
      ...(width && { width: typeof width === 'number' ? `${width}px` : width }),
      ...(height && { height: typeof height === 'number' ? `${height}px` : height }),
    };

    return (
      <Skeleton
        ref={ref}
        className={cn(
          'bg-skeleton-01 animate-pulse',
          variants[variant],
          className
        )}
        style={customStyle}
        {...props}
      />
    );
  }
);
CarbonSkeleton.displayName = 'CarbonSkeleton';

// Pre-built skeleton patterns
export const CarbonSkeletonText: React.FC<{ lines?: number; className?: string }> = ({
  lines = 3,
  className,
}) => {
  return (
    <div className={cn('space-y-[var(--spacing-03)]', className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <CarbonSkeleton
          key={i}
          variant="text"
          width={i === lines - 1 ? '80%' : '100%'}
        />
      ))}
    </div>
  );
};
CarbonSkeletonText.displayName = 'CarbonSkeletonText';

export const CarbonSkeletonCard: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={cn('p-[var(--spacing-05)] bg-layer-01 border border-ui-03', className)}>
      <div className="space-y-[var(--spacing-04)]">
        <CarbonSkeleton variant="rect" height={120} />
        <CarbonSkeleton variant="text" width="60%" />
        <CarbonSkeletonText lines={2} />
      </div>
    </div>
  );
};
CarbonSkeletonCard.displayName = 'CarbonSkeletonCard';

export const CarbonSkeletonAvatar: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={cn('flex items-center gap-[var(--spacing-04)]', className)}>
      <CarbonSkeleton variant="circle" />
      <div className="flex-1 space-y-[var(--spacing-02)]">
        <CarbonSkeleton variant="text" width="40%" />
        <CarbonSkeleton variant="text" width="60%" />
      </div>
    </div>
  );
};
CarbonSkeletonAvatar.displayName = 'CarbonSkeletonAvatar';
