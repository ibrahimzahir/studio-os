import { createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { checkoutRequestSchema, upsertCatalogProductSchema } from '../src/contracts/products';
import {
  createDodoCheckoutSession,
  getAllAccessPassConfig,
  verifyDodoWebhookSignature,
} from '../src/server/payments/dodo';

function signWebhook(secret: string, id: string, timestamp: string, body: string) {
  const raw = secret.startsWith('whsec_') ? secret.slice(6) : secret;
  const sig = createHmac('sha256', Buffer.from(raw, 'base64'))
    .update(`${id}.${timestamp}.${body}`, 'utf8')
    .digest('base64');
  return `v1,${sig}`;
}

describe('Dodo Payments integration', () => {
  const secret = `whsec_${Buffer.from('test-dodo-webhook-secret-32-bytes!').toString('base64')}`;

  it('verifies valid Standard Webhooks signatures and rejects tampered/expired payloads', () => {
    const nowMs = 1_800_000_000_000;
    const ts = String(Math.floor(nowMs / 1000));
    const id = 'msg_test_001';
    const body = JSON.stringify({ type: 'payment.succeeded', data: { payment_id: 'pay_123' } });
    const sig = signWebhook(secret, id, ts, body);

    expect(
      verifyDodoWebhookSignature({
        rawBody: body,
        webhookId: id,
        webhookTimestamp: ts,
        webhookSignature: sig,
        secret,
        nowMs,
      }),
    ).toBe(true);

    expect(
      verifyDodoWebhookSignature({
        rawBody: `${body} `,
        webhookId: id,
        webhookTimestamp: ts,
        webhookSignature: sig,
        secret,
        nowMs,
      }),
    ).toBe(false);

    expect(
      verifyDodoWebhookSignature({
        rawBody: body,
        webhookId: id,
        webhookTimestamp: String(Number(ts) - 600),
        webhookSignature: sig,
        secret,
        nowMs,
      }),
    ).toBe(false);
  });

  it('creates a Dodo Checkout Session with product_cart and return_url', async () => {
    let capturedUrl = '';
    let capturedBody = '';
    const mockFetch: typeof fetch = async (input, init) => {
      capturedUrl = String(input);
      capturedBody = String(init?.body ?? '');
      return new Response(
        JSON.stringify({
          session_id: 'cks_test_123',
          checkout_url: 'https://checkout.dodopayments.com/session/cks_test_123',
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    };

    const session = await createDodoCheckoutSession({
      productId: 'pdt_0NteSShLLbbgCxkc7VsUN',
      returnUrl: 'https://studio.ibrahimzahir.com/products/mobile-detailing-planner?checkout=success',
      metadata: { productSlug: 'mobile-detailing-planner' },
      config: {
        apiKey: 'dodo_live_test_key',
        webhookSecret: undefined,
        environment: 'live_mode',
        baseUrl: 'https://live.dodopayments.com',
      },
      fetchImpl: mockFetch,
    });

    expect(capturedUrl).toBe('https://live.dodopayments.com/checkouts');
    expect(JSON.parse(capturedBody)).toMatchObject({
      product_cart: [{ product_id: 'pdt_0NteSShLLbbgCxkc7VsUN', quantity: 1 }],
      metadata: { productSlug: 'mobile-detailing-planner' },
    });
    expect(session.checkoutUrl).toBe('https://checkout.dodopayments.com/session/cks_test_123');
  });

  it('validates dashboard product payloads and rejects non-https checkout URLs', () => {
    const valid = upsertCatalogProductSchema.safeParse({
      slug: 'small-business-bookkeeping',
      title: 'Small Business Bookkeeping & P&L Spreadsheet Kit',
      subtitle: 'Automated monthly and annual Profit & Loss tracking without subscriptions.',
      description: 'Track every dollar of income, expenses, and tax deductions in Excel and Google Sheets.',
      priceUsd: 9.99,
      dodoProductId: 'pdt_12345',
      checkoutUrl: 'https://checkout.dodopayments.com/buy/pdt_12345?quantity=1',
      published: true,
    });
    expect(valid.success).toBe(true);

    const invalidUrl = upsertCatalogProductSchema.safeParse({
      slug: 'bad-url-kit',
      title: 'Invalid Checkout URL Product',
      subtitle: 'Testing invalid checkout URL rejection.',
      description: 'Should reject http:// links for checkoutUrl.',
      priceUsd: 9.99,
      checkoutUrl: 'http://checkout.dodopayments.com/buy/pdt_12345',
    });
    expect(invalidUrl.success).toBe(false);

    const passCheckout = checkoutRequestSchema.safeParse({
      slug: 'mobile-detailing-planner',
      plan: 'all_access',
    });
    expect(passCheckout.success).toBe(true);
    expect(getAllAccessPassConfig().priceUsd).toBe(9);
  });
});
