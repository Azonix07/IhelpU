'use client';

import { useCallback, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import {
  UploadCloud, FileText, X, Loader2, Printer, Palette, Copy, Layers, RotateCw,
  CheckCircle2, MessageCircle, Sparkles, Files, Package, ArrowRight,
} from 'lucide-react';
import { estimatePdfPages, isPdf } from '@/lib/print/pdf';
import {
  computePrintPrice, DEFAULT_PRINT_OPTIONS, PAPER_LABELS, PRINT_RATES,
  type PrintOptions, type PaperQuality,
} from '@/lib/pricing/print';
import { formatINR, cn } from '@/lib/utils';

const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP || '917012317336';
const MAX_FILE = 20 * 1024 * 1024;

interface Entry {
  id: string;
  file: File;
  name: string;
  size: number;
  pages: number;
  detecting: boolean;
  detected: boolean;
}

function humanSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/* ---------- small controls ---------- */
function Segmented<T extends string>({
  value, onChange, options,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string; icon?: React.ReactNode }[];
}) {
  return (
    <div className="inline-flex w-full p-1 rounded-xl bg-muted gap-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          aria-pressed={value === o.value}
          className={cn(
            'flex-1 px-2.5 py-2 rounded-lg text-sm font-semibold transition-all inline-flex items-center justify-center gap-1.5',
            value === o.value ? 'bg-card shadow-sm text-brand-700 dark:text-brand-300' : 'text-muted-foreground hover:text-foreground'
          )}
        >
          {o.icon}
          {o.label}
        </button>
      ))}
    </div>
  );
}

function ToggleRow({
  checked, onChange, label, hint,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  hint?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      aria-pressed={checked}
      className={cn(
        'w-full flex items-center justify-between gap-3 p-3 rounded-xl border-2 transition-all text-left',
        checked ? 'border-brand-400 bg-brand-50/50 dark:bg-brand-950/30' : 'border-border hover:border-brand-200'
      )}
    >
      <div>
        <div className="text-sm font-semibold">{label}</div>
        {hint && <div className="text-xs text-muted-foreground">{hint}</div>}
      </div>
      <span className={cn('relative w-10 h-6 rounded-full transition-colors shrink-0', checked ? 'bg-brand-600' : 'bg-muted-foreground/30')}>
        <span className={cn('absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform', checked && 'translate-x-4')} />
      </span>
    </button>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-1.5 block">{label}</label>
      {children}
    </div>
  );
}

