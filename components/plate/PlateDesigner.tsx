'use client';

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import {
  Car, Bike, Truck, Zap, CheckCircle2, XCircle, Crown,
  Send, Loader2, Info, RefreshCw, Briefcase,
} from 'lucide-react';
import {
  KODUNGALLUR_RTO,
  checkAvailability,
  currentSeries,
  type VehicleType,
  suggestNumber,
  type AvailabilityResult,
} from '@/lib/data/rto';
import { NumberPlate } from './NumberPlate';
import { cn, formatINR } from '@/lib/utils';

type Color = 'white' | 'yellow' | 'green';
type Size = 'short' | 'long';

const vehicleTypes: Array<{
  value: VehicleType;
  label: string;
  icon: typeof Car;
  desc: string;
  defaultColor: Color;
  accent: string;
  iconBg: string;
}> = [
  {
    value: 'two-wheeler',
    label: 'Two-Wheeler',
    icon: Bike,
    desc: 'Bike or Scooter',
    defaultColor: 'white',
    accent: 'border-brand-500 bg-brand-50 dark:bg-brand-950/30',
    iconBg: 'bg-brand-100 dark:bg-brand-900/40 text-brand-600',
  },
  {
    value: 'four-wheeler',
    label: 'Private Car',
    icon: Car,
    desc: 'Personal vehicle',
    defaultColor: 'white',
    accent: 'border-brand-500 bg-brand-50 dark:bg-brand-950/30',
    iconBg: 'bg-brand-100 dark:bg-brand-900/40 text-brand-600',
  },
  {
    value: 'taxi',
    label: 'Taxi',
    icon: Car,
    desc: 'Passenger taxi',
    defaultColor: 'yellow',
    accent: 'border-amber-500 bg-amber-50 dark:bg-amber-950/30',
    iconBg: 'bg-amber-100 dark:bg-amber-900/40 text-amber-600',
  },
  {
    value: 'commercial',
    label: 'Commercial',
    icon: Truck,
    desc: 'Goods / Heavy',
    defaultColor: 'yellow',
    accent: 'border-amber-500 bg-amber-50 dark:bg-amber-950/30',
    iconBg: 'bg-amber-100 dark:bg-amber-900/40 text-amber-600',
  },
  {
    value: 'ev',
    label: 'Electric',
    icon: Zap,
    desc: 'EV (Green plate)',
    defaultColor: 'green',
    accent: 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30',
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600',
  },
];

const colorOptions: Array<{ value: Color; label: string; desc: string; swatch: string }> = [
  { value: 'white', label: 'White', desc: 'Private vehicles', swatch: 'bg-white border-2 border-slate-900' },
  { value: 'yellow', label: 'Yellow', desc: 'Commercial / Taxi', swatch: 'bg-yellow-400 border-2 border-slate-900' },
  { value: 'green', label: 'Green', desc: 'Electric vehicles', swatch: 'bg-emerald-700 border-2 border-emerald-900' },
];

