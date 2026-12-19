import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getKitBySlug, KITS } from '@/lib/data/kits';
import { formatINR } from '@/lib/utils/currency';

interface Params {
  slug: string;
}

export function generateStaticParams(): Params[] {
  return KITS.map(kit => ({ slug: kit.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const kit = getKitBySlug(slug);
  if (!kit) return {};
  return {
    title: `${kit.name} | PoojaStore`,
    description: kit.description,
  };
}

export default async function KitPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const kit = getKitBySlug(slug);

  if (!kit) {
    notFound();
  }

  return (
    <div className="container-pooja py-8">
      <nav aria-label="Breadcrumb" className="text-sm text-umber">
        <Link href="/" className="text-primary hover:text-primary-600">
          Home
        </Link>{' '}
        /{' '}
        <Link href="/kits" className="text-primary hover:text-primary-600">
          Kits
        </Link>{' '}
        / <span className="text-ink">{kit.name}</span>
      </nav>

      <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Gallery */}
        <div>
          <div
            role="img"
            aria-label={`${kit.name} contents`}
            className="flex aspect-[4/3] items-center justify-center rounded-lg bg-gradient-to-br from-surface to-primary/10 px-6 text-center font-display text-2xl font-semibold text-ink/70"
          >
            {kit.name}
          </div>
        </div>

        {/* Details */}
        <div>
          <span className="inline-block rounded-full bg-accent/15 px-3 py-1 text-sm font-semibold text-accent-600">
            {kit.occasion}
          </span>
          <h1 className="mt-4 font-display text-4xl font-semibold text-ink">
            {kit.name}
          </h1>
          <p className="mt-3 text-base text-umber">{kit.description}</p>

          <div className="mt-6 flex items-baseline justify-between border-y border-primary/10 py-4">
            <span className="text-lg font-semibold text-umber">Price</span>
            <span className="text-3xl font-bold tabular-nums text-primary">
              {formatINR(kit.price)}
            </span>
          </div>

          <p className="mt-4 text-sm text-umber">
            {kit.items.length} items included · delivered same-day across serviceable
            Hyderabad pincodes (order before 2 PM).
          </p>

          <Link
            href="/cart"
            className="mt-6 inline-block w-full rounded-md bg-accent px-6 py-3 text-center font-semibold text-on-accent transition-colors duration-200 ease-in-out-pooja hover:bg-accent-600 sm:w-auto"
          >
            Add to cart
          </Link>
        </div>
      </div>

      {/* Items table */}
      <section className="mt-14">
        <h2 className="font-display text-2xl font-semibold text-ink">
          What&apos;s in this kit
        </h2>
        <p className="mt-2 text-base text-umber">
          All items included, at the exact quantities. Nothing to gather separately.
        </p>

        <div className="mt-5 overflow-hidden rounded-lg border border-primary/10 bg-white">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-primary/10 bg-surface/60 text-sm">
                <th scope="col" className="px-5 py-3 font-semibold text-ink">
                  Item
                </th>
                <th scope="col" className="px-5 py-3 text-right font-semibold text-ink">
                  Quantity
                </th>
                <th scope="col" className="px-5 py-3 font-semibold text-ink">
                  Unit
                </th>
              </tr>
            </thead>
            <tbody>
              {kit.items.map(item => (
                <tr key={item.name} className="border-b border-primary/5 last:border-0">
                  <td className="px-5 py-3 text-ink">{item.name}</td>
                  <td className="px-5 py-3 text-right tabular-nums text-ink">
                    {item.quantity}
                  </td>
                  <td className="px-5 py-3 text-umber">{item.unit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
