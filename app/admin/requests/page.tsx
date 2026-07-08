'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Search, Loader2, ChevronLeft, ChevronRight, Inbox } from 'lucide-react';
import { REQUEST_STATUSES, STATUS_LABELS, STATUS_TONE, TYPE_LABELS, typeLabel, type RequestStatus } from '@/lib/constants/requests';
import { cn } from '@/lib/utils';

interface Row {
  _id: string;
  requestId: string;
  type: string;
  name: string;
  phone: string;
  email?: string;
  status: string;
  createdAt: string;
}

export default function AdminRequestsPage() {
  const [status, setStatus] = useState('');
  const [type, setType] = useState('');
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const [data, setData] = useState<{ items: Row[]; total: number; pages: number } | null>(null);
  const [loading, setLoading] = useState(true);

  // Pick up ?status= from overview deep-links on first mount.
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get('status') || '';
    if (s) setStatus(s);
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (status) params.set('status', status);
      if (type) params.set('type', type);
      if (q.trim()) params.set('q', q.trim());
      params.set('page', String(page));
      const res = await fetch(`/api/admin/requests?${params.toString()}`, { cache: 'no-store' });
      setData(await res.json());
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [status, type, q, page]);

  // Debounce search; immediate for filters/page.
  useEffect(() => {
    const t = setTimeout(load, q ? 350 : 0);
    return () => clearTimeout(t);
  }, [load, q]);

  useEffect(() => setPage(1), [status, type, q]);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Requests</h1>
        <p className="text-muted-foreground text-sm mt-1">{data ? `${data.total} total` : 'Loading…'}</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by ID, name, phone, email…"
            className="input pl-10"
          />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="input sm:w-44">
          <option value="">All statuses</option>
          {REQUEST_STATUSES.map((s) => (
            <option key={s} value={s}>{STATUS_LABELS[s]}</option>
          ))}
        </select>
        <select value={type} onChange={(e) => setType(e.target.value)} className="input sm:w-52">
          <option value="">All services</option>
          {Object.entries(TYPE_LABELS).map(([v, label]) => (
            <option key={v} value={v}>{label}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        {loading ? (
          <div className="flex items-center gap-2 text-muted-foreground py-16 justify-center">
            <Loader2 className="w-5 h-5 animate-spin" /> Loading…
          </div>
        ) : !data || data.items.length === 0 ? (
          <div className="py-16 text-center">
            <Inbox className="w-10 h-10 text-muted-foreground/50 mx-auto mb-3" />
            <p className="text-muted-foreground">No requests match your filters.</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {data.items.map((r) => (
              <Link key={r._id} href={`/admin/requests/${r._id}`} className="flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm truncate">{typeLabel(r.type)}</div>
                  <div className="text-xs text-muted-foreground truncate">
                    <span className="font-mono">{r.requestId}</span> · {r.name} · {r.phone}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-semibold', STATUS_TONE[r.status as RequestStatus] || 'bg-muted text-muted-foreground')}>
                    {STATUS_LABELS[r.status as RequestStatus] || r.status}
                  </span>
                  <div className="text-xs text-muted-foreground mt-1">
                    {new Date(r.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      {data && data.pages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-5">
          <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1} className="btn-outline btn-sm disabled:opacity-40">
            <ChevronLeft className="w-4 h-4" /> Prev
          </button>
          <span className="text-sm text-muted-foreground px-2">Page {page} of {data.pages}</span>
          <button onClick={() => setPage((p) => Math.min(data.pages, p + 1))} disabled={page >= data.pages} className="btn-outline btn-sm disabled:opacity-40">
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
