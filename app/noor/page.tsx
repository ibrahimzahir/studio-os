import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, Download } from 'lucide-react';
import {
  getPublicProductBySlug,
  getPublicSiteOrigin,
} from '@/features/marketing/public-products';
import { DodoCheckoutButton } from '@/features/marketing/components/dodo-checkout-button';
import { NoorZakatEstimator } from '@/features/marketing/components/noor-zakat-estimator';

export const metadata: Metadata = {
  title: 'Noor Family Studio — Ramadan 2027 Printable Planners & Kids Charts',
  description:
    '19-page printable Ramadan 2027 Family Pro Bundle (US Letter & A4 PDF): Quran Khatm tracker, kids good-deed & fasting charts, Suhoor/Iftar meal plans, Zakat log, and Eid checklist.',
  robots: { index: true, follow: true },
  alternates: { canonical: `${getPublicSiteOrigin()}/noor` },
};

const INCLUDED_ITEMS = [
  '30-Day Quran Khatm & Daily Salah Tracker',
  'Kids Good-Deed & First-Fast Star Charts',
  'Suhoor & Iftar Weekly Meal Planner + Grocery List',
  'Simple 2.5% Zakat Calculator & 30-Day Sadaqah Log',
  'Last 10 Nights Laylat al-Qadr Worship Checklist',
  'Eid al-Fitr Gift Budget & Family Prep Sheet',
] as const;

export default function NoorFamilyStudioPage() {
  const product = getPublicProductBySlug('ramadan-2027-family-pro-bundle');
  const priceUsd = product?.priceUsd ?? 9.99;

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
              Ramadan 2027 Edition · Instant PDF Download
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Ramadan 2027 Family Pro Bundle (19 Printable Pages)
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground">
              Everything your family needs for a peaceful, organized Ramadan 2027 — print at home (US Letter &amp; A4) or use on your iPad / GoodNotes.
            </p>

            <div className="rounded-2xl border border-border bg-card p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Included in the 19-Page Bundle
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
      </main>
    </div>
  );
}
