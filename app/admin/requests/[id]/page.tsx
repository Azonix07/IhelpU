'use client';

import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { ArrowLeft, Loader2, User, Phone, Mail, Clock, CheckCircle2, FileText, Send } from 'lucide-react';
import { REQUEST_STATUSES, STATUS_LABELS, STATUS_TONE, typeLabel, type RequestStatus } from '@/lib/constants/requests';
import { cn } from '@/lib/utils';

interface RequestDoc {
  _id: string;
  requestId: string;
  type: string;
  name: string;
  phone: string;
  email?: string;
  status: string;
  data: Record<string, unknown>;
  timeline: { status: string; message: string; date: string }[];
  createdAt: string;
}

function humanKey(k: string) {
  return k.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase());
}

function DataValue({ value }: { value: unknown }) {
  if (value == null || value === '') return <span className="text-muted-foreground">—</span>;
  if (Array.isArray(value)) {
    // documents: [{ url, name }]
    return (
      <div className="flex flex-wrap gap-2">
        {value.map((v, i) =>
          v && typeof v === 'object' && 'url' in (v as Record<string, unknown>) ? (
            <a key={i} href={String((v as Record<string, unknown>).url)} target="_blank" rel="noopener noreferrer" className="badge-soft hover:bg-brand-50 dark:hover:bg-brand-950/40">
              <FileText className="w-3 h-3" /> {String((v as Record<string, unknown>).name || `File ${i + 1}`)}
            </a>
          ) : (
            <span key={i} className="badge-soft">{String(v)}</span>
          )
        )}
      </div>
    );
  }
  if (typeof value === 'object') {
    return (
      <div className="space-y-1">
        {Object.entries(value as Record<string, unknown>).map(([k, v]) => (
          <div key={k} className="text-sm">
            <span className="text-muted-foreground">{humanKey(k)}:</span> <span className="font-medium">{String(v)}</span>
          </div>
        ))}
      </div>
    );
  }
  return <span className="font-medium break-words">{String(value)}</span>;
}

export default function AdminRequestDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [req, setReq] = useState<RequestDoc | null>(null);
  const [loading, setLoading] = useState(true);
  const [newStatus, setNewStatus] = useState<RequestStatus>('processing');
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/admin/requests/${id}`, { cache: 'no-store' });
      const json = await res.json();
      if (res.ok) {
        setReq(json.request);
        setNewStatus(json.request.status);
      }
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  const updateStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/requests/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus, message: message.trim() || undefined }),
      });
      if (!res.ok) throw new Error();
      toast.success(`Status updated to ${STATUS_LABELS[newStatus]}${req?.email ? ' — customer notified' : ''}`);
      setMessage('');
      await load();
    } catch {
      toast.error('Could not update status.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-muted-foreground py-16 justify-center">
        <Loader2 className="w-5 h-5 animate-spin" /> Loading…
      </div>
    );
  }
  if (!req) {
    return (
      <div>
        <Link href="/admin/requests" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground mb-4 hover:text-foreground"><ArrowLeft className="w-4 h-4" /> Back</Link>
        <div className="p-6 rounded-2xl border border-border bg-card text-muted-foreground">Request not found.</div>
      </div>
    );
  }

  const dataEntries = Object.entries(req.data || {}).filter(([, v]) => v != null && v !== '');

  return (
    <div>
      <Link href="/admin/requests" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground mb-4 hover:text-foreground">
        <ArrowLeft className="w-4 h-4" /> Back to requests
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold">{typeLabel(req.type)}</h1>
          <div className="text-sm text-muted-foreground font-mono mt-1">{req.requestId}</div>
        </div>
        <span className={cn('inline-flex px-3 py-1.5 rounded-full text-sm font-semibold', STATUS_TONE[req.status as RequestStatus])}>
          {STATUS_LABELS[req.status as RequestStatus] || req.status}
        </span>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Customer */}
          <div className="p-5 rounded-2xl border border-border bg-card">
            <h2 className="font-bold mb-3">Customer</h2>
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2"><User className="w-4 h-4 text-muted-foreground" /> {req.name}</div>
              <a href={`tel:${req.phone}`} className="flex items-center gap-2 hover:text-brand-600"><Phone className="w-4 h-4 text-muted-foreground" /> {req.phone}</a>
              {req.email && <a href={`mailto:${req.email}`} className="flex items-center gap-2 hover:text-brand-600"><Mail className="w-4 h-4 text-muted-foreground" /> {req.email}</a>}
              <div className="flex items-center gap-2 text-muted-foreground"><Clock className="w-4 h-4" /> {new Date(req.createdAt).toLocaleString('en-IN')}</div>
            </div>
          </div>

          {/* Request details */}
          {dataEntries.length > 0 && (
            <div className="p-5 rounded-2xl border border-border bg-card">
              <h2 className="font-bold mb-3">Details</h2>
              <div className="space-y-3">
                {dataEntries.map(([k, v]) => (
                  <div key={k} className="grid sm:grid-cols-[160px_1fr] gap-1 sm:gap-3 border-b border-border/50 pb-3 last:border-0 last:pb-0">
                    <div className="text-sm font-semibold text-muted-foreground">{humanKey(k)}</div>
                    <div className="text-sm"><DataValue value={v} /></div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: actions + timeline */}
        <div className="space-y-6">
          {/* Update status */}
          <form onSubmit={updateStatus} className="p-5 rounded-2xl border-2 border-brand-200 dark:border-brand-900 bg-brand-50/40 dark:bg-brand-950/20">
            <h2 className="font-bold mb-3">Update status</h2>
            <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">New status</label>
            <select value={newStatus} onChange={(e) => setNewStatus(e.target.value as RequestStatus)} className="input mt-1 mb-3">
              {REQUEST_STATUSES.map((s) => (
                <option key={s} value={s}>{STATUS_LABELS[s]}</option>
              ))}
            </select>
            <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Message (optional)</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
              placeholder="Custom note for the customer (a default is used if empty)"
              className="input resize-none mt-1 mb-3 py-2"
            />
            <button type="submit" disabled={saving} className="btn-primary w-full">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              {saving ? 'Saving…' : 'Update & notify'}
            </button>
            {req.email ? (
              <p className="text-xs text-muted-foreground mt-2 text-center">Customer will be emailed at {req.email}</p>
            ) : (
              <p className="text-xs text-muted-foreground mt-2 text-center">No email on file — no notification will be sent</p>
            )}
          </form>

          {/* Timeline */}
          <div className="p-5 rounded-2xl border border-border bg-card">
            <h2 className="font-bold mb-4">Timeline</h2>
            <div className="space-y-4">
              {[...req.timeline].reverse().map((t, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className={cn('w-7 h-7 rounded-full flex items-center justify-center shrink-0', i === 0 ? 'bg-emerald-500 text-white' : 'bg-muted text-muted-foreground')}>
                      {i === 0 ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-3.5 h-3.5" />}
                    </div>
                    {i < req.timeline.length - 1 && <div className="w-px flex-1 bg-border my-1" />}
                  </div>
                  <div className="pb-1">
                    <div className="font-semibold text-sm">{t.status}</div>
                    <div className="text-xs text-muted-foreground">{t.message}</div>
                    <div className="text-xs text-muted-foreground/70 mt-0.5">{new Date(t.date).toLocaleString('en-IN')}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
