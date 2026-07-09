import type { Metadata } from 'next';
import { ToursClient } from '@/components/tours/ToursClient';
import { getTours, getSettings } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Tour Packages',
  description: 'Curated domestic and international tour packages at the best prices — Kerala, Goa, Manali, Dubai and more, fully customizable.',
};

export const dynamic = 'force-dynamic';

export default async function TourPackagesPage() {
  const [tours, settings] = await Promise.all([getTours(), getSettings()]);
  return <ToursClient tours={tours} whatsapp={settings.whatsapp} phoneE164={settings.phoneE164} />;
}
