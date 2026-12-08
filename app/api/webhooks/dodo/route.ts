import { NextResponse } from 'next/server';
import { getDatabase } from '@/server/database/client';
import { getDodoConfig, verifyDodoWebhookSignature } from '@/server/payments/dodo';
import { recordDodoWebhookOrder } from '@/server/dal/products';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const { webhookSecret } = getDodoConfig();
  if (!webhookSecret) {
    return NextResponse.json(
      { error: 'DODO_PAYMENTS_WEBHOOK_SECRET is not configured.' },
      { status: 503 },
    );
  }

  const rawBody = await request.text();
  const webhookId = request.headers.get('webhook-id');
  const webhookTimestamp = request.headers.get('webhook-timestamp');
  const webhookSignature = request.headers.get('webhook-signature');

  const valid = verifyDodoWebhookSignature({
    rawBody,
    webhookId,
    webhookTimestamp,
    webhookSignature,
    secret: webhookSecret,
  });

  if (!valid) {
    return NextResponse.json({ error: 'Invalid webhook signature.' }, { status: 401 });
  }

  let payload: Record<string, unknown>;
  try {
    payload = JSON.parse(rawBody) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const eventType = typeof payload.type === 'string' ? payload.type : 'payment.unknown';
  await recordDodoWebhookOrder(getDatabase(), {
    eventId: webhookId,
    eventType,
    payload,
  });

  return NextResponse.json({ received: true }, { status: 200 });
}
