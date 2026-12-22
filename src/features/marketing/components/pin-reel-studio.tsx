'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Check, Copy, Download, ImagePlus, Sparkles } from 'lucide-react';
import { DodoCheckoutButton } from '@/features/marketing/components/dodo-checkout-button';

interface PinTheme {
  id: string;
  label: string;
  bg: string;
  accent: string;
  ink: string;
  muted: string;
  cardBorder: string;
}

const DEFAULT_THEME: PinTheme = {
  id: 'cream-sage',
  label: 'Cream & Sage',
  bg: '#FAF6EF',
  accent: '#1C4A3E',
  ink: '#1C1C1C',
  muted: '#6E665E',
  cardBorder: '#E0D8CD',
};

const PIN_THEMES: readonly PinTheme[] = [
  DEFAULT_THEME,
  {
    id: 'navy-gold',
    label: 'Navy & Gold',
    bg: '#F7F5F0',
    accent: '#163044',
    ink: '#16202A',
    muted: '#5D6670',
    cardBorder: '#D4C8B4',
  },
  {
    id: 'pastel-lavender',
    label: 'Pastel Lavender',
    bg: '#F4EFFB',
    accent: '#7A5698',
    ink: '#363042',
    muted: '#7A7286',
    cardBorder: '#C4B2E0',
  },
  {
    id: 'crisp-slate',
    label: 'Crisp Slate',
    bg: '#F2F7FA',
    accent: '#145C76',
    ink: '#16202C',
    muted: '#5C6876',
    cardBorder: '#D2DEE8',
  },
];

interface PinReelStudioProps {
  allAccessPriceUsd: number;
  allAccessCheckoutUrl?: string | undefined;
}

function escapeCsvCell(value: string): string {
  const escaped = value.replaceAll('"', '""');
  return `"${escaped}"`;
}

