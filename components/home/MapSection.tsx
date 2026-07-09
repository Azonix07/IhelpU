'use client';

import { motion } from 'framer-motion';
import { Navigation, MapPin } from 'lucide-react';
import { useSettings } from '@/components/settings/SettingsProvider';

export function MapSection() {
  const s = useSettings();
  const coords = `${s.mapLat},${s.mapLng}`;
  return (
    <section className="pb-20 md:pb-24">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[2rem] overflow-hidden border-2 border-border bg-card shadow-card"
        >
          <div className="relative">
            <iframe
              src={`https://maps.google.com/maps?q=${coords}&z=17&hl=en&output=embed`}
              className="w-full h-[400px] md:h-[460px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`${s.businessName} — ${s.city}`}
            />

            {/* Floating info card */}
            <div className="relative m-4 max-w-none md:absolute md:top-7 md:left-7 md:m-0 md:max-w-xs bg-background border-2 border-border rounded-2xl shadow-card-hover p-5">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-warm-500 text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[12px] font-bold uppercase tracking-wide text-warm-600 dark:text-warm-400">Our Shop</div>
                  <div className="font-display font-bold text-[16px] text-foreground leading-tight mt-0.5">
                    {s.businessName}
                  </div>
                </div>
              </div>
              <p className="text-[14px] text-muted-foreground leading-[1.55] mb-4">
                {s.addressLine}
              </p>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${coords}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full"
              >
                <Navigation className="w-4 h-4" />
                Get Directions
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
