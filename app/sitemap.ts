import type { MetadataRoute } from 'next';

const BASE = process.env.NEXT_PUBLIC_SITE_URL || 'https://ihelpyouonlinekendram.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    { path: '', priority: 1 },
    { path: '/services', priority: 0.9 },
    { path: '/online-services', priority: 0.9 },
    { path: '/print', priority: 0.9 },
    { path: '/online-services/number-plate', priority: 0.8 },
    { path: '/online-services/insurance-quote', priority: 0.8 },
    { path: '/online-services/ticket-booking', priority: 0.8 },
    { path: '/online-services/document-request', priority: 0.8 },
    { path: '/online-services/bill-payment', priority: 0.8 },
    { path: '/tour-packages', priority: 0.7 },
    { path: '/track', priority: 0.7 },
    { path: '/about', priority: 0.6 },
    { path: '/contact', priority: 0.6 },
    { path: '/login', priority: 0.3 },
    { path: '/signup', priority: 0.3 },
  ];

  return routes.map(({ path, priority }) => ({
    url: `${BASE}${path}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority,
  }));
}
