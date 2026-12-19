import Link from 'next/link';

const FOOTER_COLUMNS = [
  {
    title: 'Shop',
    links: [
      { href: '/kits', label: 'All kits' },
      { href: '/occasions', label: 'Occasions' },
    ],
  },
  {
    title: 'Delivery',
    links: [
      { href: '/delivery', label: 'Serviceable areas' },
      { href: '/delivery', label: 'Slots & cutoff' },
    ],
  },
  {
    title: 'Account',
    links: [
      { href: '/account/signin', label: 'Sign in' },
      { href: '/account/orders', label: 'Track order' },
    ],
  },
] as const;

export function CustomerFooter() {
  return (
    <footer className="mt-16 bg-primary text-on-primary">
      <div className="container-pooja grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:pr-6">
          <div className="font-display text-2xl font-semibold">
            Pooja<span className="text-accent">Store</span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-on-primary/70">
            Curated pooja kits, delivered same-day across Hyderabad.
          </p>
        </div>

        {FOOTER_COLUMNS.map(column => (
          <div key={column.title}>
            <h4 className="mb-2 font-sans text-xs font-semibold uppercase tracking-widest text-accent">
              {column.title}
            </h4>
            <ul className="space-y-2">
              {column.links.map(link => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-on-primary/80 transition-colors duration-200 ease-in-out-pooja hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-on-primary/15">
        <div className="container-pooja flex flex-col gap-2 py-4 text-xs text-on-primary/60 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 PoojaStore · English · తెలుగు · हिंदी</span>
          <span>2 PM same-day delivery cutoff · Hyderabad</span>
        </div>
      </div>
    </footer>
  );
}
