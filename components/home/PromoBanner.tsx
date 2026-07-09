'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export function PromoBanner() {
  return (
    <section className="py-16">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-600 via-brand-700 to-brand-800 dark:from-brand-700 dark:via-brand-800 dark:to-brand-900"
        >
          {/* Decorative shapes */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-warm/15 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gold/15 rounded-full blur-[80px]" />
            <div className="absolute inset-0 grid-bg opacity-[0.08]" />
          </div>

          {/* Decorative number plate illustration */}
          <div className="absolute right-6 bottom-6 md:right-10 md:bottom-10 hidden lg:block">
            <motion.div
              animate={{ rotate: [-3, 3, -3] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="bg-white text-black rounded-xl px-6 py-3 shadow-elevated rotate-[-4deg]"
            >
              <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-0.5">IND</div>
              <div className="font-mono text-2xl font-extrabold tracking-wider">KL 47 · A 7777</div>
            </motion.div>
          </div>

          <div className="relative grid lg:grid-cols-12 gap-8 items-center p-8 md:p-12 lg:p-14">
            <div className="lg:col-span-7 text-white">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 mb-5">
                <Sparkles className="w-4 h-4 text-gold-300" />
                <span className="text-[13px] font-bold uppercase tracking-wide">New Service</span>
              </div>

              <h3 className="text-white text-3xl md:text-4xl lg:text-[2.75rem] font-display font-extrabold leading-[1.1] mb-5">
                Book your <span className="text-gold-300">KL-47 fancy number</span> online
              </h3>

              <p className="text-white/85 text-[17px] md:text-lg leading-[1.65] max-w-xl mb-7">
                Choose your lucky fancy number, check its availability in real time,
                and reserve it with us — no need to visit the RTO.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/online-services/number-plate"
                  className="btn-white btn-lg"
                >
                  Book Fancy Number
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/services#government"
                  className="btn-white-outline btn-lg"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
