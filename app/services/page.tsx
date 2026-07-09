import type { Metadata } from 'next';
import { getServiceCatalog, getSettings } from '@/lib/content';
import { ServicesCatalog } from '@/components/services/ServicesCatalog';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Browse the complete catalog of services at I Help You Online Kendram — insurance, travel & ticketing, government, and financial services. Most available for online application.',
  alternates: { canonical: '/services' },
};

export default async function ServicesPage() {
  const [categories, settings] = await Promise.all([getServiceCatalog(), getSettings()]);
  return <ServicesCatalog categories={categories} phoneE164={settings.phoneE164} whatsapp={settings.whatsapp} />;
}
