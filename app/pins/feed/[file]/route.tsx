import { ImageResponse } from 'next/og';
import { pinterestFeedItems } from '@/features/marketing/pinterest-feed';
import { pinText, pinTheme } from '@/features/marketing/pin-text';

/**
 * Dynamic 1000x1500 (2:3) Pinterest Pin PNG renderer for scheduled feed items
 * that do not point to a custom R2 artwork key.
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
  const headlineSize =
    headline.length <= 24 ? 92 : headline.length <= 36 ? 80 : headline.length <= 48 ? 70 : 62;

  const isDetailing = item.productSlug === 'mobile-detailing-planner';
  const previewRows = isDetailing
    ? [
        { label: '01  Job Costing & Target-Margin Calculator', tag: 'XLSX' },
        { label: '02  Tiered Vehicle Service Menu (US & A4)', tag: 'PDF' },
        { label: '03  1-Page 5-View Vehicle Inspection Form', tag: 'PDF' },
        { label: '04  15-Minute Margin vs. Markup Guide', tag: 'PDF' },
      ]
    : [
        { label: '01  Welcome, Wi-Fi & Emergency Contacts', tag: 'P.1' },
        { label: '02  House Rules & Home Systems Guide', tag: 'P.2' },
        { label: '03  Local Dining, Coffee & Essentials', tag: 'P.3' },
        { label: '04  5-Minute Checkout & Turnover List', tag: 'P.4' },
      ];

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: theme.surface,
          color: '#111827',
        }}
      >
        {/* Top Hero Banner */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
            background: theme.primary,
            color: '#FFFFFF',
            padding: '72px 68px 74px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                display: 'flex',
                background: theme.accent,
                color: '#111827',
                fontSize: 30,
                fontWeight: 800,
                padding: '10px 24px',
                borderRadius: 12,
                letterSpacing: 2,
              }}
            >
              {theme.badge}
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
            <div
              style={{
                display: 'flex',
                fontSize: 38,
                lineHeight: 1.3,
                opacity: 0.9,
              }}
            >
              {sub}
            </div>
          ) : null}
        </div>

        {/* Spec Chips */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 16,
            padding: '42px 68px 0',
          }}
        >
          {theme.chips.map(chip => (
            <div
              key={chip}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                fontSize: 30,
                fontWeight: 700,
                padding: '12px 24px',
                borderRadius: 999,
                border: `3px solid ${theme.primary}`,
                background: '#FFFFFF',
                color: '#111827',
              }}
            >
              <div
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 7,
                  background: theme.accent,
                }}
              />
              {chip}
            </div>
          ))}
        </div>

        {/* Clean Document Sheet Preview Card */}
        <div style={{ display: 'flex', flex: 1, padding: '40px 68px 0' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              flex: 1,
              justifyContent: 'space-between',
              background: '#FFFFFF',
              border: '3px solid #E2E8F0',
              borderRadius: 24,
              padding: '38px 44px',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '2px solid #E2E8F0',
                paddingBottom: 22,
              }}
            >
              <div style={{ display: 'flex', fontSize: 30, fontWeight: 700, color: theme.primary }}>
                {theme.footerLabel}
              </div>
              <div
                style={{
                  display: 'flex',
                  fontSize: 24,
                  fontWeight: 700,
                  color: '#475569',
                  letterSpacing: 1.5,
                }}
              >
                PRINT &amp; DIGITAL
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 28, padding: '18px 0' }}>
              {previewRows.map(row => (
                <div
                  key={row.label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 18,
                    padding: '18px 22px',
                    borderRadius: 14,
                    background: theme.surface,
                    border: '2px solid #E5E7EB',
                  }}
                >
                  <div style={{ display: 'flex', fontSize: 28, fontWeight: 600, color: '#1E293B' }}>
                    {row.label}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      fontSize: 22,
                      fontWeight: 800,
                      color: '#FFFFFF',
                      background: theme.primary,
                      padding: '6px 16px',
                      borderRadius: 8,
                    }}
                  >
                    {row.tag}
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
              One-time download · Color &amp; black-and-white print verified
            </div>
          </div>
        </div>

        {/* Footer Brand Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '36px 68px 48px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: 16,
                background: '#2563EB',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                fontSize: 34,
                fontWeight: 800,
              }}
            >
              D
            </div>
            <div style={{ display: 'flex', fontSize: 34, fontWeight: 800, color: '#0F172A' }}>
              Dockly
            </div>
          </div>
          <div style={{ display: 'flex', fontSize: 30, fontWeight: 700, color: theme.primary }}>
            studio.ibrahimzahir.com
          </div>
        </div>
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
