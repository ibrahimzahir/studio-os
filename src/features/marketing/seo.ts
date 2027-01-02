import type { Metadata } from 'next';
import {
  getPublicSiteOrigin,
  getR2PublicBaseUrl,
  type PublicProduct,
} from './public-products';

export interface ShareImage {
  readonly url: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
}

interface ProductSeo {
  /** Title and description for search results. The on-page product title stays as it is. */
  readonly title: string;
  readonly description: string;
  readonly brand?: 'Noor Family Studio' | undefined;
  /** Served by this site. Replaces a cover borrowed from another product. */
  readonly image?: { readonly path: string; readonly width: number; readonly height: number; readonly alt: string } | undefined;
}

/** Search text leads with the words people type; kept near 60 and 155 characters so results are not cut off. */
export const productSeo: Readonly<Record<string, ProductSeo>> = {
  'mobile-detailing-planner': {
    title: 'Mobile Detailing Price Calculator & Inspection Form | Dockly',
    description:
      'Price detailing jobs by target margin in Excel or Google Sheets. Includes a printable service menu and a vehicle inspection form, in US Letter and A4.',
  },
  'str-welcome-guide': {
    title: 'Airbnb Welcome Book Template: 4-Page Printable PDF | Dockly',
    description:
      'Printable guest welcome book for Airbnb and Vrbo hosts: Wi-Fi and contacts, house rules, local tips and a checkout checklist. US Letter and A4 PDF.',
  },
  'small-business-bookkeeping': {
    title: 'Small Business Bookkeeping Spreadsheet with P&L | Dockly',
    description:
      'Bookkeeping spreadsheet for Excel and Google Sheets: income and expense log, monthly profit and loss, and tax categories. One-time purchase, no macros.',
    image: { path: '/pins/feed/bk-auto-01-bookkeeping-spreadsheet.png', width: 1000, height: 1500, alt: 'Small business bookkeeping spreadsheet for Excel and Google Sheets' },
  },
  'freelancer-client-os': {
    title: 'Freelance Invoice & Client Onboarding Templates | Dockly',
    description:
      'Freelancer kit with an invoice template, client welcome packet, project rate calculator and quarterly tax checklist. Excel, Google Sheets and PDF.',
    image: { path: '/pins/feed/fl-auto-01-minimalist-invoice-kit.png', width: 1000, height: 1500, alt: 'Freelance invoice and client onboarding template kit' },
  },
  'etsy-seller-profit-tracker': {
    title: 'Etsy Profit & Fee Tracker Spreadsheet | Dockly',
    description:
      'See the real profit on each Etsy product after listing, transaction and payment fees, shipping and materials. Works in Excel and Google Sheets.',
    image: { path: '/pins/feed/et-auto-01-etsy-fee-calculator.png', width: 1000, height: 1500, alt: 'Etsy fee and profit tracker spreadsheet' },
  },
  'maldives-tourist-trip-os': {
    title: 'Maldives Trip Budget Spreadsheet & Visitor Guide | Dockly',
    description:
      'Plan the full cost of a Maldives trip: 17% TGST, service charge, Green Tax, island transfers and split stays. Spreadsheet plus a 4-page printable guide.',
    image: { path: '/pins/feed/mv-pin-01-budget-transfer-os.png', width: 1000, height: 1500, alt: 'Maldives trip budget and island transfer planner' },
  },
  'ramadan-2027-family-pro-bundle': {
    title: 'Ramadan Planner 2027: 82-Page Printable PDF | Noor Family Studio',
    description:
      'Ramadan 2027 planner to print or use on iPad: 30 daily pages with duas, Quran and salah trackers, meal plans, Zakat log and Eid checklist. Instant PDF.',
    brand: 'Noor Family Studio',
    image: { path: '/noor/previews/noor-etsy-flatlay-01-overview.jpg', width: 1000, height: 1500, alt: 'Pages from the 82-page Ramadan 2027 planner' },
  },
  'little-stars-kids-ramadan-eid-2027-bundle': {
    title: 'Kids Ramadan Activity Book 2027 (Printable) | Noor Family Studio',
    description:
      '32 printable Ramadan and Eid activity pages for children, with good-deed charts and 16 stickers. Instant download to print at home or in class.',
    brand: 'Noor Family Studio',
    image: { path: '/noor/previews/pin-06-little-stars-kids-girls-bundle.jpg', width: 1000, height: 1500, alt: 'Little Stars kids Ramadan and Eid 2027 activity pages' },
  },
  'noor-ramadan-eid-watercolor-clipart-pack': {
    title: 'Ramadan & Eid Watercolor Clipart: 48 PNGs | Noor Family Studio',
    description:
      '48 watercolor Ramadan and Eid clipart images as 300-DPI PNG files with transparent backgrounds, for cards, decorations and printables.',
    brand: 'Noor Family Studio',
    image: { path: '/noor/previews/noor-clipart-hero-1x1.jpg', width: 1080, height: 1080, alt: 'Watercolor Ramadan and Eid clipart pack' },
  },
  'maldives-guesthouse-welcome-kit': {
    title: 'Maldives Guesthouse Welcome Book & Quote Template | Dockly',
    description:
      'For Maldives guesthouses: a printable guest welcome book and a direct-booking quote calculator with service charge, 17% TGST, Green Tax and boat transfers.',
    image: { path: '/pins/feed/mv-pin-02-local-island-rules.png', width: 1000, height: 1500, alt: 'Maldives local island guide for guesthouse guests' },
  },
  '2027-book-bingo-reading-journal': {
    title: '2027 Reading Journal: 36 Printable Pages + Stickers | Dockly',
    description:
      'Printable 2027 reading journal with five book bingo boards, a bookshelf tracker, a 50-book log and 24 stickers. Print it or use it in GoodNotes.',
  },
  '2027-vision-life-binder': {
    title: '2027 Goal Planner & Vision Binder: 32 Printable Pages | Dockly',
    description:
      'Printable 2027 goal planner with eight life-area worksheets, monthly focus logs, quarterly reviews and home reset checklists. Includes 16 stickers.',
  },
};

