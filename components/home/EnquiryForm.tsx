'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2, CheckCircle2, Phone, MessageCircle, MapPin, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useTranslation } from '@/lib/i18n/context';
import { useSettings } from '@/components/settings/SettingsProvider';

export function EnquiryForm() {
  const { t } = useTranslation();
  const s = useSettings();
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setSent(true);
      toast.success(t('enquiry.success'));
      form.reset();
    } catch {
      toast.error(t('enquiry.error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section">
      <div className="container-x">
        <SectionHeader
          eyebrow={t('enquiry.eyebrow')}
          title={
            <>
              {t('enquiry.title1')}{' '}
              <span className="bg-gradient-to-r from-emerald-500 to-emerald-700 dark:from-emerald-400 dark:to-emerald-300 bg-clip-text text-transparent">
                {t('enquiry.titleHighlight')}
              </span>
            </>
          }
          description={t('enquiry.description')}
        />

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
          {/* LEFT — Big contact cards */}
          <div className="lg:col-span-5 space-y-4">
            <motion.a
              href={`tel:${s.phoneE164}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="block p-6 rounded-3xl bg-card border-2 border-border hover:border-emerald-300 dark:hover:border-emerald-700 hover:shadow-card transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-white flex items-center justify-center group-hover:scale-110 transition-all shrink-0 shadow-[0_8px_20px_-6px_rgba(16,185,129,0.4)]">
                  <Phone className="w-7 h-7" />
                </div>
                <div className="flex-1">
                  <div className="text-[13px] font-bold uppercase tracking-wide text-emerald-600 dark:text-emerald-400 mb-1">
                    {t('common.callUs')}
                  </div>
                  <div className="phone-display text-[22px] md:text-[24px] text-foreground leading-tight">
                    {s.phoneDisplay}
                  </div>
                </div>
              </div>
            </motion.a>

            <motion.a
              href={`https://wa.me/${s.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="block p-6 rounded-3xl bg-card border-2 border-border hover:border-emerald-300 dark:hover:border-emerald-700 hover:shadow-card transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-white flex items-center justify-center group-hover:scale-110 transition-all shrink-0 shadow-[0_8px_20px_-6px_rgba(16,185,129,0.4)]">
                  <MessageCircle className="w-7 h-7" />
                </div>
                <div className="flex-1">
                  <div className="text-[13px] font-bold uppercase tracking-wide text-emerald-600 dark:text-emerald-400 mb-1">
                    {t('common.whatsapp')}
                  </div>
                  <div className="text-[18px] md:text-[19px] font-bold text-foreground">
                    {t('common.whatsappUs')}
                  </div>
                </div>
              </div>
            </motion.a>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.16 }}
              className="p-6 rounded-3xl bg-card border-2 border-border"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-100 dark:bg-brand-900/40 text-brand-600 dark:text-brand-300 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="text-[13px] font-bold uppercase tracking-wide text-brand-600 dark:text-brand-400 mb-1">
                    {t('enquiry.visitShop')}
                  </div>
                  <p className="text-[15px] text-foreground/90 leading-[1.55]">
                    {t('common.addressFull')}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.24 }}
              className="p-6 rounded-3xl bg-card border-2 border-border"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-warm-100 dark:bg-warm-900/40 text-warm-600 dark:text-warm-300 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="text-[13px] font-bold uppercase tracking-wide text-warm-600 dark:text-warm-400 mb-1">
                    {t('common.workingHoursLabel')}
                  </div>
                  <div className="text-[15px] text-foreground/90 font-semibold">
                    {t('common.workingHours')}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT — Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="p-7 md:p-9 rounded-3xl bg-card border-2 border-border shadow-card">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="label">{t('enquiry.yourName')} *</label>
                  <input name="name" required className="input" placeholder={t('enquiry.namePlaceholder')} />
                </div>
                <div>
                  <label className="label">{t('enquiry.phoneNumber')} *</label>
                  <input name="phone" required type="tel" className="input" placeholder={t('enquiry.phonePlaceholder')} />
                </div>
              </div>

              <div className="mb-5">
                <label className="label">{t('enquiry.whatService')}</label>
                <select name="service" className="input">
                  <option value="">{t('enquiry.selectService')}</option>
                  <option value="insurance">{t('hero.insurance')}</option>
                  <option value="travel">{t('hero.travelTickets')}</option>
                  <option value="passport">{t('footer.passport')}</option>
                  <option value="rto">{t('footer.rto')}</option>
                  <option value="government">{t('hero.governmentWork')}</option>
                  <option value="financial">{t('hero.billPayments')}</option>
                </select>
              </div>

              <div className="mb-7">
                <label className="label">{t('enquiry.message')}</label>
                <textarea name="message" rows={4} className="input resize-none py-3" placeholder={t('enquiry.messagePlaceholder')} />
              </div>

              <button type="submit" disabled={loading} className="btn-primary btn-lg w-full sm:w-auto">
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : sent ? <CheckCircle2 className="w-5 h-5" /> : <Send className="w-5 h-5" />}
                {loading ? t('enquiry.sending') : t('enquiry.sendEnquiry')}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
