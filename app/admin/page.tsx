'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Inbox, Clock, CheckCircle2, Loader2, ArrowRight, LayoutGrid, MapPinned, Wallet, Settings2 } from 'lucide-react';
import { STATUS_LABELS, STATUS_TONE, typeLabel, REQUEST_STATUSES, type RequestStatus } from '@/lib/constants/requests';
import { cn } from '@/lib/utils';

const manageLinks = [
  { href: '/admin/services', label: 'Services', desc: 'Edit service catalog', icon: LayoutGrid, tone: 'text-brand-600 bg-brand-50 dark:bg-brand-950/40' },
  { href: '/admin/tours', label: 'Tour Packages', desc: 'Prices, images & more', icon: MapPinned, tone: 'text-warm-600 bg-warm-50 dark:bg-warm-950/40' },
  { href: '/admin/finance', label: 'Finance', desc: 'Income, expenses, profit', icon: Wallet, tone: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' },
  { href: '/admin/settings', label: 'Site Settings', desc: 'Contact, hours, map', icon: Settings2, tone: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40' },
];

interface Stats {
  total: number;
  byStatus: Record<string, number>;
  byType: Record<string, number>;
  recent: { _id: string; requestId: string; type: string; name: string; status: string; createdAt: string }[];
}

export default function AdminOverviewPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/stats', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => setStats(d))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const inProgress = stats ? (stats.byStatus.pending || 0) + (stats.byStatus.confirmed || 0) + (stats.byStatus.processing || 0) + (stats.byStatus.ready || 0) : 0;
  const completed = stats ? (stats.byStatus.delivered || 0) + (stats.byStatus.completed || 0) : 0;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold">Overview</h1>
        <p className="text-muted-foreground text-sm mt-1">Live snapshot of all service requests.</p>
      </div>

      {/* Manage shortcuts */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-8">
        {manageLinks.map((m) => (
          <Link key={m.href} href={m.href} className="group p-4 rounded-2xl border border-border bg-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all">
            <span className={cn('w-10 h-10 rounded-xl flex items-center justify-center mb-3', m.tone)}><m.icon className="w-5 h-5" /></span>
            <div className="font-bold text-sm flex items-center gap-1">{m.label}<ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" /></div>
            <div className="text-xs text-muted-foreground mt-0.5">{m.desc}</div>
          </Link>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center gap-2 text-muted-foreground py-16 justify-center">
          <Loader2 className="w-5 h-5 animate-spin" /> Loading…
        </div>
      ) : !stats ? (
        <div className="p-6 rounded-2xl border border-border bg-card text-muted-foreground">Could not load stats.</div>
      ) : (
        <div className="space-y-8">
          {/* Stat tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: Inbox, label: 'Total Requests', value: stats.total, tone: 'text-brand-600 bg-brand-50 dark:bg-brand-950/40' },
              { icon: Clock, label: 'In Progress', value: inProgress, tone: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40' },
              { icon: CheckCircle2, label: 'Completed', value: completed, tone: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40' },
            ].map((s) => (
              <div key={s.label} className="p-5 rounded-2xl border border-border bg-card">
                <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center mb-3', s.tone)}>
                  <s.icon className="w-5 h-5" />
                </div>
                <div className="text-3xl font-bold">{s.value}</div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>

          {/* By status */}
          <div>
            <h2 className="text-lg font-bold mb-3">By status</h2>
            <div className="flex flex-wrap gap-2">
              {REQUEST_STATUSES.map((st: RequestStatus) => (
                <Link
                  key={st}
                  href={`/admin/requests?status=${st}`}
                  className={cn('inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold', STATUS_TONE[st])}
                >
                  {STATUS_LABELS[st]} <span className="font-bold">{stats.byStatus[st] || 0}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Recent */}
          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-border">
              <h2 className="font-bold">Recent requests</h2>
              <Link href="/admin/requests" className="text-sm font-semibold text-brand-600 inline-flex items-center gap-1 hover:gap-1.5 transition-all">
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            {stats.recent.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground text-sm">No requests yet.</div>
            ) : (
              <div className="divide-y divide-border">
                {stats.recent.map((r) => (
                  <Link key={r._id} href={`/admin/requests/${r._id}`} className="flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm truncate">{typeLabel(r.type)}</div>
                      <div className="text-xs text-muted-foreground">
                        <span className="font-mono">{r.requestId}</span> · {r.name}
                      </div>
                    </div>
                    <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-semibold shrink-0', STATUS_TONE[r.status as RequestStatus] || 'bg-muted text-muted-foreground')}>
                      {STATUS_LABELS[r.status as RequestStatus] || r.status}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
