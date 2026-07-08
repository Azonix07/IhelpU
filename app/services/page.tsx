'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { serviceCategories } from '@/lib/data/services';
import { cn, formatINR } from '@/lib/utils';
import { ArrowRight, Clock, Wifi, CheckCircle2, IndianRupee } from 'lucide-react';

const toneClasses = {
  blue: {
    catIconBg: 'bg-brand-100 dark:bg-brand-900/40 text-brand-600 dark:text-brand-300',
    catBar: 'bg-brand-500',
    cardIconBg: 'bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-300',
    cardIconHover: 'group-hover:bg-brand-500 group-hover:text-white',
    cardBorder: 'hover:border-brand-300 dark:hover:border-brand-700',
    cta: 'bg-brand-500 hover:bg-brand-600 text-white',
    ctaText: 'text-brand-600 dark:text-brand-400 group-hover:text-brand-700',
    onlineBadge: 'bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300',
    accent: 'text-brand-600 dark:text-brand-400',
  },
  orange: {
    catIconBg: 'bg-warm-100 dark:bg-warm-900/40 text-warm-600 dark:text-warm-300',
    catBar: 'bg-warm-500',
    cardIconBg: 'bg-warm-50 dark:bg-warm-900/30 text-warm-600 dark:text-warm-300',
    cardIconHover: 'group-hover:bg-warm-500 group-hover:text-white',
    cardBorder: 'hover:border-warm-300 dark:hover:border-warm-700',
    cta: 'bg-warm-500 hover:bg-warm-600 text-white',
    ctaText: 'text-warm-600 dark:text-warm-400 group-hover:text-warm-700',
    onlineBadge: 'bg-warm-100 text-warm-700 dark:bg-warm-900/40 dark:text-warm-300',
    accent: 'text-warm-600 dark:text-warm-400',
  },
  green: {
    catIconBg: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-300',
    catBar: 'bg-emerald-500',
    cardIconBg: 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-300',
    cardIconHover: 'group-hover:bg-emerald-500 group-hover:text-white',
    cardBorder: 'hover:border-emerald-300 dark:hover:border-emerald-700',
    cta: 'bg-emerald-500 hover:bg-emerald-600 text-white',
    ctaText: 'text-emerald-600 dark:text-emerald-400 group-hover:text-emerald-700',
    onlineBadge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    accent: 'text-emerald-600 dark:text-emerald-400',
  },
  red: {
    catIconBg: 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300',
    catBar: 'bg-amber-500',
    cardIconBg: 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300',
    cardIconHover: 'group-hover:bg-amber-500 group-hover:text-white',
    cardBorder: 'hover:border-amber-300 dark:hover:border-amber-700',
    cta: 'bg-amber-500 hover:bg-amber-600 text-white',
    ctaText: 'text-amber-700 dark:text-amber-400 group-hover:text-amber-800',
    onlineBadge: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
    accent: 'text-amber-700 dark:text-amber-400',
  },
};

