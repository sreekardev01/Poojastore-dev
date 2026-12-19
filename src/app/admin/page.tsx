import { Badge } from '@/components/ui/Badge';

const MODULES = [
  { label: 'Orders', status: 'Upcoming' },
  { label: 'Customers', status: 'Upcoming' },
  { label: 'Products & Inventory', status: 'Upcoming' },
  { label: 'Delivery', status: 'Upcoming' },
  { label: 'Payments', status: 'Upcoming' },
  { label: 'Reports', status: 'Upcoming' },
  { label: 'Settings', status: 'Upcoming' },
] as const;

export default function AdminOverviewPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="font-sans text-2xl font-bold text-ink">
          Overview &amp; Analytics
        </h1>
        <p className="mt-1 text-sm text-umber">
          Live revenue, order and delivery dashboards land with the backend in Phase 5.
          The admin shell and navigation are in place.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MODULES.map(module => (
          <div
            key={module.label}
            className="rounded-lg border border-primary/10 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-sans text-base font-semibold text-ink">
                {module.label}
              </h2>
              <Badge variant="neutral">{module.status}</Badge>
            </div>
            <p className="mt-2 text-sm text-umber">
              Coming in Phase 5 with the order and delivery backend.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
