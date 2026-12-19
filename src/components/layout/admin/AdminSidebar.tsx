'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils/cn';

/**
 * Admin navigation. The Overview landing route exists now; the other modules
 * arrive with the Phase 5 backend, so they are listed but not yet links.
 */
const NAV_ITEMS = [
  { label: 'Overview & Analytics', href: '/admin', live: true },
  { label: 'Orders', href: null, live: false },
  { label: 'Customers', href: null, live: false },
  { label: 'Products & Inventory', href: null, live: false },
  { label: 'Delivery', href: null, live: false },
  { label: 'Payments', href: null, live: false },
  { label: 'Reports', href: null, live: false },
  { label: 'Settings', href: null, live: false },
] as const;

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-60 flex-none flex-col bg-[#0f2530] text-[#c7d6db]">
      <div className="border-b border-white/10 px-5 py-5">
        <Link href="/admin" className="font-display text-xl font-semibold text-white">
          Pooja<span className="text-accent">Store</span>{' '}
          <span className="font-sans text-xs text-[#a9bcc3]">· Admin</span>
        </Link>
      </div>

      <nav aria-label="Admin" className="flex flex-col gap-0.5 py-4">
        {NAV_ITEMS.map(item => {
          const active = item.href === '/admin' ? pathname === '/admin' : false;
          const base =
            'flex items-center border-l-[3px] px-5 py-2.5 text-sm font-medium transition-colors duration-200 ease-in-out-pooja';

          return item.live ? (
            <Link
              key={item.label}
              href={item.href as string}
              className={cn(
                base,
                active
                  ? 'border-accent bg-accent/12 text-white'
                  : 'border-transparent text-[#a9bcc3] hover:text-white'
              )}
            >
              {item.label}
            </Link>
          ) : (
            <span
              key={item.label}
              className={cn(base, 'border-transparent text-[#6f838b] cursor-default')}
              aria-label={`${item.label} — coming in Phase 5`}
              title="Coming in Phase 5"
            >
              {item.label}
            </span>
          );
        })}
      </nav>

      <div className="mt-auto px-5 py-4 text-xs text-[#7f959d]">Local development</div>
    </aside>
  );
}
