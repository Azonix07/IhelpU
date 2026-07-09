'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Inbox, MessageSquare, MapPinned, Settings2, ArrowLeft, Shield, LayoutGrid, Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';

const links = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard, exact: true },
  { href: '/admin/requests', label: 'Requests', icon: Inbox },
  { href: '/admin/leads', label: 'Enquiries', icon: MessageSquare },
  { href: '/admin/services', label: 'Services', icon: LayoutGrid },
  { href: '/admin/tours', label: 'Tour Packages', icon: MapPinned },
  { href: '/admin/finance', label: 'Finance', icon: Wallet },
  { href: '/admin/settings', label: 'Site Settings', icon: Settings2 },
];

export function AdminSidebar({ adminName }: { adminName: string }) {
  const pathname = usePathname();

  return (
    <aside className="lg:w-60 shrink-0">
      <div className="lg:sticky lg:top-24 space-y-4">
        <div className="flex items-center gap-2.5 px-1">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center">
            <Shield className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold leading-tight">Admin Portal</div>
            <div className="text-xs text-muted-foreground truncate">{adminName}</div>
          </div>
        </div>

        <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible">
          {links.map(({ href, label, icon: Icon, exact }) => {
            const active = exact ? pathname === href : pathname === href || pathname.startsWith(href + '/');
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  'flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap',
                  active ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300' : 'text-foreground/70 hover:bg-muted'
                )}
              >
                <Icon className="w-4 h-4" /> {label}
              </Link>
            );
          })}
        </nav>

        <Link href="/" className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:bg-muted transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to site
        </Link>
      </div>
    </aside>
  );
}
