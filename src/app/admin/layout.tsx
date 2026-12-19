import type { Metadata } from 'next';
import { AdminShell } from '@/components/layout/admin/AdminShell';

export const metadata: Metadata = {
  title: {
    default: 'PoojaStore Admin',
    template: '%s | PoojaStore Admin',
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
