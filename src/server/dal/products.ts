import type { PrismaClient, Prisma } from '../../generated/prisma/client';
import { upsertCatalogProductSchema } from '../../contracts/products';
import {
  publicProducts,
  type ProductDeliverable,
  type ProductFaq,
  type ProductPreviewSheet,
  type PublicProduct,
} from '../../features/marketing/public-products';
import { authorize, type Principal } from '../auth/authorization';

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === 'string');
}

function asDeliverables(value: unknown): ProductDeliverable[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is ProductDeliverable =>
      Boolean(item && typeof item === 'object' && 'name' in item && 'format' in item),
  );
}

function asFaqs(value: unknown): ProductFaq[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is ProductFaq =>
      Boolean(item && typeof item === 'object' && 'question' in item && 'answer' in item),
  );
}

function mapDbProduct(row: {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  priceCents: number;
  fileCountLabel: string;
  audience: string;
  category: string;
  statusLabel: string;
  ogImageR2Key: string;
  ogImageAlt: string;
  highlights: unknown;
  deliverables: unknown;
  faqs: unknown;
  dodoProductId: string | null;
  checkoutUrl: string | null;
}): PublicProduct {
  const fallback = publicProducts.find(p => p.slug === row.slug);
  const previewSheets: readonly ProductPreviewSheet[] = fallback?.previewSheets ?? [];
  const deliverables = asDeliverables(row.deliverables);
  const faqs = asFaqs(row.faqs);
  const highlights = asStringArray(row.highlights);

  return {
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle,
    description: row.description,
    priceUsd: Number((row.priceCents / 100).toFixed(2)),
    fileCountLabel: row.fileCountLabel,
    dodoProductId: row.dodoProductId ?? fallback?.dodoProductId,
    checkoutUrl: row.checkoutUrl ?? fallback?.checkoutUrl,
    audience: row.audience,
    category: row.category,
    statusLabel: row.statusLabel,
    ogImageR2Key: row.ogImageR2Key,
    ogImageAlt: row.ogImageAlt,
    previewSheets,
    deliverables: deliverables.length > 0 ? deliverables : (fallback?.deliverables ?? []),
    highlights: highlights.length > 0 ? highlights : (fallback?.highlights ?? []),
    faqs: faqs.length > 0 ? faqs : (fallback?.faqs ?? []),
  };
}

export async function listMergedPublicProducts(
  getDb?: (() => PrismaClient) | PrismaClient,
): Promise<PublicProduct[]> {
  if (!getDb || !process.env.DATABASE_URL) {
    return [...publicProducts];
  }
  try {
    const db = typeof getDb === 'function' ? getDb() : getDb;
    const rows = await db.catalogProduct.findMany({
      orderBy: [{ createdAt: 'asc' }],
    });
    const bySlug = new Map<string, PublicProduct>();
    for (const item of publicProducts) {
      bySlug.set(item.slug, item);
    }
    for (const row of rows) {
      if (!row.published) {
        bySlug.delete(row.slug);
        continue;
      }
      bySlug.set(row.slug, mapDbProduct(row));
    }
    return [...bySlug.values()];
  } catch {
    return [...publicProducts];
  }
}

export async function getMergedPublicProductBySlug(
  slug: string,
  getDb?: (() => PrismaClient) | PrismaClient,
): Promise<PublicProduct | undefined> {
  const all = await listMergedPublicProducts(getDb);
  return all.find(item => item.slug === slug);
}

