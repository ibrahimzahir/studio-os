import type { Metadata } from 'next';
import Link from 'next/link';
import { publicPageMetadata } from '@/features/marketing/seo';
import { Check, Download } from 'lucide-react';
import {
  getPublicProductBySlug,
} from '@/features/marketing/public-products';
import { DodoCheckoutButton } from '@/features/marketing/components/dodo-checkout-button';
import { NoorZakatEstimator } from '@/features/marketing/components/noor-zakat-estimator';

export const metadata: Metadata = {
  ...publicPageMetadata({
    path: '/noor',
    title: 'Printable Ramadan Planners & Kids Charts 2027 | Noor Family Studio',
    description:
      'Ramadan 2027 printables for Muslim families: a free 3-page countdown kit, an 82-page planner, a kids activity book and a free Zakat estimator.',
    siteName: 'Noor Family Studio',
    image: { path: '/noor/previews/noor-etsy-flatlay-01-overview.jpg', width: 1000, height: 1500, alt: 'Pages from the Noor Family Studio Ramadan 2027 planner' },
  }),
  other: { 'p:domain_verify': '93ab6ec087a2a05bfa6973132bf5d0f2' },
};

const INCLUDED_ITEMS = [
  '82 Coordinated Pages (Cream, Sand & Sage Minimal Design)',
  '114-Surah Checklist + 30-Juz Grid + Quran Reading Tracker',
  '30 Dedicated Daily Ramadan Pages With Pre-Defined Duas',
  '1st, 2nd & 3rd Ashra Planners + Laylatul Qadr Odd-Nights Guide',
  'Salah & Sunnah 30-Day Grid + 30-Day Taraweeh Challenge',
  'Suhoor/Iftar Meal Plan, Categorized Grocery List & Zakat Log',
  '6-Page Eid ul-Fitr Prep, Gift List & Shawwal Tracker',
  'Bonus Kids Good-Deed Countdown & First-Fast Star Charts',
] as const;

const PREVIEW_CARDS = [
  { src: '/noor/previews/noor-etsy-flatlay-01-overview.jpg', alt: 'Ramadan 2027 82-page Planner Overview flat-lay preview' },
  { src: '/noor/previews/noor-etsy-flatlay-02-quran-salah.jpg', alt: 'Quran 114-Surah Checklist, 30-Juz & Salah Tracker preview' },
  { src: '/noor/previews/noor-etsy-flatlay-03-daily-ashra.jpg', alt: '30 Daily Ramadan Pages & Ashra 1-3 Planners preview' },
  { src: '/noor/previews/noor-etsy-flatlay-04-meal-eid.jpg', alt: 'Suhoor Meal Plan, Zakat Log & Eid Ul-Fitr Pages preview' },
] as const;

