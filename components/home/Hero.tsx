'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, MessageCircle, CheckCircle2, Star, Shield, Plane, Building2, MapPin, Clock, Zap } from 'lucide-react';
import { useTranslation } from '@/lib/i18n/context';
import { useSettings } from '@/components/settings/SettingsProvider';

export function Hero() {
  const { t } = useTranslation();
  const s = useSettings();

  const trustPoints = [
    t('hero.noHidden'),
    t('hero.freeDelivery'),
    t('hero.whatsappSupport'),
    t('hero.realTimeTracking'),
  ];

  const quickCategories = [
    {
      icon: Shield,
      title: t('hero.insurance'),
      desc: t('hero.insuranceDesc'),
      iconBg: 'bg-brand-100 dark:bg-brand-900/50 text-brand-600 dark:text-brand-300',
      hoverBg: 'group-hover:bg-brand-500 group-hover:text-white',
      href: '/services#insurance',
    },
    {
      icon: Plane,
      title: t('hero.travelTickets'),
      desc: t('hero.travelTicketsDesc'),
      iconBg: 'bg-warm-100 dark:bg-warm-900/50 text-warm-600 dark:text-warm-300',
      hoverBg: 'group-hover:bg-warm-500 group-hover:text-white',
      href: '/services#travel',
    },
    {
      icon: Building2,
      title: t('hero.governmentWork'),
      desc: t('hero.governmentWorkDesc'),
      iconBg: 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-300',
      hoverBg: 'group-hover:bg-emerald-500 group-hover:text-white',
      href: '/services#government',
    },
    {
      icon: Zap,
      title: t('hero.billPayments'),
      desc: t('hero.billPaymentsDesc'),
      iconBg: 'bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300',
      hoverBg: 'group-hover:bg-amber-500 group-hover:text-white',
      href: '/services#financial',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-background to-warm-50 dark:from-brand-950/40 dark:via-background dark:to-warm-950/30 border-b border-border">
      {/* Soft decorative shapes */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -right-20 w-[500px] h-[500px] bg-brand-200/30 dark:bg-brand-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 -left-20 w-[400px] h-[400px] bg-warm-200/30 dark:bg-warm-500/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-200/15 dark:bg-emerald-500/5 rounded-full blur-[140px]" />
      </div>

      <div className="container-x relative py-12 md:py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT — MAIN MESSAGE */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/80 dark:bg-card border-2 border-border shadow-sm mb-7 backdrop-blur-sm"
            >
              <div className="flex -space-x-1.5">
                <span className="w-6 h-6 rounded-full bg-brand-500 border-2 border-background" />
                <span className="w-6 h-6 rounded-full bg-warm-500 border-2 border-background" />
                <span className="w-6 h-6 rounded-full bg-emerald-500 border-2 border-background" />
                <span className="w-6 h-6 rounded-full bg-amber-500 border-2 border-background" />
              </div>
              <span className="text-[14px] font-semibold text-foreground">
                <span className="text-warm-600 font-bold">{t('hero.trustBadge')}</span> {t('hero.trustBadgeRest')}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-balance"
            >
              {t('hero.title1')}{' '}
              <span className="bg-gradient-to-r from-brand-600 via-brand-500 to-brand-700 dark:from-brand-400 dark:via-brand-300 dark:to-brand-500 bg-clip-text text-transparent">
                {t('hero.titleHighlight')}
              </span>{' '}
              {t('hero.title2')}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mt-6 text-[18px] md:text-[19px] text-muted-foreground leading-[1.65] max-w-xl"
            >
              {t('hero.description')}
            </motion.p>

            {/* Big visible phone number */}
            <motion.a
              href={`tel:${s.phoneE164}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-8 inline-flex items-center gap-4 group"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-white flex items-center justify-center shadow-[0_8px_24px_-6px_rgba(16,185,129,0.5)] group-hover:scale-105 group-hover:shadow-[0_12px_28px_-6px_rgba(16,185,129,0.6)] transition-all">
                <Phone className="w-7 h-7" />
              </div>
              <div className="text-left">
                <div className="text-[13px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                  {t('common.callUsAnytime')}
                </div>
                <div className="phone-display text-[22px] sm:text-[28px] md:text-[32px] text-foreground group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {s.phoneDisplay}
                </div>
              </div>
            </motion.a>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link href="/online-services" className="btn-primary btn-lg">
                {t('hero.applyOnlineNow')}
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href={`https://wa.me/${s.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-success btn-lg"
              >
                <MessageCircle className="w-5 h-5" />
                {t('common.whatsappUs')}
              </a>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8 flex flex-wrap gap-x-5 gap-y-2"
            >
              {trustPoints.map((point) => (
                <li key={point} className="inline-flex items-center gap-2 text-[15px] text-foreground/85">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" strokeWidth={2.5} />
                  <span className="font-medium">{point}</span>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* RIGHT — SERVICE PICKER CARD */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="relative">
              <div className="bg-card border-2 border-border rounded-3xl p-6 md:p-7 shadow-card-hover">
                <div className="flex items-center justify-between mb-6 pb-5 border-b-2 border-border">
                  <div>
                    <div className="text-[12px] font-bold uppercase tracking-wide text-muted-foreground mb-1">
                      {t('hero.shopStatus')}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="relative flex w-3 h-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                      </span>
                      <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{t('common.openNow')}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[12px] font-bold uppercase tracking-wide text-muted-foreground mb-1">
                      {t('hero.googleRating')}
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                      <span className="text-lg font-bold">4.9</span>
                      <span className="text-sm text-muted-foreground">(720)</span>
                    </div>
                  </div>
                </div>

                <div className="text-[12px] font-bold uppercase tracking-wide text-muted-foreground mb-3">
                  {t('hero.popularServices')}
                </div>
                <ul className="space-y-2">
                  {quickCategories.map((c, i) => (
                    <motion.li
                      key={c.title}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.08 }}
                    >
                      <Link
                        href={c.href}
                        className="flex items-center gap-4 p-3 -mx-1 rounded-2xl hover:bg-muted/70 transition-colors group"
                      >
                        <div
                          className={`shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${c.iconBg} ${c.hoverBg}`}
                        >
                          <c.icon className="w-6 h-6" strokeWidth={2} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-foreground text-[15px] leading-tight">{c.title}</div>
                          <div className="text-[13px] text-muted-foreground mt-0.5">{c.desc}</div>
                        </div>
                        <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all shrink-0" />
                      </Link>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-5 pt-5 border-t-2 border-border space-y-2">
                  <div className="flex items-center gap-2 text-[14px] text-muted-foreground">
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span>{t('common.kodungallurLong')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[14px] text-muted-foreground">
                    <Clock className="w-4 h-4 shrink-0" />
                    <span>{t('common.workingHours')}</span>
                  </div>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, rotate: 3 }}
                transition={{ delay: 0.8, type: 'spring', stiffness: 200 }}
                className="absolute -top-5 -right-3 md:-right-5 bg-gradient-to-br from-warm-500 to-warm-600 text-white rounded-2xl px-4 py-3 shadow-card-hover hidden md:block"
              >
                <div className="text-[11px] font-bold uppercase tracking-wider opacity-90">{t('common.trusted')}</div>
                <div className="text-2xl font-display font-extrabold leading-none">{t('hero.years')}</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
