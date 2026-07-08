'use client';

import { useState } from 'react';
import { Plane, Bus } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { TicketDesigner } from '@/components/services/TicketDesigner';
import { BusTicketDesigner } from '@/components/services/BusTicketDesigner';
import { cn } from '@/lib/utils';

type Mode = 'air' | 'bus';

export default function TicketBookingPage() {
  const [mode, setMode] = useState<Mode>('air');

  return (
    <>
      <PageHero
        eyebrow="Apply Online"
        title={<>Book your <span className="bg-gradient-to-r from-warm-500 to-warm-700 bg-clip-text text-transparent">tickets</span></>}
        description="Domestic & international flights and bus tickets at the best fares. Design your booking, send it over, and we confirm on WhatsApp."
      />
      <section className="section">
        <div className="container-x">
          {/* Mode switch */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex p-1.5 rounded-2xl border-2 border-border bg-card">
              <button
                type="button"
                onClick={() => setMode('air')}
                className={cn(
                  'inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all',
                  mode === 'air'
                    ? 'bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                )}
                aria-pressed={mode === 'air'}
              >
                <Plane className="w-4 h-4" /> Air Ticket
              </button>
              <button
                type="button"
                onClick={() => setMode('bus')}
                className={cn(
                  'inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all',
                  mode === 'bus'
                    ? 'bg-gradient-to-br from-warm-500 to-warm-600 text-white shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                )}
                aria-pressed={mode === 'bus'}
              >
                <Bus className="w-4 h-4" /> Bus Ticket
              </button>
            </div>
          </div>

          {mode === 'air' ? <TicketDesigner /> : <BusTicketDesigner />}
        </div>
      </section>
    </>
  );
}
