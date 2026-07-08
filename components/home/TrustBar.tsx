'use client';

import { motion } from 'framer-motion';
import { Users, Star, Calendar, Award } from 'lucide-react';
import { useTranslation } from '@/lib/i18n/context';

export function TrustBar() {
  const { t } = useTranslation();

  const stats = [
    { icon: Users, value: '5,000+', label: t('trust.families'), iconClass: 'text-brand-600 dark:text-brand-300 bg-brand-100 dark:bg-brand-900/40' },
    { icon: Star, value: '4.9 / 5', label: t('trust.rating'), iconClass: 'text-amber-600 dark:text-amber-300 bg-amber-100 dark:bg-amber-900/40' },
    { icon: Calendar, value: t('hero.years'), label: t('trust.licensed'), iconClass: 'text-warm-600 dark:text-warm-300 bg-warm-100 dark:bg-warm-900/40' },
    { icon: Award, value: '50+', label: t('trust.secure'), iconClass: 'text-emerald-600 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/40' },
  ];

  return (
    <section className="bg-background border-b border-border py-8 md:py-10">
      <div className="container-x">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="flex items-center gap-3 md:gap-4 p-4 rounded-2xl bg-muted/50 md:bg-transparent group hover:bg-muted/70 md:hover:bg-muted/30 transition-colors"
            >
              <div className={`shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${stat.iconClass}`}>
                <stat.icon className="w-6 h-6 md:w-7 md:h-7" strokeWidth={2} />
              </div>
              <div>
                <div className="text-xl md:text-2xl font-display font-extrabold text-foreground leading-tight">
                  {stat.value}
                </div>
                <div className="text-[13px] md:text-[14px] font-medium text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
