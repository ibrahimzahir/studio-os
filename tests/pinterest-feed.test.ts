import { describe, expect, it } from 'vitest';
import {
  pinterestFeedItems,
  renderPinterestRssXml,
  resolvePinUrls,
  selectDuePins,
  summarizePinterestSchedule,
  escapeXml,
  isPinActive,
  pausedPinIds,
  pausedPinProductSlugs,
  type PinterestPin,
} from '../src/features/marketing/pinterest-feed';
import { pinHighlights, pinText, pinTheme, pinVariant } from '../src/features/marketing/pin-text';
import { buildProductOgMetadata, productJsonLd, productSeo, productShareImage } from '../src/features/marketing/seo';
import {
  getPublicProductBySlug,
  publicProducts,
} from '../src/features/marketing/public-products';
import { contentSecurityPolicy } from '../src/server/security/headers';

const SITE = 'https://studio.ibrahimzahir.com';
const R2 = 'https://studio-assets.ibrahimzahir.com';
const FORBIDDEN_HOLIDAYS = /\b(christmas|easter|halloween|valentine|st\.?\s*patrick|thanksgiving|hanukkah)\b/i;

describe('Pinterest feed invariants & gating', () => {
  it('enforces unique ids, unique images, length limits, valid dates, and secular content', () => {
    expect(pinterestFeedItems.length).toBeGreaterThan(0);

    const ids = new Set<string>();
    const imageUrls = new Set<string>();

    for (const pin of pinterestFeedItems) {
      expect(pin.id).toMatch(/^[a-z0-9-]{1,64}$/);
      expect(ids.has(pin.id)).toBe(false);
      ids.add(pin.id);

      const resolved = resolvePinUrls(pin, SITE, R2);
      expect(imageUrls.has(resolved.imageUrl)).toBe(false);
      imageUrls.add(resolved.imageUrl);

      expect(getPublicProductBySlug(pin.productSlug)).toBeDefined();
      expect(pin.title.length).toBeGreaterThan(10);
      expect(pin.title.length).toBeLessThanOrEqual(100);
      expect(pin.description.length).toBeGreaterThan(40);
      expect(pin.description.length).toBeLessThanOrEqual(500);
      expect(pin.altText.length).toBeGreaterThan(10);

      // Array order does not matter: selectDuePins and the schedule summary sort by publishAt.
      expect(Number.isNaN(Date.parse(pin.publishAt))).toBe(false);

      const combined = `${pin.board} ${pin.title} ${pin.description} ${pin.altText}`;
      expect(FORBIDDEN_HOLIDAYS.test(combined)).toBe(false);
    }
  });

  it('releases approved pins on schedule', () => {
    const at = (iso: string) => selectDuePins(pinterestFeedItems, new Date(iso));

    expect(at('2026-11-25T15:59:00+05:00')).toHaveLength(0);
    expect(at('2026-11-25T16:01:00+05:00').map(p => p.id)).toEqual(['mdp-pin-01-job-costing']);
    expect(at('2026-11-29T00:00:00+05:00')).toHaveLength(4);
    expect(at('2026-12-04T11:00:00+05:00').map(p => p.id)[0]).toBe('mdp-auto-05-margin-vs-markup');

    const render = (iso: string, board?: string) =>
      renderPinterestRssXml(pinterestFeedItems, {
        now: new Date(iso),
        siteOrigin: SITE,
        r2BaseUrl: R2,
        board,
      });
    const xml = render('2026-11-25T16:01:00+05:00', 'Detailing');
    expect(xml).toContain('<rss version="2.0"');
    expect(xml).toContain('<guid isPermaLink="false">mdp-pin-01-job-costing</guid>');
    expect(xml).not.toContain('mdp-pin-02-service-menu');

    expect(render('2026-12-04T19:00:00+05:00')).toContain(
      `${SITE}/pins/feed/mdp-auto-05-margin-vs-markup.png`,
    );
  });

  it('holds back single paused pins without deleting them or touching published ones', () => {
    const pausedOn = Date.parse('2027-01-02T23:59:00+05:00');
    const paused = pinterestFeedItems.filter(p => pausedPinIds.has(p.id));
    expect(paused).toHaveLength(24);
    expect(paused.map(p => p.id).sort()).toEqual([...pausedPinIds].sort());
    expect(paused.every(p => Date.parse(p.publishAt) > pausedOn)).toBe(true);

    const due = selectDuePins(pinterestFeedItems, new Date('2030-01-01T00:00:00+05:00'));
    expect(due.some(p => pausedPinIds.has(p.id))).toBe(false);
    // Every pin that counts down to Ramadan is paused: those countdowns are wrong for 8 Feb 2027.
    expect(due.filter(p => /\b(days|weeks) to ramadan\b/i.test(p.title))).toEqual([]);
  });

  it('keeps paused products out of the feed and schedule without deleting their pins', () => {
    const afterAll = new Date('2030-01-01T00:00:00+05:00');
    const paused = pinterestFeedItems.filter(p => pausedPinProductSlugs.has(p.productSlug));
    expect(paused).toHaveLength(18);
    expect(paused.every(p => p.productSlug === 'str-welcome-guide' && p.approved)).toBe(true);

    const due = selectDuePins(pinterestFeedItems, afterAll);
    expect(due).toHaveLength(pinterestFeedItems.filter(p => p.approved).length - 18 - pausedPinIds.size);
    expect(due.some(p => p.productSlug === 'str-welcome-guide')).toBe(false);
    expect(summarizePinterestSchedule(pinterestFeedItems, afterAll).totalApproved).toBe(due.length);

    const xml = renderPinterestRssXml(pinterestFeedItems, { now: afterAll, siteOrigin: SITE, r2BaseUrl: R2 });
    expect(xml).not.toContain('str-welcome-guide');
  });

  it('quotes the price each product is sold at in Dodo', () => {
    expect(getPublicProductBySlug('maldives-guesthouse-welcome-kit')?.priceUsd).toBe(9.99);
    expect(getPublicProductBySlug('2027-vision-life-binder')?.priceUsd).toBe(4.99);
    const binderCopy = pinterestFeedItems
      .filter(p => p.productSlug === '2027-vision-life-binder')
      .map(p => `${p.title} ${p.description}`)
      .join(' ');
    expect(binderCopy).not.toContain('$5.99');
  });

  it('splits titles cleanly and maps product slugs to visual themes', () => {
    expect(pinText('Margin vs. Markup – Stop Losing $26')).toEqual({
      headline: 'Margin vs. Markup',
      sub: 'Stop Losing $26',
    });
    expect(pinText('Simple Title Without Separator')).toEqual({
      headline: 'Simple Title Without Separator',
      sub: '',
    });
    expect(pinTheme('mobile-detailing-planner').primary).toBe('#1B4332');
    expect(pinTheme('str-welcome-guide').primary).toBe('#1E3A5F');
    expect(pinTheme('other-slug').primary).toBe('#1D4ED8');

    const v1 = pinVariant('mdp-auto-10-break-even-jobs', 'mobile-detailing-planner');
    const v2 = pinVariant('mdp-auto-11-upsell-menu', 'mobile-detailing-planner');
    expect(v1.primary).not.toBe(v2.primary);
    expect(pinHighlights('First point here. Second point here. Third point here. #tag')).toHaveLength(3);
  });

  it('emits only approved and due pins newest-first, and filters by ?board= case-insensitively', () => {
    const sample: PinterestPin[] = [
      {
        id: 'pin-past-1',
        board: 'Mobile Detailing Business Pricing & Calculators',
        title: 'Pin 1 & Title <Test>',
        description: 'First approved pin description for testing RSS escaping "quotes" & amps.',
        altText: 'Preview 1',
        productSlug: 'mobile-detailing-planner',
        r2Key: 'pins/mobile-detailing/pin-01-job-costing-calculator.png',
        publishAt: '2026-11-25T10:00:00+05:00',
        approved: true,
      },
      {
        id: 'pin-past-2',
        board: 'Short-Term Rental Host Welcome Books',
        title: 'Pin 2 Title',
        description: 'Second approved pin on a different board.',
        altText: 'Preview 2',
        productSlug: 'mobile-detailing-planner',
        r2Key: 'pins/mobile-detailing/pin-02-service-menu-template.png',
        publishAt: '2026-11-26T10:00:00+05:00',
        approved: true,
      },
      {
        id: 'pin-future',
        board: 'Mobile Detailing Business Pricing & Calculators',
        title: 'Future Pin',
        description: 'Should not appear yet because publishAt is in the future.',
        altText: 'Preview 3',
        productSlug: 'mobile-detailing-planner',
        r2Key: 'pins/mobile-detailing/pin-03-vehicle-inspection-form.png',
        publishAt: '2026-12-10T10:00:00+05:00',
        approved: true,
      },
      {
        id: 'pin-unapproved',
        board: 'Mobile Detailing Business Pricing & Calculators',
        title: 'Unapproved Pin',
        description: 'Should never appear while approved is false.',
        altText: 'Preview 4',
        productSlug: 'mobile-detailing-planner',
        r2Key: 'pins/mobile-detailing/pin-04-complete-detailing-toolkit.png',
        publishAt: '2026-11-24T10:00:00+05:00',
        approved: false,
      },
    ];

    const now = new Date('2026-11-27T00:00:00+05:00');
    const allDue = selectDuePins(sample, now);
    expect(allDue.map(p => p.id)).toEqual(['pin-past-2', 'pin-past-1']);

    const detailingOnly = selectDuePins(sample, now, { board: 'detailing' });
    expect(detailingOnly.map(p => p.id)).toEqual(['pin-past-1']);

    const xml = renderPinterestRssXml(sample, {
      now,
      siteOrigin: SITE,
      r2BaseUrl: R2,
      board: 'detailing',
    });
    expect(xml).toContain('<guid isPermaLink="false">pin-past-1</guid>');
    expect(xml).toContain('<title>Pin 1 &amp; Title &lt;Test&gt;</title>');
    expect(xml).toContain(`url="${R2}/pins/mobile-detailing/pin-01-job-costing-calculator.png"`);
    expect(xml).toContain(`<link>${SITE}/products/mobile-detailing-planner</link>`);
    expect(xml).not.toContain('pin-past-2');
    expect(xml).not.toContain('pin-future');
    expect(xml).not.toContain('pin-unapproved');
  });

  it('escapes XML special characters safely', () => {
    expect(escapeXml(`A & B <C> "D" 'E'`)).toBe('A &amp; B &lt;C&gt; &quot;D&quot; &apos;E&apos;');
  });

  it('summarizes live, upcoming, and today pins accurately for the Studio dashboard', () => {
    const summary = summarizePinterestSchedule(
      pinterestFeedItems,
      new Date('2026-12-04T14:50:00+05:00'),
    );
    const active = pinterestFeedItems.filter(isPinActive);
    expect(summary.totalApproved).toBe(active.length);
    expect(summary.liveCount).toBe(5);
    expect(summary.upcomingCount).toBe(active.length - 5);
    expect(summary.todayDate).toBe('2026-12-04');
    expect(summary.todayPins.map(p => p.id)).toEqual(['mdp-auto-05-margin-vs-markup']);
    expect(Date.parse(summary.nextUpcoming[0]!.publishAt)).toBeGreaterThan(
      Date.parse('2026-12-04T14:50:00+05:00'),
    );
    expect(summary.recentLive[0]?.id).toBe('mdp-auto-05-margin-vs-markup');
  });
});

