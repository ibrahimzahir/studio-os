'use client';

import { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';

interface DodoCheckoutButtonProps {
  readonly slug: string;
  readonly priceUsd: number;
  readonly fallbackCheckoutUrl?: string | undefined;
}

export function DodoCheckoutButton({
  slug,
  priceUsd,
  fallbackCheckoutUrl,
}: DodoCheckoutButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCheckout() {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug }),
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

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={handleCheckout}
        disabled={loading}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-xs transition-opacity hover:opacity-95 disabled:opacity-60"
      >
        {loading ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
        <span>{loading ? 'Opening Dodo Checkout…' : `Buy & Instant Download — $${priceUsd.toFixed(2)}`}</span>
      </button>
      {error ? <p className="text-center text-xs text-destructive">{error}</p> : null}
    </div>
  );
}
