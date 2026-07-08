'use client';

import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FileText, Send, Eye, Package, ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useTranslation } from '@/lib/i18n/context';

export function OnlineFlow() {
  const { t } = useTranslation();

  const steps = [
    {
      icon: FileText,
      title: t('flow.step1Title'),
      desc: t('flow.step1Desc'),
      detail: t('flow.step1Detail'),
      color: 'from-brand-500 to-brand-600',
      accent: 'text-brand-600 bg-brand-50 dark:text-brand-300 dark:bg-brand-950/40',
      ring: 'ring-brand-500/20',
    },
    {
      icon: Send,
      title: t('flow.step2Title'),
      desc: t('flow.step2Desc'),
      detail: t('flow.step2Detail'),
      color: 'from-warm-500 to-warm-600',
      accent: 'text-warm-600 bg-warm-50 dark:text-warm-300 dark:bg-warm-950/40',
      ring: 'ring-warm-500/20',
    },
    {
      icon: Eye,
      title: t('flow.step3Title'),
      desc: t('flow.step3Desc'),
      detail: t('flow.step3Detail'),
      color: 'from-amber-500 to-amber-600',
      accent: 'text-amber-700 bg-amber-50 dark:text-amber-300 dark:bg-amber-950/40',
      ring: 'ring-amber-500/20',
    },
    {
      icon: Package,
      title: t('flow.step4Title'),
      desc: t('flow.step4Desc'),
      detail: t('flow.step4Detail'),
      color: 'from-emerald-500 to-emerald-600',
      accent: 'text-emerald-700 bg-emerald-50 dark:text-emerald-300 dark:bg-emerald-950/40',
      ring: 'ring-emerald-500/20',
    },
  ];

  return (
    <section className="section bg-gradient-to-b from-muted/30 via-background to-muted/30 border-y border-border relative overflow-hidden">
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-brand-200/20 dark:bg-brand-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-warm-200/20 dark:bg-warm-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container-x relative">
        <SectionHeader
          eyebrow={t('flow.eyebrow')}
          eyebrowVariant="warm"
          title={
            <>
              {t('flow.title1')}{' '}
              <span className="bg-gradient-to-r from-warm-500 via-warm-600 to-amber-600 bg-clip-text text-transparent">
                {t('flow.titleHighlight')}
              </span>
            </>
          }
          description={t('flow.description')}
        />

        <div className="relative">
          <div className="hidden lg:block absolute top-[88px] left-[8%] right-[8%] h-[2px] z-0">
            <div className="relative w-full h-full">
              <div className="absolute inset-0 bg-gradient-to-r from-brand-500/30 via-warm-500/30 via-amber-500/30 to-emerald-500/30 rounded-full" />
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-brand-500 via-warm-500 via-amber-500 to-emerald-500 rounded-full"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.12, duration: 0.5, ease: 'easeOut' }}
                className="group relative"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 + 0.2, type: 'spring', stiffness: 200 }}
                  className="absolute -top-3 -left-3 z-30 w-9 h-9 rounded-2xl bg-foreground text-background flex items-center justify-center font-display font-extrabold text-sm shadow-lg"
                >
                  {i + 1}
                </motion.div>

                <div
                  className={`relative h-full bg-card border-2 border-border rounded-3xl p-6 lg:p-7 transition-all duration-500 hover:border-foreground/15 hover:shadow-card-hover hover:-translate-y-2 group-hover:ring-4 ${step.ring}`}
                >
                  <div className="relative mb-6 inline-block">
                    <motion.div
                      whileHover={{ rotate: -8, scale: 1.05 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-card`}
                    >
                      <step.icon className="w-8 h-8 text-white" strokeWidth={2} />
                    </motion.div>
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-4 border-card flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <CheckCircle2 className="w-2.5 h-2.5 text-white" strokeWidth={3} />
                    </div>
                  </div>

                  <h4 className="text-[19px] font-display font-bold mb-2.5 text-foreground leading-tight">
                    {step.title}
                  </h4>
                  <p className="text-[14.5px] text-muted-foreground leading-[1.55] mb-5">
                    {step.desc}
                  </p>

                  <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-bold ${step.accent}`}>
                    <CheckCircle2 className="w-3 h-3" strokeWidth={3} />
                    {step.detail}
                  </div>

                  {i < steps.length - 1 && (
                    <div className="sm:hidden absolute -bottom-5 left-1/2 -translate-x-1/2 z-20 w-10 h-10 rounded-full bg-card border-2 border-border flex items-center justify-center rotate-90">
                      <ArrowRight className="w-4 h-4 text-foreground/40" />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-14 flex flex-col sm:flex-row justify-center items-center gap-3"
        >
          <Link href="/online-services" className="btn-warm btn-lg">
            {t('flow.startApp')}
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link href="/track" className="btn-outline btn-lg">
            {t('flow.trackExisting')}
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-emerald-50 dark:bg-emerald-950/30 border-2 border-emerald-200 dark:border-emerald-900">
            <div className="relative flex w-2 h-2">
              <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </div>
            <span className="text-[14px] font-bold text-emerald-700 dark:text-emerald-300">
              {t('flow.respondTime')}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
