import { NextResponse } from 'next/server';
import { checkoutRequestSchema } from '@/contracts/products';
import { getPublicSiteOrigin } from '@/features/marketing/public-products';
import { getDatabase } from '@/server/database/client';
import { getMergedPublicProductBySlug } from '@/server/dal/products';
import { createDodoCheckoutSession, getDodoConfig } from '@/server/payments/dodo';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = checkoutRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid checkout request.' }, { status: 400 });
  }

  const product = await getMergedPublicProductBySlug(
    parsed.data.slug,
    process.env.DATABASE_URL ? getDatabase() : undefined,
  );
  if (!product) {
    return NextResponse.json({ error: 'Product not found.' }, { status: 404 });
  }

  const dodoConfig = getDodoConfig();
  if (dodoConfig.apiKey && product.dodoProductId) {
    try {
      const origin = getPublicSiteOrigin();
      const session = await createDodoCheckoutSession({
        productId: product.dodoProductId,
        returnUrl: `${origin}/products/${product.slug}?checkout=success`,
        ...(parsed.data.customerEmail ? { customerEmail: parsed.data.customerEmail } : {}),
        metadata: { productSlug: product.slug },
        config: dodoConfig,
      });
      return NextResponse.json({ checkoutUrl: session.checkoutUrl, mode: 'session' });
    } catch {
      if (product.checkoutUrl) {
        return NextResponse.json({ checkoutUrl: product.checkoutUrl, mode: 'payment_link' });
      }
      return NextResponse.json({ error: 'Unable to start checkout right now.' }, { status: 502 });
    }
  }

  if (product.checkoutUrl) {
    return NextResponse.json({ checkoutUrl: product.checkoutUrl, mode: 'payment_link' });
  }

  return NextResponse.json({ error: 'Checkout is not configured for this product yet.' }, { status: 409 });
}
