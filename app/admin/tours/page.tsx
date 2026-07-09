'use client';

import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Loader2, Plus, Pencil, Trash2, Save, X, MapPin, Star, Eye, EyeOff } from 'lucide-react';
import { formatINR, cn } from '@/lib/utils';
import { ImageUpload } from '@/components/ui/ImageUpload';
import { tourImage, type TourItem } from '@/lib/data/tours';

type Draft = Omit<TourItem, 'highlights'> & { highlights: string };

const BLANK: Draft = { title: '', duration: '', price: 0, persons: '2-6', rating: 4.8, highlights: '', emoji: '🌴', intl: false, image: '', order: 0, active: true };

function toDraft(t: TourItem): Draft {
  return { ...t, highlights: (t.highlights || []).join(', ') };
}

export default function AdminToursPage() {
  const [items, setItems] = useState<TourItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/tours', { cache: 'no-store' });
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
      const res = await fetch(isEdit ? `/api/admin/tours/${editing._id}` : '/api/admin/tours', {
        method: isEdit ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editing),
      });
      if (!res.ok) throw new Error();
      toast.success(isEdit ? 'Package updated' : 'Package added');
      setEditing(null);
      await load();
    } catch {
      toast.error('Could not save package.');
    } finally {
      setSaving(false);
    }
  };

  // The list omits the (heavy) image; fetch the full record before editing.
  const startEdit = async (t: TourItem) => {
    try {
      const res = await fetch(`/api/admin/tours/${t._id}`, { cache: 'no-store' });
      const json = await res.json();
      setEditing(toDraft(json.item || t));
    } catch {
      setEditing(toDraft(t));
    }
  };

  const remove = async (id?: string) => {
    if (!id || !confirm('Delete this package? This cannot be undone.')) return;
    try {
      const res = await fetch(`/api/admin/tours/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      toast.success('Package deleted');
      setItems((prev) => prev.filter((i) => i._id !== id));
    } catch {
      toast.error('Could not delete.');
    }
  };

  const toggleActive = async (t: TourItem) => {
    try {
      await fetch(`/api/admin/tours/${t._id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...t, highlights: t.highlights, active: !t.active }),
      });
      setItems((prev) => prev.map((i) => (i._id === t._id ? { ...i, active: !i.active } : i)));
    } catch {
      toast.error('Could not update.');
    }
  };

  const upd = <K extends keyof Draft>(k: K, v: Draft[K]) => setEditing((d) => (d ? { ...d, [k]: v } : d));

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Tour Packages</h1>
          <p className="text-muted-foreground text-sm mt-1">Add, edit and manage the packages shown on the Tours page.</p>
        </div>
        <button onClick={() => setEditing({ ...BLANK, order: items.length + 1 })} className="btn-primary btn-sm">
          <Plus className="w-4 h-4" /> Add package
        </button>
      </div>

      {/* Editor */}
      {editing && (
        <div className="mb-6 p-5 md:p-6 rounded-2xl border-2 border-brand-200 dark:border-brand-900 bg-brand-50/40 dark:bg-brand-950/20">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold">{editing._id ? 'Edit package' : 'New package'}</h2>
            <button onClick={() => setEditing(null)} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center" aria-label="Cancel"><X className="w-4 h-4" /></button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="sm:col-span-2 text-sm">
              <span className="font-semibold">Title *</span>
              <input value={editing.title} onChange={(e) => upd('title', e.target.value)} className="input mt-1" placeholder="Kerala Backwaters" />
            </label>
            <label className="text-sm"><span className="font-semibold">Duration</span><input value={editing.duration} onChange={(e) => upd('duration', e.target.value)} className="input mt-1" placeholder="3 Days / 2 Nights" /></label>
            <label className="text-sm"><span className="font-semibold">Persons</span><input value={editing.persons} onChange={(e) => upd('persons', e.target.value)} className="input mt-1" placeholder="2-6" /></label>
            <label className="text-sm"><span className="font-semibold">Price (₹ / person)</span><input type="number" value={editing.price} onChange={(e) => upd('price', Number(e.target.value))} className="input mt-1" /></label>
            <label className="text-sm"><span className="font-semibold">Rating (0–5)</span><input type="number" step="0.1" min="0" max="5" value={editing.rating} onChange={(e) => upd('rating', Number(e.target.value))} className="input mt-1" /></label>
            <label className="text-sm"><span className="font-semibold">Emoji</span><input value={editing.emoji} onChange={(e) => upd('emoji', e.target.value)} className="input mt-1" placeholder="🌴" /></label>
            <label className="text-sm"><span className="font-semibold">Display order</span><input type="number" value={editing.order} onChange={(e) => upd('order', Number(e.target.value))} className="input mt-1" /></label>
            <label className="sm:col-span-2 text-sm"><span className="font-semibold">Highlights</span><input value={editing.highlights} onChange={(e) => upd('highlights', e.target.value)} className="input mt-1" placeholder="Comma-separated, e.g. Houseboat, Munnar, Kumarakom" /></label>
            <div className="sm:col-span-2">
              <ImageUpload
                value={editing.image || ''}
                onChange={(v) => upd('image', v)}
                label="Banner image"
                hint="Optional — leave blank to use the default domestic / international image. Uploads are auto-resized & compressed."
              />
            </div>
            <div className="flex items-center gap-4">
              <label className="inline-flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={editing.intl} onChange={(e) => upd('intl', e.target.checked)} className="w-4 h-4 accent-brand-600" /> International</label>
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

      {/* List */}
      {loading ? (
        <div className="flex items-center gap-2 text-muted-foreground py-16 justify-center"><Loader2 className="w-5 h-5 animate-spin" /> Loading…</div>
      ) : items.length === 0 ? (
        <div className="py-14 text-center rounded-2xl border border-border bg-card">
          <MapPin className="w-10 h-10 text-muted-foreground/50 mx-auto mb-3" />
          <p className="text-muted-foreground mb-4">No packages yet. The Tours page is showing the built-in defaults.</p>
          <button onClick={() => setEditing({ ...BLANK, order: 1 })} className="btn-primary btn-sm"><Plus className="w-4 h-4" /> Add your first package</button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {items.map((t) => (
            <div key={t._id} className={cn('p-4 rounded-2xl border bg-card flex gap-3', t.active ? 'border-border' : 'border-dashed border-border opacity-70')}>
              <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={tourImage(t)} alt="" className="w-full h-full object-cover" />
                <span className="absolute bottom-0 right-0 text-sm bg-white/80 dark:bg-black/60 rounded-tl-md px-0.5 leading-none">{t.emoji}</span>
                {t.hasImage && <span className="absolute top-0 left-0 text-[8px] font-bold uppercase bg-brand-600 text-white px-1 rounded-br-md leading-tight" title="Custom banner uploaded">IMG</span>}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-bold truncate">{t.title}</span>
                  {t.intl && <span className="text-[10px] font-bold uppercase bg-warm-100 dark:bg-warm-950/40 text-warm-700 dark:text-warm-300 px-1.5 py-0.5 rounded">Intl</span>}
                </div>
                <div className="text-xs text-muted-foreground">{t.duration} · {t.persons} · <span className="inline-flex items-center gap-0.5"><Star className="w-3 h-3 fill-amber-400 text-amber-400" />{t.rating}</span></div>
                <div className="text-sm font-semibold mt-1">{formatINR(t.price)} <span className="text-xs text-muted-foreground font-normal">/person</span></div>
                <div className="flex items-center gap-2 mt-2">
                  <button onClick={() => startEdit(t)} className="text-xs font-semibold text-brand-600 inline-flex items-center gap-1 hover:underline"><Pencil className="w-3 h-3" /> Edit</button>
                  <button onClick={() => toggleActive(t)} className="text-xs font-semibold text-muted-foreground inline-flex items-center gap-1 hover:text-foreground">{t.active ? <><EyeOff className="w-3 h-3" /> Hide</> : <><Eye className="w-3 h-3" /> Show</>}</button>
                  <button onClick={() => remove(t._id)} className="text-xs font-semibold text-red-600 inline-flex items-center gap-1 hover:underline"><Trash2 className="w-3 h-3" /> Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
