import type { Metadata } from 'next';
import Link from 'next/link';
import { publicPageMetadata } from '@/features/marketing/seo';
import { CheckCircle2, Compass, Download, Sparkles } from 'lucide-react';
import { StudioLogoMark } from '@/components/shared/studio-logo';
import { DodoCheckoutButton } from '@/features/marketing/components/dodo-checkout-button';
import { getPublicProductBySlug, getPublicSiteOrigin } from '@/features/marketing/public-products';
import { getAllAccessPassConfig } from '@/server/payments/dodo';

const VISION_BINDER_CHECKOUT_URL =
  process.env.DODO_VISION_BINDER_CHECKOUT_URL?.trim() ||
  'https://checkout.dodopayments.com/buy/pdt_0NvQ4DElRZTp3HMVja8rI?quantity=1';

export const metadata: Metadata = publicPageMetadata({
  path: '/vision-binder-2027',
  title: 'Free 2027 Vision Board & Habit Printable (PDF) | Dockly',
  description:
    'Download a free 2-page 2027 vision board and habit checklist as a PDF. A 32-page goal binder with monthly logs is available if you want more.',
  image: { path: '/vision-binder-2027/previews/pin-01-vision-binder-8-areas.jpg', width: 1000, height: 1500, alt: 'Free printable 2027 vision board with eight life areas' },
});

const PREVIEWS = [
  {
    file: 'pin-01-vision-binder-8-areas.jpg',
    title: '8 Life Areas Goal Map',
    caption: 'Health, Finances, Career, Faith, Family, Growth & Projects (Freebie)',
  },
  {
    file: 'pin-02-vision-binder-40-habits.jpg',
    title: '40 Intentional Habits Checklist',
    caption: 'Realistic daily & weekly habits for 2027 (Freebie Page 2)',
  },
  {
    file: 'pin-03-vision-binder-full-kit.jpg',
    title: '32-Page Vision & Life Binder',
    caption: '8 deep-dive worksheets + 12 monthly focus logs + quarterly reviews',
  },
  {
    file: 'pin-04-life-binder-reset-checklist.jpg',
    title: 'Home, Digital & Budget Resets',
    caption: 'Declutter checklists + 16 printable/GoodNotes PNG stickers',
  },
] as const;

export default function VisionBinder2027Page() {
  const allAccess = getAllAccessPassConfig();
  const priceUsd = getPublicProductBySlug('2027-vision-life-binder')?.priceUsd ?? 4.99;
  const checkoutFallback = VISION_BINDER_CHECKOUT_URL ?? allAccess.checkoutUrl;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/80 bg-card/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/products" className="flex items-center gap-2.5 text-sm font-semibold tracking-tight">
            <StudioLogoMark className="size-6 text-primary" />
            <span>Dockly</span>
          </Link>
          <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground">
            <Link href="/book-bingo-2027" className="hover:text-foreground">
              2027 Book Bingo
            </Link>
            <Link href="/tools/pin-reel-studio" className="hover:text-foreground">
              Pin &amp; Reel Studio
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

      <main className="mx-auto max-w-6xl px-6 py-12">
        <section className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <Sparkles className="size-3.5" />
              <span>2027 Goal &amp; Life Binder · Printable &amp; GoodNotes PDF</span>
            </span>

            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              2027 Vision &amp; Life Goal Binder
            </h1>

            <p className="text-base leading-relaxed text-muted-foreground">
              Build a calmer, more intentional 2027 across <strong>8 core life areas</strong> — Health, Honest Finances, Career &amp; Skills, Faith &amp; Character, Family &amp; Home, Personal Growth, Travel, and Creative Projects. Printable US Letter &amp; GoodNotes iPad ready.
            </p>

            <ul className="grid gap-2.5 text-sm text-foreground sm:grid-cols-2">
              {[
                '32-page Printable + GoodNotes PDF',
                '8 deep-dive Life Area goal sheets',
                'Home, Digital & Financial reset lists',
                '12 Monthly Focus + 16 PNG stickers',
              ].map(item => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <div className="sm:w-72">
                <DodoCheckoutButton
                  slug="2027-vision-life-binder"
                  priceUsd={priceUsd}
                  label={`Get Full 32-Page Binder — $${priceUsd.toFixed(2)}`}
                  fallbackCheckoutUrl={checkoutFallback}
                />
              </div>
              <a
                href="/vision-binder-2027/freebie"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground hover:bg-muted/50"
              >
                <Download className="size-4 text-primary" />
                <span>Download Free 2-Page Goal Map PDF</span>
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Compass className="size-4" />
              <span>Inside the ${priceUsd.toFixed(2)} Life Binder</span>
            </div>
            <div className="mt-4 space-y-3 text-sm text-muted-foreground">
              <p><strong className="text-foreground">8 Life Area Worksheets:</strong> Clear goals, daily non-negotiables, and measurable 2027 milestones.</p>
              <p><strong className="text-foreground">40 Intentional Habits:</strong> Practical health, finance, home, and faith/mindfulness checkboxes.</p>
              <p><strong className="text-foreground">Home, Digital &amp; Budget Resets:</strong> Step-by-step declutter and money reset sheets.</p>
              <p><strong className="text-foreground">12 Monthly + 4 Quarterly Reviews:</strong> Stay consistent all year long + 16 PNG stickers.</p>
            </div>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-xl font-bold tracking-tight text-foreground">
            Preview Pages
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Clean, ethical, clutter-free layouts for ring binders, home printing, or GoodNotes on iPad.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PREVIEWS.map(item => (
              <div key={item.file} className="overflow-hidden rounded-xl border border-border bg-card">
                <img
                  src={`/vision-binder-2027/previews/${item.file}`}
                  alt={item.title}
                  width={1000}
                  height={1500}
                  className="h-auto w-full object-cover"
                />
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">{item.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
