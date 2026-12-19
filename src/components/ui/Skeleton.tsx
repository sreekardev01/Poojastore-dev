import { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  width?: string | number;
  height?: string | number;
  rounded?: 'sm' | 'md' | 'lg' | 'full';
}

export function Skeleton({
  width,
  height,
  rounded = 'md',
  className,
  ...props
}: SkeletonProps) {
  return (
    <div
      style={{ width, height }}
      className={cn(
        'skeleton-shimmer rounded-md bg-surface',
        rounded === 'sm' && 'rounded-sm',
        rounded === 'lg' && 'rounded-lg',
        rounded === 'full' && 'rounded-full',
        className
      )}
      {...props}
    />
  );
}