/** A cover is borrowed when its file belongs to a different product. */
function hasBorrowedCover(product: PublicProduct): boolean {
  return (
    (product.slug !== 'str-welcome-guide' && product.ogImageR2Key.startsWith('pins/str-welcome-guide/')) ||
    (product.slug !== 'mobile-detailing-planner' && product.ogImageR2Key.startsWith('pins/mobile-detailing/'))
  );
}

export function productShareImage(
  product: PublicProduct,
  siteOrigin: string = getPublicSiteOrigin(),
  r2BaseUrl: string = getR2PublicBaseUrl(),
): ShareImage {
  const own = productSeo[product.slug]?.image;
  if (own && hasBorrowedCover(product)) {
    return { url: `${siteOrigin}${own.path}`, width: own.width, height: own.height, alt: own.alt };
  }
  return { url: `${r2BaseUrl}/${product.ogImageR2Key}`, width: 1000, height: 1500, alt: product.ogImageAlt };
}

/** Canonical URL, Open Graph and X card for a public page. Images are paths on this site. */
export function publicPageMetadata({
  path,
  title,
  description,
  siteName = 'Dockly',
  image,
}: {
  readonly path: string;
  readonly title: string;
  readonly description: string;
  readonly siteName?: string;
  readonly image?: { readonly path: string; readonly width: number; readonly height: number; readonly alt: string };
}): Metadata {
  const origin = getPublicSiteOrigin();
  const url = `${origin}${path}`;
  const shareImage = image && { url: `${origin}${image.path}`, width: image.width, height: image.height, alt: image.alt };
  return {
    title,
    description,
    robots: { index: true, follow: true },
    alternates: { canonical: url },
    openGraph: { type: 'website', siteName, title, description, url, ...(shareImage ? { images: [shareImage] } : {}) },
    twitter: { card: shareImage ? 'summary_large_image' : 'summary', title, description, ...(shareImage ? { images: [shareImage.url] } : {}) },
  };
}

export function buildProductOgMetadata(
  product: PublicProduct,
  siteOrigin: string = getPublicSiteOrigin(),
  r2BaseUrl: string = getR2PublicBaseUrl(),
): Metadata {
  const origin = siteOrigin.replace(/\/+$/, '');
  const url = `${origin}/products/${product.slug}`;
  const seo = productSeo[product.slug];
  const title = seo?.title ?? product.title;
  const description = seo?.description ?? product.description;
  const image = productShareImage(product, origin, r2BaseUrl.replace(/\/+$/, ''));
  return {
    title,
    description,
    robots: { index: true, follow: true },
    alternates: { canonical: url },
    openGraph: { type: 'website', title, description, url, siteName: seo?.brand ?? 'Dockly', images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}

/** Structured data for a product page. A product that cannot be bought gets no Product entry, because it has no offer. */
export function productJsonLd(product: PublicProduct, canBuy: boolean): object[] {
  const origin = getPublicSiteOrigin();
  const url = `${origin}/products/${product.slug}`;
  const seo = productSeo[product.slug];
  const isNoor = seo?.brand === 'Noor Family Studio';
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: isNoor ? 'Noor Family Studio' : 'Dockly Templates', item: `${origin}${isNoor ? '/noor' : '/products'}` },
      { '@type': 'ListItem', position: 2, name: product.title, item: url },
    ],
  };
  if (!canBuy) return [breadcrumb];
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.title,
      description: seo?.description ?? product.description,
      image: [productShareImage(product).url],
      category: product.category,
      brand: { '@type': 'Brand', name: seo?.brand ?? 'Dockly' },
      offers: {
        '@type': 'Offer',
        url,
        price: product.priceUsd.toFixed(2),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
    },
    breadcrumb,
  ];
}
