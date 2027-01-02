import type { Metadata } from 'next';
import Link from 'next/link';
import { publicPageMetadata } from '@/features/marketing/seo';
import { Check } from 'lucide-react';
import { StudioLogoMark } from '@/components/shared/studio-logo';
import {
  getPublicProductBySlug,
} from '@/features/marketing/public-products';
import { DodoCheckoutButton } from '@/features/marketing/components/dodo-checkout-button';

export const metadata: Metadata = publicPageMetadata({
  path: '/maldives-guesthouses',
  title: 'Maldives Guesthouse Welcome Book & Direct Booking Kit | Dockly',
  description:
    'Answer guest questions once and quote direct bookings with every tax included. A welcome book and quote calculator for Maldives guesthouses, $9.99.',
  image: { path: '/pins/feed/mv-pin-02-local-island-rules.png', width: 1000, height: 1500, alt: 'Local island guide for Maldives guesthouse guests' },
});

export default function MaldivesGuesthousesPage() {
  const product = getPublicProductBySlug('maldives-guesthouse-welcome-kit');
  const priceUsd = product?.priceUsd ?? 9.99;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/80 bg-card/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/products" className="flex items-center gap-2.5 text-sm font-semibold tracking-tight">
            <StudioLogoMark className="size-6 text-primary" />
            <span>Dockly</span>
          </Link>
          <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground">
            <Link href="/tools/maldives-calculator" className="hover:text-foreground">
              Free Maldives Calculator
            </Link>
            <Link href="/services" className="hover:text-foreground">
              All Services
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            For Maldives Guesthouses &amp; Tour Operators
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Stop Losing 15%–18% to OTAs &amp; Answering the Same Guest WhatsApp Questions
          </h1>
          <p className="mt-3 text-base text-muted-foreground">
            Built for local island properties across Maafushi, Ukulhas, Dhigurah, Thulusdhoo, Thoddoo, and Fulidhoo.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                DIY Digital Kit
              </span>
              <h2 className="mt-2 text-xl font-bold text-foreground">
                Maldives Guesthouse Welcome &amp; Quote Kit
              </h2>
              <div className="mt-3 text-3xl font-bold text-foreground">${priceUsd.toFixed(2)}</div>
              <ul className="mt-5 space-y-2.5 text-xs text-foreground">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>Direct-Booking Quote Calculator (10% Service, 17% TGST, $6 Green Tax, Speedboat &amp; MVR)</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>4-Page Guest Welcome Book (Wi-Fi, Boat Times, Bikini Beach, Friday Ferries, Excursions)</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 space-y-2.5">
              <DodoCheckoutButton
                slug="maldives-guesthouse-welcome-kit"
                priceUsd={priceUsd}
                label={`Buy & Instant Download — $${priceUsd.toFixed(2)}`}
                fallbackCheckoutUrl={product?.checkoutUrl}
              />
              <div className="text-center">
                <Link
                  href="/products/maldives-guesthouse-welcome-kit"
                  className="text-xs font-medium text-primary hover:underline"
                >
                  Inspect Kit &amp; Details &rarr;
                </Link>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-primary bg-primary/5 p-6 shadow-xs">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                Done-For-You · 3–5 Days
              </span>
              <h2 className="mt-2 text-xl font-bold text-foreground">
                Custom Branded Guesthouse Setup
              </h2>
              <div className="mt-3 text-3xl font-bold text-foreground">$350 <span className="text-xs font-normal text-muted-foreground">flat fee</span></div>
              <ul className="mt-5 space-y-2.5 text-xs text-foreground">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>Custom-branded 4-page PDF Welcome Book with your logo, Wi-Fi, boat schedule &amp; excursion prices</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>Custom Direct-Booking Quote Sheet + WhatsApp quote template</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>Optional direct-booking web calculator page for your guesthouse</span>
                </li>
              </ul>
            </div>
            <a
              href="mailto:gosoftwarelicenses@gmail.com?subject=Maldives%20Guesthouse%20Setup%20(%24350)"
              className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
            >
              Book Custom Guesthouse Setup &rarr;
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
