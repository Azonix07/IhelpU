'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useTranslation } from '@/lib/i18n/context';

// Testimonials remain in original quoted language (mix of English with Malayalam-friendly phrasing).
// In a future version these can be loaded from a CMS with both translations.
const testimonials = [
  { name: 'Rajesh Kumar', location: 'Kodungallur', service: 'Car Insurance', text: 'Got my car insurance renewed at the best price. The staff explained every option clearly and answered all my questions.', rating: 5, initial: 'R', color: 'bg-brand-500' },
  { name: 'Priya Nair', location: 'Thrissur', service: 'Passport Renewal', text: 'They handled my passport renewal so smoothly. Got it in just 10 days! No running around government offices.', rating: 5, initial: 'P', color: 'bg-warm-500' },
  { name: 'Mohammed Ashraf', location: 'Kodungallur', service: 'KL-47 Fancy Number', text: 'Reserved my fancy number through their online portal. The whole process was very easy to understand and follow.', rating: 5, initial: 'M', color: 'bg-emerald-500' },
  { name: 'Lakshmi Devi', location: 'Mala', service: 'International Tickets', text: 'Booked international tickets at a great price. The staff was very patient and helpful — they treat you like family.', rating: 5, initial: 'L', color: 'bg-amber-500' },
  { name: 'Suresh Menon', location: 'Kodungallur', service: 'Voter ID', text: 'Got my voter ID correction done quickly. Excellent service. They handled all the paperwork for me.', rating: 5, initial: 'S', color: 'bg-purple-500' },
  { name: 'Anitha Thomas', location: 'Thrissur', service: 'Health Insurance', text: 'Compared multiple plans and found the best one for our family. Very honest advice — they did not push expensive plans.', rating: 5, initial: 'A', color: 'bg-rose-500' },
];

export function Testimonials() {
  const { t } = useTranslation();

  return (
    <section className="section bg-muted/40 border-y border-border">
      <div className="container-x">
        <SectionHeader
          eyebrow={t('testimonials.eyebrow')}
          eyebrowVariant="gold"
          title={
            <>
              {t('testimonials.title1')}{' '}
              <span className="bg-gradient-to-r from-warm-500 to-amber-600 bg-clip-text text-transparent">
                {t('testimonials.titleHighlight')}
              </span>
            </>
          }
          description={t('testimonials.description')}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {testimonials.map((tm, i) => (
            <motion.div
              key={tm.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group relative p-6 lg:p-7 rounded-3xl bg-card border-2 border-border hover:border-foreground/15 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
            >
              <Quote className="absolute top-5 right-5 w-10 h-10 text-muted-foreground/10 group-hover:text-brand-500/20 transition-colors" strokeWidth={1.5} />

              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: tm.rating }).map((_, j) => (
                  <Star key={j} className="w-5 h-5 text-amber-500 fill-amber-500" />
                ))}
              </div>

              <p className="text-[16px] text-foreground/85 leading-[1.65] mb-6 relative z-10">
                &ldquo;{tm.text}&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-5 border-t-2 border-border">
                <div className={`shrink-0 w-12 h-12 rounded-full ${tm.color} text-white flex items-center justify-center font-display font-bold text-lg shadow-sm`}>
                  {tm.initial}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-foreground text-[15px]">{tm.name}</div>
                  <div className="text-[13px] text-muted-foreground">
                    {tm.service} · {tm.location}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex items-center justify-center gap-3 text-center"
        >
          <div className="inline-flex items-center gap-4 px-7 py-4 rounded-2xl bg-card border-2 border-border shadow-sm">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 text-amber-500 fill-amber-500" />
              ))}
            </div>
            <div className="text-left">
              <div className="text-xl font-display font-extrabold leading-tight">{t('testimonials.outOf')}</div>
              <div className="text-[13px] text-muted-foreground">{t('testimonials.basedOn')}</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
