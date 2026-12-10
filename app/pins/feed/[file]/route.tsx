import { ImageResponse } from 'next/og';
import { pinterestFeedItems } from '@/features/marketing/pinterest-feed';
import { pinHighlights, pinText, pinTheme, pinVariant } from '@/features/marketing/pin-text';

/**
 * Dynamic 1000x1500 (2:3) Pinterest Pin PNG renderer for scheduled feed items
 * that do not point to a custom R2 artwork key.
 *
 * Uses per-pin palettes, 3 distinct editorial layouts, and pin-specific highlights
 * so scheduled pins never look like identical clones.
 *
 * Satori / next/og constraints:
 * - Every multi-child div explicitly sets display: 'flex'
 * - No emoji or unicode checkmark glyphs (geometric shapes drawn instead)
 * - No justifyContent: 'space-evenly'
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params;
  const id = /^([a-z0-9-]{1,64})\.png$/.exec(file)?.[1];
  const item = id ? pinterestFeedItems.find(pin => pin.id === id) : undefined;
  if (!item) {
    return new Response('Not found', { status: 404 });
  }

  const { headline, sub } = pinText(item.title);
  const theme = pinTheme(item.productSlug);
  const variant = pinVariant(item.id, item.productSlug);
  const highlights = pinHighlights(item.description);
  const headlineSize =
    headline.length <= 24 ? 88 : headline.length <= 36 ? 76 : headline.length <= 48 ? 66 : 58;

  const statBoxes =
    item.productSlug === 'mobile-detailing-planner'
      ? [
          { kpi: '40%', label: 'Target Margin' },
          { kpi: '3-Tab', label: 'Excel + Sheets' },
          { kpi: 'US + A4', label: 'Print Verified' },
        ]
      : item.productSlug === 'str-welcome-guide'
        ? [
            { kpi: '4 Pages', label: 'Binder Ready' },
            { kpi: '5 Min', label: 'Guest Checkout' },
            { kpi: 'US + A4', label: 'Grayscale Safe' },
          ]
        : item.productSlug === 'small-business-bookkeeping'
          ? [
              { kpi: 'Auto P&L', label: 'Monthly + Year' },
              { kpi: 'Zero', label: 'Macros Needed' },
              { kpi: 'Tax Ready', label: 'Category Log' },
            ]
          : item.productSlug === 'freelancer-client-os'
            ? [
                { kpi: '5 Files', label: 'Client Ready' },
                { kpi: 'Rate Calc', label: 'Net Hourly' },
                { kpi: 'US + A4', label: 'Invoice + Tax' },
              ]
            : item.productSlug === 'maldives-tourist-trip-os'
              ? [
                  { kpi: '+28.7%', label: 'Hidden Tax Calc' },
                  { kpi: '$1,500+', label: 'Split-Stay Save' },
                  { kpi: '7 Islands', label: 'MLE Transfers' },
                ]
              : item.productSlug === 'ramadan-2027-family-pro-bundle'
                ? [
                    { kpi: '19 Pages', label: 'Family Bundle' },
                    { kpi: '30-Day', label: 'Quran & Salah' },
                    { kpi: 'US + A4', label: 'Print & iPad' },
                  ]
                : [
                    { kpi: 'Net %', label: 'After All Fees' },
                { kpi: 'COGS', label: 'Inventory Log' },
                { kpi: 'Sheets', label: '+ Excel Ready' },
              ];

  const footerBar = (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '28px 64px 44px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            background: variant.primary,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            fontSize: 32,
            fontWeight: 800,
          }}
        >
          D
        </div>
        <div style={{ display: 'flex', fontSize: 32, fontWeight: 800, color: '#0F172A' }}>
          Dockly
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          fontSize: 28,
          fontWeight: 700,
          color: '#FFFFFF',
          background: variant.secondary,
          padding: '12px 26px',
          borderRadius: 999,
        }}
      >
        studio.ibrahimzahir.com
      </div>
    </div>
  );

  if (variant.layout === 'kpi-dashboard') {
    return new ImageResponse(
      (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background: variant.surface,
            color: '#0F172A',
          }}
        >
          {/* Top Accent Strip + Clean Light Editorial Header */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', width: '100%', height: 22, background: variant.primary }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24, padding: '56px 64px 28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div
                  style={{
                    display: 'flex',
                    background: variant.primary,
                    color: '#FFFFFF',
                    fontSize: 26,
                    fontWeight: 800,
                    padding: '10px 24px',
                    borderRadius: 999,
                    letterSpacing: 1.5,
                  }}
                >
                  {variant.badge}
                </div>
                <div style={{ display: 'flex', fontSize: 26, fontWeight: 700, color: variant.secondary }}>
                  {theme.footerLabel}
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  fontSize: headlineSize,
                  fontWeight: 800,
                  lineHeight: 1.08,
                  letterSpacing: -1.5,
                  color: '#0F172A',
                }}
              >
                {headline}
              </div>
              {sub ? (
                <div style={{ display: 'flex', fontSize: 34, lineHeight: 1.32, color: '#334155', fontWeight: 600 }}>
                  {sub}
                </div>
              ) : null}
            </div>
          </div>

          {/* 3-Column KPI Tiles */}
          <div style={{ display: 'flex', gap: 20, padding: '12px 64px' }}>
            {statBoxes.map(stat => (
              <div
                key={stat.kpi}
                style={{
                  display: 'flex',
                  flex: 1,
                  flexDirection: 'column',
                  gap: 8,
                  background: '#FFFFFF',
                  border: `3px solid ${variant.primary}`,
                  borderRadius: 22,
                  padding: '26px 24px',
                }}
              >
                <div style={{ display: 'flex', fontSize: 46, fontWeight: 800, color: variant.primary }}>
                  {stat.kpi}
                </div>
                <div style={{ display: 'flex', fontSize: 24, fontWeight: 700, color: '#475569' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Pin-Specific Highlights Card */}
          <div style={{ display: 'flex', flex: 1, padding: '24px 64px 0' }}>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                flex: 1,
                justifyContent: 'space-between',
                background: variant.primary,
                color: '#FFFFFF',
                borderRadius: 28,
                padding: '40px 44px',
              }}
            >
              <div style={{ display: 'flex', fontSize: 26, fontWeight: 800, color: variant.accent, letterSpacing: 1.5 }}>
                WHAT IS INSIDE THIS KIT
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {highlights.map((point, idx) => (
                  <div
                    key={point}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 18,
                      background: 'rgba(255,255,255,0.1)',
                      borderRadius: 16,
                      padding: '20px 24px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        width: 38,
                        height: 38,
                        borderRadius: 19,
                        background: variant.accent,
                        color: '#111827',
                        fontSize: 22,
                        fontWeight: 800,
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {idx + 1}
                    </div>
                    <div style={{ display: 'flex', fontSize: 26, lineHeight: 1.38, fontWeight: 600 }}>
                      {point}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {footerBar}
        </div>
      ),
      { width: 1000, height: 1500, headers: { 'Cache-Control': 'public, max-age=86400' } },
    );
  }

  if (variant.layout === 'editorial-sheet') {
    return new ImageResponse(
      (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background: variant.surface,
            color: '#0F172A',
          }}
        >
          {/* Editorial Framed Sheet */}
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1, padding: '56px 64px 0', gap: 32 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div
                style={{
                  display: 'flex',
                  background: variant.accent,
                  color: '#111827',
                  fontSize: 26,
                  fontWeight: 800,
                  padding: '10px 22px',
                  borderRadius: 10,
                  letterSpacing: 1.4,
                }}
              >
                {variant.badge}
              </div>
              <div style={{ display: 'flex', fontSize: 26, fontWeight: 700, color: variant.primary }}>
                {theme.chips.join(' · ')}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
                borderLeft: `14px solid ${variant.primary}`,
                paddingLeft: 32,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  fontSize: headlineSize,
                  fontWeight: 800,
                  lineHeight: 1.08,
                  letterSpacing: -1.5,
                }}
              >
                {headline}
              </div>
              {sub ? (
                <div style={{ display: 'flex', fontSize: 34, lineHeight: 1.3, color: '#334155', fontWeight: 600 }}>
                  {sub}
                </div>
              ) : null}
            </div>

            {/* White Framed Mockup Sheet */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                flex: 1,
                justifyContent: 'space-between',
                background: '#FFFFFF',
                border: `4px solid ${variant.primary}`,
                borderRadius: 28,
                padding: '40px 44px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: '2px solid #E2E8F0',
                  paddingBottom: 20,
                }}
              >
                <div style={{ display: 'flex', fontSize: 28, fontWeight: 800, color: variant.primary }}>
                  {theme.footerLabel}
                </div>
                <div style={{ display: 'flex', fontSize: 22, fontWeight: 800, color: variant.secondary }}>
                  ONE-TIME DOWNLOAD
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                {highlights.map((point, idx) => (
                  <div
                    key={point}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 18,
                      background: variant.surface,
                      borderRadius: 16,
                      padding: '22px 24px',
                      border: '2px solid #E2E8F0',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        width: 36,
                        height: 36,
                        borderRadius: 10,
                        background: variant.primary,
                        color: '#FFFFFF',
                        fontSize: 22,
                        fontWeight: 800,
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {idx + 1}
                    </div>
                    <div style={{ display: 'flex', fontSize: 26, lineHeight: 1.38, color: '#1E293B', fontWeight: 600 }}>
                      {point}
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderTop: '2px solid #E2E8F0',
                  paddingTop: 18,
                  fontSize: 24,
                  fontWeight: 700,
                  color: '#475569',
                }}
              >
                <div style={{ display: 'flex' }}>Color &amp; Black-and-White Print Verified</div>
                <div style={{ display: 'flex', color: variant.primary }}>No Subscription</div>
              </div>
            </div>
          </div>

          {footerBar}
        </div>
      ),
      { width: 1000, height: 1500, headers: { 'Cache-Control': 'public, max-age=86400' } },
    );
  }

  // Layout C: bold-checklist
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: variant.surface,
          color: '#111827',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 26,
            background: variant.primary,
            color: '#FFFFFF',
            padding: '68px 64px 70px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                display: 'flex',
                background: variant.accent,
                color: '#111827',
                fontSize: 28,
                fontWeight: 800,
                padding: '10px 24px',
                borderRadius: 12,
                letterSpacing: 1.8,
              }}
            >
              {variant.badge}
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: headlineSize,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: -1.5,
            }}
          >
            {headline}
          </div>
          {sub ? (
            <div style={{ display: 'flex', fontSize: 36, lineHeight: 1.3, opacity: 0.92 }}>
              {sub}
            </div>
          ) : null}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, padding: '32px 64px 0' }}>
          {theme.chips.map(chip => (
            <div
              key={chip}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                fontSize: 28,
                fontWeight: 700,
                padding: '10px 22px',
                borderRadius: 999,
                border: `3px solid ${variant.primary}`,
                background: '#FFFFFF',
                color: '#111827',
              }}
            >
              <div style={{ width: 12, height: 12, borderRadius: 6, background: variant.accent }} />
              {chip}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flex: 1, padding: '32px 64px 0' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              flex: 1,
              justifyContent: 'space-between',
              background: '#FFFFFF',
              border: '3px solid #E2E8F0',
              borderRadius: 24,
              padding: '36px 40px',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              {highlights.map((point, idx) => (
                <div
                  key={point}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 18,
                    padding: '20px 22px',
                    borderRadius: 14,
                    background: variant.surface,
                    border: '2px solid #E5E7EB',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      fontSize: 22,
                      fontWeight: 800,
                      color: '#FFFFFF',
                      background: variant.primary,
                      padding: '8px 14px',
                      borderRadius: 8,
                    }}
                  >
                    0{idx + 1}
                  </div>
                  <div style={{ display: 'flex', fontSize: 26, lineHeight: 1.38, fontWeight: 600, color: '#1E293B' }}>
                    {point}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: 'flex',
                fontSize: 24,
                color: '#475569',
                borderTop: '2px solid #E2E8F0',
                paddingTop: 18,
              }}
            >
              {theme.footerLabel} · One-time download · Print verified
            </div>
          </div>
        </div>

        {footerBar}
      </div>
    ),
    {
      width: 1000,
      height: 1500,
      headers: {
        'Cache-Control': 'public, max-age=86400',
      },
    },
  );
}
