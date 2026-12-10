import type { Metadata } from 'next';
import Link from 'next/link';
import { StudioLogoMark } from '@/components/shared/studio-logo';
import {
  getPublicProductBySlug,
  getPublicSiteOrigin,
} from '@/features/marketing/public-products';
import { getAllAccessPassConfig } from '@/server/payments/dodo';
import { EtsyCalculatorWidget } from '@/features/marketing/components/etsy-calculator-widget';

export const metadata: Metadata = {
  title: 'Free Etsy Fee & Profit Margin Calculator | Dockly',
  description:
    'Calculate Etsy listing fees ($0.20), 6.5% transaction fees, 3% + $0.25 payment processing, shipping, COGS, and net profit margin per order.',
  robots: { index: true, follow: true },
  alternates: { canonical: `${getPublicSiteOrigin()}/tools/etsy-fee-calculator` },
};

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
