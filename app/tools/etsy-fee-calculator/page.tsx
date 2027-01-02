import type { Metadata } from 'next';
import Link from 'next/link';
import { publicPageMetadata } from '@/features/marketing/seo';
import { StudioLogoMark } from '@/components/shared/studio-logo';
import {
  getPublicProductBySlug,
} from '@/features/marketing/public-products';
import { getAllAccessPassConfig } from '@/server/payments/dodo';
import { EtsyCalculatorWidget } from '@/features/marketing/components/etsy-calculator-widget';

export const metadata: Metadata = publicPageMetadata({
  path: '/tools/etsy-fee-calculator',
  title: 'Free Etsy Fee & Profit Calculator | Dockly',
  description:
    'Work out your Etsy profit per order after the $0.20 listing fee, 6.5% transaction fee, payment processing, shipping and materials. Free, no signup.',
  image: { path: '/pins/feed/et-auto-01-etsy-fee-calculator.png', width: 1000, height: 1500, alt: 'Etsy fee and profit calculator' },
});

export default function EtsyCalculatorPage() {
  const product = getPublicProductBySlug('etsy-seller-profit-tracker');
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
            <Link href="/tools/maldives-calculator" className="hover:text-foreground">
              Maldives Calculator
            </Link>
            <Link href="/products" className="hover:text-foreground">
              All Templates
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8 max-w-3xl">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            Free Interactive Seller Calculator
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Etsy Fee &amp; Profit Margin Calculator
          </h1>
          <p className="mt-2 text-base text-muted-foreground">
            See your real net profit per order after Etsy listing, transaction, payment processing, optional offsite ads, shipping labels, and COGS.
          </p>
        </div>

        <EtsyCalculatorWidget
          priceUsd={product?.priceUsd ?? 12.99}
          checkoutUrl={product?.checkoutUrl}
          allAccessPriceUsd={allAccess.priceUsd}
          allAccessEnabled={allAccess.enabled}
          allAccessCheckoutUrl={allAccess.checkoutUrl}
        />
      </main>
    </div>
  );
}
