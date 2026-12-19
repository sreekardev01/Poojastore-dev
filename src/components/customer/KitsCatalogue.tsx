'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { KITS, type Kit } from '@/lib/data/kits';
import { formatINR } from '@/lib/utils/currency';
import { cn } from '@/lib/utils/cn';

function KitCard({ kit }: { kit: Kit }) {
  return (
    <Link
      href={`/kits/${kit.slug}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-primary/10 bg-white shadow-sm transition-transform duration-200 ease-in-out-pooja hover:-translate-y-1 hover:shadow-md"
    >
      <div className="flex h-44 items-center justify-center bg-gradient-to-br from-surface to-primary/10 px-4 text-center font-display text-lg font-semibold text-ink/70">
        {kit.name}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <span className="inline-flex w-fit rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-semibold text-accent-600">
          {kit.occasion}
        </span>
        <h3 className="mt-2 font-display text-xl font-semibold text-ink">{kit.name}</h3>
        <p className="mt-1 text-sm text-umber">{kit.items.length} items</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-bold tabular-nums text-primary">
            {formatINR(kit.price)}
          </span>
          <span className="text-sm font-semibold text-primary">View kit →</span>
        </div>
      </div>
    </Link>
  );
}

export function KitsCatalogue() {
  const [active, setActive] = useState<string>('all');

  const occasions = useMemo(
    () => ['all', ...Array.from(new Set(KITS.map(k => k.occasion)))],
    []
  );

  const visible = active === 'all' ? KITS : KITS.filter(kit => kit.occasion === active);

  return (
    <div>
      <div
        className="flex flex-wrap gap-2.5"
        role="group"
        aria-label="Filter by occasion"
      >
        {occasions.map(occasion => {
          const isActive = occasion === active;
          const label = occasion === 'all' ? 'All kits' : occasion;
          return (
            <button
              key={occasion}
              type="button"
              onClick={() => setActive(occasion)}
              aria-pressed={isActive}
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 ease-in-out-pooja',
                isActive
                  ? 'border-primary bg-primary text-on-primary'
                  : 'border-primary/20 bg-white text-umber hover:bg-primary/10 hover:text-primary'
              )}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map(kit => (
          <KitCard key={kit.id} kit={kit} />
        ))}
      </div>

      {visible.length === 0 && (
        <p className="py-16 text-center text-umber">No kits match this filter yet.</p>
      )}
    </div>
  );
}