/* ---------- main ---------- */
export function PrintHub() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [options, setOptions] = useState<PrintOptions>(DEFAULT_PRINT_OPTIONS);
  const [dragging, setDragging] = useState(false);
  const [customer, setCustomer] = useState({ name: '', phone: '', email: '', pickup: '' });
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ requestId: string; total: number } | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const setOpt = <K extends keyof PrintOptions>(k: K, v: PrintOptions[K]) => setOptions((o) => ({ ...o, [k]: v }));

  const addFiles = useCallback((fileList: FileList | File[]) => {
    const pdfs = Array.from(fileList).filter(isPdf);
    const rejected = Array.from(fileList).length - pdfs.length;
    if (rejected > 0) toast.error('Only PDF files are supported.');

    const fresh: Entry[] = [];
    for (const file of pdfs) {
      if (file.size > MAX_FILE) {
        toast.error(`${file.name} is over 20MB.`);
        continue;
      }
      fresh.push({ id: `${file.name}-${file.size}-${Math.round(file.lastModified)}`, file, name: file.name, size: file.size, pages: 0, detecting: true, detected: false });
    }
    if (!fresh.length) return;
    setEntries((prev) => {
      const existing = new Set(prev.map((e) => e.id));
      return [...prev, ...fresh.filter((f) => !existing.has(f.id))];
    });

    // detect page counts
    for (const entry of fresh) {
      entry.file.arrayBuffer().then((buf) => {
        const pages = estimatePdfPages(new Uint8Array(buf));
        setEntries((prev) => prev.map((e) => (e.id === entry.id ? { ...e, pages: pages || 1, detecting: false, detected: pages > 0 } : e)));
      });
    }
  }, []);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files?.length) addFiles(e.dataTransfer.files);
  };

  const removeEntry = (id: string) => setEntries((prev) => prev.filter((e) => e.id !== id));
  const setEntryPages = (id: string, pages: number) => setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, pages: Math.max(1, pages || 1) } : e)));

  const price = useMemo(
    () => computePrintPrice(entries.map((e) => ({ name: e.name, size: e.size, pages: e.pages })), options),
    [entries, options]
  );

  const canOrder = entries.length > 0 && customer.name.trim() && customer.phone.trim();

  const placeOrder = async () => {
    if (!canOrder) {
      toast.error('Add a PDF and fill in your name & phone.');
      return;
    }
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append(
        'order',
        JSON.stringify({
          name: customer.name,
          phone: customer.phone,
          email: customer.email,
          pickup: customer.pickup,
          notes,
          options,
          files: entries.map((e) => ({ name: e.name, size: e.size, pages: e.pages })),
        })
      );
      entries.forEach((e) => fd.append('files', e.file, e.name));

      const res = await fetch('/api/print', { method: 'POST', body: fd });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed');
      setResult({ requestId: json.requestId, total: json.total });
      toast.success('Order placed!');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not place order. Try WhatsApp instead.');
    } finally {
      setSubmitting(false);
    }
  };

  const sendWhatsApp = () => {
    const fileLines = entries.length ? entries.map((e) => `• ${e.name} (${e.pages} pages)`).join('\n') : '• (I will attach my PDF here)';
    const opt = `${options.color === 'color' ? 'Colour' : 'B&W'}, ${options.size}, ${options.side === 'double' ? 'Double-side' : 'Single-side'}, ${options.orientation}, ${options.copies} ${options.copies > 1 ? 'copies' : 'copy'}${options.spiral ? ', Spiral binding' : ''}${options.staple ? ', Stapled' : ''}, ${PAPER_LABELS[options.paper]}`;
    const msg =
      `🖨️ *Print Order*\n\n*Files:*\n${fileLines}\n\n*Options:* ${opt}\n` +
      (entries.length ? `*Est. total:* ${formatINR(price.total)}\n` : '') +
      `\n*Name:* ${customer.name || '—'}\n*Phone:* ${customer.phone || '—'}` +
      (customer.pickup ? `\n*Pickup:* ${customer.pickup}` : '') +
      (notes ? `\n*Notes:* ${notes}` : '') +
      `\n\n(Please attach your PDF file(s) to this chat.)`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  };

  /* ---------- success ---------- */
  if (result) {
    return (
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="max-w-xl mx-auto text-center p-8 md:p-10 rounded-3xl border-2 border-emerald-200 dark:border-emerald-900 bg-emerald-50/60 dark:bg-emerald-950/30">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center mx-auto mb-5 shadow-lg">
          <CheckCircle2 className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-2xl font-bold mb-2">Order placed 🎉</h3>
        <p className="text-muted-foreground mb-5">Your documents are being prepared. We&apos;ll notify you when they&apos;re ready for pickup.</p>
        <div className="grid grid-cols-2 gap-3 mb-6 text-left">
          <div className="p-4 rounded-2xl bg-card border border-border">
            <div className="text-xs text-muted-foreground">Order ID</div>
            <div className="font-mono font-bold">{result.requestId}</div>
          </div>
          <div className="p-4 rounded-2xl bg-card border border-border">
            <div className="text-xs text-muted-foreground">Estimated total</div>
            <div className="font-bold text-lg">{formatINR(result.total)}</div>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 justify-center">
          <a href={`/track?id=${result.requestId}`} className="btn-primary">Track your order <ArrowRight className="w-4 h-4" /></a>
          <button onClick={() => { setResult(null); setEntries([]); setCustomer({ name: '', phone: '', email: '', pickup: '' }); setNotes(''); }} className="btn-outline">
            New print order
          </button>
        </div>
      </motion.div>
    );
  }

  /* ---------- form ---------- */
  return (
    <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
      {/* LEFT: upload + options */}
      <div className="lg:col-span-2 space-y-6">
        {/* Upload zone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={cn(
            'relative rounded-3xl border-2 border-dashed p-8 md:p-10 text-center transition-all',
            dragging ? 'border-brand-500 bg-brand-50/60 dark:bg-brand-950/40 scale-[1.01]' : 'border-border bg-card hover:border-brand-300'
          )}
        >
          <input ref={inputRef} type="file" accept="application/pdf,.pdf" multiple className="hidden" onChange={(e) => e.target.files && addFiles(e.target.files)} />
          <motion.div animate={dragging ? { y: [-4, 4, -4] } : { y: 0 }} transition={{ repeat: dragging ? Infinity : 0, duration: 1.2 }} className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-600 text-white flex items-center justify-center mx-auto mb-4 shadow-lg">
            <UploadCloud className="w-8 h-8" />
          </motion.div>
          <h3 className="text-lg font-bold mb-1">{dragging ? 'Drop your PDFs here' : 'Drag & drop your PDF files'}</h3>
          <p className="text-sm text-muted-foreground mb-4">or upload multiple PDFs at once · max 20MB each</p>
          <button type="button" onClick={() => inputRef.current?.click()} className="btn-primary">
            <Files className="w-4 h-4" /> Browse Files
          </button>
        </div>

        {/* File list */}
        <AnimatePresence>
          {entries.length > 0 && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="space-y-2.5">
              {entries.map((e) => (
                <motion.div key={e.id} layout initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 8 }} className="flex items-center gap-3 p-3.5 rounded-2xl border border-border bg-card">
                  <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm truncate">{e.name}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-2">
                      <span>{humanSize(e.size)}</span>
                      <span>·</span>
                      {e.detecting ? (
                        <span className="inline-flex items-center gap-1"><Loader2 className="w-3 h-3 animate-spin" /> counting pages…</span>
                      ) : (
                        <span className="inline-flex items-center gap-1">
                          <input
                            type="number"
                            min={1}
                            value={e.pages}
                            onChange={(ev) => setEntryPages(e.id, parseInt(ev.target.value, 10))}
                            className="w-14 h-8 px-1 rounded border border-border bg-background text-center text-xs font-semibold"
                            aria-label="Pages"
                          />
                          pages {!e.detected && <span className="text-warm-600" title="Auto-detect failed — please confirm">(check)</span>}
                        </span>
                      )}
                    </div>
                  </div>
                  <button onClick={() => removeEntry(e.id)} aria-label={`Remove ${e.name}`} className="w-10 h-10 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground shrink-0">
                    <X className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Print options */}
        <div className="p-5 md:p-6 rounded-3xl border border-border bg-card space-y-5">
          <h3 className="font-bold flex items-center gap-2"><Printer className="w-4 h-4 text-brand-600" /> Print options</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Colour">
              <Segmented value={options.color} onChange={(v) => setOpt('color', v)} options={[{ value: 'bw', label: 'B & W', icon: <Palette className="w-4 h-4" /> }, { value: 'color', label: 'Colour', icon: <Palette className="w-4 h-4" /> }]} />
            </Field>
            <Field label="Sides">
              <Segmented value={options.side} onChange={(v) => setOpt('side', v)} options={[{ value: 'single', label: 'Single' }, { value: 'double', label: 'Double' }]} />
            </Field>
            <Field label="Paper size">
              <Segmented value={options.size} onChange={(v) => setOpt('size', v)} options={[{ value: 'A4', label: 'A4' }, { value: 'A3', label: 'A3' }]} />
            </Field>
            <Field label="Orientation">
              <Segmented value={options.orientation} onChange={(v) => setOpt('orientation', v)} options={[{ value: 'portrait', label: 'Portrait', icon: <RotateCw className="w-4 h-4" /> }, { value: 'landscape', label: 'Landscape', icon: <RotateCw className="w-4 h-4 rotate-90" /> }]} />
            </Field>
            <Field label="Copies">
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setOpt('copies', Math.max(1, options.copies - 1))} className="w-11 h-11 rounded-xl border-2 border-border hover:bg-muted font-bold text-lg">−</button>
                <input type="number" min={1} value={options.copies} onChange={(e) => setOpt('copies', Math.max(1, parseInt(e.target.value, 10) || 1))} className="input text-center flex-1" />
                <button type="button" onClick={() => setOpt('copies', options.copies + 1)} className="w-11 h-11 rounded-xl border-2 border-border hover:bg-muted font-bold text-lg">+</button>
              </div>
            </Field>
            <Field label="Paper quality">
              <select value={options.paper} onChange={(e) => setOpt('paper', e.target.value as PaperQuality)} className="input">
                {(Object.keys(PAPER_LABELS) as PaperQuality[]).map((k) => (
                  <option key={k} value={k}>{PAPER_LABELS[k]}</option>
                ))}
              </select>
            </Field>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <ToggleRow checked={options.spiral} onChange={(v) => setOpt('spiral', v)} label="Spiral binding" hint={`+${formatINR(PRINT_RATES.spiralPerCopy)}/copy`} />
            <ToggleRow checked={options.staple} onChange={(v) => setOpt('staple', v)} label="Stapling" hint={`+${formatINR(PRINT_RATES.staplePerCopy)}/copy`} />
          </div>
          <Field label="Additional instructions">
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} placeholder="e.g. print pages 1–10 only, cover page in colour…" className="input resize-none py-2.5" />
          </Field>
        </div>

        {/* Customer */}
        <div className="p-5 md:p-6 rounded-3xl border border-border bg-card space-y-4">
          <h3 className="font-bold flex items-center gap-2"><Package className="w-4 h-4 text-brand-600" /> Your details</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Name *"><input value={customer.name} onChange={(e) => setCustomer((c) => ({ ...c, name: e.target.value }))} className="input" placeholder="Your name" /></Field>
            <Field label="Phone *"><input value={customer.phone} onChange={(e) => setCustomer((c) => ({ ...c, phone: e.target.value }))} type="tel" className="input" placeholder="+91 XXXXX XXXXX" /></Field>
            <Field label="Email (optional)"><input value={customer.email} onChange={(e) => setCustomer((c) => ({ ...c, email: e.target.value }))} type="email" className="input" placeholder="you@example.com" /></Field>
            <Field label="Expected pickup time"><input value={customer.pickup} onChange={(e) => setCustomer((c) => ({ ...c, pickup: e.target.value }))} type="datetime-local" className="input" /></Field>
          </div>
        </div>
      </div>

      {/* RIGHT: summary */}
      <div className="lg:col-span-1">
        <div className="lg:sticky lg:top-24 p-5 md:p-6 rounded-3xl border-2 border-brand-200 dark:border-brand-900 bg-gradient-to-br from-brand-50/60 to-warm-50/40 dark:from-brand-950/30 dark:to-warm-950/20">
          <h3 className="font-bold flex items-center gap-2 mb-4"><Sparkles className="w-4 h-4 text-brand-600" /> Order summary</h3>

          <div className="space-y-2 text-sm mb-4">
            <div className="flex justify-between"><span className="text-muted-foreground inline-flex items-center gap-1.5"><Files className="w-3.5 h-3.5" /> Files</span><span className="font-semibold">{entries.length}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground inline-flex items-center gap-1.5"><Layers className="w-3.5 h-3.5" /> Total pages</span><span className="font-semibold">{price.totalPages}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground inline-flex items-center gap-1.5"><Copy className="w-3.5 h-3.5" /> Copies</span><span className="font-semibold">{options.copies}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Printed pages</span><span className="font-semibold">{price.printedPages}</span></div>
          </div>

          <div className="border-t border-border/60 pt-3 space-y-2 text-sm mb-4">
            <div className="flex justify-between"><span className="text-muted-foreground">Pages ({options.color === 'color' ? 'colour' : 'B&W'})</span><span>{formatINR(price.pageCost)}</span></div>
            {price.bindingCost > 0 && <div className="flex justify-between"><span className="text-muted-foreground">Finishing</span><span>{formatINR(price.bindingCost)}</span></div>}
            {price.bulkApplied && <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-medium"><span>Bulk discount (10%)</span><span>−{formatINR(price.discount)}</span></div>}
          </div>

          <div className="flex items-end justify-between mb-1">
            <span className="font-bold">Estimated total</span>
            <span className="text-3xl font-bold text-brand-700 dark:text-brand-300">{formatINR(price.total)}</span>
          </div>
          <p className="text-xs text-muted-foreground mb-5">Final price confirmed at the shop. {price.bulkApplied ? 'Bulk discount applied 🎉' : `Bulk discount over ${PRINT_RATES.bulkThreshold} printed pages.`}</p>

          <div className="space-y-2.5">
            <button onClick={placeOrder} disabled={submitting || !canOrder} className="btn-primary btn-lg w-full">
              {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <UploadCloud className="w-5 h-5" />}
              {submitting ? 'Placing order…' : 'Upload & Place Order'}
            </button>
            <button onClick={sendWhatsApp} className="btn-success btn-lg w-full">
              <MessageCircle className="w-5 h-5" /> Send Order via WhatsApp
            </button>
          </div>
          {!canOrder && <p className="text-xs text-center text-muted-foreground mt-3">Add a PDF and your name & phone to place the order.</p>}
        </div>
      </div>
    </div>
  );
}
