'use client';

import { motion } from 'framer-motion';
import { Navigation, MapPin } from 'lucide-react';

export function MapSection() {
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
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3921.7!2d76.19!3d10.23!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sKodungallur!5e0!3m2!1sen!2sin!4v1"
              className="w-full h-[400px] md:h-[460px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="I Help You Online Kendram — Kodungallur"
            />

            {/* Floating info card */}
            <div className="absolute top-5 left-5 md:top-7 md:left-7 max-w-xs bg-background border-2 border-border rounded-2xl shadow-card-hover p-5">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-warm-500 text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[12px] font-bold uppercase tracking-wide text-warm-600 dark:text-warm-400">Our Shop</div>
                  <div className="font-display font-bold text-[16px] text-foreground leading-tight mt-0.5">
                    I Help You Online Kendram
                  </div>
                </div>
              </div>
              <p className="text-[14px] text-muted-foreground leading-[1.55] mb-4">
                Behind Panikers Hospital, Bypass Road, Kodungallur, Thrissur, Kerala 680664
              </p>
              <a
                href="https://maps.google.com/?q=Kodungallur+Kerala"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary btn-sm w-full"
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
