'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow?: string;
  eyebrowVariant?: 'brand' | 'warm' | 'gold';
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  eyebrow,
  eyebrowVariant = 'brand',
  title,
  description,
  align = 'center',
}: SectionHeaderProps) {
  const centered = align === 'center';
  const eyebrowClass = eyebrowVariant === 'warm' ? 'eyebrow-warm' : eyebrowVariant === 'gold' ? 'eyebrow-gold' : 'eyebrow';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className={`mb-12 md:mb-16 ${centered ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl'}`}
    >
      {eyebrow && (
        <div className={centered ? 'flex justify-center mb-5' : 'mb-5'}>
          <span className={eyebrowClass}>{eyebrow}</span>
        </div>
      )}
      <h2 className="text-balance">{title}</h2>
      {description && (
        <p className={`mt-5 text-muted-foreground text-[17px] md:text-[18px] leading-[1.65] max-w-2xl ${centered ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
