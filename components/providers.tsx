'use client';

import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { Toaster } from 'sonner';
import { ReactNode } from 'react';
import { I18nProvider } from '@/lib/i18n/context';
import { SessionProvider } from '@/components/auth/SessionProvider';
import { SettingsProvider } from '@/components/settings/SettingsProvider';
import type { SiteSettings } from '@/lib/site-config';

export function Providers({ children, settings }: { children: ReactNode; settings: SiteSettings }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="light" enableSystem>
      <SettingsProvider value={settings}>
        <SessionProvider>
          <I18nProvider>
            {children}
        <Toaster
          position="top-right"
          richColors
          toastOptions={{
            style: {
              borderRadius: '12px',
              border: '1px solid hsl(var(--border))',
            },
          }}
          />
          </I18nProvider>
        </SessionProvider>
      </SettingsProvider>
    </NextThemesProvider>
  );
}
