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
