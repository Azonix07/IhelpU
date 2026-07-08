'use client';

import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Loader2, MessageSquare, Phone, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Lead {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  service?: string;
  message?: string;
  source: string;
  status: 'new' | 'contacted' | 'closed';
  createdAt: string;
}

const STATUS_OPTIONS: Lead['status'][] = ['new', 'contacted', 'closed'];
const STATUS_TONE: Record<Lead['status'], string> = {
  new: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300',
  contacted: 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300',
  closed: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300',
};

export default function AdminLeadsPage() {
  const [status, setStatus] = useState('');
  const [data, setData] = useState<{ items: Lead[]; total: number } | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (status) params.set('status', status);
      const res = await fetch(`/api/admin/leads?${params.toString()}`, { cache: 'no-store' });
      setData(await res.json());
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [status]);

  useEffect(() => {
    load();
  }, [load]);

  const changeStatus = async (id: string, next: Lead['status']) => {
    // optimistic
    setData((d) => (d ? { ...d, items: d.items.map((l) => (l._id === id ? { ...l, status: next } : l)) } : d));
    try {
      const res = await fetch(`/api/admin/leads/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: next }),
      });
      if (!res.ok) throw new Error();
      toast.success('Lead updated');
    } catch {
      toast.error('Could not update lead');
      load();
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Enquiries</h1>
          <p className="text-muted-foreground text-sm mt-1">{data ? `${data.total} total` : 'Loading…'}</p>
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="input sm:w-44">
          <option value="">All statuses</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>
          ))}
        </select>
      </div>

      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        {loading ? (
          <div className="flex items-center gap-2 text-muted-foreground py-16 justify-center">
            <Loader2 className="w-5 h-5 animate-spin" /> Loading…
          </div>
        ) : !data || data.items.length === 0 ? (
          <div className="py-16 text-center">
            <MessageSquare className="w-10 h-10 text-muted-foreground/50 mx-auto mb-3" />
            <p className="text-muted-foreground">No enquiries yet.</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {data.items.map((l) => (
              <div key={l._id} className="p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold">{l.name}</span>
                      <span className="text-[10px] uppercase tracking-wide font-bold text-muted-foreground bg-muted px-1.5 py-0.5 rounded">{l.source}</span>
                      {l.service && <span className="badge-soft">{l.service}</span>}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1.5">
                      <a href={`tel:${l.phone}`} className="inline-flex items-center gap-1 hover:text-brand-600"><Phone className="w-3 h-3" /> {l.phone}</a>
                      {l.email && <a href={`mailto:${l.email}`} className="inline-flex items-center gap-1 hover:text-brand-600"><Mail className="w-3 h-3" /> {l.email}</a>}
                      <span>{new Date(l.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                    </div>
                    {l.message && <p className="text-sm text-foreground/80 mt-2">{l.message}</p>}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className={cn('inline-flex px-2.5 py-1 rounded-full text-xs font-semibold', STATUS_TONE[l.status])}>{l.status}</span>
                    <select
                      value={l.status}
                      onChange={(e) => changeStatus(l._id, e.target.value as Lead['status'])}
                      className="h-9 rounded-lg border-2 border-border bg-background text-xs font-medium px-2"
                      aria-label="Change lead status"
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
