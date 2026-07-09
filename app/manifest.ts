import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'I Help You Online Kendram',
    short_name: 'IHY Kendram',
    description:
      'Insurance, travel, RTO fancy number booking, and government services in Kodungallur — apply online and track in real time.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#2a4ee8',
    lang: 'en-IN',
    categories: ['business', 'government', 'travel', 'finance'],
    icons: [
      { src: '/images/logo-icon.png', sizes: 'any', type: 'image/png' },
    ],
  };
}
