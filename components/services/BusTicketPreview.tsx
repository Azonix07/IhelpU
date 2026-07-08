'use client';

import { Bus, MapPin } from 'lucide-react';
import { BusOperator, formatFlightDate } from '@/lib/data/airlines';

interface BusTicketPreviewProps {
  operator: BusOperator;
  from: string;
  to: string;
  travelDate: string;
  passengers: number;
  busType: string;
  seatPref: string;
  passengerName?: string;
}

export function BusTicketPreview({
  operator,
  from,
  to,
  travelDate,
  passengers,
  busType,
  seatPref,
  passengerName,
}: BusTicketPreviewProps) {
  // Generated mock data
  const busNo = `${operator.code}-${(from.charCodeAt(0) + to.charCodeAt(0)) % 999 + 100}`;
  const seat = `${10 + (from.charCodeAt(0) % 30)}${'AB'[from.charCodeAt(0) % 2]}`;
  const depTime = `${(6 + (from.charCodeAt(0) % 14)).toString().padStart(2, '0')}:${(from.charCodeAt(1) % 6) * 10 || '05'}`;
  const duration = `${5 + (Math.abs(from.charCodeAt(0) - to.charCodeAt(0)) % 8)}h ${(to.charCodeAt(1) % 6) * 10}m`;
  const arrTime = (() => {
    const [h, m] = depTime.split(':').map(Number);
    const totalMins = h * 60 + m + (5 + (Math.abs(from.charCodeAt(0) - to.charCodeAt(0)) % 8)) * 60 + (to.charCodeAt(1) % 6) * 10;
    const ah = Math.floor(totalMins / 60) % 24;
    const am = totalMins % 60;
    return `${ah.toString().padStart(2, '0')}:${am.toString().padStart(2, '0')}`;
  })();
  const pnr = ((from + to + operator.code).split('').reduce((a, c) => a + c.charCodeAt(0), 0).toString(16).toUpperCase() + 'BX').slice(0, 8);

  return (
    <div className="relative max-w-[440px] mx-auto bg-white dark:bg-zinc-100 rounded-2xl overflow-hidden shadow-elevated text-zinc-900">
      {/* Header — Operator brand */}
      <div className={`${operator.bg} ${operator.text} px-5 py-4`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center">
              <Bus className="w-6 h-6" strokeWidth={2} />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-widest opacity-80 font-bold">e-Ticket</div>
              <div className="text-base font-display font-bold leading-tight">{operator.name}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-wider opacity-70 font-bold">Bus Type</div>
            <div className="text-[12px] font-bold">{busType}</div>
          </div>
        </div>
      </div>

      {/* Route */}
      <div className="px-5 py-6 border-b border-dashed border-zinc-300">
        <div className="flex items-center justify-between gap-2">
          <div className="text-center flex-1 min-w-0">
            <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-1">Boarding</div>
            <div className="text-2xl font-display font-extrabold text-zinc-900 leading-none truncate">{from}</div>
            <div className="text-[11px] text-zinc-500 mt-1">Dep {depTime}</div>
          </div>

          {/* Bus path */}
          <div className="flex-1 relative flex items-center justify-center px-2 min-w-0">
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-zinc-300" />
            <div className="relative w-12 h-12 rounded-full bg-white border-2 border-zinc-300 flex items-center justify-center">
              <Bus className="w-6 h-6 text-zinc-700" strokeWidth={2} />
            </div>
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] text-zinc-500 font-semibold whitespace-nowrap">
              {duration}
            </div>
          </div>

          <div className="text-center flex-1 min-w-0">
            <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-1">Dropping</div>
            <div className="text-2xl font-display font-extrabold text-zinc-900 leading-none truncate">{to}</div>
            <div className="text-[11px] text-zinc-500 mt-1">Arr {arrTime}</div>
          </div>
        </div>
      </div>

      {/* Passenger + Trip info */}
      <div className="px-5 py-4 grid grid-cols-3 gap-3 border-b border-dashed border-zinc-300">
        <div className="col-span-2">
          <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Passenger</div>
          <div className="text-sm font-bold text-zinc-900 uppercase truncate">
            {passengerName || 'Your Name Here'}
          </div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Pax</div>
          <div className="text-sm font-bold text-zinc-900">{passengers}</div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Bus No.</div>
          <div className="text-sm font-bold text-zinc-900 font-mono">{busNo}</div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Seat</div>
          <div className="text-sm font-bold text-zinc-900 font-mono">{seat}</div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Pref.</div>
          <div className="text-sm font-bold text-zinc-900 capitalize">{seatPref}</div>
        </div>
      </div>

      {/* Date row */}
      <div className="px-5 py-3 bg-zinc-50 border-b border-dashed border-zinc-300 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-zinc-500" />
          <div>
            <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Date of Journey</div>
            <div className="text-[12px] font-bold text-zinc-900">{formatFlightDate(travelDate) || 'Select date'}</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Status</div>
          <div className="text-[12px] font-bold text-emerald-600">Confirmed</div>
        </div>
      </div>

      {/* PNR + Barcode */}
      <div className="px-5 py-3 flex items-center justify-between gap-3">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">PNR</div>
          <div className="text-base font-mono font-bold text-zinc-900 tracking-wider">{pnr}</div>
        </div>
        <div className="flex items-center gap-[1.5px]">
          {Array.from({ length: 28 }).map((_, i) => {
            const seed = i * (busNo.charCodeAt(i % busNo.length) || 1);
            const w = (seed % 3) + 1;
            const h = 24 + ((seed % 4) - 2);
            return (
              <span
                key={i}
                className="bg-zinc-900 inline-block"
                style={{ width: `${w}px`, height: `${h}px` }}
              />
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className={`${operator.bg} ${operator.text} px-5 py-2 text-[10px] uppercase tracking-widest font-bold flex items-center justify-between`}>
        <span>{operator.code}</span>
        <span className="opacity-70 normal-case tracking-normal">{operator.tagline}</span>
      </div>
    </div>
  );
}
