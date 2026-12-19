import { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

export interface TabItem {
  id: string;
  label: string;
  content?: ReactNode;
}

export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  variant?: 'tabs' | 'segmented';
}

export function Tabs({
  items,
  activeId,
  onChange,
  variant = 'tabs',
  className,
  ...props
}: TabsProps) {
  return (
    <div
      className={cn(
        variant === 'segmented'
          ? 'inline-flex rounded-full border border-primary/15 bg-surface p-1'
          : 'border-b border-primary/15',
        className
      )}
      {...props}
    >
      <div
        role={variant === 'segmented' ? 'group' : 'tablist'}
        className={cn(variant === 'tabs' && 'flex gap-8 overflow-x-auto')}
      >
        {items.map(tab => {
          const isActive = tab.id === activeId;
          const isSegmented = variant === 'segmented';
          return (
            <button
              key={tab.id}
              type="button"
              role={isSegmented ? undefined : 'tab'}
              aria-selected={isActive}
              onClick={() => onChange(tab.id)}
              className={cn(
                'shrink-0 text-sm font-medium transition-colors duration-200 ease-in-out-pooja focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
                isSegmented
                  ? cn(
                      'rounded-full px-4 py-2',
                      isActive
                        ? 'bg-primary text-on-primary'
                        : 'text-umber hover:text-primary'
                    )
                  : cn(
                      'border-b-2 px-1 py-3',
                      isActive
                        ? 'border-accent text-primary'
                        : 'border-transparent text-umber hover:text-primary'
                    )
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function TabPanel({
  children,
  hidden,
  ...props
}: { children?: ReactNode; hidden?: boolean } & HTMLAttributes<HTMLDivElement>) {
  if (hidden) return null;
  return <div {...props}>{children}</div>;
}
