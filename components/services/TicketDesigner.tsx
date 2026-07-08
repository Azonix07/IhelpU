'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { ArrowRight, Plane, Send, Loader2, Calendar, Users, MapPin, ArrowLeftRight } from 'lucide-react';
import { airlines, airports, travelClasses, type TravelClass } from '@/lib/data/airlines';
import { BoardingPassPreview } from './BoardingPassPreview';
import { cn } from '@/lib/utils';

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
      <div className="pl-14">{children}</div>
    </div>
  );
}

export function TicketDesigner() {
  const [airlineCode, setAirlineCode] = useState('6E');
  const [fromCode, setFromCode] = useState('COK');
  const [toCode, setToCode] = useState('BLR');
  const [travelDate, setTravelDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [isRoundTrip, setIsRoundTrip] = useState(false);
  const [passengers, setPassengers] = useState(1);
  const [travelClass, setTravelClass] = useState<TravelClass>('Economy');
  const [passengerName, setPassengerName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const airline = useMemo(() => airlines.find((a) => a.code === airlineCode) ?? airlines[0], [airlineCode]);
  const from = useMemo(() => airports.find((a) => a.code === fromCode) ?? airports[0], [fromCode]);
  const to = useMemo(() => airports.find((a) => a.code === toCode) ?? airports[1], [toCode]);

  const handleSwap = () => {
    const old = fromCode;
    setFromCode(toCode);
    setToCode(old);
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
          type: 'air-ticket',
          name: passengerName,
          phone,
          notes,
          ticket: {
            airline: airline.name,
            airlineCode,
            from: from.city,
            fromCode,
            to: to.city,
            toCode,
            travelDate,
            returnDate: isRoundTrip ? returnDate : undefined,
            passengers,
            travelClass,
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
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-brand-500/15 rounded-full blur-3xl" />

          <div className="relative">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="relative flex w-2 h-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <div className="text-xs uppercase tracking-widest font-bold text-emerald-300">
                  Live Preview
                </div>
              </div>
              <div className="text-xs text-white/50">Boarding Pass</div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${airlineCode}-${fromCode}-${toCode}-${travelDate}-${passengerName}-${travelClass}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <BoardingPassPreview
                  airline={airline}
                  from={from}
                  to={to}
                  travelDate={travelDate}
                  returnDate={isRoundTrip ? returnDate : undefined}
                  passengers={passengers}
                  travelClass={travelClass}
                  passengerName={passengerName}
                />
              </motion.div>
            </AnimatePresence>

            <p className="mt-5 text-center text-[11px] text-white/50">
              Sample preview — fares, flight numbers and timings shown for illustration only.
              We will confirm actual availability and price.
            </p>
          </div>
        </div>

        {/* Quick tip */}
        <div className="rounded-2xl border-2 border-border bg-card p-5 text-sm">
          <div className="font-bold text-foreground mb-2 flex items-center gap-2">
            <Plane className="w-4 h-4 text-brand-500" /> Why book with us?
          </div>
          <ul className="space-y-1.5 text-muted-foreground text-[14px]">
            <li>• We compare all airlines for the best fare</li>
            <li>• Free meal & seat preference selection</li>
            <li>• Easy cancellation & rescheduling help</li>
            <li>• 24/7 WhatsApp support during travel</li>
          </ul>
        </div>
      </div>

      {/* ============= CONTROLS + FORM ============= */}
      <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-8">
        {/* Step 1: Airline */}
        <Section step={1} title="Pick your preferred airline" subtitle="Choose any — we will compare all of them for the best fare">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {airlines.map((a) => {
              const active = airlineCode === a.code;
              return (
                <motion.button
                  type="button"
                  key={a.code}
                  onClick={() => setAirlineCode(a.code)}
                  whileTap={{ scale: 0.97 }}
                  className={cn(
                    'group p-4 rounded-2xl border-2 text-left transition-all duration-200',
                    active
                      ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/30 shadow-md'
                      : 'border-border bg-card hover:border-foreground/20 hover:shadow-sm'
                  )}
                >
                  <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center font-display font-extrabold text-[14px] mb-2', a.bg, a.text)}>
                    {a.code}
                  </div>
                  <div className="font-bold text-[14px] leading-tight">{a.name}</div>
                  <div className="text-[11px] text-muted-foreground mt-0.5 truncate">{a.motto}</div>
                </motion.button>
              );
            })}
          </div>
        </Section>

        {/* Step 2: Route */}
        <Section step={2} title="Where are you flying?" subtitle="Pick departure and destination cities">
          <div className="space-y-3">
            <div className="grid grid-cols-12 gap-3 items-end">
              <div className="col-span-12 sm:col-span-5">
                <label className="label">
                  <MapPin className="w-3.5 h-3.5 inline mr-1 -mt-0.5" /> From
                </label>
                <select
                  value={fromCode}
                  onChange={(e) => setFromCode(e.target.value)}
                  className="input font-semibold"
                >
                  {airports.map((a) => (
                    <option key={a.code} value={a.code}>
                      {a.city} ({a.code})
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-span-12 sm:col-span-2 flex justify-center">
                <button
                  type="button"
                  onClick={handleSwap}
                  className="w-11 h-11 rounded-xl border-2 border-border bg-card hover:border-foreground/30 hover:bg-muted transition-colors flex items-center justify-center"
                  aria-label="Swap from/to"
                  title="Swap"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                </button>
              </div>

              <div className="col-span-12 sm:col-span-5">
                <label className="label">
                  <MapPin className="w-3.5 h-3.5 inline mr-1 -mt-0.5" /> To
                </label>
                <select
                  value={toCode}
                  onChange={(e) => setToCode(e.target.value)}
                  className="input font-semibold"
                >
                  {airports.map((a) => (
                    <option key={a.code} value={a.code}>
                      {a.city} ({a.code})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </Section>

        {/* Step 3: Dates & Trip Type */}
        <Section step={3} title="When do you want to fly?">
          <div className="space-y-4">
            {/* Trip type */}
            <div className="grid grid-cols-2 gap-3">
              <motion.button
                type="button"
                onClick={() => setIsRoundTrip(false)}
                whileTap={{ scale: 0.97 }}
                className={cn(
                  'p-3 rounded-2xl border-2 text-center transition-all',
                  !isRoundTrip
                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/30 shadow-md'
                    : 'border-border bg-card hover:border-foreground/20'
                )}
              >
                <div className="font-bold text-[14px]">One Way</div>
                <div className="text-[12px] text-muted-foreground mt-0.5">Single flight</div>
              </motion.button>
              <motion.button
                type="button"
                onClick={() => setIsRoundTrip(true)}
                whileTap={{ scale: 0.97 }}
                className={cn(
                  'p-3 rounded-2xl border-2 text-center transition-all',
                  isRoundTrip
                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/30 shadow-md'
                    : 'border-border bg-card hover:border-foreground/20'
                )}
              >
                <div className="font-bold text-[14px]">Round Trip</div>
                <div className="text-[12px] text-muted-foreground mt-0.5">Return ticket</div>
              </motion.button>
            </div>

            {/* Date inputs */}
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
              {isRoundTrip && (
                <div>
                  <label className="label">
                    <Calendar className="w-3.5 h-3.5 inline mr-1 -mt-0.5" /> Return Date
                  </label>
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="input"
                    min={travelDate || new Date().toISOString().split('T')[0]}
                  />
                </div>
              )}
            </div>
          </div>
        </Section>

        {/* Step 4: Passengers & Class */}
        <Section step={4} title="Passengers & class">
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
              <label className="label">Travel Class</label>
              <select
                value={travelClass}
                onChange={(e) => setTravelClass(e.target.value as TravelClass)}
                className="input font-semibold"
              >
                {travelClasses.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Section>

        {/* Step 5: Contact details */}
        <Section step={5} title="Your details" subtitle="We will call you back within 30 minutes with the best fares">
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
                placeholder="e.g. window seat, vegetarian meal, wheelchair assistance"
              />
            </div>
          </div>
        </Section>

        <button type="submit" disabled={submitting} className="btn-primary btn-lg w-full">
          {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          {submitting ? 'Submitting...' : 'Request Best Fare'}
          <ArrowRight className="w-5 h-5" />
        </button>
        <p className="text-sm text-center text-muted-foreground">
          We will call you back within 30 minutes with the lowest available fare across airlines.
        </p>
      </form>
    </div>
  );
}