function Section({
  step,
  title,
  subtitle,
  children,
}: {
  step: number;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-start gap-4">
        <div className="shrink-0 w-10 h-10 rounded-xl bg-brand-500 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-md">
          {step}
        </div>
        <div>
          <h4 className="font-display font-bold text-lg leading-tight">{title}</h4>
          {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
        </div>
      </div>
      <div className="pl-0 sm:pl-14">{children}</div>
    </div>
  );
}

function seriesKey(vt: VehicleType): keyof typeof currentSeries {
  if (vt === 'two-wheeler') return 'twoWheeler';
  if (vt === 'four-wheeler') return 'fourWheeler';
  return vt as 'commercial' | 'taxi' | 'ev';
}

export function PlateDesigner() {
  const [vehicleType, setVehicleType] = useState<VehicleType>('four-wheeler');
  const [series, setSeries] = useState(currentSeries.fourWheeler.active);
  // Deterministic initial value (latest issued + 1) so SSR and client match — avoids a
  // hydration mismatch. Users can randomise via the "suggest next" button.
  const [number, setNumber] = useState(String(currentSeries.fourWheeler.latest + 1));
  const [size, setSize] = useState<Size>('long');
  const [color, setColor] = useState<Color>('white');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const key = seriesKey(vehicleType);
    setSeries(currentSeries[key].active);
    setNumber(suggestNumber(vehicleType));
    const vt = vehicleTypes.find((v) => v.value === vehicleType);
    if (vt) setColor(vt.defaultColor);
    setSize(vehicleType === 'two-wheeler' ? 'short' : 'long');
  }, [vehicleType]);

  const availability: AvailabilityResult = useMemo(
    () => checkAvailability(vehicleType, series, number),
    [vehicleType, series, number]
  );

  const handleSeriesChange = (v: string) => {
    setSeries(v.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 2));
  };
  const handleNumberChange = (v: string) => {
    setNumber(v.replace(/\D/g, '').slice(0, 4));
  };

  const handleSuggestNext = () => {
    setNumber(suggestNumber(vehicleType));
    setSeries(currentSeries[seriesKey(vehicleType)].active);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!availability.available && availability.reason !== 'fancy-premium') {
      toast.error('Please pick an available number.');
      return;
    }
    if (!name || !phone) {
      toast.error('Name and phone are required.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'number-plate',
          name,
          phone,
          vehicleModel,
          plate: {
            rto: 'KL-47',
            series,
            number,
            vehicleType,
            size,
            color,
            isFancy: availability.isFancy ?? false,
            fancyPrice: availability.fancyPrice ?? 0,
          },
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Could not submit');
      toast.success(`Request received! Tracking ID: ${json.requestId}`);
    } catch {
      toast.error('Something went wrong. Try WhatsApp or call us.');
    } finally {
      setSubmitting(false);
    }
  };

  const currentVT = vehicleTypes.find((v) => v.value === vehicleType)!;
  const seriesData = currentSeries[seriesKey(vehicleType)];

  return (
    <div className="grid lg:grid-cols-12 gap-8">
      {/* ============= LIVE PREVIEW PANEL ============= */}
      <div className="min-w-0 lg:col-span-5 lg:sticky lg:top-28 self-start space-y-5">
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 sm:p-8 relative overflow-hidden border border-slate-700/50 shadow-elevated">
          {/* Subtle grid */}
          <div className="absolute inset-0 grid-bg opacity-20" />

          {/* Glow */}
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-warm/15 rounded-full blur-3xl" />

          <div className="relative">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <div className="text-xs uppercase tracking-widest font-bold text-emerald-300">Live Preview</div>
              </div>
              <div className="text-xs text-white/50">{KODUNGALLUR_RTO.name}</div>
            </div>

            {/* The plate — scaled to fit preview panel */}
            <div className="flex items-center justify-center min-h-[200px] sm:min-h-[260px] py-6 overflow-hidden">
              <div className="origin-center scale-[0.56] sm:scale-90 lg:scale-100">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${vehicleType}-${size}-${color}-${series}-${number}`}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.3 }}
                >
                  <NumberPlate
                    series={series}
                    number={number || '0000'}
                    size={size}
                    color={color}
                    scale={size === 'long' ? 0.72 : 0.85}
                  />
                </motion.div>
              </AnimatePresence>
              </div>
            </div>

            {/* Meta tags */}
            <div className="mt-6 flex items-center justify-center gap-2 text-white/60 text-[11px] flex-wrap">
              <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/10 font-medium">
                {currentVT.label}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/10 font-medium">
                {size === 'long' ? 'Long Plate' : 'Square Plate'}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/10 font-medium capitalize">
                {color} Plate
              </span>
            </div>

            <div className="mt-4 text-center text-[10px] text-white/40">
              Live preview — this is how your fancy number looks on a KL-47 plate
            </div>
          </div>
        </div>

        {/* Availability status */}
        <AnimatePresence mode="wait">
          <motion.div
            key={availability.message}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={cn(
              'rounded-2xl p-5 border-2 flex gap-3',
              availability.available
                ? availability.isFancy
                  ? 'border-amber-300 bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-100'
                  : 'border-emerald-300 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-100'
                : 'border-red-300 bg-red-50 dark:bg-red-950/30 text-red-900 dark:text-red-100'
            )}
          >
            {availability.available ? (
              availability.isFancy ? (
                <Crown className="w-6 h-6 shrink-0 mt-0.5" />
              ) : (
                <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" />
              )
            ) : (
              <XCircle className="w-6 h-6 shrink-0 mt-0.5" />
            )}
            <div className="text-[14px] leading-relaxed">
              <div className="font-bold text-base mb-1">
                {availability.available
                  ? availability.isFancy
                    ? 'Premium / Fancy Number'
                    : 'Available ✓'
                  : 'Not Available'}
              </div>
              <p className="opacity-90">{availability.message}</p>
              {availability.isFancy && availability.fancyPrice && (
                <div className="mt-2 font-bold text-base">
                  Reservation fee: {formatINR(availability.fancyPrice)}
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* RTO info */}
        <div className="rounded-2xl border-2 border-border bg-card p-5 text-sm space-y-2">
          <div className="flex items-center gap-2 font-bold text-foreground">
            <Info className="w-4 h-4 text-brand-500" /> RTO Information
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Active series for {currentVT.label}:{' '}
            <span className="font-bold text-foreground">{seriesData.active}</span>
            {' · '}Latest issued:{' '}
            <span className="font-bold text-foreground">
              {seriesData.active} {seriesData.latest.toString().padStart(4, '0')}
            </span>
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Only numbers greater than the latest issue are available. Closed (older) series cannot be re-issued.
          </p>
        </div>
      </div>

      {/* ============= CONTROLS + FORM ============= */}
      <form onSubmit={handleSubmit} className="min-w-0 lg:col-span-7 space-y-8">
        {/* Step 1: Vehicle Type */}
        <Section
          step={1}
          title="Choose your vehicle type"
          subtitle="This sets the number series and availability"
        >
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {vehicleTypes.map((v) => {
              const active = vehicleType === v.value;
              return (
                <motion.button
                  type="button"
                  key={v.value}
                  onClick={() => setVehicleType(v.value)}
                  whileTap={{ scale: 0.97 }}
                  className={cn(
                    'group p-4 rounded-2xl border-2 text-left transition-all duration-200',
                    active
                      ? v.accent + ' shadow-md'
                      : 'border-border bg-card hover:border-foreground/20 hover:shadow-sm'
                  )}
                >
                  <div
                    className={cn(
                      'w-11 h-11 rounded-xl flex items-center justify-center mb-3 transition-colors',
                      active ? v.iconBg : 'bg-muted text-muted-foreground'
                    )}
                  >
                    <v.icon className="w-5 h-5" strokeWidth={2} />
                  </div>
                  <div className="font-bold text-[14px] leading-tight">{v.label}</div>
                  <div className="text-[12px] text-muted-foreground mt-0.5">{v.desc}</div>
                </motion.button>
              );
            })}
          </div>
        </Section>

        {/* Step 2: Series & Number */}
        <Section
          step={2}
          title="Enter series and number"
          subtitle="Format: KL-47 [Series] [4-digit Number]"
        >
          <div className="space-y-3">
            <div className="grid grid-cols-12 gap-3 items-end">
              <div className="col-span-12 sm:col-span-3">
                <label className="label">State / RTO</label>
                <input
                  value="KL-47"
                  disabled
                  className="input bg-muted text-center font-extrabold font-mono text-xl tracking-wider"
                />
              </div>
              <div className="col-span-5 sm:col-span-3">
                <label className="label">Series</label>
                <input
                  value={series}
                  onChange={(e) => handleSeriesChange(e.target.value)}
                  className="input text-center font-extrabold font-mono text-xl uppercase tracking-widest"
                  maxLength={2}
                  placeholder="AT"
                />
              </div>
              <div className="col-span-7 sm:col-span-4">
                <label className="label">Number</label>
                <input
                  value={number}
                  onChange={(e) => handleNumberChange(e.target.value)}
                  className="input text-center font-extrabold font-mono text-xl tracking-widest"
                  maxLength={4}
                  placeholder="0000"
                />
              </div>
              <div className="col-span-12 sm:col-span-2">
                <button
                  type="button"
                  onClick={handleSuggestNext}
                  className="btn-outline w-full text-sm"
                  title="Suggest next available number"
                >
                  <RefreshCw className="w-4 h-4" /> Next
                </button>
              </div>
            </div>
            <div className="text-xs text-muted-foreground">
              💡 Tip: Numbers like <span className="font-bold">1111, 0007, 9999</span> are premium / fancy and need an extra fee.
            </div>
          </div>
        </Section>

        {/* Step 3: Preview style (cosmetic only) */}
        <Section step={3} title="Preview style" subtitle="Just to customise your on-screen preview — the booking is for the fancy number only">

          <div className="space-y-5">
            {/* Size */}
            <div>
              <label className="label">Plate Size</label>
              <div className="grid grid-cols-2 gap-3">
                {(['long', 'short'] as Size[]).map((s) => (
                  <motion.button
                    type="button"
                    key={s}
                    onClick={() => setSize(s)}
                    whileTap={{ scale: 0.97 }}
                    className={cn(
                      'p-4 rounded-2xl border-2 text-left transition-all',
                      size === s
                        ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/30 shadow-md'
                        : 'border-border bg-card hover:border-foreground/20'
                    )}
                  >
                    <div className="font-bold text-[14px] mb-1">
                      {s === 'long' ? 'Long (Standard)' : 'Square (Two-line)'}
                    </div>
                    <div className="text-[12px] text-muted-foreground">
                      {s === 'long' ? 'Front & rear of cars' : 'Bikes / scooters'}
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Color */}
            <div>
              <label className="label">Plate Color</label>
              <div className="grid grid-cols-3 gap-3">
                {colorOptions.map((c) => (
                  <motion.button
                    type="button"
                    key={c.value}
                    onClick={() => setColor(c.value)}
                    whileTap={{ scale: 0.97 }}
                    className={cn(
                      'p-4 rounded-2xl border-2 text-center transition-all',
                      color === c.value
                        ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/30 shadow-md'
                        : 'border-border bg-card hover:border-foreground/20'
                    )}
                  >
                    <div className={cn('w-10 h-6 rounded mx-auto mb-2', c.swatch)} />
                    <div className="font-bold text-[14px]">{c.label}</div>
                    <div className="text-[11px] text-muted-foreground leading-tight mt-0.5">{c.desc}</div>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* Step 4: Your Details */}
        <Section step={4} title="Your details" subtitle="We'll confirm your request on WhatsApp">
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="label">Full Name *</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input"
                  placeholder="Your full name"
                  required
                />
              </div>
              <div>
                <label className="label">Phone Number *</label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="input"
                  placeholder="+91 XXXXX XXXXX"
                  type="tel"
                  required
                />
              </div>
            </div>
            <div>
              <label className="label">Vehicle Model (optional)</label>
              <input
                value={vehicleModel}
                onChange={(e) => setVehicleModel(e.target.value)}
                className="input"
                placeholder="e.g. Maruti Swift, Honda Activa, Tata Nexon EV"
              />
            </div>
          </div>
        </Section>

        <button
          type="submit"
          disabled={submitting || (!availability.available && availability.reason !== 'fancy-premium')}
          className="btn-primary btn-lg w-full"
        >
          {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          {submitting ? 'Submitting...' : 'Reserve This Fancy Number'}
        </button>
        <p className="text-sm text-center text-muted-foreground">
          We&apos;ll confirm availability and contact you on WhatsApp within 30 minutes.
        </p>
      </form>
    </div>
  );
}
