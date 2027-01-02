import type { MetadataRoute } from 'next';
import {
  getPublicSiteOrigin,
  publicProducts,
} from '@/features/marketing/public-products';

export default function sitemap(): MetadataRoute.Sitemap {
  // No lastModified: the real edit dates are not recorded, and a date that changes on every request is ignored.
  const origin = getPublicSiteOrigin();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${origin}/products`, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${origin}/tools/maldives-calculator`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${origin}/tools/etsy-fee-calculator`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${origin}/tools/pin-reel-studio`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${origin}/book-bingo-2027`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${origin}/vision-binder-2027`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${origin}/noor`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${origin}/services`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${origin}/maldives-guesthouses`, changeFrequency: 'weekly', priority: 0.85 },
  ];

  const productRoutes: MetadataRoute.Sitemap = publicProducts.map(product => ({
    url: `${origin}/products/${product.slug}`,
   
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes];
}
