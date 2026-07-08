'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Calendar, Users, Star, ArrowRight, Phone } from 'lucide-react';

const DOMESTIC = '/images/tour-domestic.png';
const INTERNATIONAL = '/images/tour-international.png';

const packages = [
  { title: 'Kerala Backwaters', duration: '3 Days / 2 Nights', price: 9999, persons: '2-6', rating: 4.8, highlights: ['Alleppey Houseboat', 'Kumarakom', 'Munnar Drive'], emoji: '🌴', intl: false },
  { title: 'Manali & Shimla', duration: '5 Days / 4 Nights', price: 18999, persons: '2-8', rating: 4.9, highlights: ['Rohtang Pass', 'Mall Road', 'Solang Valley'], emoji: '🏔️', intl: false },
  { title: 'Goa Beach Holiday', duration: '4 Days / 3 Nights', price: 14999, persons: '2-6', rating: 4.7, highlights: ['Beach Resorts', 'Water Sports', 'Nightlife'], emoji: '🏖️', intl: false },
  { title: 'Rajasthan Heritage', duration: '6 Days / 5 Nights', price: 24999, persons: '2-10', rating: 4.8, highlights: ['Jaipur', 'Udaipur', 'Jodhpur'], emoji: '🏰', intl: false },
  { title: 'Ooty & Kodaikanal', duration: '4 Days / 3 Nights', price: 12999, persons: '2-6', rating: 4.6, highlights: ['Botanical Garden', 'Doddabetta Peak', 'Boating'], emoji: '⛰️', intl: false },
  { title: 'Dubai Shopping', duration: '5 Days / 4 Nights', price: 45999, persons: '2-4', rating: 4.9, highlights: ['Burj Khalifa', 'Desert Safari', 'Shopping Malls'], emoji: '🌇', intl: true },
];

export default function TourPackagesPage() {
  return (
    <>
      <PageHero
        eyebrow="Tour Packages"
        title={<>Handpicked travel <span className="bg-gradient-to-r from-warm-500 to-gold-500 bg-clip-text text-transparent">experiences</span></>}
        description="Curated domestic and international tour packages at the best prices. Fully customizable to your preferences."
      />

      <section className="section">
        <div className="container-x">
          <SectionHeader
            eyebrow="Popular Packages"
            title="Ready-to-book vacation packages"
            description="All packages include accommodation, transfers, and sightseeing. Flights booked separately at best available rates."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.map((pkg, i) => (
              <motion.div
                key={pkg.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group rounded-2xl border border-border/50 bg-card overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
              >
                {/* Banner */}
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={pkg.intl ? INTERNATIONAL : DOMESTIC}
                    alt={pkg.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 dark:bg-black/60 backdrop-blur text-[11px] font-bold text-foreground">
                    {pkg.emoji} {pkg.intl ? 'International' : 'Domestic'}
                  </span>
                  <h4 className="absolute bottom-3 left-4 right-4 font-display font-bold text-white text-lg drop-shadow">
                    {pkg.title}
                  </h4>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {pkg.duration}</span>
                      <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {pkg.persons}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs font-semibold text-amber-600">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {pkg.rating}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {pkg.highlights.map((h) => (
                      <span key={h} className="badge-soft text-[10px]">{h}</span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-border/50">
                    <div>
                      <span className="text-lg font-bold">₹{pkg.price.toLocaleString('en-IN')}</span>
                      <span className="text-xs text-muted-foreground"> /person</span>
                    </div>
                    <a href={`https://wa.me/919876543210?text=Hi,%20I'm%20interested%20in%20the%20${encodeURIComponent(pkg.title)}%20package`} target="_blank" rel="noopener noreferrer" className="btn-primary btn-sm text-xs">
                      Enquire <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Custom package CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-brand-50 to-orange-50 dark:from-brand-950/30 dark:to-orange-950/30 border border-brand-200/50 dark:border-brand-800/50 text-center"
          >
            <h3 className="text-xl font-bold mb-2">Want a custom package?</h3>
            <p className="text-muted-foreground mb-4">Tell us your destination, dates, and budget — we&apos;ll create a personalized itinerary for you.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href="https://wa.me/919876543210?text=Hi,%20I%20want%20a%20custom%20tour%20package" target="_blank" rel="noopener noreferrer" className="btn-primary">
                WhatsApp Us <ArrowRight className="w-4 h-4" />
              </a>
              <a href="tel:+919876543210" className="btn-ghost">
                <Phone className="w-4 h-4" /> Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
