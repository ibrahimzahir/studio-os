import type { Metadata } from 'next';
import Link from 'next/link';
import { publicPageMetadata } from '@/features/marketing/seo';
import { StudioLogoMark } from '@/components/shared/studio-logo';
import {
  getPublicProductBySlug,
} from '@/features/marketing/public-products';
import { getAllAccessPassConfig } from '@/server/payments/dodo';
import { MaldivesCalculatorWidget } from '@/features/marketing/components/maldives-calculator-widget';

export const metadata: Metadata = publicPageMetadata({
  path: '/tools/maldives-calculator',
  title: 'Maldives Tax & Trip Cost Calculator (17% TGST) | Dockly',
  description:
    'Work out the full cost of a Maldives trip: 10% service charge, 17% TGST, Green Tax and transfers, for local islands, split stays and resorts. Free.',
  image: { path: '/pins/feed/mv-tool-01-hidden-tax-calc.png', width: 1000, height: 1500, alt: 'Maldives tax and trip cost calculator' },
});

export default function MaldivesCalculatorPage() {
  const product = getPublicProductBySlug('maldives-tourist-trip-os');
  const allAccess = getAllAccessPassConfig();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/80 bg-card/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/products" className="flex items-center gap-2.5 text-sm font-semibold tracking-tight">
            <StudioLogoMark className="size-6 text-primary" />
            <span>Dockly</span>
          </Link>
          <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground">
            <Link href="/products" className="hover:text-foreground">
              All Templates
            </Link>
            <Link href="/products/maldives-tourist-trip-os" className="text-primary hover:underline">
              Maldives Trip OS
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8 max-w-3xl">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            Free Interactive Trip Calculator
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Maldives Tax &amp; Trip Cost Calculator
          </h1>
          <p className="mt-2 text-base text-muted-foreground">
            Estimate your true Maldives total after compounded 10% Service Charge, 17% TGST, Green Tax, and MLE airport transfers — and compare Local Island, Split-Stay, and Full Resort budgets.
          </p>
        </div>

        <MaldivesCalculatorWidget
          priceUsd={product?.priceUsd ?? 12.99}
          checkoutUrl={product?.checkoutUrl}
          allAccessPriceUsd={allAccess.priceUsd}
          allAccessEnabled={allAccess.enabled}
          allAccessCheckoutUrl={allAccess.checkoutUrl}
        />

        <section className="mt-12 max-w-3xl space-y-8 text-sm leading-relaxed text-muted-foreground">
          <div className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              What taxes do you pay on a Maldives hotel?
            </h2>
            <p>
              Most quotes add three things to the room rate. A 10% service charge comes first. Tourism GST (TGST) of 17% is then charged on the rate plus the service charge, so the two together add 28.7%. Green Tax is a fixed amount per person for each day of stay.
            </p>
            <p>
              TGST rose from 16% to 17% on 1 July 2025, and Green Tax doubled on 1 January 2025. Older guides still show the previous rates.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              Green Tax rates
            </h2>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>$6 per person per day at hotels and guesthouses with 50 rooms or fewer on inhabited islands.</li>
              <li>$12 per person per day at resorts, tourist vessels and larger hotels.</li>
              <li>Maldivians, resident permit holders and children under two at check-in do not pay it.</li>
            </ul>
          </div>
          <div className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              Example: two adults, seven nights in a guesthouse
            </h2>
            <p>
              At $100 a night the room costs $700. Service charge adds $70. TGST at 17% of $770 adds $130.90. Green Tax for two people over seven days adds $84. The total is $984.90 before transfers and food, about 41% more than the advertised rate.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              Before you book
            </h2>
            <p>
              Ask whether the quoted price already includes service charge, TGST and Green Tax. Some booking sites show them only at the last step. Ask for the transfer price per person, both ways.
            </p>
            <p>
              Tax rates are from the{' '}
              <a href="https://mira.gov.mv/Pages/View/FAQ_GreenTax" target="_blank" rel="noopener" className="text-primary hover:underline">
                Maldives Inland Revenue Authority
              </a>{' '}
              and were checked on 2 January 2027. Confirm the final amount with your hotel.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
