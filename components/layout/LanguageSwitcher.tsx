'use client';

import { useTranslation } from '@/lib/i18n/context';
import { Languages } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface LanguageSwitcherProps {
  variant?: 'pill' | 'compact' | 'block';
  className?: string;
}

export function LanguageSwitcher({ variant = 'pill', className }: LanguageSwitcherProps) {
  const { lang, setLang, t, mounted } = useTranslation();

  if (variant === 'block') {
    return (
      <div className={cn('flex items-center gap-2', className)}>
        {(['en', 'ml'] as const).map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            className={cn(
              'flex-1 h-12 rounded-xl border-2 font-bold text-[15px] transition-all',
              lang === l
                ? 'border-brand-500 bg-brand-500 text-white shadow-md'
                : 'border-border bg-card text-foreground hover:border-foreground/20'
            )}
          >
            {l === 'en' ? 'English' : 'മലയാളം'}
          </button>
        ))}
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <button
        type="button"
        onClick={() => setLang(lang === 'en' ? 'ml' : 'en')}
        aria-label={t('header.switchLanguage')}
        className={cn(
          'inline-flex items-center justify-center gap-1.5 h-11 px-3 rounded-xl border-2 border-border bg-card hover:border-foreground/30 hover:bg-muted transition-colors text-foreground font-bold text-[13px]',
          className
        )}
      >
        <Languages className="w-4 h-4" />
        <span>{lang === 'en' ? 'മല' : 'EN'}</span>
      </button>
    );
  }

  // pill — two-state segmented control
  return (
    <div
      className={cn(
        'relative inline-flex items-center gap-0.5 h-11 p-1 rounded-xl border-2 border-border bg-card shadow-sm',
        className
      )}
      role="group"
      aria-label={t('header.switchLanguage')}
    >
      {(['en', 'ml'] as const).map((l) => {
        const active = lang === l && mounted;
        return (
          <button
            key={l}
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={active}
            className={cn(
              'relative z-10 px-3.5 h-full inline-flex items-center justify-center rounded-lg text-[13px] font-bold transition-colors min-w-[42px]',
              active ? 'text-white' : 'text-foreground/70 hover:text-foreground'
            )}
          >
            {active && (
              <motion.span
                layoutId="lang-pill"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 shadow-sm"
              />
            )}
            <span className="relative">{l === 'en' ? 'EN' : 'മല'}</span>
          </button>
        );
      })}
    </div>
  );
}
