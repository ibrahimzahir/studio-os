import type { MetadataRoute } from 'next';
import { getPublicSiteOrigin } from '@/features/marketing/public-products';

// Staff pages stay crawlable on purpose: their noindex tag only works if a crawler can read it.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
    sitemap: `${getPublicSiteOrigin()}/sitemap.xml`,
  };
}
