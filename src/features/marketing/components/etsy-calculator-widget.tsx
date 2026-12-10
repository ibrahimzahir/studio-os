'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { DodoCheckoutButton } from './dodo-checkout-button';

interface EtsyCalculatorWidgetProps {
  readonly priceUsd: number;
  readonly checkoutUrl?: string | undefined;
  readonly allAccessPriceUsd: number;
  readonly allAccessEnabled: boolean;
  readonly allAccessCheckoutUrl?: string | undefined;
}

function fmtMoney(n: number): string {
  return `$${n.toFixed(2)}`;
}

export function EtsyCalculatorWidget({
  priceUsd,
  checkoutUrl,
  allAccessPriceUsd,
  allAccessEnabled,
  allAccessCheckoutUrl,
}: EtsyCalculatorWidgetProps) {
  const [salePrice, setSalePrice] = useState(28);
  const [shippingCharged, setShippingCharged] = useState(5);
  const [cogs, setCogs] = useState(8);
  const [shippingLabelCost, setShippingLabelCost] = useState(4.5);
  const [offsiteAds, setOffsiteAds] = useState(false);

  const calc = useMemo(() => {
    const gross = salePrice + shippingCharged;
    const listingFee = 0.2;
    const txnFee = gross * 0.065;
    const paymentFee = gross * 0.03 + 0.25;
    const offsiteFee = offsiteAds ? gross * 0.15 : 0;
    const totalFees = listingFee + txnFee + paymentFee + offsiteFee;
    const netProfit = gross - cogs - shippingLabelCost - totalFees;
    const marginPct = gross > 0 ? (netProfit / gross) * 100 : 0;
    return {
      gross,
      listingFee,
      txnFee,
      paymentFee,
      offsiteFee,
      totalFees,
      netProfit,
      marginPct,
    };
  }, [salePrice, shippingCharged, cogs, shippingLabelCost, offsiteAds]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="space-y-4 rounded-2xl border border-border bg-card p-6 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-foreground">Product &amp; Fee Inputs</h2>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setSalePrice(14);
                setShippingCharged(0);
                setCogs(0);
                setShippingLabelCost(0);
              }}
              className="rounded-lg border border-border bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground"
            >
              Digital Download Preset
            </button>
            <button
              type="button"
              onClick={() => {
                setSalePrice(28);
                setShippingCharged(5);
                setCogs(8);
                setShippingLabelCost(4.5);
              }}
              className="rounded-lg border border-border bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground"
            >
              Handmade Shipped Preset
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <label className="block text-xs font-medium text-muted-foreground">
            Item Sale Price ($)
            <input
              type="number"
              min={0}
              step={0.5}
              value={salePrice}
              onChange={e => setSalePrice(Math.max(0, Number(e.target.value) || 0))}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-semibold text-foreground"
            />
          </label>
          <label className="block text-xs font-medium text-muted-foreground">
            Shipping Charged to Buyer ($)
            <input
              type="number"
              min={0}
              step={0.5}
              value={shippingCharged}
              onChange={e => setShippingCharged(Math.max(0, Number(e.target.value) || 0))}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-semibold text-foreground"
            />
          </label>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <label className="block text-xs font-medium text-muted-foreground">
            Material / COGS Cost ($)
            <input
              type="number"
              min={0}
              step={0.5}
              value={cogs}
              onChange={e => setCogs(Math.max(0, Number(e.target.value) || 0))}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-semibold text-foreground"
            />
          </label>
          <label className="block text-xs font-medium text-muted-foreground">
            Actual Shipping Label Cost ($)
            <input
              type="number"
              min={0}
              step={0.5}
              value={shippingLabelCost}
              onChange={e => setShippingLabelCost(Math.max(0, Number(e.target.value) || 0))}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-semibold text-foreground"
            />
          </label>
        </div>

        <label className="flex items-center gap-2.5 rounded-xl border border-border bg-background p-3 text-xs font-medium text-foreground">
          <input
            type="checkbox"
            checked={offsiteAds}
            onChange={e => setOffsiteAds(e.target.checked)}
            className="size-4 accent-primary"
          />
          <span>Include 15% Etsy Offsite Ads fee</span>
        </label>
      </div>

      <div className="flex flex-col justify-between space-y-5 rounded-2xl border border-border bg-card p-6 lg:col-span-5">
        <div className="space-y-2.5 text-sm">
          <h2 className="text-lg font-semibold text-foreground">Per-Order Profit Breakdown</h2>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Gross Revenue</span>
            <span className="font-medium text-foreground">{fmtMoney(calc.gross)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Listing Fee ($0.20)</span>
            <span className="text-foreground">-{fmtMoney(calc.listingFee)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Transaction Fee (6.5%)</span>
            <span className="text-foreground">-{fmtMoney(calc.txnFee)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Payment Processing (3% + $0.25)</span>
            <span className="text-foreground">-{fmtMoney(calc.paymentFee)}</span>
          </div>
          {offsiteAds && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Offsite Ads (15%)</span>
              <span className="text-foreground">-{fmtMoney(calc.offsiteFee)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-muted-foreground">COGS + Shipping Label</span>
            <span className="text-foreground">-{fmtMoney(cogs + shippingLabelCost)}</span>
          </div>

          <div className="border-t border-border pt-3">
            <div className="flex items-baseline justify-between">
              <span className="font-semibold text-foreground">Net Profit</span>
              <span
                className={`text-3xl font-bold ${
                  calc.netProfit >= 0 ? 'text-primary' : 'text-destructive'
                }`}
              >
                {fmtMoney(calc.netProfit)}
              </span>
            </div>
            <div className="mt-1 flex justify-between text-xs text-muted-foreground">
              <span>Net Margin: {calc.marginPct.toFixed(1)}%</span>
              <span>Total Etsy Fees: {fmtMoney(calc.totalFees)}</span>
            </div>
          </div>
        </div>

        <div className="space-y-2.5 rounded-xl border border-primary/20 bg-primary/5 p-4">
          <div className="text-xs font-semibold text-foreground">
            Track All Your SKUs in Excel &amp; Google Sheets
          </div>
          <p className="text-xs text-muted-foreground">
            Get the multi-SKU profit tracker + PDF pricing strategy guide.
          </p>
          <DodoCheckoutButton
            slug="etsy-seller-profit-tracker"
            priceUsd={priceUsd}
            label={`Get Etsy Profit Tracker — $${priceUsd}`}
            fallbackCheckoutUrl={checkoutUrl}
          />
          {allAccessEnabled && (
            <DodoCheckoutButton
              slug="etsy-seller-profit-tracker"
              plan="all_access"
              priceUsd={allAccessPriceUsd}
              variant="outline"
              label={`Or Unlock All Kits — $${allAccessPriceUsd}/mo`}
              fallbackCheckoutUrl={allAccessCheckoutUrl}
            />
          )}
          <div className="text-center">
            <Link
              href="/products/etsy-seller-profit-tracker"
              className="text-xs font-medium text-primary hover:underline"
            >
              Inspect full kit contents &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
