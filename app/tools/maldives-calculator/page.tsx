import type { Metadata } from 'next';
import Link from 'next/link';
import { StudioLogoMark } from '@/components/shared/studio-logo';
import {
  getPublicProductBySlug,
  getPublicSiteOrigin,
} from '@/features/marketing/public-products';
import { getAllAccessPassConfig } from '@/server/payments/dodo';
import { MaldivesCalculatorWidget } from '@/features/marketing/components/maldives-calculator-widget';

export const metadata: Metadata = {
  title: 'Free Maldives Hidden Tax, Transfer & Split-Stay Calculator | Dockly',
  description:
    'Calculate the real out-the-door cost of a Maldives trip including 10% Service Charge, 17% TGST, Green Tax, airport transfers, and Local Island vs. Resort split-stay savings.',
  robots: { index: true, follow: true },
  alternates: { canonical: `${getPublicSiteOrigin()}/tools/maldives-calculator` },
};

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
            Maldives Hidden Tax &amp; Split-Stay Calculator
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
      </main>
    </div>
  );
}