export function productDal(db: PrismaClient) {
  return {
    async listForStudio(actor: Principal | null) {
      const principal = authorize(actor, 'opportunities:read');
      const [dbRows, orders] = await db.$transaction([
        db.catalogProduct.findMany({
          where: { studioId: principal.studioId },
          orderBy: [{ updatedAt: 'desc' }],
        }),
        db.dodoOrder.findMany({
          orderBy: [{ createdAt: 'desc' }],
          take: 25,
          select: {
            id: true,
            dodoPaymentId: true,
            productSlug: true,
            dodoProductId: true,
            customerEmail: true,
            customerName: true,
            currency: true,
            totalCents: true,
            status: true,
            createdAt: true,
          },
        }),
      ]);

      const merged = new Map<string, PublicProduct & { published: boolean; source: 'database' | 'catalog' }>();
      for (const item of publicProducts) {
        merged.set(item.slug, { ...item, published: true, source: 'catalog' });
      }
      for (const row of dbRows) {
        merged.set(row.slug, { ...mapDbProduct(row), published: row.published, source: 'database' });
      }

      return {
        products: [...merged.values()],
        orders: orders.map(o => ({ ...o, createdAt: o.createdAt.toISOString() })),
      };
    },

    async upsertProduct(actor: Principal | null, raw: unknown) {
      const principal = authorize(actor, 'opportunities:write');
      const input = upsertCatalogProductSchema.parse(raw);
      const priceCents = Math.round(input.priceUsd * 100);
      const existing = publicProducts.find(p => p.slug === input.slug);

      const saved = await db.catalogProduct.upsert({
        where: { slug: input.slug },
        create: {
          studioId: principal.studioId,
          slug: input.slug,
          title: input.title,
          subtitle: input.subtitle,
          description: input.description,
          priceCents,
          fileCountLabel: input.fileCountLabel,
          audience: input.audience,
          category: input.category,
          statusLabel: input.statusLabel,
          ogImageR2Key: input.ogImageR2Key,
          ogImageAlt: input.ogImageAlt,
          highlights: (input.highlights.length > 0 ? input.highlights : (existing?.highlights ?? [])) as Prisma.InputJsonValue,
          deliverables: (existing?.deliverables ?? []) as unknown as Prisma.InputJsonValue,
          faqs: (existing?.faqs ?? []) as unknown as Prisma.InputJsonValue,
          dodoProductId: input.dodoProductId ?? null,
          checkoutUrl: input.checkoutUrl ?? null,
          published: input.published,
        },
        update: {
          title: input.title,
          subtitle: input.subtitle,
          description: input.description,
          priceCents,
          fileCountLabel: input.fileCountLabel,
          audience: input.audience,
          category: input.category,
          statusLabel: input.statusLabel,
          ogImageR2Key: input.ogImageR2Key,
          ogImageAlt: input.ogImageAlt,
          ...(input.highlights.length > 0 ? { highlights: input.highlights as Prisma.InputJsonValue } : {}),
          dodoProductId: input.dodoProductId ?? null,
          checkoutUrl: input.checkoutUrl ?? null,
          published: input.published,
        },
      });

      await db.auditEvent.create({
        data: {
          studioId: principal.studioId,
          actorId: principal.id,
          action: 'catalog_product.upserted',
          subjectId: saved.slug,
        },
      });

      return { ...mapDbProduct(saved), published: saved.published, source: 'database' as const };
    },
  };
}

export async function recordDodoWebhookOrder(
  db: PrismaClient,
  params: {
    readonly eventId: string | null;
    readonly eventType: string;
    readonly payload: Record<string, unknown>;
  },
) {
  const data = (params.payload.data && typeof params.payload.data === 'object'
    ? params.payload.data
    : params.payload) as Record<string, unknown>;

  const paymentId =
    (typeof data.payment_id === 'string' && data.payment_id) ||
    (typeof data.id === 'string' && data.id) ||
    params.eventId ||
    `evt_${Date.now()}`;

  const customer = (data.customer && typeof data.customer === 'object' ? data.customer : {}) as Record<
    string,
    unknown
  >;
  const metadata = (data.metadata && typeof data.metadata === 'object' ? data.metadata : {}) as Record<
    string,
    unknown
  >;
  const productCart = Array.isArray(data.product_cart) ? data.product_cart : [];
  const firstItem = (productCart[0] && typeof productCart[0] === 'object' ? productCart[0] : {}) as Record<
    string,
    unknown
  >;

  const dodoProductId =
    (typeof firstItem.product_id === 'string' && firstItem.product_id) ||
    (typeof data.product_id === 'string' && data.product_id) ||
    null;

  let productSlug = typeof metadata.productSlug === 'string' ? metadata.productSlug : null;
  if (!productSlug && dodoProductId) {
    const dbProduct = await db.catalogProduct.findFirst({
      where: { dodoProductId },
      select: { slug: true },
    });
    productSlug =
      dbProduct?.slug ?? publicProducts.find(p => p.dodoProductId === dodoProductId)?.slug ?? null;
  }

  const totalCents =
    typeof data.total_amount === 'number'
      ? data.total_amount
      : typeof data.settlement_amount === 'number'
        ? data.settlement_amount
        : 0;

  return db.dodoOrder.upsert({
    where: { dodoPaymentId: paymentId },
    create: {
      dodoPaymentId: paymentId,
      webhookEventId: params.eventId,
      productSlug,
      dodoProductId,
      customerEmail: typeof customer.email === 'string' ? customer.email : null,
      customerName: typeof customer.name === 'string' ? customer.name : null,
      currency: typeof data.currency === 'string' ? data.currency : 'USD',
      totalCents,
      status: params.eventType,
      rawPayload: params.payload as Prisma.InputJsonValue,
    },
    update: {
      status: params.eventType,
      ...(params.eventId ? { webhookEventId: params.eventId } : {}),
      ...(productSlug ? { productSlug } : {}),
      rawPayload: params.payload as Prisma.InputJsonValue,
    },
  });
}