describe('Public Rich Pin landing pages & CSP', () => {
  it('generates indexable Open Graph metadata pointing to R2 image', () => {
    const product = publicProducts[0]!;
    const meta = buildProductOgMetadata(product, SITE, R2);
    expect(meta.robots).toEqual({ index: true, follow: true });
    expect(meta.openGraph?.title).toBe(productSeo[product.slug]!.title);
    expect(meta.openGraph?.url).toBe(`${SITE}/products/${product.slug}`);
    expect(meta.openGraph?.images).toEqual([
      {
        url: `${R2}/${product.ogImageR2Key}`,
        width: 1000,
        height: 1500,
        alt: product.ogImageAlt,
      },
    ]);
  });

  it('gives every product its own search text and never another product\'s cover', () => {
    const titles = new Set<string>();
    for (const product of publicProducts) {
      const seo = productSeo[product.slug];
      expect(seo, product.slug).toBeDefined();
      expect(seo!.title.length, product.slug).toBeLessThanOrEqual(65);
      expect(seo!.description.length, product.slug).toBeLessThanOrEqual(160);
      titles.add(seo!.title);
      if (product.slug === 'str-welcome-guide') continue;
      expect(productShareImage(product, SITE, R2).url, product.slug).not.toContain('str-welcome-guide');
      if (product.slug !== 'mobile-detailing-planner') {
        expect(productShareImage(product, SITE, R2).url, product.slug).not.toContain('/pins/mobile-detailing/');
      }
    }
    expect(titles.size).toBe(publicProducts.length);
  });

  it('offers a product in structured data only when it can be bought', () => {
    const types = (canBuy: boolean) =>
      productJsonLd(publicProducts[0]!, canBuy).map(item => (item as { '@type': string })['@type']);
    expect(types(true)).toEqual(['Product', 'BreadcrumbList']);
    expect(types(false)).toEqual(['BreadcrumbList']);
  });

  it('adds only valid HTTPS R2 origin to production CSP img-src', () => {
    const prod = contentSecurityPolicy('abc', false, ['https://studio-assets.ibrahimzahir.com/pins', 'http://insecure.example', 'not-a-url']);
    expect(prod).toContain("img-src 'self' data: blob: https://studio-assets.ibrahimzahir.com;");
    expect(prod).not.toContain('insecure.example');
  });
});
