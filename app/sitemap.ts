import type { MetadataRoute } from 'next';
import {
  getPublicSiteOrigin,
  publicProducts,
} from '@/features/marketing/public-products';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getPublicSiteOrigin();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${origin}/products`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${origin}/tools/maldives-calculator`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${origin}/tools/etsy-fee-calculator`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${origin}/tools/pin-reel-studio`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${origin}/book-bingo-2027`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${origin}/vision-binder-2027`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${origin}/noor`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${origin}/services`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${origin}/maldives-guesthouses`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
  ];

  const productRoutes: MetadataRoute.Sitemap = publicProducts.map(product => ({
    url: `${origin}/products/${product.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes];
}
