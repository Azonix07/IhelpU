import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono, Noto_Sans_Malayalam } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AIChat } from '@/components/ai/AIChat';
import { getSettings } from '@/lib/content';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const notoMalayalam = Noto_Sans_Malayalam({
  subsets: ['malayalam'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-malayalam',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ihelpyouonlinekendram.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'I Help You Online Kendram | Insurance, Travel & Government Services in Kodungallur',
    template: '%s | I Help You Online Kendram',
  },
  description:
    'Your trusted one-stop service center in Kodungallur for insurance, air ticket booking, passport services, travel packages, RTO services, and government document assistance. Serving Thrissur district since 2018.',
  keywords: [
    'insurance agent Kodungallur',
    'RTO services Kerala',
    'passport services Thrissur',
    'air ticket booking Kodungallur',
    'KL-47 fancy number',
    'fancy number Kodungallur',
    'tour packages Kerala',
    'online services Kodungallur',
  ],
  authors: [{ name: 'I Help You Online Kendram' }],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'I Help You Online Kendram — Service Center in Kodungallur',
    description: 'Insurance, travel, RTO, and government services — all under one roof.',
    url: siteUrl,
    siteName: 'I Help You Online Kendram',
    locale: 'en_IN',
    type: 'website',
    images: [
      { url: '/images/hero-storefront.png', width: 1200, height: 630, alt: 'I Help You Online Kendram service centre, Kodungallur' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'I Help You Online Kendram — Service Center in Kodungallur',
    description: 'Insurance, travel, RTO, and government services — all under one roof.',
    images: ['/images/hero-storefront.png'],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: '/images/logo-icon.png',
    shortcut: '/images/logo-icon.png',
    apple: '/images/logo-icon.png',
  },
};

// Render dynamically so edits made in the admin CMS (settings, tours,
// announcement banner) appear live without a rebuild.
export const dynamic = 'force-dynamic';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#030712' },
  ],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrains.variable} ${notoMalayalam.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfessionalService',
              name: settings.businessName,
              image: `${siteUrl}/images/hero-storefront.png`,
              url: siteUrl,
              telephone: settings.phoneE164,
              email: settings.email,
              priceRange: '₹₹',
              address: {
                '@type': 'PostalAddress',
                streetAddress: settings.addressLine,
                addressLocality: 'Kodungallur',
                addressRegion: 'Kerala',
                postalCode: '680664',
                addressCountry: 'IN',
              },
              geo: { '@type': 'GeoCoordinates', latitude: settings.mapLat, longitude: settings.mapLng },
              hasMap: settings.mapLink,
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                  opens: '09:00',
                  closes: '18:00',
                },
              ],
              aggregateRating: { '@type': 'AggregateRating', ratingValue: settings.ratingValue, reviewCount: settings.reviewCount },
              areaServed: ['Kodungallur', 'Thrissur', 'Kerala'],
            }),
          }}
        />
        {settings.announcementEnabled && settings.announcementText && (
          <div className="bg-gradient-to-r from-brand-600 to-brand-700 text-white text-center text-sm font-medium px-4 py-2">
            {settings.announcementLink ? (
              <a href={settings.announcementLink} className="hover:underline">{settings.announcementText}</a>
            ) : (
              settings.announcementText
            )}
          </div>
        )}
        <Providers settings={settings}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <AIChat />
        </Providers>
      </body>
    </html>
  );
}
