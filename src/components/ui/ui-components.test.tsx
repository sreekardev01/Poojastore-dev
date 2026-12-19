import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';
import { Input } from './Input';
import { Badge } from './Badge';
import { Skeleton } from './Skeleton';
import { Tabs } from './Tabs';

describe('ui components', () => {
  describe('Button', () => {
    it('renders its label', () => {
      render(<Button>Add to cart</Button>);
      expect(screen.getByRole('button', { name: 'Add to cart' })).toBeInTheDocument();
    });

    it('applies the accent variant classes', () => {
      const { container } = render(<Button variant="accent">Buy now</Button>);
      const button = container.querySelector('button')!;
      expect(button.className).toContain('bg-accent');
    });

    it('is disabled and shows a spinner while loading', () => {
      const { container } = render(<Button isLoading>Paying</Button>);
      const button = container.querySelector('button')!;
      expect(button).toBeDisabled();
      expect(container.querySelector('.animate-spin')).toBeInTheDocument();
    });
  });

  describe('Input', () => {
    it('associates the label with the input', () => {
      render(<Input label="Email" />);
      const input = screen.getByLabelText('Email');
      expect(input).toBeInstanceOf(HTMLInputElement);
    });

    it('shows helper text when there is no error', () => {
      render(<Input helperText="We never share this" />);
      expect(screen.getByText('We never share this')).toBeInTheDocument();
    });

    it('shows the inline error instead of helper text', () => {
      render(<Input label="Name" helperText="Hint" error="Required" />);
      expect(screen.getByText('Required')).toBeInTheDocument();
      expect(screen.queryByText('Hint')).not.toBeInTheDocument();
    });
  });

  describe('Badge', () => {
    it('renders with a default neutral variant', () => {
      const { container } = render(<Badge>Festival</Badge>);
      expect(container.querySelector('span')!.className).toContain('rounded-full');
    });

    it('applies the occasion tint', () => {
      const { container } = render(<Badge variant="occasion">Vratam</Badge>);
      expect(container.querySelector('span')!.className).toContain('bg-accent/15');
    });
  });

  describe('Skeleton', () => {
    it('renders a shimmer placeholder', () => {
      const { container } = render(<Skeleton width={200} height={40} />);
      const el = container.firstChild as HTMLElement;
      expect(el.className).toContain('skeleton-shimmer');
      expect(el.getAttribute('style')).toContain('200px');
    });
  });

  describe('Tabs', () => {
    it('fires onChange with the tab id', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(
        <Tabs
          items={[
            { id: 'morning', label: 'Morning' },
            { id: 'evening', label: 'Evening' },
          ]}
          activeId="morning"
          onChange={onChange}
        />
      );
      await user.click(screen.getByRole('tab', { name: 'Evening' }));
      expect(onChange).toHaveBeenCalledWith('evening');
    });
  });
});
