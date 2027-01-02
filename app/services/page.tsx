import type { Metadata } from 'next';
import Link from 'next/link';
import { publicPageMetadata } from '@/features/marketing/seo';
import { Check } from 'lucide-react';
import { StudioLogoMark } from '@/components/shared/studio-logo';

export const metadata: Metadata = publicPageMetadata({
  path: '/services',
  title: 'Custom Excel & Google Sheets Spreadsheets | Dockly',
  description:
    'Custom spreadsheets and calculators for small businesses at fixed prices: single tools from $350, full client kits from $750, online storefronts from $1,250.',
  image: { path: '/pins/feed/bk-auto-01-bookkeeping-spreadsheet.png', width: 1000, height: 1500, alt: 'Dockly custom spreadsheets and calculators' },
});

const TIERS = [
  {
    name: 'Tier 1 · Single-Workflow Sheet or Calculator',
    price: '$350',
    timeline: 'Delivered in 3–5 days',
    summary:
      'Turn one messy manual spreadsheet, quoting formula, or P&L tracker into a clean, zero-macro Excel & Google Sheets tool.',
    bullets: [
      'Custom margin, tax, fee, or job-costing formulas',
      'Clean input validation & zero-macro compatibility',
      '1-page quick-start guide for your team',
    ],
    ctaSubject: 'Tier 1 ($350) Custom Sheet Inquiry',
    highlighted: false,
  },
  {
    name: 'Tier 2 · Core Operations & Client Kit',
    price: '$750',
    timeline: 'Delivered in 5–7 days',
    summary:
      'Complete quoting + client-facing toolkit for service businesses, local hospitality/guesthouses, and solo operators.',
    bullets: [
      'Multi-tab Excel & Google Sheets calculator + tracker',
      'Branded US Letter & A4 PDF service menu, welcome book, or invoice',
      'Optional interactive web calculator embed for your site',
    ],
    ctaSubject: 'Tier 2 ($750) Operations Hub Inquiry',
    highlighted: true,
  },
  {
    name: 'Tier 3 · Automated Digital Storefront',
    price: '$1,250',
    timeline: 'Delivered in 7–10 days',
    summary:
      'Launch your own fast Next.js product catalog, interactive lead-magnet tool, checkout webhooks, and SEO/Pinterest RSS pipeline.',
    bullets: [
      'Custom storefront + Dodo/Stripe digital fulfillment',
      'Interactive free calculator funnel + sitemap.xml',
      'Automated Pinterest RSS feed setup & deploy handover',
    ],
    ctaSubject: 'Tier 3 ($1,250) Storefront Automation Inquiry',
    highlighted: false,
  },
] as const;

export default function ServicesPage() {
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
              Templates
            </Link>
            <Link href="/tools/maldives-calculator" className="hover:text-foreground">
              Maldives Calculator
            </Link>
            <Link href="/tools/etsy-fee-calculator" className="hover:text-foreground">
              Etsy Calculator
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            Fixed-Price Productized Services · No Hourly Surprises
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Custom Spreadsheets, Interactive Calculators &amp; Storefront Setups
          </h1>
          <p className="mt-3 text-base text-muted-foreground">
            Seen our live templates and calculators? We build custom, zero-macro tools and automated digital systems tailored to your business workflow.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {TIERS.map(tier => (
            <div
              key={tier.name}
              className={`flex flex-col justify-between rounded-2xl border p-6 shadow-xs ${
                tier.highlighted
                  ? 'border-primary bg-primary/5'
                  : 'border-border bg-card'
              }`}
            >
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {tier.timeline}
                </div>
                <h2 className="mt-2 text-lg font-bold text-foreground">{tier.name}</h2>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold text-foreground">{tier.price}</span>
                  <span className="text-xs text-muted-foreground">flat fee</span>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{tier.summary}</p>
                <ul className="mt-5 space-y-2.5">
                  {tier.bullets.map(bullet => (
                    <li key={bullet} className="flex items-start gap-2 text-xs text-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={`mailto:gosoftwarelicenses@gmail.com?subject=${encodeURIComponent(tier.ctaSubject)}`}
                className={`mt-6 inline-flex w-full items-center justify-center rounded-lg px-4 py-2.5 text-xs font-semibold transition ${
                  tier.highlighted
                    ? 'bg-primary text-primary-foreground hover:opacity-90'
                    : 'border border-primary/35 bg-primary/5 text-primary hover:bg-primary hover:text-primary-foreground'
                }`}
              >
                Book This Setup &rarr;
              </a>
            </div>
          ))}
        </div>

        {/* Free Audit Offer */}
        <section className="mt-12 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="space-y-1.5">
              <h2 className="text-lg font-bold text-foreground">
                Free 3-Minute Spreadsheet or Workflow Audit
              </h2>
              <p className="max-w-2xl text-sm text-muted-foreground">
                Not sure which tier fits? Email a description (or screenshot) of your messiest spreadsheet or manual process, and we&apos;ll send back a clear fix plan and fixed-price quote.
              </p>
            </div>
            <a
              href="mailto:gosoftwarelicenses@gmail.com?subject=Free%20Workflow%20Audit%20Request"
              className="inline-flex shrink-0 items-center justify-center rounded-lg border border-border bg-secondary px-5 py-2.5 text-sm font-semibold text-secondary-foreground hover:opacity-90"
            >
              Request Free Audit
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
