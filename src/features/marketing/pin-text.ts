export interface PinTextParts {
  readonly headline: string;
  readonly sub: string;
}

export interface PinVisualTheme {
  readonly primary: string;
  readonly accent: string;
  readonly surface: string;
  readonly badge: string;
  readonly footerLabel: string;
  readonly chips: readonly string[];
}

export function pinText(title: string): PinTextParts {
  const trimmed = title.trim();
  const enDashIdx = trimmed.indexOf(' – ');
  if (enDashIdx > 0) {
    return {
      headline: trimmed.slice(0, enDashIdx).trim(),
      sub: trimmed.slice(enDashIdx + 3).trim(),
    };
  }
  const hyphenIdx = trimmed.indexOf(' - ');
  if (hyphenIdx > 0) {
    return {
      headline: trimmed.slice(0, hyphenIdx).trim(),
      sub: trimmed.slice(hyphenIdx + 3).trim(),
    };
  }
  return { headline: trimmed, sub: '' };
}

export function pinTheme(productSlug: string): PinVisualTheme {
  if (productSlug === 'mobile-detailing-planner') {
    return {
      primary: '#1B4332',
      accent: '#E09F3E',
      surface: '#F6F7F4',
      badge: 'CALCULATOR + PDF KIT',
      footerLabel: 'Excel, Google Sheets & PDF',
      chips: ['US Letter & A4', 'No Macros', 'No Subscription'],
    };
  }
  if (productSlug === 'str-welcome-guide') {
    return {
      primary: '#1E3A5F',
      accent: '#D98A4E',
      surface: '#FAF7F2',
      badge: '4-PAGE PRINTABLE PDF',
      footerLabel: 'Binder-Ready Host Guide',
      chips: ['US Letter & A4', 'Grayscale Safe', 'No Subscription'],
    };
  }
  return {
    primary: '#1D4ED8',
    accent: '#F59E0B',
    surface: '#F8FAFC',
    badge: 'BUSINESS TEMPLATE KIT',
    footerLabel: 'Instant Digital Download',
    chips: ['US Letter & A4', 'Print Ready', 'No Subscription'],
  };
}

export type PinLayoutKind = 'editorial-sheet' | 'kpi-dashboard' | 'bold-checklist';

export interface PinVariantStyle {
  readonly layout: PinLayoutKind;
  readonly primary: string;
  readonly secondary: string;
  readonly accent: string;
  readonly surface: string;
  readonly cardBg: string;
  readonly badge: string;
}

const PIN_PALETTES = [
  { primary: '#1B4332', secondary: '#2D6A4F', accent: '#E09F3E', surface: '#F6F7F4', cardBg: '#FFFFFF' },
  { primary: '#9A3412', secondary: '#C2410C', accent: '#FBBF24', surface: '#FFF7ED', cardBg: '#FFFFFF' },
  { primary: '#1E3A8A', secondary: '#2563EB', accent: '#38BDF8', surface: '#F0F6FF', cardBg: '#FFFFFF' },
  { primary: '#18181B', secondary: '#3F3F46', accent: '#F97316', surface: '#FAF9F6', cardBg: '#FFFFFF' },
  { primary: '#4C1D95', secondary: '#6D28D9', accent: '#F59E0B', surface: '#FAF5FF', cardBg: '#FFFFFF' },
  { primary: '#115E59', secondary: '#0F766E', accent: '#FBBF24', surface: '#F0FDFA', cardBg: '#FFFFFF' },
] as const;

const PIN_LAYOUTS: readonly PinLayoutKind[] = ['editorial-sheet', 'kpi-dashboard', 'bold-checklist'];

/** Deterministic trending palette + layout per pin id so scheduled pins never look like clones. */
export function pinVariant(id: string, productSlug: string): PinVariantStyle {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  }
  const palette = PIN_PALETTES[hash % PIN_PALETTES.length] ?? PIN_PALETTES[0];
  const layout = PIN_LAYOUTS[hash % PIN_LAYOUTS.length] ?? 'editorial-sheet';
  const base = pinTheme(productSlug);
  return {
    layout,
    ...palette,
    badge: base.badge,
  };
}

/** Extracts 3–4 short, pin-specific highlight bullets from the pin description/altText. */
export function pinHighlights(description: string): string[] {
  const clean = description.replace(/#\S+/g, '').replace(/\s+/g, ' ').trim();
  const sentences = clean
    .split(/(?<=[.!?])\s+/)
    .map(s => s.replace(/[.!?]+$/, '').trim())
    .filter(s => s.length >= 16);
  return (sentences.length > 0 ? sentences : [clean]).slice(0, 3);
}