export function PinReelStudio({
  allAccessPriceUsd,
  allAccessCheckoutUrl,
}: PinReelStudioProps) {
  const [title, setTitle] = useState('Ramadan 2027 Aesthetic Planner & Journal');
  const [kicker, setKicker] = useState('82 PAGES · PRINTABLE + IPAD PDF');
  const [ctaText, setCtaText] = useState('Instant PDF Download ($4.99)');
  const [destinationUrl, setDestinationUrl] = useState('https://studio.ibrahimzahir.com/noor');
  const [boardName, setBoardName] = useState('Ramadan 2027 Printables');
  const [keywords, setKeywords] = useState('ramadan 2027, ramadan planner, printable pdf, goodnotes');
  const [publishDate, setPublishDate] = useState('2026-12-23');
  const [themeId, setThemeId] = useState<string>('cream-sage');
  const [activeTab, setActiveTab] = useState<'pin' | 'csv' | 'tiktok'>('pin');
  const [uploadedImageSrc, setUploadedImageSrc] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const loadedImageRef = useRef<HTMLImageElement | null>(null);

  const theme = PIN_THEMES.find(t => t.id === themeId) ?? DEFAULT_THEME;

  const drawPinCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 1000;
    const H = 1500;
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, W, H);

    // Kicker
    ctx.fillStyle = theme.accent;
    ctx.font = 'bold 24px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(kicker.toUpperCase().slice(0, 48), W / 2, 74);

    // Title (wrap up to 2 lines cleanly)
    ctx.fillStyle = theme.ink;
    ctx.font = 'bold 46px Georgia, serif';
    const words = title.trim().split(/\s+/);
    const lines: string[] = [];
    let current = '';
    for (const w of words) {
      const test = current ? `${current} ${w}` : w;
      if (ctx.measureText(test).width > 860 && current) {
        lines.push(current);
        current = w;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    const displayLines = lines.slice(0, 2);
    displayLines.forEach((line, idx) => {
      ctx.fillText(line, W / 2, displayLines.length === 1 ? 148 : 132 + idx * 54);
    });

    // Preview card container
    const cardX = 80;
    const cardY = 230;
    const cardW = 840;
    const cardH = 970;
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = theme.cardBorder;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, cardH, 26);
    ctx.fill();
    ctx.stroke();

    const img = loadedImageRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(cardX + 12, cardY + 12, cardW - 24, cardH - 24, 20);
      ctx.clip();
      const innerW = cardW - 24;
      const innerH = cardH - 24;
      const scale = Math.min(innerW / img.naturalWidth, innerH / img.naturalHeight);
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      ctx.drawImage(
        img,
        cardX + 12 + (innerW - drawW) / 2,
        cardY + 12 + (innerH - drawH) / 2,
        drawW,
        drawH,
      );
      ctx.restore();
    } else {
      // Clean placeholder preview lines
      ctx.fillStyle = theme.bg;
      ctx.beginPath();
      ctx.roundRect(cardX + 36, cardY + 36, cardW - 72, 110, 18);
      ctx.fill();
      ctx.fillStyle = theme.accent;
      ctx.font = 'bold 26px sans-serif';
      ctx.fillText('UPLOAD YOUR PRODUCT PREVIEW IMAGE', W / 2, cardY + 92);

      ctx.fillStyle = theme.muted;
      ctx.font = '24px sans-serif';
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = '#F7F8FA';
        ctx.beginPath();
        ctx.roundRect(cardX + 48, cardY + 185 + i * 120, cardW - 96, 92, 14);
        ctx.fill();
        ctx.fillStyle = theme.muted;
        ctx.fillText(`Feature / Page Highlight #${i + 1}`, W / 2, cardY + 231 + i * 120);
      }
    }

    // Bottom CTA pill
    ctx.fillStyle = theme.accent;
    ctx.beginPath();
    ctx.roundRect(150, 1260, 700, 88, 44);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText(ctaText.slice(0, 38), W / 2, 1304);

    // Clean domain label
    let hostLabel = 'studio.ibrahimzahir.com';
    try {
      const parsed = new URL(destinationUrl);
      hostLabel = `${parsed.host}${parsed.pathname === '/' ? '' : parsed.pathname}`;
    } catch {
      // Keep fallback
    }
    ctx.fillStyle = theme.muted;
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText(hostLabel.slice(0, 50), W / 2, 1412);
  };

  useEffect(() => {
    if (!uploadedImageSrc) {
      loadedImageRef.current = null;
      drawPinCanvas();
      return;
    }
    const img = new Image();
    img.onload = () => {
      loadedImageRef.current = img;
      drawPinCanvas();
    };
    img.src = uploadedImageSrc;
  }, [uploadedImageSrc]);

  useEffect(() => {
    drawPinCanvas();
  }, [title, kicker, ctaText, destinationUrl, themeId]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedImageSrc(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDownloadPin = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `pin-${publishDate || '1000x1500'}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const cleanTags = keywords
    .split(',')
    .map(k => `#${k.trim().replaceAll(/\s+/g, '').toLowerCase()}`)
    .filter(k => k.length > 1)
    .slice(0, 6)
    .join(' ');

  const csvContent = [
    ['Title', 'Media URL', 'Pinterest board', 'Thumbnail', 'Description', 'Link', 'Publish date', 'Keywords'].join(','),
    [
      escapeCsvCell(title),
      escapeCsvCell(`${destinationUrl.replace(/\/+$/, '')}/preview.jpg`),
      escapeCsvCell(boardName),
      '""',
      escapeCsvCell(`${title} — ${kicker}. ${cleanTags}`),
      escapeCsvCell(destinationUrl),
      escapeCsvCell(publishDate),
      escapeCsvCell(keywords),
    ].join(','),
  ].join('\n');

  const handleDownloadCsv = () => {
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pinterest-bulk-${publishDate || 'pins'}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const tiktokHooks = [
    {
      id: 'pov',
      label: 'POV / Lifestyle Hook (Best for Cold Traffic)',
      caption: `POV: Getting organized before the rush starts ✨\n${title} (${kicker}). Link in bio! ${cleanTags}`,
    },
    {
      id: 'problem',
      label: 'Problem → Solution Hook',
      caption: `Stop wasting hours starting from a blank page. Grab ${title} — instant download, ready in 2 minutes. Link in bio! ${cleanTags}`,
    },
    {
      id: 'save',
      label: 'Save-for-Later Hook (Boosts Algorithm Reach)',
      caption: `Save this for later if you want ${title} ready when you need it 📌 Link in bio! ${cleanTags}`,
    },
  ];

  const handleCopy = async (id: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      <div className="space-y-5 rounded-2xl border border-border bg-card p-6 lg:col-span-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          <Sparkles className="size-4" />
          <span>1. Enter Your Product Details</span>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-foreground">Product / Pin Headline</label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-foreground">Top Badge / Kicker</label>
              <input
                type="text"
                value={kicker}
                onChange={e => setKicker(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-foreground">CTA Button Text</label>
              <input
                type="text"
                value={ctaText}
                onChange={e => setCtaText(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-foreground">Destination URL</label>
            <input
              type="url"
              value={destinationUrl}
              onChange={e => setDestinationUrl(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-foreground">Pinterest Board Name</label>
              <input
                type="text"
                value={boardName}
                onChange={e => setBoardName(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-foreground">Schedule Date</label>
              <input
                type="date"
                value={publishDate}
                onChange={e => setPublishDate(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-foreground">SEO Keywords (comma-separated)</label>
            <input
              type="text"
              value={keywords}
              onChange={e => setKeywords(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-foreground">Theme Style</label>
            <div className="grid grid-cols-2 gap-2">
              {PIN_THEMES.map(t => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setThemeId(t.id)}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition ${
                    themeId === t.id
                      ? 'border-primary bg-primary/10 text-foreground'
                      : 'border-border bg-background text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <span className="size-3 rounded-full" style={{ backgroundColor: t.accent }} />
                  <span>{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-foreground">
              Upload Product Preview Image (optional)
            </label>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-background px-4 py-3 text-xs font-medium text-muted-foreground hover:border-primary hover:text-foreground">
              <ImagePlus className="size-4" />
              <span>{uploadedImageSrc ? 'Change product image' : 'Choose JPG/PNG from your computer'}</span>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          </div>
        </div>
      </div>

      <div className="space-y-6 lg:col-span-7">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'pin' as const, label: '1000×1500 Pinterest Pin' },
            { id: 'csv' as const, label: 'Pinterest Bulk CSV' },
            { id: 'tiktok' as const, label: 'URL-Free TikTok Captions' },
          ].map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-border bg-card text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'pin' && (
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-semibold text-foreground">Live 1000×1500 (2:3) Pin Preview</h2>
                <p className="text-xs text-muted-foreground">Rendered locally in your browser — download crisp PNG at zero cost.</p>
              </div>
              <button
                type="button"
                onClick={handleDownloadPin}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
              >
                <Download className="size-3.5" />
                <span>Download PNG</span>
              </button>
            </div>
            <div className="mx-auto max-w-sm overflow-hidden rounded-xl border border-border shadow-sm">
              <canvas ref={canvasRef} width={1000} height={1500} className="h-auto w-full" />
            </div>
          </div>
        )}

        {activeTab === 'csv' && (
          <div className="space-y-4 rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-semibold text-foreground">Pinterest Bulk Create CSV</h2>
                <p className="text-xs text-muted-foreground">
                  Upload straight into Pinterest → Settings → Import content → Upload .csv file.
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadCsv}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
              >
                <Download className="size-3.5" />
                <span>Download .CSV</span>
              </button>
            </div>
            <pre className="overflow-x-auto rounded-lg border border-border bg-background p-4 text-xs text-foreground">
              {csvContent}
            </pre>
          </div>
        )}

        {activeTab === 'tiktok' && (
          <div className="space-y-4 rounded-2xl border border-border bg-card p-6">
            <div>
              <h2 className="text-sm font-semibold text-foreground">URL-Free TikTok &amp; Reels Captions</h2>
              <p className="text-xs text-muted-foreground">
                No URLs inside the caption so new TikTok accounts avoid spam suppression.
              </p>
            </div>
            {tiktokHooks.map(hook => (
              <div key={hook.id} className="rounded-xl border border-border bg-background p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold text-primary">{hook.label}</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(hook.id, hook.caption)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1 text-xs font-medium text-foreground hover:bg-card"
                  >
                    {copiedId === hook.id ? <Check className="size-3 text-emerald-600" /> : <Copy className="size-3" />}
                    <span>{copiedId === hook.id ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <p className="whitespace-pre-line text-xs leading-relaxed text-muted-foreground">{hook.caption}</p>
              </div>
            ))}
          </div>
        )}

        <div className="rounded-2xl border border-primary/25 bg-primary/5 p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-foreground">
                Want Automated Weekly Pin Batches, RSS Feeds &amp; 9:16 Lifestyle Reels?
              </h3>
              <p className="text-xs text-muted-foreground">
                Unlock Dockly All-Access (${allAccessPriceUsd.toFixed(0)}/mo) or book a Done-For-You Pin &amp; Reel Pipeline setup.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-2">
              {allAccessCheckoutUrl ? (
                <DodoCheckoutButton
                  slug="dockly-all-access-pass"
                  priceUsd={allAccessPriceUsd}
                  label={`Get All-Access — $${allAccessPriceUsd.toFixed(0)}/mo`}
                  fallbackCheckoutUrl={allAccessCheckoutUrl}
                />
              ) : null}
              <Link
                href="/services"
                className="text-center text-xs font-semibold text-primary hover:underline"
              >
                Or book Done-For-You Setup ($350) &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
