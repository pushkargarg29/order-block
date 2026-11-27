import type { MetadataRoute } from 'next';
import { getFnoUniverse } from '@/lib/instruments';

function getSiteUrl() {
  return (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'http://localhost:3000')
  ).replace(/\/$/, '');
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();
  const routes = [
    '',
    '/board',
    '/chart',
    '/plans',
    '/xray',
    '/methodology',
    '/disclaimer'
  ];

  const entries: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified,
    changeFrequency: route === '' ? 'always' : 'daily',
    priority: route === '' ? 1 : 0.8
  }));

  try {
    const universe = await getFnoUniverse();
    for (const instrument of universe) {
      entries.push({
        url: `${siteUrl}/chart/${encodeURIComponent(instrument.symbol)}`,
        lastModified,
        changeFrequency: 'daily',
        priority: 0.7
      });
    }
  } catch (error) {
    console.error('[stoclio] sitemap could not load the F&O universe', error);
  }

  return entries;
}
