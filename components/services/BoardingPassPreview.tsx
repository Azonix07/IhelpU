'use client';

import { Plane } from 'lucide-react';
import { Airline, Airport, formatFlightDate } from '@/lib/data/airlines';

interface BoardingPassPreviewProps {
  airline: Airline;
  from: Airport;
  to: Airport;
  travelDate: string;
  returnDate?: string;
  passengers: number;
  travelClass: string;
  passengerName?: string;
}

export function BoardingPassPreview({
  airline,
  from,
  to,
  travelDate,
  returnDate,
  passengers,
  travelClass,
  passengerName,
}: BoardingPassPreviewProps) {
  // Generated mock data — for visual preview only
  const flightNo = `${airline.code} ${100 + (from.code.charCodeAt(0) + to.code.charCodeAt(0)) % 900}`;
  const seat = `${10 + (from.code.charCodeAt(0) % 25)}${'ABCDEF'[from.code.charCodeAt(0) % 6]}`;
  const gate = `${'AB'[to.code.charCodeAt(0) % 2]}${1 + (to.code.charCodeAt(0) % 25)}`;
  const depTime = `${(6 + (from.code.charCodeAt(0) % 14)).toString().padStart(2, '0')}:${(from.code.charCodeAt(1) % 6) * 10 || '05'}`;
  const flightDuration = `${1 + (Math.abs(from.code.charCodeAt(0) - to.code.charCodeAt(0)) % 4)}h ${(to.code.charCodeAt(1) % 6) * 10}m`;
  const arrTime = (() => {
    const [h, m] = depTime.split(':').map(Number);
    const totalMins = h * 60 + m + (1 + (Math.abs(from.code.charCodeAt(0) - to.code.charCodeAt(0)) % 4)) * 60 + (to.code.charCodeAt(1) % 6) * 10;
    const ah = Math.floor(totalMins / 60) % 24;
    const am = totalMins % 60;
    return `${ah.toString().padStart(2, '0')}:${am.toString().padStart(2, '0')}`;
  })();
  const ticketNo = `${airline.code}-${(from.code.charCodeAt(0) * to.code.charCodeAt(0) * 7).toString().slice(0, 10)}`;
  const pnr = ((from.code + to.code + airline.code).split('').reduce((a, c) => a + c.charCodeAt(0), 0).toString(16).toUpperCase() + 'KX').slice(0, 6);

  return (
    <div className="relative max-w-[440px] mx-auto bg-white dark:bg-zinc-100 rounded-2xl overflow-hidden shadow-elevated text-zinc-900">
      {/* Header — Airline brand */}
      <div className={`${airline.bg} ${airline.text} px-5 py-4`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center font-display font-extrabold text-lg">
              {airline.code}
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-widest opacity-80 font-bold">Boarding Pass</div>
              <div className="text-base font-display font-bold leading-tight">{airline.name}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-wider opacity-70 font-bold">Class</div>
            <div className="text-sm font-bold">{travelClass}</div>
          </div>
        </div>
      </div>

      {/* Route — big city codes */}
      <div className="px-5 py-6 border-b border-dashed border-zinc-300">
        <div className="flex items-center justify-between gap-2">
          <div className="text-center">
            <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-1">From</div>
            <div className="text-4xl font-display font-extrabold text-zinc-900 leading-none">{from.code}</div>
            <div className="text-[11px] text-zinc-600 mt-1 truncate max-w-[120px]">{from.city}</div>
            <div className="text-[10px] text-zinc-400 mt-0.5">Dep {depTime}</div>
          </div>

          {/* Plane animation */}
          <div className="flex-1 relative flex items-center justify-center px-2">
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-zinc-300" />
            <div className="relative w-10 h-10 rounded-full bg-white border-2 border-zinc-300 flex items-center justify-center">
              <Plane className="w-5 h-5 text-zinc-700 rotate-90" strokeWidth={2} />
            </div>
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] text-zinc-500 font-semibold whitespace-nowrap">
              {flightDuration}
            </div>
          </div>

          <div className="text-center">
            <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-1">To</div>
            <div className="text-4xl font-display font-extrabold text-zinc-900 leading-none">{to.code}</div>
            <div className="text-[11px] text-zinc-600 mt-1 truncate max-w-[120px]">{to.city}</div>
            <div className="text-[10px] text-zinc-400 mt-0.5">Arr {arrTime}</div>
          </div>
        </div>
      </div>

      {/* Passenger + Flight info */}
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
          <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Flight</div>
          <div className="text-sm font-bold text-zinc-900 font-mono">{flightNo}</div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Seat</div>
          <div className="text-sm font-bold text-zinc-900 font-mono">{seat}</div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Gate</div>
          <div className="text-sm font-bold text-zinc-900 font-mono">{gate}</div>
        </div>
      </div>

      {/* Date row */}
      <div className="px-5 py-3 bg-zinc-50 border-b border-dashed border-zinc-300 flex items-center justify-between">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Departure</div>
          <div className="text-[12px] font-bold text-zinc-900">{formatFlightDate(travelDate) || 'Select date'}</div>
        </div>
        {returnDate && (
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Return</div>
            <div className="text-[12px] font-bold text-zinc-900">{formatFlightDate(returnDate)}</div>
          </div>
        )}
      </div>

      {/* Barcode footer */}
      <div className="px-5 py-3 flex items-center justify-between gap-3">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">PNR</div>
          <div className="text-base font-mono font-bold text-zinc-900 tracking-wider">{pnr}</div>
        </div>
        {/* Mock barcode */}
        <div className="flex items-center gap-[1.5px]">
          {Array.from({ length: 32 }).map((_, i) => {
            const seed = i * (ticketNo.charCodeAt(i % ticketNo.length) || 1);
            const w = (seed % 3) + 1;
            const h = 28 + ((seed % 4) - 2);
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

      {/* Branding ribbon */}
      <div className={`${airline.bg} ${airline.text} px-5 py-2 text-[10px] uppercase tracking-widest font-bold flex items-center justify-between`}>
        <span>{airline.callsign}</span>
        <span className="opacity-70 normal-case tracking-normal">{airline.motto}</span>
      </div>
    </div>
  );
}
