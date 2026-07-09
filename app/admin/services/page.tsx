'use client';

import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Loader2, Plus, Pencil, Trash2, Save, X, Eye, EyeOff, Wifi, LayoutGrid } from 'lucide-react';
import { formatINR, cn } from '@/lib/utils';
import { serviceIcon, SERVICE_ICON_NAMES } from '@/lib/icons';
import { SERVICE_CATEGORY_META, type ServiceItem } from '@/lib/data/services';

type Draft = ServiceItem;

const ONLINE_FLOWS = ['number-plate', 'insurance-quote', 'ticket-booking', 'document-request', 'bill-payment', 'generic-request'] as const;

const BLANK: Draft = {
  slug: '', categoryId: 'insurance', title: '', description: '', iconName: 'Shield',
  onlineAvailable: true, onlineFlow: 'generic-request', estimatedDays: '', startingPrice: undefined,
  order: 0, active: true,
};

const catTone: Record<string, string> = {
  insurance: 'text-brand-600 dark:text-brand-300',
  travel: 'text-warm-600 dark:text-warm-300',
  government: 'text-emerald-600 dark:text-emerald-300',
  financial: 'text-amber-600 dark:text-amber-300',
};

export default function AdminServicesPage() {
  const [items, setItems] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/services', { cache: 'no-store' });
      const json = await res.json();
      setItems(json.items || []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const save = async () => {
    if (!editing) return;
    if (!editing.title.trim()) {
      toast.error('Title is required.');
      return;
    }
    setSaving(true);
    try {
      const isEdit = Boolean(editing._id);
      const res = await fetch(isEdit ? `/api/admin/services/${editing._id}` : '/api/admin/services', {
        method: isEdit ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editing),
      });
      if (!res.ok) throw new Error();
      toast.success(isEdit ? 'Service updated' : 'Service added');
      setEditing(null);
      await load();
    } catch {
      toast.error('Could not save service.');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id?: string) => {
    if (!id || !confirm('Delete this service? This cannot be undone.')) return;
    try {
      const res = await fetch(`/api/admin/services/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      toast.success('Service deleted');
      setItems((prev) => prev.filter((i) => i._id !== id));
    } catch {
      toast.error('Could not delete.');
    }
  };

  const toggleActive = async (s: ServiceItem) => {
    try {
      await fetch(`/api/admin/services/${s._id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...s, active: !s.active }),
      });
      setItems((prev) => prev.map((i) => (i._id === s._id ? { ...i, active: !i.active } : i)));
    } catch {
      toast.error('Could not update.');
    }
  };

  const upd = <K extends keyof Draft>(k: K, v: Draft[K]) => setEditing((d) => (d ? { ...d, [k]: v } : d));

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Services</h1>
          <p className="text-muted-foreground text-sm mt-1">Edit the insurance, travel, government and financial services shown across the site.</p>
        </div>
        <button onClick={() => setEditing({ ...BLANK })} className="btn-primary btn-sm">
          <Plus className="w-4 h-4" /> Add service
        </button>
      </div>

      {/* Editor */}
      {editing && (
        <div className="mb-6 p-5 md:p-6 rounded-2xl border-2 border-brand-200 dark:border-brand-900 bg-brand-50/40 dark:bg-brand-950/20">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold">{editing._id ? 'Edit service' : 'New service'}</h2>
            <button onClick={() => setEditing(null)} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center" aria-label="Cancel"><X className="w-4 h-4" /></button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="sm:col-span-2 text-sm">
              <span className="font-semibold">Title *</span>
              <input value={editing.title} onChange={(e) => upd('title', e.target.value)} className="input mt-1" placeholder="Health Insurance" />
            </label>
            <label className="sm:col-span-2 text-sm">
              <span className="font-semibold">Description</span>
              <textarea value={editing.description} onChange={(e) => upd('description', e.target.value)} className="input mt-1 min-h-[70px]" placeholder="Short description shown on the card." />
            </label>
            <label className="text-sm">
              <span className="font-semibold">Category</span>
              <select value={editing.categoryId} onChange={(e) => upd('categoryId', e.target.value)} className="input mt-1">
                {SERVICE_CATEGORY_META.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
              </select>
            </label>
            <label className="text-sm">
              <span className="font-semibold">Icon</span>
              <select value={editing.iconName} onChange={(e) => upd('iconName', e.target.value)} className="input mt-1">
                {SERVICE_ICON_NAMES.map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </label>
            <label className="text-sm"><span className="font-semibold">Estimated time</span><input value={editing.estimatedDays || ''} onChange={(e) => upd('estimatedDays', e.target.value)} className="input mt-1" placeholder="2–3 days" /></label>
            <label className="text-sm"><span className="font-semibold">Starting price (₹)</span><input type="number" value={editing.startingPrice ?? ''} onChange={(e) => upd('startingPrice', e.target.value === '' ? undefined : Number(e.target.value))} className="input mt-1" placeholder="Leave blank to hide" /></label>
            <label className="text-sm">
              <span className="font-semibold">Online flow</span>
              <select value={editing.onlineFlow || 'generic-request'} onChange={(e) => upd('onlineFlow', e.target.value as Draft['onlineFlow'])} className="input mt-1">
                {ONLINE_FLOWS.map((f) => <option key={f} value={f}>{f}</option>)}
              </select>
            </label>
            <label className="text-sm"><span className="font-semibold">Display order</span><input type="number" value={editing.order ?? 0} onChange={(e) => upd('order', Number(e.target.value))} className="input mt-1" /></label>
            <div className="flex items-center gap-4 sm:col-span-2">
              <label className="inline-flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={editing.onlineAvailable} onChange={(e) => upd('onlineAvailable', e.target.checked)} className="w-4 h-4 accent-brand-600" /> Available online</label>
              <label className="inline-flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={editing.active} onChange={(e) => upd('active', e.target.checked)} className="w-4 h-4 accent-brand-600" /> Active (visible)</label>
            </div>
          </div>
          <div className="flex gap-2 mt-5">
            <button onClick={save} disabled={saving} className="btn-primary">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save
            </button>
            <button onClick={() => setEditing(null)} className="btn-outline">Cancel</button>
          </div>
        </div>
      )}

      {/* List grouped by category */}
      {loading ? (
        <div className="flex items-center gap-2 text-muted-foreground py-16 justify-center"><Loader2 className="w-5 h-5 animate-spin" /> Loading…</div>
      ) : (
        <div className="space-y-8">
          {SERVICE_CATEGORY_META.map((cat) => {
            const catItems = items.filter((i) => (i.categoryId || 'insurance') === cat.id);
            return (
              <div key={cat.id}>
                <div className="flex items-center gap-2 mb-3">
                  <LayoutGrid className={cn('w-4 h-4', catTone[cat.id])} />
                  <h2 className="font-bold">{cat.title}</h2>
                  <span className="text-xs text-muted-foreground">({catItems.length})</span>
                </div>
                {catItems.length === 0 ? (
                  <p className="text-sm text-muted-foreground pl-6">No services in this section yet.</p>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-3">
                    {catItems.map((s) => {
                      const Icon = serviceIcon(s.iconName);
                      return (
                        <div key={s._id} className={cn('p-4 rounded-2xl border bg-card flex gap-3', s.active ? 'border-border' : 'border-dashed border-border opacity-70')}>
                          <div className={cn('shrink-0 w-10 h-10 rounded-xl flex items-center justify-center bg-muted', catTone[cat.id])}><Icon className="w-5 h-5" /></div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-bold truncate">{s.title}</span>
                              {s.onlineAvailable && <span className="inline-flex items-center gap-0.5 text-[10px] font-bold uppercase text-emerald-600 dark:text-emerald-300"><Wifi className="w-2.5 h-2.5" />Online</span>}
                            </div>
                            <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">{s.description}</p>
                            <div className="text-xs text-muted-foreground mt-1">
                              {s.estimatedDays && <span>{s.estimatedDays}</span>}
                              {s.startingPrice ? <span> · from {formatINR(s.startingPrice)}</span> : null}
                            </div>
                            <div className="flex items-center gap-2 mt-2">
                              <button onClick={() => setEditing({ ...s })} className="text-xs font-semibold text-brand-600 inline-flex items-center gap-1 hover:underline"><Pencil className="w-3 h-3" /> Edit</button>
                              <button onClick={() => toggleActive(s)} className="text-xs font-semibold text-muted-foreground inline-flex items-center gap-1 hover:text-foreground">{s.active ? <><EyeOff className="w-3 h-3" /> Hide</> : <><Eye className="w-3 h-3" /> Show</>}</button>
                              <button onClick={() => remove(s._id)} className="text-xs font-semibold text-red-600 inline-flex items-center gap-1 hover:underline"><Trash2 className="w-3 h-3" /> Delete</button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
