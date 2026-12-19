'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils/cn';
import {
  LanguageSelector,
  type LanguageCode,
} from '@/components/layout/LanguageSelector';

const NAV_LINKS = [
  { href: '/kits', label: 'Kits' },
  { href: '/occasions', label: 'Occasions' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const;

interface CustomerHeaderProps {
  lang: LanguageCode;
  onLangChange: (lang: LanguageCode) => void;
  cartCount: number;
}

export function CustomerHeader({ lang, onLangChange, cartCount }: CustomerHeaderProps) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b-2 border-accent bg-white">
      <div className="container-pooja flex items-center justify-between gap-4 py-4">
        <Link href="/" className="font-display text-2xl font-semibold text-primary">
          Pooja<span className="text-accent">Store</span>
        </Link>

        <nav aria-label="Primary" className="hidden gap-7 md:flex">
          {NAV_LINKS.map(link => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm font-medium text-ink transition-colors duration-200 ease-in-out-pooja hover:text-primary',
                  active && 'text-primary'
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSelector value={lang} onChange={onLangChange} />
          <Link
            href="/cart"
            className="relative rounded-md p-2 text-umber transition-colors duration-200 ease-in-out-pooja hover:bg-primary/10 hover:text-primary"
            aria-label={`Cart, ${cartCount} items`}
          >
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path
                d="M4 5h2l2 13h10l2-9H7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="9" cy="20" r="1.4" />
              <circle cx="17" cy="20" r="1.4" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-on-accent">
                {cartCount}
              </span>
            )}
          </Link>
          <Link
            href="/account/signin"
            className="rounded-md border border-primary/20 bg-transparent px-4 py-2 text-sm font-medium text-primary transition-colors duration-200 ease-in-out-pooja hover:bg-primary/10"
          >
            Sign in
          </Link>
        </div>
      </div>
    </header>
  );
}
