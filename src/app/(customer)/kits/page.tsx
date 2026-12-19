import type { Metadata } from 'next';
import { KITS } from '@/lib/data/kits';
import { KitsCatalogue } from '@/components/customer/KitsCatalogue';

export const metadata: Metadata = {
  title: 'Pooja Kits | PoojaStore',
  description:
    'Browse every curated pooja kit. Each is a complete named ritual with exact items and quantities.',
};

export default function KitsPage() {
  return (
    <div className="container-pooja py-10">
      <h1 className="font-display text-4xl font-semibold text-ink">Pooja Kits</h1>
      <p className="mt-2 max-w-2xl text-base text-umber">
        {KITS.length} curated kits, each a complete named pooja with exact items and
        quantities.
      </p>
      <div className="mt-6">
        <KitsCatalogue />
      </div>
      <p className="mt-10 text-center text-sm text-umber">
        Delivery only within serviceable Hyderabad pincodes · check your pincode at
        checkout.
      </p>
    </div>
  );
}
