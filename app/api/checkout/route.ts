import { NextResponse } from 'next/server';
import { checkoutRequestSchema } from '@/contracts/products';
import { getPublicSiteOrigin } from '@/features/marketing/public-products';
import { getDatabase } from '@/server/database/client';
import { getMergedPublicProductBySlug } from '@/server/dal/products';
import {
  createDodoCheckoutSession,
  getAllAccessPassConfig,
  getDodoConfig,
} from '@/server/payments/dodo';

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

  const dodoConfig = getDodoConfig();
  const origin = getPublicSiteOrigin();

  if (parsed.data.plan === 'all_access') {
    const pass = getAllAccessPassConfig();
    if (dodoConfig.apiKey && pass.productId) {
      try {
        const session = await createDodoCheckoutSession({
          productId: pass.productId,
          returnUrl: `${origin}/products/${parsed.data.slug}?checkout=success`,
          ...(parsed.data.customerEmail ? { customerEmail: parsed.data.customerEmail } : {}),
          metadata: { productSlug: 'all-access-pass', sourceSlug: parsed.data.slug },
          config: dodoConfig,
        });
        return NextResponse.json({ checkoutUrl: session.checkoutUrl, mode: 'session' });
      } catch {
        if (pass.checkoutUrl) {
          return NextResponse.json({ checkoutUrl: pass.checkoutUrl, mode: 'payment_link' });
        }
        return NextResponse.json({ error: 'Unable to start All-Access checkout right now.' }, { status: 502 });
      }
    }
    if (pass.checkoutUrl) {
      return NextResponse.json({ checkoutUrl: pass.checkoutUrl, mode: 'payment_link' });
    }
    return NextResponse.json({ error: 'All-Access Pass checkout is not configured yet.' }, { status: 409 });
  }

  const product = await getMergedPublicProductBySlug(
    parsed.data.slug,
    process.env.DATABASE_URL ? getDatabase() : undefined,
  );
  if (!product) {
    return NextResponse.json({ error: 'Product not found.' }, { status: 404 });
  }

  if (dodoConfig.apiKey && product.dodoProductId) {
    try {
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
