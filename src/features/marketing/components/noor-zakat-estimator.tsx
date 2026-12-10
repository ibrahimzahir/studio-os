'use client';

import { useMemo, useState } from 'react';
import { DodoCheckoutButton } from './dodo-checkout-button';

interface NoorZakatEstimatorProps {
  readonly priceUsd: number;
  readonly checkoutUrl?: string | undefined;
}

function fmtUsd(value: number): string {
  return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function NoorZakatEstimator({ priceUsd, checkoutUrl }: NoorZakatEstimatorProps) {
  const [cash, setCash] = useState(5000);
  const [goldSilver, setGoldSilver] = useState(1500);
  const [investments, setInvestments] = useState(2500);
  const [debts, setDebts] = useState(500);

  const calc = useMemo(() => {
    const netZakatable = Math.max(0, cash + goldSilver + investments - debts);
    const zakatDue = netZakatable * 0.025;
    return { netZakatable, zakatDue };
  }, [cash, goldSilver, investments, debts]);

  return (
    <section className="mt-10 rounded-2xl border border-border bg-card p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
        <div>
          <span className="inline-block rounded-full bg-emerald-900/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
            Free Interactive Tool
          </span>
          <h2 className="mt-1.5 text-lg font-bold text-foreground">
            Quick 2.5% Zakat Estimator (Ramadan 2027)
          </h2>
        </div>
        <span className="text-xs text-muted-foreground">
          Standard 2.5% calculation on net eligible wealth
        </span>
      </div>

      <div className="mt-5 grid gap-6 md:grid-cols-12">
        <div className="grid grid-cols-2 gap-4 md:col-span-7">
          <label className="block text-xs font-medium text-muted-foreground">
            Cash &amp; Bank Balances ($)
            <input
              type="number"
              min={0}
              step={100}
              value={cash}
              onChange={e => setCash(Math.max(0, Number(e.target.value) || 0))}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-semibold text-foreground"
            />
          </label>
          <label className="block text-xs font-medium text-muted-foreground">
            Gold &amp; Silver Value ($)
            <input
              type="number"
              min={0}
              step={100}
              value={goldSilver}
              onChange={e => setGoldSilver(Math.max(0, Number(e.target.value) || 0))}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-semibold text-foreground"
            />
          </label>
          <label className="block text-xs font-medium text-muted-foreground">
            Investments &amp; Business Stock ($)
            <input
              type="number"
              min={0}
              step={100}
              value={investments}
              onChange={e => setInvestments(Math.max(0, Number(e.target.value) || 0))}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-semibold text-foreground"
            />
          </label>
          <label className="block text-xs font-medium text-muted-foreground">
            Short-Term Debts Due ($)
            <input
              type="number"
              min={0}
              step={50}
              value={debts}
              onChange={e => setDebts(Math.max(0, Number(e.target.value) || 0))}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-semibold text-foreground"
            />
          </label>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-border bg-background p-4 md:col-span-5">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Net Zakatable Wealth</span>
              <span className="font-semibold text-foreground">{fmtUsd(calc.netZakatable)}</span>
            </div>
            <div className="flex items-baseline justify-between border-t border-border pt-2">
              <span className="font-semibold text-foreground">Estimated Zakat (2.5%)</span>
              <span className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                {fmtUsd(calc.zakatDue)}
              </span>
            </div>
          </div>

          <div className="mt-4">
            <DodoCheckoutButton
              slug="ramadan-2027-family-pro-bundle"
              priceUsd={priceUsd}
              label={`Get Full 19-Page Bundle + Zakat Log — $${priceUsd.toFixed(2)}`}
              fallbackCheckoutUrl={checkoutUrl}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
