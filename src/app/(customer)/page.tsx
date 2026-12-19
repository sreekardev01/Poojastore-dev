import Link from 'next/link';
import { KITS } from '@/lib/data/kits';
import { formatINR } from '@/lib/utils/currency';

const TRUST_POINTS = [
  {
    title: 'Same-day delivery',
    body: 'Order before 2 PM IST and it arrives today, within our Hyderabad delivery zones.',
  },
  {
    title: 'Exact quantities',
    body: 'Every item and its amount are listed before you buy — no guesswork.',
  },
  {
    title: 'Secure payment',
    body: 'Verified payments and a full record of each order, payment ID included.',
  },
] as const;

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-base">
        <div className="container-pooja grid grid-cols-1 items-center gap-10 py-16 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="inline-block rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent-600">
              Same-day delivery · Hyderabad
            </span>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink md:text-5xl">
              Every ritual, ready in one box
            </h1>
            <p className="mt-4 max-w-md text-base text-umber">
              Curated pooja kits with every item and exact quantity shown upfront. Order
              by 2 PM for delivery the same day — mornings, afternoons, or evenings.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/kits"
                className="rounded-md bg-accent px-6 py-3 font-semibold text-on-accent transition-colors duration-200 ease-in-out-pooja hover:bg-accent-600"
              >
                Browse pooja kits
              </Link>
              <Link
                href="/about"
                className="rounded-md border border-primary/20 px-6 py-3 font-medium text-primary transition-colors duration-200 ease-in-out-pooja hover:bg-primary/10"
              >
                How it works
              </Link>
            </div>
          </div>
          <div className="flex min-h-[300px] items-center justify-center rounded-lg bg-surface text-umber">
            Hero photo — pooja setup
          </div>
        </div>
      </section>

      {/* Kits */}
      <section className="py-14">
        <div className="container-pooja">
          <h2 className="font-display text-3xl font-semibold text-ink">
            Choose your pooja
          </h2>
          <p className="mt-2 text-base text-umber">
            Each kit is a named ritual with everything you need, at the exact amounts.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {KITS.map(kit => (
              <Link
                key={kit.id}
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
                  <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                    {kit.name}
                  </h3>
                  <p className="mt-1 text-sm text-umber">
                    {kit.items.length} items · {kit.occasion}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-lg font-bold tabular-nums text-primary">
                      {formatINR(kit.price)}
                    </span>
                    <span className="text-umber transition-transform duration-200 group-hover:translate-x-0.5">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="bg-surface py-14">
        <div className="container-pooja grid grid-cols-1 gap-6 md:grid-cols-3">
          {TRUST_POINTS.map(point => (
            <div key={point.title} className="flex gap-4">
              <div className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-accent/15 font-semibold text-accent-600">
                ✓
              </div>
              <div>
                <h3 className="font-sans text-base font-semibold text-ink">
                  {point.title}
                </h3>
                <p className="mt-1 text-sm text-umber">{point.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Occasions */}
      <section className="py-14">
        <div className="container-pooja">
          <h2 className="mb-5 font-display text-2xl font-semibold text-ink">
            Shop by occasion
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {['Daily worship', 'Vratams', 'Festivals', 'Gifting', 'House warming'].map(
              occasion => (
                <Link
                  key={occasion}
                  href="/occasions"
                  className="rounded-full bg-accent/15 px-4 py-1.5 text-sm font-semibold text-accent-600 transition-colors duration-200 ease-in-out-pooja hover:bg-accent/25"
                >
                  {occasion}
                </Link>
              )
            )}
          </div>
        </div>
      </section>
    </>
  );
}
