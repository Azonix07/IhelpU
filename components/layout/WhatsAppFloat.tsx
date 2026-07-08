'use client';

import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from '@/lib/i18n/context';

export function WhatsAppFloat() {
  const { t } = useTranslation();
  return (
    <motion.a
      href="https://wa.me/919876543210?text=Hi%2C%20I%20need%20help%20with%20a%20service"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: 'spring', stiffness: 200 }}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-white font-bold shadow-card-hover hover:scale-105 transition-all group"
      aria-label={t('common.whatsappUs')}
    >
      <MessageCircle className="w-5 h-5" strokeWidth={2.5} />
      <span className="hidden sm:inline text-[15px]">{t('common.whatsapp')}</span>
      <span className="absolute -top-1 -right-1 flex w-3 h-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-warm-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-3 w-3 bg-warm-500" />
      </span>
    </motion.a>
  );
}
