'use client';

import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';
import { Language, getTranslation } from './translations';

const STORAGE_KEY = 'ihy-lang';

interface I18nContextValue {
  lang: Language;
  setLang: (l: Language) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
  toggle: () => void;
  mounted: boolean;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function interpolate(str: string, vars?: Record<string, string | number>) {
  if (!vars) return str;
  return str.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : `{${k}}`));
}

export function I18nProvider({ children }: { children: ReactNode }) {
  // Server + initial client render always uses 'en' to avoid hydration mismatch.
  const [lang, setLangState] = useState<Language>('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY) as Language | null;
      if (stored === 'en' || stored === 'ml') {
        setLangState(stored);
      }
    } catch {
      /* ignore */
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
      document.documentElement.lang = lang === 'ml' ? 'ml' : 'en';
      document.documentElement.dataset.lang = lang;
    } catch {
      /* ignore */
    }
  }, [lang, mounted]);

  const setLang = useCallback((l: Language) => setLangState(l), []);
  const toggle = useCallback(() => setLangState((l) => (l === 'en' ? 'ml' : 'en')), []);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => {
      const value = getTranslation(key, lang);
      return interpolate(value, vars);
    },
    [lang]
  );

  return (
    <I18nContext.Provider value={{ lang, setLang, t, toggle, mounted }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    // Fallback for cases where provider isn't mounted (shouldn't happen in app router)
    return {
      lang: 'en' as Language,
      setLang: () => {},
      toggle: () => {},
      mounted: false,
      t: (key: string, vars?: Record<string, string | number>) =>
        interpolate(getTranslation(key, 'en'), vars),
    };
  }
  return ctx;
}
