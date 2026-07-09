'use client';

import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Loader2, Save, Settings2 } from 'lucide-react';
import { SETTINGS_FIELDS, type SiteSettings } from '@/lib/site-config';

export default function AdminSettingsPage() {
  const [form, setForm] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch('/api/admin/settings', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => setForm(d.settings))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const upd = (key: keyof SiteSettings, value: string | number | boolean) => setForm((f) => (f ? { ...f, [key]: value } : f));

  const save = async () => {
    if (!form) return;
    setSaving(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      toast.success('Settings saved — changes are live on the site');
    } catch {
      toast.error('Could not save settings.');
    } finally {
      setSaving(false);
    }
  };

  if (loading || !form) {
    return <div className="flex items-center gap-2 text-muted-foreground py-16 justify-center"><Loader2 className="w-5 h-5 animate-spin" /> Loading…</div>;
  }

  return (
    <div className="max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Site Settings</h1>
          <p className="text-muted-foreground text-sm mt-1">Edit your business information — it updates across the whole website.</p>
        </div>
        <button onClick={save} disabled={saving} className="btn-primary btn-sm">
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save changes
        </button>
      </div>

      <div className="space-y-5">
        {SETTINGS_FIELDS.map((group) => (
          <div key={group.group} className="p-5 md:p-6 rounded-2xl border border-border bg-card">
            <h2 className="font-bold flex items-center gap-2 mb-4"><Settings2 className="w-4 h-4 text-brand-600" /> {group.group}</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {group.fields.map((f) => {
                const val = form[f.key];
                if (f.type === 'toggle') {
                  return (
                    <label key={f.key} className="sm:col-span-2 flex items-center justify-between gap-3 p-3 rounded-xl border-2 border-border cursor-pointer">
                      <span className="text-sm font-semibold">{f.label}</span>
                      <input type="checkbox" checked={Boolean(val)} onChange={(e) => upd(f.key, e.target.checked)} className="w-5 h-5 accent-brand-600" />
                    </label>
                  );
                }
                return (
                  <label key={f.key} className={f.type === 'textarea' ? 'sm:col-span-2 text-sm' : 'text-sm'}>
                    <span className="font-semibold">{f.label}</span>
                    {f.type === 'textarea' ? (
                      <textarea value={String(val ?? '')} onChange={(e) => upd(f.key, e.target.value)} rows={2} className="input mt-1 resize-none py-2" />
                    ) : (
                      <input
                        type={f.type === 'number' ? 'number' : 'text'}
                        step={f.type === 'number' ? 'any' : undefined}
                        value={String(val ?? '')}
                        onChange={(e) => upd(f.key, f.type === 'number' ? Number(e.target.value) : e.target.value)}
                        className="input mt-1"
                      />
                    )}
                    {f.hint && <span className="text-xs text-muted-foreground mt-1 block">{f.hint}</span>}
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <button onClick={save} disabled={saving} className="btn-primary">
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save changes
        </button>
      </div>
    </div>
  );
}
