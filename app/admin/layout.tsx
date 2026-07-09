import { requireAdmin } from '@/lib/auth/guards';
import { AdminSidebar } from '@/components/admin/AdminSidebar';

export const dynamic = 'force-dynamic';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  return (
    <div className="container-x py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        <AdminSidebar adminName={admin.name} />
        <main className="flex-1 min-w-0 min-h-[calc(100vh-13rem)]">{children}</main>
      </div>
    </div>
  );
}
