import { InputHTMLAttributes, forwardRef, useId } from 'react';
import { cn } from '@/lib/utils/cn';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, id, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id || generatedId;

    return (
      <div className="flex flex-col gap-2">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-ink">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'h-12 w-full rounded-md border bg-white px-4 text-base text-ink transition-colors duration-200 ease-in-out-pooja focus:outline-none focus:ring-2 focus:ring-primary/50',
            error ? 'border-error' : 'border-primary/20',
            className
          )}
          {...props}
        />
        {helperText && !error && (
          <span className="text-sm text-umber">{helperText}</span>
        )}
        {error && (
          <span role="alert" className="text-sm font-medium text-error">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
