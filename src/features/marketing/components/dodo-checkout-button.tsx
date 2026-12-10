'use client';

import { useState, useSyncExternalStore } from 'react';
import { Download, Loader2 } from 'lucide-react';

interface DodoCheckoutButtonProps {
  readonly slug: string;
  readonly priceUsd: number;
  readonly plan?: 'single' | 'all_access' | undefined;
  readonly label?: string | undefined;
  readonly variant?: 'primary' | 'outline' | undefined;
  readonly fallbackCheckoutUrl?: string | undefined;
}

const subscribeNoop = () => () => {};

export function DodoCheckoutButton({
  slug,
  priceUsd,
  plan = 'single',
  label,
  variant = 'primary',
  fallbackCheckoutUrl,
}: DodoCheckoutButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const checkoutSuccess = useSyncExternalStore(
    subscribeNoop,
    () => new URLSearchParams(window.location.search).get('checkout') === 'success',
    () => false,
  );

  async function handleCheckout() {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, plan }),
      });
      const data = (await response.json()) as { checkoutUrl?: string; error?: string };
      if (response.ok && data.checkoutUrl) {
        window.location.assign(data.checkoutUrl);
        return;
      }
      if (fallbackCheckoutUrl) {
        window.location.assign(fallbackCheckoutUrl);
        return;
      }
      setError(data.error || 'Checkout is unavailable right now.');
    } catch {
      if (fallbackCheckoutUrl) {
        window.location.assign(fallbackCheckoutUrl);
        return;
      }
      setError('Unable to reach checkout right now. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  const buttonClasses =
    variant === 'outline'
      ? 'inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-primary/40 bg-background px-4 py-2.5 text-sm font-semibold text-primary shadow-xs transition-colors hover:bg-primary/5 disabled:opacity-60'
      : 'inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-xs transition-opacity hover:opacity-95 disabled:opacity-60';

  const defaultLabel =
    plan === 'all_access'
      ? `Unlock All-Access Pass — $${priceUsd.toFixed(0)}/mo`
      : `Buy & Instant Download — $${priceUsd.toFixed(2)}`;

  return (
    <div className="space-y-2">
      {checkoutSuccess && plan === 'single' ? (
        <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
          Payment received — check your Dodo receipt or email for your instant download link.
        </div>
      ) : null}
      <button
        type="button"
        onClick={handleCheckout}
        disabled={loading}
        className={buttonClasses}
      >
        {loading ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
        <span>{loading ? 'Opening Dodo Checkout…' : (label ?? defaultLabel)}</span>
      </button>
      {error ? <p className="text-center text-xs text-destructive">{error}</p> : null}
    </div>
  );
}