const flowMap: Record<string, string> = {
  'number-plate': '/online-services/number-plate',
  'insurance-quote': '/online-services/insurance-quote',
  'ticket-booking': '/online-services/ticket-booking',
  'document-request': '/online-services/document-request',
  'bill-payment': '/online-services/bill-payment',
  'generic-request': '/online-services/generic-request',
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Complete service catalog"
        description="Browse all 50+ services we offer. Most are available for online application — no shop visit required."
      />

      {/* Category quick-jump nav */}
      <section className="border-b border-border bg-muted/40 sticky top-[68px] z-30 backdrop-blur-md">
        <div className="container-x py-3">
          <div className="flex flex-wrap gap-2 justify-center">
            {serviceCategories.map((cat) => {
              const Icon = cat.icon;
              const tone = toneClasses[cat.color];
              return (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border-2 border-border hover:border-foreground/15 hover:shadow-sm transition-all text-[14px] font-semibold"
                >
                  <span className={cn('w-6 h-6 rounded-md flex items-center justify-center', tone.catIconBg)}>
                    <Icon className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </span>
                  <span>{cat.title.replace(' Services', '')}</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x space-y-20">
          {serviceCategories.map((cat, catIndex) => {
            const tone = toneClasses[cat.color];
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.id}
                id={cat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: catIndex * 0.05 }}
                className="scroll-mt-32"
              >
                {/* Category header — big and clear */}
                <div className="relative mb-8 md:mb-10">
                  {/* Color accent bar */}
                  <div className={cn('absolute left-0 top-0 bottom-0 w-1 rounded-full', tone.catBar)} />
                  <div className="pl-6 md:pl-8">
                    <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 mb-3">
                      <div className={cn('w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center shrink-0', tone.catIconBg)}>
                        <Icon className="w-8 h-8 md:w-10 md:h-10" strokeWidth={2} />
                      </div>
                      <div>
                        <h2 className="text-2xl md:text-3xl font-display font-extrabold leading-tight text-foreground">
                          {cat.title}
                        </h2>
                        <p className="text-[16px] text-muted-foreground mt-2 max-w-2xl leading-relaxed">
                          {cat.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Service cards — bigger, easier to read */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
                  {cat.services.map((service, i) => {
                    const SIcon = service.icon;
                    const applyHref = flowMap[service.onlineFlow || 'generic-request'];
                    return (
                      <motion.div
                        key={service.slug}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ delay: i * 0.04 }}
                        className={cn(
                          'group relative flex flex-col p-6 rounded-3xl border-2 border-border bg-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1',
                          tone.cardBorder
                        )}
                      >
                        {/* Online badge */}
                        {service.onlineAvailable && (
                          <div
                            className={cn(
                              'absolute top-4 right-4 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10.5px] font-bold uppercase tracking-wide',
                              tone.onlineBadge
                            )}
                          >
                            <Wifi className="w-3 h-3" strokeWidth={2.5} />
                            Online
                          </div>
                        )}

                        {/* Icon + Title */}
                        <div className="flex items-start gap-4 mb-4">
                          <div
                            className={cn(
                              'shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300',
                              tone.cardIconBg,
                              tone.cardIconHover
                            )}
                          >
                            <SIcon className="w-7 h-7" strokeWidth={2} />
                          </div>
                          <div className="flex-1 min-w-0 pr-16">
                            <h4 className="text-[17px] font-display font-bold text-foreground leading-tight mb-1.5">
                              {service.title}
                            </h4>
                            <p className="text-[14px] text-muted-foreground leading-[1.55] line-clamp-3">
                              {service.description}
                            </p>
                          </div>
                        </div>

                        {/* Spec row — time + price */}
                        {(service.estimatedDays || service.startingPrice) && (
                          <div className="grid grid-cols-2 gap-3 mt-auto mb-4">
                            {service.estimatedDays && (
                              <div className="flex items-center gap-2 p-3 rounded-xl bg-muted/60">
                                <Clock className="w-4 h-4 text-muted-foreground shrink-0" strokeWidth={2} />
                                <div>
                                  <div className="text-[10.5px] uppercase tracking-wide text-muted-foreground font-bold">Time</div>
                                  <div className="text-[13px] font-bold text-foreground">{service.estimatedDays}</div>
                                </div>
                              </div>
                            )}
                            {service.startingPrice && (
                              <div className="flex items-center gap-2 p-3 rounded-xl bg-muted/60">
                                <IndianRupee className="w-4 h-4 text-muted-foreground shrink-0" strokeWidth={2} />
                                <div>
                                  <div className="text-[10.5px] uppercase tracking-wide text-muted-foreground font-bold">From</div>
                                  <div className="text-[13px] font-bold text-foreground">{formatINR(service.startingPrice)}</div>
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {/* CTA buttons */}
                        <div className="flex gap-2">
                          {service.onlineAvailable ? (
                            <Link
                              href={applyHref}
                              className={cn(
                                'flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-[14px] font-bold transition-all',
                                tone.cta
                              )}
                            >
                              Apply Online
                              <ArrowRight className="w-4 h-4" />
                            </Link>
                          ) : (
                            <a
                              href="tel:+919876543210"
                              className={cn(
                                'flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-[14px] font-bold transition-all',
                                tone.cta
                              )}
                            >
                              Call to Apply
                              <ArrowRight className="w-4 h-4" />
                            </a>
                          )}
                          <a
                            href="https://wa.me/919876543210"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white transition-colors shrink-0"
                            title="WhatsApp us about this service"
                            aria-label="WhatsApp us about this service"
                          >
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
                            </svg>
                          </a>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </>
  );
}
