import { z } from 'zod';

export const slugSchema = z
  .string()
  .trim()
  .min(3)
  .max(80)
  .regex(/^[a-z0-9-]+$/, 'Slug must contain lowercase letters, numbers, and hyphens only.');

export const upsertCatalogProductSchema = z
  .object({
    slug: slugSchema,
    title: z.string().trim().min(5).max(180),
    subtitle: z.string().trim().min(10).max(400),
    description: z.string().trim().min(20).max(1200),
    priceUsd: z.coerce.number().min(0.5).max(5000),
    fileCountLabel: z.string().trim().min(3).max(160).default('Digital download · Excel/Sheets + PDFs'),
    audience: z.string().trim().min(3).max(240).default('Small business owners & independent operators'),
    category: z.string().trim().min(3).max(120).default('Business Templates & Calculators'),
    statusLabel: z.string().trim().min(3).max(120).default('One-Time Purchase · No Subscription'),
    ogImageR2Key: z.string().trim().min(3).max(240).default('pins/mobile-detailing/pin-04-complete-detailing-toolkit.png'),
    ogImageAlt: z.string().trim().min(3).max(300).default('Digital product template preview'),
    highlights: z.array(z.string().trim().min(2).max(240)).max(10).default([]),
    dodoProductId: z
      .string()
      .trim()
      .max(120)
      .optional()
      .transform(v => (v && v.length > 0 ? v : undefined)),
    checkoutUrl: z
      .string()
      .trim()
      .max(500)
      .optional()
      .refine(v => !v || /^https:\/\/[^\s]+$/i.test(v), 'Checkout URL must start with https://')
      .transform(v => (v && v.length > 0 ? v : undefined)),
    published: z.boolean().default(true),
  })
  .strict();

export type UpsertCatalogProductInput = z.infer<typeof upsertCatalogProductSchema>;

export const checkoutRequestSchema = z
  .object({
    slug: slugSchema,
    plan: z.enum(['single', 'all_access']).default('single'),
    customerEmail: z.string().trim().email().max(320).optional(),
  })
  .strict();
