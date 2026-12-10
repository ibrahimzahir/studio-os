import { createHmac, timingSafeEqual } from 'node:crypto';

export type DodoEnvironment = 'live_mode' | 'test_mode';

export interface DodoConfig {
  readonly apiKey: string | undefined;
  readonly webhookSecret: string | undefined;
  readonly environment: DodoEnvironment;
  readonly baseUrl: string;
}

export function getDodoConfig(): DodoConfig {
  const apiKey = process.env.DODO_PAYMENTS_API_KEY?.trim() || undefined;
  const webhookSecret = process.env.DODO_PAYMENTS_WEBHOOK_SECRET?.trim() || undefined;
  const rawEnv = process.env.DODO_PAYMENTS_ENVIRONMENT?.trim();
  const environment: DodoEnvironment = rawEnv === 'test_mode' ? 'test_mode' : 'live_mode';
  const baseUrl =
    environment === 'test_mode'
      ? 'https://test.dodopayments.com'
      : 'https://live.dodopayments.com';
  return { apiKey, webhookSecret, environment, baseUrl };
}

export interface AllAccessPassConfig {
  readonly priceUsd: number;
  readonly productId: string | undefined;
  readonly checkoutUrl: string | undefined;
  readonly enabled: boolean;
}

export function getAllAccessPassConfig(): AllAccessPassConfig {
  const productId = process.env.DODO_ALL_ACCESS_PRODUCT_ID?.trim() || undefined;
  const checkoutUrl = process.env.DODO_ALL_ACCESS_CHECKOUT_URL?.trim() || undefined;
  return {
    priceUsd: 9,
    productId,
    checkoutUrl,
    enabled: Boolean(checkoutUrl || (productId && getDodoConfig().apiKey)),
  };
}

const WEBHOOK_TOLERANCE_SECONDS = 300;

/**
 * Verifies a Dodo Payments webhook using the Standard Webhooks specification:
 * signed payload = `${webhook-id}.${webhook-timestamp}.${rawBody}` with HMAC-SHA256.
 */
export function verifyDodoWebhookSignature(params: {
  readonly rawBody: string;
  readonly webhookId: string | null | undefined;
  readonly webhookTimestamp: string | null | undefined;
  readonly webhookSignature: string | null | undefined;
  readonly secret: string;
  readonly nowMs?: number;
}): boolean {
  const { rawBody, webhookId, webhookTimestamp, webhookSignature, secret } = params;
  if (!webhookId || !webhookTimestamp || !webhookSignature || !secret) {
    return false;
  }

  const tsSeconds = Number(webhookTimestamp);
  if (!Number.isFinite(tsSeconds)) {
    return false;
  }
  const nowSeconds = Math.floor((params.nowMs ?? Date.now()) / 1000);
  if (Math.abs(nowSeconds - tsSeconds) > WEBHOOK_TOLERANCE_SECONDS) {
    return false;
  }

  const rawKey = secret.startsWith('whsec_') ? secret.slice('whsec_'.length) : secret;
  const keyBytes = Buffer.from(rawKey, 'base64');
  if (keyBytes.length === 0) {
    return false;
  }

  const signedContent = `${webhookId}.${webhookTimestamp}.${rawBody}`;
  const expectedDigest = createHmac('sha256', keyBytes).update(signedContent, 'utf8').digest();

  const signatures = webhookSignature.split(/\s+/).filter(Boolean);
  for (const part of signatures) {
    const [version, sigValue] = part.split(',', 2);
    if (version !== 'v1' || !sigValue) continue;
    const providedDigest = Buffer.from(sigValue, 'base64');
    if (
      providedDigest.length === expectedDigest.length &&
      timingSafeEqual(providedDigest, expectedDigest)
    ) {
      return true;
    }
  }
  return false;
}

export interface DodoCheckoutSessionResult {
  readonly sessionId: string;
  readonly checkoutUrl: string;
}

export async function createDodoCheckoutSession(params: {
  readonly productId: string;
  readonly returnUrl: string;
  readonly customerEmail?: string;
  readonly metadata?: Record<string, string>;
  readonly config?: DodoConfig;
  readonly fetchImpl?: typeof fetch;
}): Promise<DodoCheckoutSessionResult> {
  const config = params.config ?? getDodoConfig();
  if (!config.apiKey) {
    throw new Error('DODO_PAYMENTS_API_KEY is not configured.');
  }

  const fetcher = params.fetchImpl ?? fetch;
  const response = await fetcher(`${config.baseUrl}/checkouts`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      product_cart: [{ product_id: params.productId, quantity: 1 }],
      return_url: params.returnUrl,
      ...(params.customerEmail ? { customer: { email: params.customerEmail } } : {}),
      ...(params.metadata ? { metadata: params.metadata } : {}),
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    throw new Error(`Dodo checkout error (${response.status}): ${detail.slice(0, 200)}`);
  }

  const payload = (await response.json()) as { session_id?: string; checkout_url?: string };
  if (!payload.checkout_url || !payload.session_id) {
    throw new Error('Dodo checkout response missing checkout_url or session_id.');
  }

  return {
    sessionId: payload.session_id,
    checkoutUrl: payload.checkout_url,
  };
}

export interface DodoRemoteProduct {
  readonly productId: string;
  readonly name: string;
  readonly description: string;
  readonly priceCents: number;
}

export async function listDodoProducts(params?: {
  readonly config?: DodoConfig;
  readonly fetchImpl?: typeof fetch;
}): Promise<DodoRemoteProduct[]> {
  const config = params?.config ?? getDodoConfig();
  if (!config.apiKey) {
    throw new Error('DODO_PAYMENTS_API_KEY is not configured.');
  }
  const fetcher = params?.fetchImpl ?? fetch;
  const response = await fetcher(`${config.baseUrl}/products`, {
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      'Content-Type': 'application/json',
    },
  });
  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    throw new Error(`Dodo products error (${response.status}): ${detail.slice(0, 200)}`);
  }
  const data = (await response.json()) as {
    items?: Array<{
      product_id?: string;
      name?: string;
      description?: string;
      price?: { price?: number };
    }>;
  };
  return (data.items ?? [])
    .filter((item): item is { product_id: string; name?: string; description?: string; price?: { price?: number } } =>
      Boolean(item.product_id),
    )
    .map(item => ({
      productId: item.product_id,
      name: item.name ?? item.product_id,
      description: item.description ?? '',
      priceCents: typeof item.price?.price === 'number' ? item.price.price : 999,
    }));
}
