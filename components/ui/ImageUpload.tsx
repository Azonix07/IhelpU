'use client';

import { useCallback, useRef, useState } from 'react';
import { ImagePlus, Loader2, Trash2, Link2, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const ACCEPTED = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_DIMENSION = 1024; // px on the longest edge — banners render small, so this is plenty
const TARGET_BYTES = 240 * 1024; // aim for a compact data URL (keeps DB docs & page HTML lean)
const MAX_SOURCE_BYTES = 15 * 1024 * 1024; // reject files too big to decode safely on mobile

// Roughly estimate the decoded byte size of a base64 data URL.
function dataUrlBytes(dataUrl: string): number {
  const comma = dataUrl.indexOf(',');
  const b64 = comma >= 0 ? dataUrl.slice(comma + 1) : dataUrl;
  return Math.floor((b64.length * 3) / 4);
}

// Read a File → resize on a canvas → re-encode as a compact JPEG data URL.
// Re-encoding also strips any SVG/script content (we only ever emit raster JPEG).
async function compressImage(file: File): Promise<string> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new window.Image();
      // Guard against a decode that never resolves (corrupt/oversized source),
      // which would otherwise leave the UI stuck on "Processing…".
      const timer = setTimeout(() => reject(new Error('Image took too long to load.')), 30000);
      el.onload = () => { clearTimeout(timer); resolve(el); };
      el.onerror = () => { clearTimeout(timer); reject(new Error('Could not read image.')); };
      el.src = objectUrl;
    });

    let { width, height } = img;
    if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
      const scale = MAX_DIMENSION / Math.max(width, height);
      width = Math.round(width * scale);
      height = Math.round(height * scale);
    }

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas not supported.');
    // white matte so transparent PNGs don't turn black as JPEG
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);

    // Step quality down until under the size budget.
    let quality = 0.85;
    let out = canvas.toDataURL('image/jpeg', quality);
    while (dataUrlBytes(out) > TARGET_BYTES && quality > 0.4) {
      quality -= 0.12;
      out = canvas.toDataURL('image/jpeg', quality);
    }
    return out;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export function ImageUpload({
  value,
  onChange,
  label = 'Image',
  hint,
}: {
  value?: string;
  onChange: (v: string) => void;
  label?: string;
  hint?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showUrl, setShowUrl] = useState(false);

  const handleFile = useCallback(
    async (file: File | undefined) => {
      if (!file) return;
      setError(null);
      if (!ACCEPTED.includes(file.type)) {
        setError('Please choose a JPG, PNG, WebP or GIF image.');
        return;
      }
      if (file.size > MAX_SOURCE_BYTES) {
        setError('That image is too large (max 15 MB). Please pick a smaller file.');
        return;
      }
      setBusy(true);
      try {
        const dataUrl = await compressImage(file);
        onChange(dataUrl);
      } catch {
        setError('Could not process that image. Try a different file.');
      } finally {
        setBusy(false);
      }
    },
    [onChange]
  );

  const hasImage = Boolean(value);

  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold">{label}</span>
        <button
          type="button"
          onClick={() => setShowUrl((s) => !s)}
          aria-expanded={showUrl}
          className="text-xs font-semibold text-brand-600 inline-flex items-center gap-1 hover:underline"
        >
          <Link2 className="w-3 h-3" /> {showUrl ? 'Hide URL' : 'Paste URL'}
        </button>
      </div>

      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFile(e.dataTransfer.files?.[0]);
        }}
        className={cn(
          'mt-1.5 relative rounded-xl border-2 border-dashed transition-colors overflow-hidden',
          dragOver ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/20' : 'border-border'
        )}
      >
        {hasImage ? (
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={value} alt="Preview" className="w-full h-40 object-cover" />
            {/* Always-visible controls (hover overlays are unreachable on touch) */}
            <div className="absolute top-2 right-2 flex gap-2">
              <button type="button" onClick={() => inputRef.current?.click()} className="px-3 py-1.5 rounded-lg bg-white/90 text-black text-xs font-bold inline-flex items-center gap-1 shadow-sm hover:bg-white">
                <ImagePlus className="w-3.5 h-3.5" /> Replace
              </button>
              <button type="button" onClick={() => onChange('')} className="px-3 py-1.5 rounded-lg bg-red-500 text-white text-xs font-bold inline-flex items-center gap-1 shadow-sm hover:bg-red-600">
                <Trash2 className="w-3.5 h-3.5" /> Remove
              </button>
            </div>
            {busy && <div className="absolute inset-0 bg-black/50 flex items-center justify-center"><Loader2 className="w-6 h-6 animate-spin text-white" /></div>}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="w-full h-40 flex flex-col items-center justify-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            {busy ? <Loader2 className="w-6 h-6 animate-spin" /> : <ImagePlus className="w-7 h-7" />}
            <span className="text-sm font-semibold">{busy ? 'Processing…' : 'Upload an image'}</span>
            <span className="text-xs">Drag & drop or click · JPG, PNG, WebP</span>
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED.join(',')}
        className="hidden"
        onChange={(e) => { handleFile(e.target.files?.[0]); e.target.value = ''; }}
      />

      {showUrl && (
        <div className="mt-2 relative">
          <input
            value={value && value.startsWith('data:') ? '' : value || ''}
            onChange={(e) => onChange(e.target.value)}
            aria-label={`${label} URL`}
            className="input pr-8"
            placeholder="https://example.com/photo.jpg"
          />
          {value && !value.startsWith('data:') && (
            <button type="button" onClick={() => onChange('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground" aria-label="Clear URL">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {error && <p className="text-xs text-red-600 mt-1.5">{error}</p>}
      {hint && !error && <p className="text-xs text-muted-foreground mt-1.5">{hint}</p>}
    </div>
  );
}
