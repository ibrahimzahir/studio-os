-- CreateTable
CREATE TABLE "CatalogProduct" (
    "id" TEXT NOT NULL,
    "studioId" TEXT NOT NULL,
    "slug" VARCHAR(80) NOT NULL,
    "title" VARCHAR(180) NOT NULL,
    "subtitle" VARCHAR(400) NOT NULL,
    "description" VARCHAR(1200) NOT NULL,
    "priceCents" INTEGER NOT NULL,
    "fileCountLabel" VARCHAR(160) NOT NULL,
    "audience" VARCHAR(240) NOT NULL,
    "category" VARCHAR(120) NOT NULL,
    "statusLabel" VARCHAR(120) NOT NULL DEFAULT 'One-Time Purchase · No Subscription',
    "ogImageR2Key" VARCHAR(240) NOT NULL DEFAULT 'pins/mobile-detailing/pin-04-complete-detailing-toolkit.png',
    "ogImageAlt" VARCHAR(300) NOT NULL DEFAULT 'Product preview',
    "highlights" JSONB NOT NULL DEFAULT '[]',
    "deliverables" JSONB NOT NULL DEFAULT '[]',
    "faqs" JSONB NOT NULL DEFAULT '[]',
    "dodoProductId" VARCHAR(120),
    "checkoutUrl" VARCHAR(500),
    "published" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CatalogProduct_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DodoOrder" (
    "id" TEXT NOT NULL,
    "dodoPaymentId" VARCHAR(160) NOT NULL,
    "webhookEventId" VARCHAR(160),
    "productSlug" VARCHAR(80),
    "dodoProductId" VARCHAR(120),
    "customerEmail" VARCHAR(320),
    "customerName" VARCHAR(200),
    "currency" VARCHAR(12) NOT NULL DEFAULT 'USD',
    "totalCents" INTEGER NOT NULL DEFAULT 0,
    "status" VARCHAR(40) NOT NULL,
    "rawPayload" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DodoOrder_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "CatalogProduct_slug_key" ON "CatalogProduct"("slug");

-- CreateIndex
CREATE INDEX "CatalogProduct_studioId_published_createdAt_idx" ON "CatalogProduct"("studioId", "published", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "DodoOrder_dodoPaymentId_key" ON "DodoOrder"("dodoPaymentId");

-- CreateIndex
CREATE UNIQUE INDEX "DodoOrder_webhookEventId_key" ON "DodoOrder"("webhookEventId");

-- CreateIndex
CREATE INDEX "DodoOrder_status_createdAt_idx" ON "DodoOrder"("status", "createdAt");

-- CreateIndex
CREATE INDEX "DodoOrder_dodoProductId_idx" ON "DodoOrder"("dodoProductId");
