'use client';

import { createContext, useContext, ReactNode } from 'react';
import { DEFAULT_SETTINGS, type SiteSettings } from '@/lib/site-config';

const SettingsContext = createContext<SiteSettings>(DEFAULT_SETTINGS);

export function SettingsProvider({ value, children }: { value: SiteSettings; children: ReactNode }) {
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export const useSettings = () => useContext(SettingsContext);
