'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { DodoCheckoutButton } from './dodo-checkout-button';

interface MaldivesCalculatorWidgetProps {
  readonly priceUsd: number;
  readonly checkoutUrl?: string | undefined;
  readonly allAccessPriceUsd: number;
  readonly allAccessEnabled: boolean;
  readonly allAccessCheckoutUrl?: string | undefined;
}

const LOCAL_ISLANDS = [
  {
    name: 'Maafushi (South Malé)',
    details: '35 min speedboat (~$25–35). Best for budget tours, excursions & floating bar access.',
  },
  {
    name: 'Ukulhas (Alif Alif)',
    details: '1h 20m speedboat (~$50–60). Clean eco-island with easy shore snorkeling house reef.',
  },
  {
    name: 'Dhigurah (South Ari)',
    details: '20m domestic flight + boat. Famous for year-round whale sharks & long sandbank.',
  },
  {
    name: 'Thulusdhoo (North Malé)',
    details: '30–35 min speedboat (~$30–40). Great surf breaks (Cokes/Chickens) & Bikini Beach.',
  },
  {
    name: 'Thoddoo (Alif Alif)',
    details: '1h 10m speedboat (~$45–55). Fruit farms, bicycles & wide Bikini Beach.',
  },
  {
    name: 'Fulidhoo (Vaavu)',
    details: '1h 15m speedboat (~$50–60). Nurse sharks & peaceful small-island community.',
  },
] as const;

const VISITOR_RULES = [
  {
    title: 'IMUGA Is 100% Free',
    details: 'Submit within 96h before arrival at imuga.immigration.gov.mv. Never pay third-party sites.',
  },
  {
    title: 'No Public Ferries on Fridays',
    details: 'Weekend is Fri–Sat. Book shared speedboats through your guesthouse on Fridays.',
  },
  {
    title: 'Crisp Post-2013 USD Bills',
    details: 'Torn, stamped, or older USD notes are often rejected. Keep $1/$5/$20 notes for tips.',
  },
  {
    title: 'Bikini Beach vs. Town Streets',
    details: 'Swimwear is for designated Bikini Beaches only; cover shoulders & knees in village streets.',
  },
] as const;

function fmtUsd(value: number): string {
  return `$${Math.round(value).toLocaleString('en-US')}`;
}

