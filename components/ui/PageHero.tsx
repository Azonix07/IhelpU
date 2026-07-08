'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface PageHeroProps {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-background to-warm-50 dark:from-brand-950/40 dark:via-background dark:to-warm-950/30 border-b border-border">
      {/* Soft decorative shapes */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-200/30 dark:bg-brand-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-warm-200/30 dark:bg-warm-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="container-x relative py-16 md:py-24 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          {eyebrow && (
            <div className="mb-5">
              <span className="eyebrow">{eyebrow}</span>
            </div>
          )}
          <h1 className="text-balance">{title}</h1>
          {description && (
            <p className="mt-5 text-[18px] md:text-[19px] text-muted-foreground max-w-2xl leading-[1.65]">
              {description}
            </p>
          )}
          {children && <div className="mt-7">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
