'use client';

import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ShieldCheck, Clock3, IndianRupee, Headphones, Award, TrendingUp } from 'lucide-react';
import { useTranslation } from '@/lib/i18n/context';

export function WhyUs() {
  const { t } = useTranslation();

  const reasons = [
    {
      icon: ShieldCheck,
      title: t('whyUs.r1Title'),
      desc: t('whyUs.r1Desc'),
      iconBg: 'bg-brand-100 dark:bg-brand-900/40 text-brand-600 dark:text-brand-300',
      hoverIconBg: 'group-hover:bg-brand-500 group-hover:text-white',
      border: 'hover:border-brand-300 dark:hover:border-brand-700',
    },
    {
      icon: Clock3,
      title: t('whyUs.r2Title'),
      desc: t('whyUs.r2Desc'),
      iconBg: 'bg-warm-100 dark:bg-warm-900/40 text-warm-600 dark:text-warm-300',
      hoverIconBg: 'group-hover:bg-warm-500 group-hover:text-white',
      border: 'hover:border-warm-300 dark:hover:border-warm-700',
    },
    {
      icon: IndianRupee,
      title: t('whyUs.r3Title'),
      desc: t('whyUs.r3Desc'),
      iconBg: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-300',
      hoverIconBg: 'group-hover:bg-emerald-500 group-hover:text-white',
      border: 'hover:border-emerald-300 dark:hover:border-emerald-700',
    },
    {
      icon: Headphones,
      title: t('whyUs.r4Title'),
      desc: t('whyUs.r4Desc'),
      iconBg: 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300',
      hoverIconBg: 'group-hover:bg-amber-500 group-hover:text-white',
      border: 'hover:border-amber-300 dark:hover:border-amber-700',
    },
    {
      icon: Award,
      title: t('whyUs.r5Title'),
      desc: t('whyUs.r5Desc'),
      iconBg: 'bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-300',
      hoverIconBg: 'group-hover:bg-purple-500 group-hover:text-white',
      border: 'hover:border-purple-300 dark:hover:border-purple-700',
    },
    {
      icon: TrendingUp,
      title: t('whyUs.r6Title'),
      desc: t('whyUs.r6Desc'),
      iconBg: 'bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-300',
      hoverIconBg: 'group-hover:bg-rose-500 group-hover:text-white',
      border: 'hover:border-rose-300 dark:hover:border-rose-700',
    },
  ];

  return (
    <section className="section">
      <div className="container-x">
        <SectionHeader
          eyebrow={t('whyUs.eyebrow')}
          title={
            <>
              {t('whyUs.title1')}{' '}
              <span className="bg-gradient-to-r from-brand-600 to-emerald-600 dark:from-brand-400 dark:to-emerald-400 bg-clip-text text-transparent">
                {t('whyUs.titleHighlight')}
              </span>{' '}
              {t('whyUs.title2')}
            </>
          }
          description={t('whyUs.description')}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className={`group p-6 lg:p-7 rounded-3xl bg-card border-2 border-border transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 ${r.border}`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 ${r.iconBg} ${r.hoverIconBg}`}>
                <r.icon className="w-7 h-7" strokeWidth={2} />
              </div>
              <h4 className="text-xl font-display font-bold mb-2 text-foreground">{r.title}</h4>
              <p className="text-[15px] text-muted-foreground leading-[1.65]">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
