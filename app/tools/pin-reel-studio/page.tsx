import type { Metadata } from 'next';
import Link from 'next/link';
import { StudioLogoMark } from '@/components/shared/studio-logo';
import { getPublicSiteOrigin } from '@/features/marketing/public-products';
import { getAllAccessPassConfig } from '@/server/payments/dodo';
import { PinReelStudio } from '@/features/marketing/components/pin-reel-studio';

export const metadata: Metadata = {
  title: 'Free Pin & Reel Studio — Pinterest Pin, Bulk CSV & TikTok Caption Generator | Dockly',
  description:
    'Generate crisp 1000x1500 Pinterest Pins, Pinterest Bulk Create CSV files, and URL-free TikTok & Reels captions in seconds — free browser-based creator tool.',
  robots: { index: true, follow: true },
  alternates: { canonical: `${getPublicSiteOrigin()}/tools/pin-reel-studio` },
};

export default function PinReelStudioPage() {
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
            <Link href="/tools/etsy-fee-calculator" className="hover:text-foreground">
              Etsy Fee Calculator
            </Link>
            <Link href="/noor" className="hover:text-foreground">
              Noor Studio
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
            Free Creator Distribution Tool
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Pin &amp; Reel Studio
          </h1>
          <p className="mt-2 text-base text-muted-foreground">
            Turn any digital product into a 1000&times;1500 Pinterest Pin PNG, a Pinterest Bulk Create CSV, and URL-free TikTok / Reels captions — zero signup required.
          </p>
        </div>

        <PinReelStudio
          allAccessPriceUsd={allAccess.priceUsd}
          allAccessCheckoutUrl={allAccess.checkoutUrl}
        />
      </main>
    </div>
  );
}
