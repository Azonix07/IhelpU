'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import {
  Loader2, Plus, Trash2, TrendingUp, TrendingDown, Wallet, CalendarDays, Calculator, ArrowDownCircle, ArrowUpCircle,
} from 'lucide-react';
import { formatINR, cn } from '@/lib/utils';
import { TXN_CATEGORIES, TXN_METHODS } from '@/lib/validation/finance';

type Txn = {
  _id: string;
  type: 'income' | 'expense';
  category: string;
  description: string;
  amount: number;
  method: string;
  date: string;
};

type Summary = {
  income: number; expense: number; net: number;
  monthIncome: number; monthExpense: number; monthNet: number;
  count: number; byCategory: Record<string, number>;
};

const EMPTY_SUMMARY: Summary = { income: 0, expense: 0, net: 0, monthIncome: 0, monthExpense: 0, monthNet: 0, count: 0, byCategory: {} };

function StatCard({ label, value, icon, tone }: { label: string; value: string; icon: React.ReactNode; tone: string }) {
  return (
    <div className="p-4 rounded-2xl border border-border bg-card">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</span>
        <span className={cn('w-8 h-8 rounded-lg flex items-center justify-center', tone)}>{icon}</span>
      </div>
      <div className="text-2xl font-bold mt-2">{value}</div>
    </div>
  );
}

