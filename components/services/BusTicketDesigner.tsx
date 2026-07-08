'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { ArrowRight, Bus, Send, Loader2, Calendar, Users, ArrowLeftRight } from 'lucide-react';
import { busOperators, busTypes, type BusType } from '@/lib/data/airlines';
import { BusTicketPreview } from './BusTicketPreview';
import { cn } from '@/lib/utils';

const popularCities = [
  'Kodungallur', 'Thrissur', 'Kochi', 'Trivandrum', 'Calicut', 'Kannur',
  'Bangalore', 'Chennai', 'Mysore', 'Coimbatore', 'Madurai', 'Salem',
  'Hyderabad', 'Mumbai', 'Pune', 'Mangalore', 'Pondicherry',
];

const seatPrefs = ['Lower Berth', 'Upper Berth', 'Window', 'Aisle'];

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
        <div className="shrink-0 w-10 h-10 rounded-xl bg-warm-500 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-md">
          {step}
        </div>
        <div>
          <h4 className="font-display font-bold text-lg leading-tight">{title}</h4>
          {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
        </div>
      </div>
      <div className="pl-14">{children}</div>
    </div>
  );
}

export function BusTicketDesigner() {
  const [operatorCode, setOperatorCode] = useState('KSRTC');
  const [from, setFrom] = useState('Kodungallur');
  const [to, setTo] = useState('Bangalore');
  const [travelDate, setTravelDate] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [busType, setBusType] = useState<BusType>('AC Sleeper');
  const [seatPref, setSeatPref] = useState('Lower Berth');
  const [passengerName, setPassengerName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const operator = useMemo(
    () => busOperators.find((o) => o.code === operatorCode) ?? busOperators[0],
    [operatorCode]
  );

  const handleSwap = () => {
    const old = from;
    setFrom(to);
    setTo(old);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passengerName || !phone) {
      toast.error('Please enter your name and phone number.');
      return;
    }
    if (!travelDate) {
      toast.error('Please select a travel date.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'bus-ticket',
          name: passengerName,
          phone,
          notes,
          ticket: {
            operator: operator.name,
            operatorCode,
            from,
            to,
            travelDate,
            passengers,
            busType,
            seatPref,
          },
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Could not submit');
      toast.success(`Request received! Tracking ID: ${json.requestId}`);
    } catch {
      toast.error('Something went wrong. Please call us or send a WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-12 gap-8">
      {/* ============= LIVE PREVIEW PANEL ============= */}
      <div className="lg:col-span-5 lg:sticky lg:top-28 self-start space-y-5">
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 md:p-7 relative overflow-hidden border border-slate-700/50 shadow-elevated">
          <div className="absolute inset-0 grid-bg opacity-20" />
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-warm-500/15 rounded-full blur-3xl" />

          <div className="relative">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="relative flex w-2 h-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <div className="text-xs uppercase tracking-widest font-bold text-emerald-300">Live Preview</div>
              </div>
              <div className="text-xs text-white/50">Bus e-Ticket</div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${operatorCode}-${from}-${to}-${travelDate}-${passengerName}-${busType}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <BusTicketPreview
                  operator={operator}
                  from={from}
                  to={to}
                  travelDate={travelDate}
                  passengers={passengers}
                  busType={busType}
                  seatPref={seatPref}
                  passengerName={passengerName}
                />
              </motion.div>
            </AnimatePresence>

            <p className="mt-5 text-center text-[11px] text-white/50">
              Sample preview — actual seat, bus number and timings will be confirmed at booking.
            </p>
          </div>
        </div>
      </div>

      {/* ============= CONTROLS + FORM ============= */}
      <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-8">
        {/* Step 1: Operator */}
        <Section step={1} title="Pick a bus operator" subtitle="Choose one — we will compare all of them for the best fare">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {busOperators.map((o) => {
              const active = operatorCode === o.code;
              return (
                <motion.button
                  type="button"
                  key={o.code}
                  onClick={() => setOperatorCode(o.code)}
                  whileTap={{ scale: 0.97 }}
                  className={cn(
                    'p-4 rounded-2xl border-2 text-left transition-all duration-200',
                    active
                      ? 'border-warm-500 bg-warm-50 dark:bg-warm-950/30 shadow-md'
                      : 'border-border bg-card hover:border-foreground/20 hover:shadow-sm'
                  )}
                >
                  <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center mb-2', o.bg, o.text)}>
                    <Bus className="w-5 h-5" strokeWidth={2} />
                  </div>
                  <div className="font-bold text-[14px] leading-tight">{o.name}</div>
                  <div className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">{o.tagline}</div>
                </motion.button>
              );
            })}
          </div>
        </Section>

        {/* Step 2: Route */}
        <Section step={2} title="Where are you travelling?">
          <div className="grid grid-cols-12 gap-3 items-end">
            <div className="col-span-12 sm:col-span-5">
              <label className="label">From</label>
              <input
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                list="from-cities"
                className="input font-semibold"
                placeholder="Boarding city"
              />
              <datalist id="from-cities">
                {popularCities.map((c) => <option key={c} value={c} />)}
              </datalist>
            </div>
            <div className="col-span-12 sm:col-span-2 flex justify-center">
              <button
                type="button"
                onClick={handleSwap}
                className="w-11 h-11 rounded-xl border-2 border-border bg-card hover:border-foreground/30 hover:bg-muted transition-colors flex items-center justify-center"
                aria-label="Swap"
              >
                <ArrowLeftRight className="w-4 h-4" />
              </button>
            </div>
            <div className="col-span-12 sm:col-span-5">
              <label className="label">To</label>
              <input
                value={to}
                onChange={(e) => setTo(e.target.value)}
                list="to-cities"
                className="input font-semibold"
                placeholder="Destination city"
              />
              <datalist id="to-cities">
                {popularCities.map((c) => <option key={c} value={c} />)}
              </datalist>
            </div>
          </div>
        </Section>

        {/* Step 3: Date + Type */}
        <Section step={3} title="Date & bus type">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="label">
                <Calendar className="w-3.5 h-3.5 inline mr-1 -mt-0.5" /> Travel Date
              </label>
              <input
                type="date"
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="input"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
            <div>
              <label className="label">Bus Type</label>
              <select
                value={busType}
                onChange={(e) => setBusType(e.target.value as BusType)}
                className="input font-semibold"
              >
                {busTypes.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>
        </Section>

        {/* Step 4: Passengers & seat */}
        <Section step={4} title="Passengers & seat preference">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">
                <Users className="w-3.5 h-3.5 inline mr-1 -mt-0.5" /> No. of Passengers
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPassengers(Math.max(1, passengers - 1))}
                  className="w-12 h-12 rounded-xl border-2 border-border bg-card hover:bg-muted font-bold text-lg"
                >
                  −
                </button>
                <div className="flex-1 h-12 rounded-xl border-2 border-border bg-card flex items-center justify-center font-bold text-lg">
                  {passengers}
                </div>
                <button
                  type="button"
                  onClick={() => setPassengers(Math.min(9, passengers + 1))}
                  className="w-12 h-12 rounded-xl border-2 border-border bg-card hover:bg-muted font-bold text-lg"
                >
                  +
                </button>
              </div>
            </div>
            <div>
              <label className="label">Seat Preference</label>
              <select
                value={seatPref}
                onChange={(e) => setSeatPref(e.target.value)}
                className="input font-semibold"
              >
                {seatPrefs.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
        </Section>

        {/* Step 5: Contact */}
        <Section step={5} title="Your details" subtitle="We will call you back within 30 minutes">
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="label">Passenger Name *</label>
                <input
                  value={passengerName}
                  onChange={(e) => setPassengerName(e.target.value)}
                  className="input"
                  placeholder="As per ID proof"
                  required
                />
              </div>
              <div>
                <label className="label">Phone Number *</label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  type="tel"
                  className="input"
                  placeholder="+91 98765 43210"
                  required
                />
              </div>
            </div>
            <div>
              <label className="label">Special requirements (optional)</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                className="input resize-none py-3"
                placeholder="e.g. ladies seat, near driver, wheelchair access"
              />
            </div>
          </div>
        </Section>

        <button type="submit" disabled={submitting} className="btn-warm btn-lg w-full">
          {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          {submitting ? 'Submitting...' : 'Request Bus Booking'}
          <ArrowRight className="w-5 h-5" />
        </button>
        <p className="text-sm text-center text-muted-foreground">
          We will call you back within 30 minutes with the best fare and available seats.
        </p>
      </form>
    </div>
  );
}