export function MaldivesCalculatorWidget({
  priceUsd,
  checkoutUrl,
  allAccessPriceUsd,
  allAccessEnabled,
  allAccessCheckoutUrl,
}: MaldivesCalculatorWidgetProps) {
  const [adults, setAdults] = useState(2);
  const [nights, setNights] = useState(7);
  const [rate, setRate] = useState(240);
  const [greenRate, setGreenRate] = useState(9);
  const [transferPerPerson, setTransferPerPerson] = useState(180);
  const [foodPerDay, setFoodPerDay] = useState(55);
  const [excursionsPerPerson, setExcursionsPerPerson] = useState(180);
  const [activeTab, setActiveTab] = useState<'islands' | 'rules'>('islands');

  function applyPreset(preset: 'local' | 'split' | 'resort') {
    if (preset === 'local') {
      setRate(110);
      setGreenRate(6);
      setTransferPerPerson(80);
      setFoodPerDay(35);
      setExcursionsPerPerson(150);
    } else if (preset === 'split') {
      setRate(240);
      setGreenRate(9);
      setTransferPerPerson(180);
      setFoodPerDay(55);
      setExcursionsPerPerson(180);
    } else {
      setRate(650);
      setGreenRate(12);
      setTransferPerPerson(550);
      setFoodPerDay(140);
      setExcursionsPerPerson(350);
    }
  }

  const calc = useMemo(() => {
    const safeAdults = Math.max(1, adults);
    const safeNights = Math.max(1, nights);
    const base = safeNights * rate;
    const tax = base * (1.1 * 1.17 - 1);
    const green = safeAdults * safeNights * greenRate;
    const transfers = safeAdults * transferPerPerson;
    const extras = safeAdults * safeNights * foodPerDay + safeAdults * excursionsPerPerson + 60;
    const total = base + tax + green + transfers + extras;
    const resortBench =
      safeNights * 650 * 1.287 +
      safeAdults * safeNights * 12 +
      safeAdults * 550 +
      safeAdults * safeNights * 140 +
      safeAdults * 350 +
      60;
    return {
      base,
      tax,
      green,
      transfers,
      extras,
      total,
      perPerson: total / safeAdults,
      mvr: Math.round(total * 15.42),
      savingsVsResort: resortBench - total,
    };
  }, [adults, nights, rate, greenRate, transferPerPerson, foodPerDay, excursionsPerPerson]);

  return (
    <div className="space-y-6">
      {/* Presets Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => applyPreset('local')}
            className="rounded-lg border border-border bg-secondary px-3 py-1.5 text-xs font-semibold text-secondary-foreground transition hover:opacity-90"
          >
            1. Local Island Only ($110/nt)
          </button>
          <button
            type="button"
            onClick={() => applyPreset('split')}
            className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
          >
            2. Smart Split-Stay (Recommended)
          </button>
          <button
            type="button"
            onClick={() => applyPreset('resort')}
            className="rounded-lg border border-border bg-secondary px-3 py-1.5 text-xs font-semibold text-secondary-foreground transition hover:opacity-90"
          >
            3. Full Resort + Seaplane ($650/nt)
          </button>
        </div>
        <span className="text-xs font-medium text-muted-foreground">
          Official Bank Rate: 1 USD = 15.42 MVR
        </span>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-2xl border border-border bg-card p-6 lg:col-span-7">
          <h2 className="text-lg font-semibold text-foreground">Trip Inputs</h2>

          <div className="grid grid-cols-2 gap-4">
            <label className="block text-xs font-medium text-muted-foreground">
              Travelers (Adults)
              <input
                type="number"
                min={1}
                max={8}
                value={adults}
                onChange={e => setAdults(Math.max(1, Number(e.target.value) || 1))}
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-semibold text-foreground"
              />
            </label>
            <label className="block text-xs font-medium text-muted-foreground">
              Total Nights
              <input
                type="number"
                min={1}
                max={30}
                value={nights}
                onChange={e => setNights(Math.max(1, Number(e.target.value) || 1))}
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-semibold text-foreground"
              />
            </label>
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span className="font-medium text-muted-foreground">
                Avg. Base Room Rate / Night (before tax)
              </span>
              <span className="font-bold text-foreground">{fmtUsd(rate)}</span>
            </div>
            <input
              type="range"
              min={60}
              max={1200}
              step={10}
              value={rate}
              onChange={e => setRate(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block text-xs font-medium text-muted-foreground">
              Stay Type (Green Tax)
              <select
                value={greenRate}
                onChange={e => setGreenRate(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
              >
                <option value={6}>Local Guesthouse ($6/nt)</option>
                <option value={9}>Split-Stay Avg ($9/nt)</option>
                <option value={12}>Resort Island ($12/nt)</option>
              </select>
            </label>
            <label className="block text-xs font-medium text-muted-foreground">
              Round-Trip Transfer / Person
              <select
                value={transferPerPerson}
                onChange={e => setTransferPerPerson(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
              >
                <option value={10}>Public Ferry ($10 RT)</option>
                <option value={80}>Shared Speedboat ($80 RT)</option>
                <option value={180}>Speedboat + Resort Boat ($180 RT)</option>
                <option value={550}>Seaplane ($550 RT)</option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <label className="block text-xs font-medium text-muted-foreground">
              Food &amp; Drinks / Person / Day ($)
              <input
                type="number"
                min={15}
                max={400}
                value={foodPerDay}
                onChange={e => setFoodPerDay(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-semibold text-foreground"
              />
            </label>
            <label className="block text-xs font-medium text-muted-foreground">
              Excursions / Person Total ($)
              <input
                type="number"
                min={0}
                max={2000}
                value={excursionsPerPerson}
                onChange={e => setExcursionsPerPerson(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-semibold text-foreground"
              />
            </label>
          </div>
        </div>

        <div className="flex flex-col justify-between space-y-5 rounded-2xl border border-border bg-card p-6 lg:col-span-5">
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">True Out-The-Door Cost</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Base Room Subtotal</span>
                <span className="font-medium text-foreground">{fmtUsd(calc.base)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Service (10%) + TGST (17%)</span>
                <span className="font-medium text-amber-600 dark:text-amber-400">+{fmtUsd(calc.tax)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Green Tax</span>
                <span className="font-medium text-foreground">+{fmtUsd(calc.green)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Airport Transfers</span>
                <span className="font-medium text-foreground">{fmtUsd(calc.transfers)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Food, Tours &amp; SIM ($60)</span>
                <span className="font-medium text-foreground">{fmtUsd(calc.extras)}</span>
              </div>
            </div>

            <div className="border-t border-border pt-3">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold text-foreground">Grand Total (USD)</span>
                <span className="text-3xl font-bold text-primary">{fmtUsd(calc.total)}</span>
              </div>
              <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                <span>{fmtUsd(calc.perPerson)} / person</span>
                <span>&approx; {calc.mvr.toLocaleString('en-US')} MVR</span>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-muted/50 p-3 text-xs text-muted-foreground">
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                Savings Insight:{' '}
              </span>
              {calc.savingsVsResort > 200
                ? `This plan saves ~${fmtUsd(calc.savingsVsResort)} compared to a ${nights}-night full resort + seaplane trip.`
                : 'Switching 5 nights to a local island (Smart Split-Stay) typically cuts total cost by $1,500–$3,000+.'}
            </div>
          </div>

          <div className="space-y-2.5 rounded-xl border border-primary/20 bg-primary/5 p-4">
            <div className="text-xs font-semibold text-foreground">
              Download the Offline Excel Planner + 4-Page Visitor PDF
            </div>
            <p className="text-xs text-muted-foreground">
              Includes 7-island MLE transfer costs, IMUGA checklist, Friday ferry rules &amp; packing list.
            </p>
            <DodoCheckoutButton
              slug="maldives-tourist-trip-os"
              priceUsd={priceUsd}
              label={`Get Maldives Tourist Trip OS — $${priceUsd}`}
              fallbackCheckoutUrl={checkoutUrl}
            />
            {allAccessEnabled && (
              <DodoCheckoutButton
                slug="maldives-tourist-trip-os"
                plan="all_access"
                priceUsd={allAccessPriceUsd}
                variant="outline"
                label={`Or Unlock All Kits — $${allAccessPriceUsd}/mo`}
                fallbackCheckoutUrl={allAccessCheckoutUrl}
              />
            )}
            <div className="text-center">
              <Link
                href="/products/maldives-tourist-trip-os"
                className="text-xs font-medium text-primary hover:underline"
              >
                Inspect full kit contents &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Tabs */}
      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="mb-4 flex gap-2 border-b border-border pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('islands')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              activeTab === 'islands'
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-secondary-foreground'
            }`}
          >
            Top Local Islands from MLE
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('rules')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              activeTab === 'rules'
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-secondary-foreground'
            }`}
          >
            Visitor Survival Rules (Avoid Fines &amp; Scams)
          </button>
        </div>

        {activeTab === 'islands' ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LOCAL_ISLANDS.map(island => (
              <div key={island.name} className="rounded-xl border border-border bg-background p-3.5 text-xs">
                <div className="font-bold text-foreground">{island.name}</div>
                <div className="mt-1 text-muted-foreground">{island.details}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {VISITOR_RULES.map(rule => (
              <div key={rule.title} className="rounded-xl border border-border bg-background p-3.5 text-xs">
                <div className="font-bold text-foreground">{rule.title}</div>
                <div className="mt-1 text-muted-foreground">{rule.details}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
