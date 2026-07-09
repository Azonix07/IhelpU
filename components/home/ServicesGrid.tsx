'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { serviceCategories } from '@/lib/data/services';
import { serviceIcon } from '@/lib/icons';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useTranslation } from '@/lib/i18n/context';
import { cn } from '@/lib/utils';

const toneClasses = {
  blue: {
    icon: 'bg-brand-100 dark:bg-brand-900/40 text-brand-600 dark:text-brand-300',
    iconHover: 'group-hover:bg-brand-500 group-hover:text-white',
    border: 'hover:border-brand-300 dark:hover:border-brand-700',
    accent: 'text-brand-600 dark:text-brand-400',
    badge: 'bg-brand-100 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300',
  },
  orange: {
    icon: 'bg-warm-100 dark:bg-warm-900/40 text-warm-600 dark:text-warm-300',
    iconHover: 'group-hover:bg-warm-500 group-hover:text-white',
    border: 'hover:border-warm-300 dark:hover:border-warm-700',
    accent: 'text-warm-600 dark:text-warm-400',
    badge: 'bg-warm-100 dark:bg-warm-900/40 text-warm-700 dark:text-warm-300',
  },
  green: {
    icon: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-300',
    iconHover: 'group-hover:bg-emerald-500 group-hover:text-white',
    border: 'hover:border-emerald-300 dark:hover:border-emerald-700',
    accent: 'text-emerald-600 dark:text-emerald-400',
    badge: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300',
  },
  red: {
    icon: 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300',
    iconHover: 'group-hover:bg-amber-500 group-hover:text-white',
    border: 'hover:border-amber-300 dark:hover:border-amber-700',
    accent: 'text-amber-700 dark:text-amber-400',
    badge: 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300',
  },
};

// Map service category IDs to translation keys
const categoryNameMap: Record<string, { titleKey: string; descKey?: string }> = {
  insurance: { titleKey: 'services.category.insurance' },
  travel: { titleKey: 'services.category.travel' },
  government: { titleKey: 'services.category.government' },
  financial: { titleKey: 'services.category.financial' },
};

export function ServicesGrid() {
  const { t, lang } = useTranslation();

  return (
    <section id="services" className="section">
      <div className="container-x">
        <SectionHeader
          eyebrow={t('services.eyebrow')}
          title={
            <>
              {t('services.title1')}{' '}
              <span className="bg-gradient-to-r from-brand-600 via-brand-500 to-emerald-600 dark:from-brand-400 dark:via-brand-300 dark:to-emerald-400 bg-clip-text text-transparent">
                {t('services.titleHighlight')}
              </span>
            </>
          }
          description={t('services.description')}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {serviceCategories.map((cat, i) => {
            const tone = toneClasses[cat.color];
            const Icon = serviceIcon(cat.iconName);
            const mapped = categoryNameMap[cat.id];
            const title = mapped ? t(mapped.titleKey) : cat.title;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <Link
                  href={`/services#${cat.id}`}
                  className={cn(
                    'group block h-full p-7 lg:p-8 rounded-3xl bg-card border-2 border-border transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1',
                    tone.border
                  )}
                >
                  <div className="flex items-start gap-5">
                    <div
                      className={cn(
                        'shrink-0 w-16 h-16 lg:w-[72px] lg:h-[72px] rounded-2xl flex items-center justify-center transition-all duration-300',
                        tone.icon,
                        tone.iconHover
                      )}
                    >
                      <Icon className="w-8 h-8 lg:w-9 lg:h-9" strokeWidth={2} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-[22px] lg:text-[24px] font-display font-bold mb-2 text-foreground">
                        {title}
                      </h3>
                      <p className="text-[15px] text-muted-foreground leading-[1.6] mb-4 line-clamp-2">
                        {cat.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-5">
                        {cat.services.slice(0, 4).map((s) => (
                          <span
                            key={s.slug}
                            className={cn(
                              'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[12px] font-semibold',
                              tone.badge
                            )}
                          >
                            <CheckCircle2 className="w-3 h-3" strokeWidth={3} />
                            {s.title.split(' ').slice(0, 2).join(' ')}
                          </span>
                        ))}
                        {cat.services.length > 4 && (
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-semibold bg-muted text-muted-foreground">
                            {t('services.moreCount', { count: cat.services.length - 4 })}
                          </span>
                        )}
                      </div>

                      <div className={cn('inline-flex items-center gap-2 font-bold text-[15px]', tone.accent)}>
                        {t('services.viewAllN', { count: cat.services.length })}
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col sm:flex-row gap-3 items-center justify-center"
        >
          <Link href="/services" className="btn-primary btn-lg">
            {t('services.browseAll')}
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link href="/online-services" className="btn-outline btn-lg">
            {t('common.applyOnline')}
          </Link>
        </motion.div>

        {/* Hidden util to keep lang in deps */}
        <div className="hidden" aria-hidden data-lang={lang} />
      </div>
    </section>
  );
}
