import type { MetadataRoute } from 'next';
import { dealPath } from '@/lib/deals';
import { SITE_URL } from '@/lib/site';
import { getDeals } from '@/lib/server/deals';
import { getDestinationSections } from '@/lib/server/destinations';

export const dynamic = 'force-dynamic';

// Lists the public pages for Google, including every live deal and destination page.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [economy, business, sections] = await Promise.all([getDeals('economy'), getDeals('business'), getDestinationSections()]);
  const page = (path: string, priority: number, lastModified?: string): MetadataRoute.Sitemap[number] => ({
    url: SITE_URL + path,
    priority,
    changeFrequency: 'weekly',
    ...(lastModified ? { lastModified } : {}),
  });
  return [
    page('/', 1),
    page('/economy', 0.9),
    ...[...business, ...economy].map(d => page(dealPath(d.kind, d.slug), 0.7, d.updated_at)),
    ...sections.flatMap(s => s.destinations).map(d => page(`/destinations/${d.slug}`, 0.7, d.updated_at)),
  ];
}