export default function AdminFinancePage() {
  const [items, setItems] = useState<Txn[]>([]);
  const [summary, setSummary] = useState<Summary>(EMPTY_SUMMARY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    type: 'income' as 'income' | 'expense',
    amount: '',
    category: 'service-fee',
    method: 'cash',
    description: '',
    date: '',
  });

  // Calculators
  const [calc, setCalc] = useState({ cost: '', margin: '20' });
  const [gst, setGst] = useState({ base: '', rate: '18' });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/finance', { cache: 'no-store' });
      const json = await res.json();
      setItems(json.items || []);
      setSummary(json.summary || EMPTY_SUMMARY);
    } catch {
      setItems([]);
      setSummary(EMPTY_SUMMARY);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    // default the date field to today on the client (avoids SSR hydration drift)
    setForm((f) => ({ ...f, date: new Date().toISOString().slice(0, 10) }));
  }, [load]);

  const add = async () => {
    const amount = Number(form.amount);
    if (!amount || amount <= 0) {
      toast.error('Enter a valid amount.');
      return;
    }
    setSaving(true);
    try {
      const res = await fetch('/api/admin/finance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      toast.success(form.type === 'income' ? 'Income recorded' : 'Expense recorded');
      setForm((f) => ({ ...f, amount: '', description: '' }));
      await load();
    } catch {
      toast.error('Could not save transaction.');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this entry?')) return;
    try {
      const res = await fetch(`/api/admin/finance/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      setItems((prev) => prev.filter((i) => i._id !== id));
      await load();
    } catch {
      toast.error('Could not delete.');
    }
  };

  const sellPrice = useMemo(() => {
    const cost = Number(calc.cost) || 0;
    const margin = Number(calc.margin) || 0;
    const price = cost * (1 + margin / 100);
    return { price, profit: price - cost };
  }, [calc]);

  const gstOut = useMemo(() => {
    const base = Number(gst.base) || 0;
    const rate = Number(gst.rate) || 0;
    const tax = base * (rate / 100);
    return { tax, total: base + tax };
  }, [gst]);

  const topExpenses = useMemo(
    () => Object.entries(summary.byCategory).sort((a, b) => b[1] - a[1]).slice(0, 5),
    [summary.byCategory]
  );

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Finance</h1>
        <p className="text-muted-foreground text-sm mt-1">Track income & expenses, watch your profit, and run quick cost calculations.</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
        <StatCard label="Total income" value={formatINR(summary.income)} icon={<TrendingUp className="w-4 h-4 text-emerald-600" />} tone="bg-emerald-100 dark:bg-emerald-950/40" />
        <StatCard label="Total expenses" value={formatINR(summary.expense)} icon={<TrendingDown className="w-4 h-4 text-red-600" />} tone="bg-red-100 dark:bg-red-950/40" />
        <StatCard label="Net profit" value={formatINR(summary.net)} icon={<Wallet className="w-4 h-4 text-brand-600" />} tone="bg-brand-100 dark:bg-brand-950/40" />
        <StatCard label="This month" value={formatINR(summary.monthNet)} icon={<CalendarDays className="w-4 h-4 text-warm-600" />} tone="bg-warm-100 dark:bg-warm-950/40" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Add + list */}
        <div className="lg:col-span-2 space-y-6">
          {/* Add transaction */}
          <div className="p-5 rounded-2xl border border-border bg-card">
            <h2 className="font-bold mb-4">Record a transaction</h2>
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setForm((f) => ({ ...f, type: 'income', category: 'service-fee' }))}
                className={cn('flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold border-2 transition-colors', form.type === 'income' ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300' : 'border-border text-muted-foreground hover:bg-muted')}
              >
                <ArrowUpCircle className="w-4 h-4" /> Income
              </button>
              <button
                onClick={() => setForm((f) => ({ ...f, type: 'expense', category: 'supplies' }))}
                className={cn('flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold border-2 transition-colors', form.type === 'expense' ? 'border-red-500 bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-300' : 'border-border text-muted-foreground hover:bg-muted')}
              >
                <ArrowDownCircle className="w-4 h-4" /> Expense
              </button>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <label className="text-sm"><span className="font-semibold">Amount (₹) *</span><input type="number" value={form.amount} onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))} className="input mt-1" placeholder="0" /></label>
              <label className="text-sm"><span className="font-semibold">Date</span><input type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} className="input mt-1" /></label>
              <label className="text-sm">
                <span className="font-semibold">Category</span>
                <select value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} className="input mt-1">
                  {TXN_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </label>
              <label className="text-sm">
                <span className="font-semibold">Method</span>
                <select value={form.method} onChange={(e) => setForm((f) => ({ ...f, method: e.target.value }))} className="input mt-1">
                  {TXN_METHODS.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </label>
              <label className="text-sm sm:col-span-2"><span className="font-semibold">Note</span><input value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} className="input mt-1" placeholder="e.g. Passport service fee — Ravi" /></label>
            </div>
            <button onClick={add} disabled={saving} className="btn-primary mt-4">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />} Add entry
            </button>
          </div>

          {/* Transactions */}
          <div className="p-5 rounded-2xl border border-border bg-card">
            <h2 className="font-bold mb-4">Recent transactions</h2>
            {loading ? (
              <div className="flex items-center gap-2 text-muted-foreground py-10 justify-center"><Loader2 className="w-5 h-5 animate-spin" /> Loading…</div>
            ) : items.length === 0 ? (
              <p className="text-sm text-muted-foreground py-6 text-center">No transactions yet. Record your first income or expense above.</p>
            ) : (
              <div className="divide-y divide-border">
                {items.map((t) => (
                  <div key={t._id} className="flex items-center gap-3 py-3">
                    <span className={cn('w-9 h-9 rounded-xl flex items-center justify-center shrink-0', t.type === 'income' ? 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600' : 'bg-red-100 dark:bg-red-950/40 text-red-600')}>
                      {t.type === 'income' ? <ArrowUpCircle className="w-4 h-4" /> : <ArrowDownCircle className="w-4 h-4" />}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold truncate">{t.description || t.category}</div>
                      <div className="text-xs text-muted-foreground capitalize">{t.category} · {t.method} · {new Date(t.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                    </div>
                    <div className={cn('text-sm font-bold shrink-0', t.type === 'income' ? 'text-emerald-600' : 'text-red-600')}>
                      {t.type === 'income' ? '+' : '−'}{formatINR(t.amount)}
                    </div>
                    <button onClick={() => remove(t._id)} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-red-600 shrink-0" aria-label="Delete"><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Calculators + breakdown */}
        <div className="space-y-6">
          <div className="p-5 rounded-2xl border border-border bg-card">
            <h2 className="font-bold mb-4 flex items-center gap-2"><Calculator className="w-4 h-4 text-brand-600" /> Price calculator</h2>
            <div className="space-y-3">
              <label className="text-sm block"><span className="font-semibold">Cost price (₹)</span><input type="number" value={calc.cost} onChange={(e) => setCalc((c) => ({ ...c, cost: e.target.value }))} className="input mt-1" placeholder="0" /></label>
              <label className="text-sm block"><span className="font-semibold">Margin (%)</span><input type="number" value={calc.margin} onChange={(e) => setCalc((c) => ({ ...c, margin: e.target.value }))} className="input mt-1" /></label>
            </div>
            <div className="mt-4 p-3 rounded-xl bg-muted/60 space-y-1">
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Selling price</span><span className="font-bold">{formatINR(sellPrice.price)}</span></div>
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Your profit</span><span className="font-bold text-emerald-600">{formatINR(sellPrice.profit)}</span></div>
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-border bg-card">
            <h2 className="font-bold mb-4 flex items-center gap-2"><Calculator className="w-4 h-4 text-warm-600" /> GST calculator</h2>
            <div className="space-y-3">
              <label className="text-sm block"><span className="font-semibold">Base amount (₹)</span><input type="number" value={gst.base} onChange={(e) => setGst((g) => ({ ...g, base: e.target.value }))} className="input mt-1" placeholder="0" /></label>
              <label className="text-sm block"><span className="font-semibold">GST rate (%)</span><input type="number" value={gst.rate} onChange={(e) => setGst((g) => ({ ...g, rate: e.target.value }))} className="input mt-1" /></label>
            </div>
            <div className="mt-4 p-3 rounded-xl bg-muted/60 space-y-1">
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">GST</span><span className="font-bold">{formatINR(gstOut.tax)}</span></div>
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Total incl. GST</span><span className="font-bold">{formatINR(gstOut.total)}</span></div>
            </div>
          </div>

          {topExpenses.length > 0 && (
            <div className="p-5 rounded-2xl border border-border bg-card">
              <h2 className="font-bold mb-4">Top expense categories</h2>
              <div className="space-y-2">
                {topExpenses.map(([cat, amt]) => (
                  <div key={cat} className="flex justify-between text-sm">
                    <span className="text-muted-foreground capitalize">{cat}</span>
                    <span className="font-semibold">{formatINR(amt)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
