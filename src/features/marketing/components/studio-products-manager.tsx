'use client';

import { useState } from 'react';
import { CheckCircle2Icon, ExternalLinkIcon, RefreshCwIcon, SaveIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { PageHeader } from '@/components/shared/page-header';
import type { PublicProduct } from '@/features/marketing/public-products';

export interface StudioProductRow extends PublicProduct {
  readonly published: boolean;
  readonly source: 'database' | 'catalog';
}

export interface StudioOrderRow {
  readonly id: string;
  readonly dodoPaymentId: string;
  readonly productSlug: string | null;
  readonly dodoProductId: string | null;
  readonly customerEmail: string | null;
  readonly customerName: string | null;
  readonly currency: string;
  readonly totalCents: number;
  readonly status: string;
  readonly createdAt: string;
}

interface StudioProductsManagerProps {
  readonly initialProducts: readonly StudioProductRow[];
  readonly initialOrders: readonly StudioOrderRow[];
  readonly dodoStatus: {
    readonly apiConfigured: boolean;
    readonly webhookConfigured: boolean;
    readonly environment: string;
  };
  readonly canWrite: boolean;
}

export function StudioProductsManager({
  initialProducts,
  initialOrders,
  dodoStatus,
  canWrite,
}: StudioProductsManagerProps) {
  const [products, setProducts] = useState<readonly StudioProductRow[]>(initialProducts);
  const [orders] = useState<readonly StudioOrderRow[]>(initialOrders);
  const [saving, setSaving] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [slug, setSlug] = useState('');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [description, setDescription] = useState('');
  const [priceUsd, setPriceUsd] = useState('9.99');
  const [category, setCategory] = useState('Business Templates & Calculators');
  const [fileCountLabel, setFileCountLabel] = useState('Digital download · Excel/Sheets + US Letter & A4 PDFs');
  const [dodoProductId, setDodoProductId] = useState('');
  const [checkoutUrl, setCheckoutUrl] = useState('');
  const [published, setPublished] = useState(true);

  function loadIntoForm(product: StudioProductRow) {
    setSlug(product.slug);
    setTitle(product.title);
    setSubtitle(product.subtitle);
    setDescription(product.description);
    setPriceUsd(product.priceUsd.toFixed(2));
    setCategory(product.category);
    setFileCountLabel(product.fileCountLabel);
    setDodoProductId(product.dodoProductId ?? '');
    setCheckoutUrl(product.checkoutUrl ?? '');
    setPublished(product.published);
    setFeedback(`Loaded "${product.slug}" into editor.`);
    setError(null);
  }

  async function handleSave(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setFeedback(null);
    try {
      const res = await fetch('/api/studio/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug,
          title,
          subtitle,
          description,
          priceUsd: Number(priceUsd),
          category,
          fileCountLabel,
          dodoProductId,
          checkoutUrl,
          published,
        }),
      });
      const data = (await res.json()) as StudioProductRow & { error?: string };
      if (!res.ok) {
        setError(data.error || 'Could not save product.');
        return;
      }
      setProducts(prev => {
        const next = prev.filter(p => p.slug !== data.slug);
        return [data, ...next];
      });
      setFeedback(`Saved "${data.slug}" ($${data.priceUsd.toFixed(2)}) — live on /products/${data.slug}.`);
    } catch {
      setError('Network error while saving product.');
    } finally {
      setSaving(false);
    }
  }

  async function handleSyncFromDodo() {
    setSyncing(true);
    setError(null);
    setFeedback(null);
    try {
      const res = await fetch('/api/studio/products/dodo');
      const data = (await res.json()) as {
        items?: Array<{ productId: string; name: string; description: string; priceCents: number }>;
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || 'Could not fetch products from Dodo.');
        return;
      }
      const count = data.items?.length ?? 0;
      const first = data.items?.[0];
      if (first) {
        setDodoProductId(first.productId);
        if (!title) setTitle(first.name);
        if (!description && first.description) setDescription(first.description);
        if (!checkoutUrl) {
          setCheckoutUrl(`https://checkout.dodopayments.com/buy/${first.productId}?quantity=1`);
        }
        setPriceUsd((first.priceCents / 100).toFixed(2));
      }
      setFeedback(`Fetched ${count} product(s) from Dodo (${dodoStatus.environment}).`);
    } catch {
      setError('Unable to reach Dodo API.');
    } finally {
      setSyncing(false);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Products & Dodo Payments"
        description="Manage live Dockly products, prices, Dodo product IDs, and checkout links without pushing code."
      />

      {/* Dodo Status */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Dodo API Mode</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <Badge variant={dodoStatus.apiConfigured ? 'default' : 'secondary'}>
              {dodoStatus.apiConfigured ? `API Connected (${dodoStatus.environment})` : 'Payment Link Mode'}
            </Badge>
            {dodoStatus.apiConfigured && canWrite ? (
              <Button size="sm" variant="outline" onClick={handleSyncFromDodo} disabled={syncing}>
                <RefreshCwIcon className={`mr-1.5 size-3.5 ${syncing ? 'animate-spin' : ''}`} />
                Sync Dodo
              </Button>
            ) : null}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Webhook Verification</CardTitle>
          </CardHeader>
          <CardContent>
            <Badge variant={dodoStatus.webhookConfigured ? 'default' : 'secondary'}>
              {dodoStatus.webhookConfigured ? 'HMAC-SHA256 Active' : 'Set DODO_PAYMENTS_WEBHOOK_SECRET'}
            </Badge>
            <p className="mt-2 text-xs text-muted-foreground">Endpoint: /api/webhooks/dodo</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Catalog & Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{products.length} products</p>
            <p className="text-xs text-muted-foreground">{orders.length} recorded webhook orders</p>
          </CardContent>
        </Card>
      </div>

      {/* Add / Edit Product Form */}
      <Card>
        <CardHeader>
          <CardTitle>Add or Update Product</CardTitle>
          <CardDescription>
            Click any existing product below to load it, or enter a new slug to publish a new product page immediately.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-1.5">
                <Label htmlFor="slug">URL Slug</Label>
                <Input
                  id="slug"
                  placeholder="small-business-bookkeeping"
                  value={slug}
                  onChange={e => setSlug(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="priceUsd">Price (USD)</Label>
                <Input
                  id="priceUsd"
                  type="number"
                  step="0.01"
                  min="0.50"
                  value={priceUsd}
                  onChange={e => setPriceUsd(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="dodoProductId">Dodo Product ID (optional)</Label>
                <Input
                  id="dodoProductId"
                  placeholder="pdt_0NteSShLLbbgCxkc7VsUN"
                  value={dodoProductId}
                  onChange={e => setDodoProductId(e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="title">Product Title</Label>
                <Input id="title" value={title} onChange={e => setTitle(e.target.value)} required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="checkoutUrl">Dodo Payment Link (https://...)</Label>
                <Input
                  id="checkoutUrl"
                  placeholder="https://checkout.dodopayments.com/buy/pdt_...?quantity=1"
                  value={checkoutUrl}
                  onChange={e => setCheckoutUrl(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="subtitle">Subtitle</Label>
              <Input id="subtitle" value={subtitle} onChange={e => setSubtitle(e.target.value)} required />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                rows={3}
                value={description}
                onChange={e => setDescription(e.target.value)}
                required
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="category">Category</Label>
                <Input id="category" value={category} onChange={e => setCategory(e.target.value)} required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="fileCountLabel">Included Files Label</Label>
                <Input
                  id="fileCountLabel"
                  value={fileCountLabel}
                  onChange={e => setFileCountLabel(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={e => setPublished(e.target.checked)}
                />
                Published on /products
              </label>

              {canWrite ? (
                <Button type="submit" disabled={saving}>
                  <SaveIcon className="mr-1.5 size-4" />
                  {saving ? 'Saving…' : 'Save & Publish Product'}
                </Button>
              ) : null}
            </div>

            {feedback ? (
              <p className="flex items-center gap-1.5 text-sm text-emerald-600">
                <CheckCircle2Icon className="size-4" />
                {feedback}
              </p>
            ) : null}
            {error ? <p className="text-sm text-destructive">{error}</p> : null}
          </form>
        </CardContent>
      </Card>

      {/* Live Catalog List */}
      <Card>
        <CardHeader>
          <CardTitle>Catalog Products ({products.length})</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {products.map(product => (
            <div
              key={product.slug}
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border p-3.5"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold">{product.title}</span>
                  <Badge variant={product.checkoutUrl || product.dodoProductId ? 'default' : 'secondary'}>
                    {product.checkoutUrl || product.dodoProductId ? 'Checkout Live' : 'Draft / No Link'}
                  </Badge>
                  <Badge variant="outline">${product.priceUsd.toFixed(2)}</Badge>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  /products/{product.slug}
                  {product.dodoProductId ? ` · ${product.dodoProductId}` : ''}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline" onClick={() => loadIntoForm(product)}>
                  Edit
                </Button>
                <a
                  href={`/products/${product.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                >
                  View <ExternalLinkIcon className="size-3.5" />
                </a>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Recent Dodo Webhook Orders */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Dodo Orders</CardTitle>
          <CardDescription>Populated automatically from verified /api/webhooks/dodo events.</CardDescription>
        </CardHeader>
        <CardContent>
          {orders.length === 0 ? (
            <p className="text-sm text-muted-foreground">No webhook orders recorded yet.</p>
          ) : (
            <div className="space-y-2">
              {orders.map(order => (
                <div
                  key={order.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border px-3 py-2 text-sm"
                >
                  <div>
                    <span className="font-medium">{order.customerEmail ?? order.dodoPaymentId}</span>
                    <span className="ml-2 text-xs text-muted-foreground">
                      {order.productSlug ?? order.dodoProductId ?? '—'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{order.status}</Badge>
                    <span className="font-semibold">
                      ${(order.totalCents / 100).toFixed(2)} {order.currency}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
