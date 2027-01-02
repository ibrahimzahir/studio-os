import type { Metadata } from 'next';
import Link from 'next/link';
import { Eye } from 'lucide-react';
import { getR2PublicBaseUrl } from '@/features/marketing/public-products';
import { productShareImage, publicPageMetadata } from '@/features/marketing/seo';
import { getDatabase } from '@/server/database/client';
import { listMergedPublicProducts } from '@/server/dal/products';
import { getAllAccessPassConfig } from '@/server/payments/dodo';
import { DodoCheckoutButton } from '@/features/marketing/components/dodo-checkout-button';
import { StudioLogoMark } from '@/components/shared/studio-logo';

export const revalidate = 60;

export const metadata: Metadata = publicPageMetadata({
  path: '/products',
  title: 'Business Spreadsheet Templates & Calculators | Dockly',
  description:
    'Spreadsheet calculators for Excel and Google Sheets, plus printable templates for freelancers, Etsy sellers, detailers and rental hosts. Pay once, no macros.',
  image: { path: '/pins/feed/bk-auto-01-bookkeeping-spreadsheet.png', width: 1000, height: 1500, alt: 'Dockly spreadsheet templates and calculators' },
});

export default async function ProductsCatalogPage() {
  const r2Base = getR2PublicBaseUrl();
  const catalog = await listMergedPublicProducts(
    process.env.DATABASE_URL ? getDatabase : undefined,
  );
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
            <Link href="/tools/maldives-calculator" className="text-primary hover:underline">
              Free Maldives Calculator
            </Link>
            <Link href="/services" className="hover:text-foreground">
              Custom Services
            </Link>
            <span>US Letter &amp; A4 · Zero Subscriptions</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Dockly Business Templates &amp; Calculators
          </h1>
          <p className="mt-3 text-base text-muted-foreground">
            Preview every sheet before you buy. Deterministic Excel/Sheets calculators and print-safe US Letter &amp; A4 PDFs built for solo pros and small teams.
          </p>
        </div>

        {/* All-Access Pass Banner */}
        <section className="mt-8 rounded-2xl border border-primary/25 bg-primary/5 p-6 shadow-xs">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                Dockly All-Access Pass · ${allAccess.priceUsd}/month
              </div>
              <h2 className="text-lg font-bold text-foreground">
                Unlock all {catalog.length} business kits + new monthly template drops
              </h2>
              <p className="text-sm text-muted-foreground">
                Get every Excel/Google Sheets calculator and printable PDF kit in one pass — cancel anytime.
              </p>
            </div>
            <div className="w-full shrink-0 md:w-72">
              {allAccess.enabled ? (
                <DodoCheckoutButton
                  slug={catalog[0]?.slug ?? 'mobile-detailing-planner'}
                  plan="all_access"
                  priceUsd={allAccess.priceUsd}
                  fallbackCheckoutUrl={allAccess.checkoutUrl}
                />
              ) : (
                <div className="rounded-lg border border-border bg-card px-4 py-2.5 text-center text-xs font-medium text-muted-foreground">
                  All-Access Pass (${allAccess.priceUsd}/mo) — Launching Soon
                </div>
              )}
            </div>
          </div>
        </section>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {catalog.map(product => {
            const coverSheet = product.previewSheets[0];
            const thumbUrl = coverSheet
              ? `${r2Base}/${coverSheet.r2Key}`
              : productShareImage(product, '', r2Base).url;

            return (
              <article
                key={product.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-all hover:border-primary/40 hover:shadow-md"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="relative block aspect-[4/3] overflow-hidden border-b border-border bg-[#E9EDF7] p-4 dark:bg-slate-900"
                >
                  <div className="mx-auto h-full w-4/5 overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm transition-transform duration-200 group-hover:scale-[1.02]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={thumbUrl}
                      alt={product.title}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <span className="absolute top-1/2 left-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full bg-slate-900/85 px-3.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md backdrop-blur-xs transition-opacity group-hover:opacity-100">
                    <Eye className="size-3.5" />
                    <span>Preview</span>
                  </span>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
                        {product.category}
                      </span>
                      <span className="text-sm font-bold text-foreground">
                        ${product.priceUsd.toFixed(2)}
                      </span>
                    </div>
                    <h2 className="text-base font-semibold tracking-tight text-foreground">
                      <Link href={`/products/${product.slug}`} className="hover:text-primary">
                        {product.title}
                      </Link>
                    </h2>
                    <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {product.subtitle}
                    </p>
                  </div>

                  <Link
                    href={`/products/${product.slug}`}
                    className="mt-4 inline-flex w-full items-center justify-center rounded-lg border border-primary/35 bg-primary/5 px-3.5 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    Preview &amp; Details
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Tier 3 Done-For-You Custom Setup Service CTA */}
        <section className="mt-12 rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="space-y-1.5">
              <span className="inline-block rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                Done-For-You Service · Starting at $300
              </span>
              <h2 className="text-xl font-bold tracking-tight text-foreground">
                Need a Custom Calculator, Spreadsheet, or Automated Web Setup?
              </h2>
              <p className="max-w-2xl text-sm text-muted-foreground">
                We build bespoke zero-macro Excel/Google Sheets tools, interactive web calculators, and automated digital storefront setups tailored to your business.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center justify-center rounded-lg border border-primary bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
              View Fixed-Price Services &rarr;
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/80 bg-card/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-xs text-muted-foreground">
          <span>&copy; {new Date().getFullYear()} Dockly · Studio OS</span>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/tools/maldives-calculator" className="hover:text-foreground">
              Free Maldives Calculator
            </Link>
            <Link href="/tools/etsy-fee-calculator" className="hover:text-foreground">
              Free Etsy Calculator
            </Link>
            <Link href="/tools/pin-reel-studio" className="hover:text-foreground">
              Free Pin &amp; Reel Studio
            </Link>
            <Link href="/book-bingo-2027" className="hover:text-foreground">
              2027 Book Bingo
            </Link>
            <Link href="/vision-binder-2027" className="hover:text-foreground">
              2027 Vision Binder
            </Link>
            <Link href="/noor" className="hover:text-foreground">
              Ramadan 2027 Printables
            </Link>
            <Link href="/maldives-guesthouses" className="hover:text-foreground">
              Maldives Guesthouse Kit
            </Link>
            <a
              href="https://bioclock.app/games"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              Free Classroom Games &amp; Worksheets (bioclock.app)
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
