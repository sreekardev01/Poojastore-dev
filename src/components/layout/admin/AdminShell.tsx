'use client';

import { AdminSidebar } from '@/components/layout/admin/AdminSidebar';

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[240px_1fr]">
      <AdminSidebar />
      <div className="flex min-w-0 flex-col bg-[#f4f1ea]">
        <div className="sticky top-0 z-40 flex items-center justify-between gap-4 border-b border-primary/10 bg-white px-6 py-3.5">
          <h1 className="font-sans text-lg font-bold text-ink">PoojaStore Admin</h1>
          <div className="flex items-center gap-3">
            <input
              type="search"
              placeholder="Search orders, customers, pincodes…"
              aria-label="Global search"
              className="h-9 w-full max-w-[320px] rounded-md border border-primary/20 px-3 text-sm outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/40"
            />
            <span className="hidden text-xs text-umber sm:inline">Admin · Dev</span>
          </div>
        </div>
        <div className="flex-1 p-6">{children}</div>
      </div>
    </div>
  );
}