export default function NoorFamilyStudioPage() {
  const product = getPublicProductBySlug('ramadan-2027-family-pro-bundle');
  const kidsProduct = getPublicProductBySlug('little-stars-kids-ramadan-eid-2027-bundle');
  const clipartProduct = getPublicProductBySlug('noor-ramadan-eid-watercolor-clipart-pack');
  const priceUsd = product?.priceUsd ?? 4.99;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/80 bg-card/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex size-7 items-center justify-center rounded-full bg-emerald-900 text-xs font-bold text-amber-300">
              N
            </span>
            <span className="text-sm font-semibold tracking-tight">Noor Family Studio</span>
          </div>
          <Link href="/products" className="text-xs font-medium text-muted-foreground hover:text-foreground">
            Browse Dockly Templates &rarr;
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="space-y-5 lg:col-span-7">
            <span className="inline-block rounded-full bg-emerald-900/10 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
              Ramadan 2027 Aesthetic Edition · 82 Pages · Printable + iPad PDF
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Ramadan 2027 Planner &amp; Journal Bundle (82 Pages)
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground">
              Warm minimal cream, sand &amp; sage aesthetic with arched frames, 114-Surah checklist, 30 daily Dua pages, 3 Ashra planners, Suhoor/Iftar meals, Zakat log, and Eid + Kids charts.
            </p>

            {/* Etsy-style Visual Flat-Lay Preview Grid */}
            <div className="grid grid-cols-2 gap-3">
              {PREVIEW_CARDS.map(card => (
                <div key={card.src} className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
                  <img
                    src={card.src}
                    alt={card.alt}
                    className="aspect-[2/3] w-full object-cover"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Included in the 82-Page Bundle
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {INCLUDED_ITEMS.map(item => (
                  <li key={item} className="flex items-start gap-2 text-sm text-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="rounded-2xl border border-border bg-card p-6 shadow-xs lg:col-span-5">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-3xl font-bold text-foreground">${priceUsd.toFixed(2)}</span>
                <span className="ml-1.5 text-xs text-muted-foreground">USD one-time</span>
              </div>
              <span className="rounded-md bg-emerald-900/10 px-2.5 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
                US Letter &amp; A4
              </span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Instant PDF download after checkout · Print unlimited household copies.
            </p>

            <div className="mt-5">
              <DodoCheckoutButton
                slug="ramadan-2027-family-pro-bundle"
                priceUsd={priceUsd}
                label={`Buy & Instant Download — $${priceUsd.toFixed(2)}`}
                fallbackCheckoutUrl={product?.checkoutUrl}
              />
            </div>

            <div className="mt-4 border-t border-border pt-4 text-center">
              <Link
                href="/products/ramadan-2027-family-pro-bundle"
                className="text-xs font-medium text-primary hover:underline"
              >
                View full deliverable details &amp; FAQ &rarr;
              </Link>
            </div>

            <div className="mt-5 rounded-xl border border-emerald-700/20 bg-emerald-900/5 p-4">
              <div className="text-xs font-semibold text-foreground">
                Start With Our Free 3-Page Ramadan 2027 Countdown Kit
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Try our 30-day family countdown, prep checklist &amp; kids first-fast star chart free — no email required.
              </p>
              <a
                href="/noor/freebie"
                download="ramadan-2027-freebie-countdown.pdf"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-700/35 bg-background px-3.5 py-2 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-900/10 dark:text-emerald-300"
              >
                <Download className="size-3.5" />
                <span>Download Free 3-Page PDF</span>
              </a>
            </div>
          </aside>
        </div>

        <NoorZakatEstimator priceUsd={priceUsd} checkoutUrl={product?.checkoutUrl} />

        <section className="mt-12 space-y-5">
          <div>
            <span className="inline-block rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-800 dark:text-amber-300">
              New Ramadan &amp; Eid 2027 Editions · $4.99 Launch Price
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground">
              Kids Activity Book &amp; 300-DPI Watercolor Clipart Packs
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                slug: 'little-stars-kids-ramadan-eid-2027-bundle',
                item: kidsProduct,
                image: '/noor/previews/little-stars-hero-1x1.jpg',
                alt: 'Little Stars Kids & Girls Ramadan & Eid 2027 Bundle preview',
                badge: 'Ages 5–12 · 32 Pages + 16 Stickers',
              },
              {
                slug: 'noor-ramadan-eid-watercolor-clipart-pack',
                item: clipartProduct,
                image: '/noor/previews/noor-clipart-hero-1x1.jpg',
                alt: 'Noor Ramadan & Eid Watercolor Clipart 48-PNG Pack preview',
                badge: '48 Transparent 300-DPI PNGs · Commercial Use',
              },
            ].map(card => {
              const cardPrice = card.item?.priceUsd ?? 4.99;
              return (
                <div key={card.slug} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
                  <img
                    src={card.image}
                    alt={card.alt}
                    className="aspect-square w-full object-cover"
                    loading="lazy"
                  />
                  <div className="flex flex-1 flex-col justify-between space-y-4 p-6">
                    <div className="space-y-2">
                      <span className="inline-block rounded-full bg-emerald-900/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
                        {card.badge}
                      </span>
                      <h3 className="text-lg font-bold text-foreground">
                        {card.item?.title ?? card.slug}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {card.item?.subtitle}
                      </p>
                    </div>
                    <div className="space-y-3 pt-2">
                      <DodoCheckoutButton
                        slug={card.slug}
                        priceUsd={cardPrice}
                        label={`Buy & Instant Download — $${cardPrice.toFixed(2)}`}
                        fallbackCheckoutUrl={card.item?.checkoutUrl}
                      />
                      <div className="text-center">
                        <Link href={`/products/${card.slug}`} className="text-xs font-medium text-primary hover:underline">
                          View full details &rarr;
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Muslimah Daily Routine & Intentional Islamic Living (2027) */}
        <section className="mt-14 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-6">
              <span className="inline-block rounded-full bg-emerald-900/10 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
                Muslimah Daily Routine &amp; Intentional 2027
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Fajr, Quran, Discipline &amp; Calm Daily Routines
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Build a balanced, barakah-filled 2027 anchored around 5 daily Salah, morning adhkar, daily Quran pages, honest finances, and evening muhasabah — designed for Muslimahs and families.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="/vision-binder-2027/freebie"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800"
                >
                  <Download className="size-3.5" />
                  <span>Free 2027 Faith &amp; Life Goal Map PDF</span>
                </a>
                <Link
                  href="/vision-binder-2027"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-xs font-semibold text-foreground hover:bg-muted/50"
                >
                  <span>32-Page 2027 Vision &amp; Life Binder &rarr;</span>
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 lg:col-span-6">
              <img
                src="/noor/previews/pin-noor-clay-01-muslimah-discipline-2027.jpg"
                alt="Muslimah 2027 7 Steps to Intentional Discipline"
                className="aspect-[2/3] w-full rounded-xl border border-border object-cover shadow-xs"
                loading="lazy"
              />
              <img
                src="/noor/previews/pin-noor-clay-02-muslimah-daily-routine-2027.jpg"
                alt="Muslimah Daily Routine 2027 Planner & Quran Tracker"
                className="aspect-[2/3] w-full rounded-xl border border-border object-cover shadow-xs"
                loading="lazy"
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
