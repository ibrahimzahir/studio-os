import type { Metadata } from 'next';

export interface ProductDeliverable {
  readonly number: string;
  readonly name: string;
  readonly format: string;
  readonly summary: string;
  readonly bullets: readonly string[];
}

export interface ProductFaq {
  readonly question: string;
  readonly answer: string;
}

export interface ProductPreviewSheet {
  readonly id: string;
  readonly label: string;
  readonly caption: string;
  readonly r2Key: string;
  readonly width: number;
  readonly height: number;
}

export interface PublicProduct {
  readonly slug: string;
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly priceUsd: number;
  readonly fileCountLabel: string;
  readonly dodoProductId?: string | undefined;
  readonly checkoutUrl?: string | undefined;
  readonly audience: string;
  readonly category: string;
  readonly statusLabel: string;
  readonly ogImageR2Key: string;
  readonly ogImageAlt: string;
  readonly previewSheets: readonly ProductPreviewSheet[];
  readonly deliverables: readonly ProductDeliverable[];
  readonly highlights: readonly string[];
  readonly faqs: readonly ProductFaq[];
}

export const DEFAULT_PUBLIC_SITE_ORIGIN = 'https://studio.ibrahimzahir.com';
export const DEFAULT_R2_PUBLIC_BASE_URL = 'https://studio-assets.ibrahimzahir.com';

export function getPublicSiteOrigin(): string {
  return (process.env.PUBLIC_SITE_ORIGIN || process.env.BETTER_AUTH_URL || DEFAULT_PUBLIC_SITE_ORIGIN).replace(/\/+$/, '');
}

export function getR2PublicBaseUrl(): string {
  return (process.env.R2_PUBLIC_BASE_URL || DEFAULT_R2_PUBLIC_BASE_URL).replace(/\/+$/, '');
}

export const publicProducts: readonly PublicProduct[] = [
  {
    slug: 'mobile-detailing-planner',
    title: 'Mobile Detailing Business Planner – Calculator, Menu & Inspection Kit',
    subtitle: 'Stop guessing prices or losing profit to markup math. Quote every vehicle by target margin and run professional clipboard walkarounds — zero monthly software fees.',
    description:
      'Deterministic 3-tab Excel and Google Sheets job-costing calculator (no macros), printable tiered service menu, 1-page pre-service vehicle inspection checklist with 5-view outline, and 15-minute quick-start guide in US Letter and A4 formats.',
    priceUsd: 9.99,
    fileCountLabel: '7 files · Excel/Sheets + US Letter & A4 PDFs',
    dodoProductId: 'pdt_0NteSShLLbbgCxkc7VsUN',
    checkoutUrl: 'https://checkout.dodopayments.com/buy/pdt_0NteSShLLbbgCxkc7VsUN?quantity=1',
    audience: 'Solo operators and small-crew mobile auto detailers',
    category: 'Operations & Pricing Toolkit',
    statusLabel: 'One-Time Purchase · No Subscription',
    ogImageR2Key: 'pins/mobile-detailing/pin-04-complete-detailing-toolkit.png',
    ogImageAlt:
      'Collage preview of the 4-file Mobile Detailing Business Planner showing the printable Service Menu, 1-page Vehicle Inspection Form, and Quick-Start Guide.',
    previewSheets: [
      {
        id: 'service-menu-1',
        label: '1. Service Menu (Packages)',
        caption: 'Tiered detailing packages by vehicle size (sedan, mid-size SUV, large SUV/truck) with blank price slots.',
        r2Key: 'previews/mobile-detailing/01-service-menu-packages.png',
        width: 1275,
        height: 1650,
      },
      {
        id: 'service-menu-2',
        label: '2. Add-Ons & Exclusions',
        caption: 'Optional add-on services, upfront scope exclusions, and customer booking policies (Page 2 of Service Menu).',
        r2Key: 'previews/mobile-detailing/02-service-menu-addons.png',
        width: 1275,
        height: 1650,
      },
      {
        id: 'vehicle-inspection',
        label: '3. Vehicle Inspection Form',
        caption: '1-page clipboard walkaround sheet with 5-view exterior diagram, defect legend, interior checklist & sign-off.',
        r2Key: 'previews/mobile-detailing/03-vehicle-inspection-form.png',
        width: 1700,
        height: 2200,
      },
      {
        id: 'quick-start-1',
        label: '4. Quick-Start Setup',
        caption: '15-minute setup guide covering all 4 deliverables, spreadsheet inputs, and first-job walkaround steps.',
        r2Key: 'previews/mobile-detailing/04-quick-start-setup.png',
        width: 1275,
        height: 1650,
      },
      {
        id: 'margin-math',
        label: '5. Margin vs. Markup Math',
        caption: 'Exact target-margin pricing breakdown showing why a $100 job at 40% margin quotes at $166.67 (not $140).',
        r2Key: 'previews/mobile-detailing/05-margin-vs-markup-math.png',
        width: 1275,
        height: 1650,
      },
    ],
    deliverables: [
      {
        number: '01',
        name: 'Job Costing & Target-Margin Calculator',
        format: 'Excel (.xlsx) & Google Sheets · 3 tabs · 57 formulas',
        summary: 'Know your exact break-even cost and target-margin quote before you load the van.',
        bullets: [
          'Tracks labor hours, diluted chemical cost per ounce, mileage & monthly overhead',
          'Uses true target-margin formulas ($100 cost at 40% margin = $166.67, not $140)',
          'Zero macros or external links — works 100% offline in Excel, LibreOffice & Sheets',
        ],
      },
      {
        number: '02',
        name: 'Tiered Service Menu Template',
        format: 'Printable PDF · US Letter & A4 · 2 pages',
        summary: 'Present clean, confidence-building packages instead of texting messy price lists.',
        bullets: [
          '3 clear tiers by vehicle size: Sedan, Mid-Size SUV, and Large SUV / Truck',
          'Dedicated Page 2 for optional add-ons, upfront exclusions & booking policies',
          'Blank rate slots so you drop in your own calculator-derived prices',
        ],
      },
      {
        number: '03',
        name: 'Pre-Service Vehicle Inspection Form',
        format: '1-Page Clipboard PDF · US Letter & A4',
        summary: 'Protect your business and document pre-existing damage in 3 minutes on-site.',
        bullets: [
          'Original 5-view exterior diagram (top, left, right, front & rear) + defect legend',
          'Interior condition check, valuables check & agreed package summary',
          'Customer pre-service sign-off block with clipboard-safe 0.78 in top margin',
        ],
      },
      {
        number: '04',
        name: '15-Minute Quick-Start Guide',
        format: 'Printable PDF · US Letter & A4 · 3 pages',
        summary: 'Go from download to your first accurately priced detailing quote in 15 minutes.',
        bullets: [
          '3-step setup walkthrough for baseline costs, service menu & clipboard sheets',
          'Plain-English Margin vs. Markup reference table with worked examples',
          'Grayscale & color print settings for crisp office or home printing',
        ],
      },
    ],
    highlights: [
      'Deterministic spreadsheet formulas — no macros, no external links, works offline',
      'Both US Letter (8.5 × 11 in) and A4 (210 × 297 mm) print-ready PDFs included',
      'Tested for clean black-and-white clipboard printing as well as color',
      'One-time download — zero recurring SaaS subscriptions',
    ],
    faqs: [
      {
        question: 'Does the calculator work in both Microsoft Excel and Google Sheets?',
        answer: 'Yes. The workbook uses standard deterministic spreadsheet formulas with zero macros and zero external links, so it opens cleanly in Excel, Google Sheets, and LibreOffice Calc.',
      },
      {
        question: 'Are both US Letter and A4 paper sizes included?',
        answer: 'Yes. Every PDF (Service Menu, 1-Page Vehicle Inspection Form, and Quick-Start Guide) is included in both US Letter (8.5 × 11 in) and international A4 (210 × 297 mm) formats.',
      },
      {
        question: 'Will the forms print clearly on a black-and-white printer?',
        answer: 'Yes. Every sheet was designed and verified in grayscale with high-contrast lines and a generous top clipboard margin so you can print stacks cheaply for daily jobs.',
      },
      {
        question: 'Is this a monthly subscription?',
        answer: 'No. It is a single one-time purchase with instant digital file download and no recurring fees.',
      },
    ],
  },
  {
    slug: 'str-welcome-guide',
    title: 'Airbnb & Short-Term Rental Guest Welcome Book – 4-Page Printable PDF',
    subtitle: 'Cut down repetitive guest messages with a clean, binder-ready welcome guide covering Wi-Fi, house rules, appliances, local recommendations, and a 5-minute checkout checklist.',
    description:
      '4-page printable Airbnb and short-term rental guest welcome book in both US Letter and A4 formats. Includes Page 1 Welcome, Wi-Fi & Emergency Contacts; Page 2 House Rules & Appliance Quick-Start; Page 3 Local Dining & Essentials Guide; and Page 4 Guest Checkout & Host Turnover Checklist.',
    priceUsd: 19.99,
    fileCountLabel: '2 files · US Letter & A4 Printable PDFs (4 pages each)',
    audience: 'Airbnb, Vrbo, and independent short-term rental hosts',
    category: 'Hospitality & Host Operations',
    statusLabel: 'One-Time Purchase · No Subscription',
    ogImageR2Key: 'pins/str-welcome-guide/pin-01-airbnb-welcome-book-template.png',
    ogImageAlt:
      'Preview of the 4-page printable Airbnb & Short-Term Rental Guest Welcome Book showing Wi-Fi, house rules, local favorites, and checkout checklist pages.',
    previewSheets: [
      {
        id: 'str-welcome-1',
        label: '1. Welcome, Wi-Fi & Contacts',
        caption: 'Property greeting, Wi-Fi network/password, check-in/check-out times, and host + local emergency contacts.',
        r2Key: 'previews/str-welcome-guide/01-welcome-wifi-contacts.png',
        width: 1275,
        height: 1650,
      },
      {
        id: 'str-rules-2',
        label: '2. House Rules & Appliances',
        caption: 'Essential house rules, quiet hours, parking, plus quick-start boxes for HVAC, TV remotes, coffee maker, and trash.',
        r2Key: 'previews/str-welcome-guide/02-house-rules-appliances.png',
        width: 1275,
        height: 1650,
      },
      {
        id: 'str-local-3',
        label: '3. Local Favorites & Essentials',
        caption: 'Structured tables for coffee, dining, takeout, supermarkets, pharmacies, transit, and host insider tips.',
        r2Key: 'previews/str-welcome-guide/03-local-favorites-guide.png',
        width: 1275,
        height: 1650,
      },
      {
        id: 'str-checkout-4',
        label: '4. Checkout & Turnover Checklist',
        caption: '5-minute guest departure checklist plus an internal host restock and damage/maintenance turnover check.',
        r2Key: 'previews/str-welcome-guide/04-checkout-turnover-checklist.png',
        width: 1275,
        height: 1650,
      },
    ],
    deliverables: [
      {
        number: '01',
        name: 'Welcome, Wi-Fi & Emergency Contacts (Page 1)',
        format: 'Printable PDF · US Letter & A4',
        summary: 'Put the top questions guests ask on arrival right on the opening page.',
        bullets: [
          'Dedicated boxes for property address, personal welcome note, Wi-Fi SSID & password',
          'Check-in access code and check-out time highlighted at a glance',
          'Side-by-side Host/Co-Host contact block and Local Emergencies (hospital, 24h pharmacy)',
        ],
      },
      {
        number: '02',
        name: 'House Rules & Home Systems Quick-Start (Page 2)',
        format: 'Printable PDF · US Letter & A4',
        summary: 'Prevent avoidable thermostat, TV, and parking confusion with clear instructions.',
        bullets: [
          'Essential house rules covering quiet hours, registered guests, smoking, pets & security',
          'Four structured quick-start cards: Heating & AC, TV/Streaming, Kitchen/Coffee, Trash/Laundry',
          'Clean open fields ready to fill in once and slip into a binder sleeve',
        ],
      },
      {
        number: '03',
        name: 'Local Favorites & Essentials Guide (Page 3)',
        format: 'Printable PDF · US Letter & A4',
        summary: 'Share your best neighborhood spots without writing long welcome messages.',
        bullets: [
          'Curated dining & coffee table (coffee, brunch, dinner, takeout) with distance & host tip',
          'Practical essentials table for supermarket, pharmacy, transit/taxi, and nearby walks',
          'Dedicated Insider Tip box to personalize for your neighborhood',
        ],
      },
      {
        number: '04',
        name: 'Guest Checkout & Host Turnover Checklist (Page 4)',
        format: 'Printable PDF · US Letter & A4',
        summary: 'Keep departures smooth for guests and resets consistent for cleaners.',
        bullets: [
          '6-item guest departure checklist (dishes, towels, trash, thermostat, chargers, keys)',
          'Internal host turnover quick-check for essentials restock and damage/maintenance review',
          'Tested for crisp color and black-and-white home or office printing',
        ],
      },
    ],
    highlights: [
      '4 coordinated pages covering arrival, house rules, local tips, and checkout',
      'Includes both US Letter (8.5 × 11 in) and A4 (210 × 297 mm) print-ready PDFs',
      'Clean, binder-ready layout tested in both color and black-and-white grayscale',
      'One-time download — print for as many properties or binders as you host',
    ],
    faqs: [
      {
        question: 'Are both US Letter and A4 paper sizes included?',
        answer: 'Yes. The download includes both US Letter (8.5 × 11 in) for North American hosts and international A4 (210 × 297 mm) PDFs.',
      },
      {
        question: 'Will it print clearly in black and white?',
        answer: 'Yes. Every page uses high-contrast typography and structured borders verified for grayscale printing as well as full color.',
      },
      {
        question: 'Can I use this for Airbnb, Vrbo, or direct bookings?',
        answer: 'Yes. The layout is brand-neutral and works for any short-term rental, guesthouse, cabin, or vacation apartment.',
      },
      {
        question: 'Is this a monthly subscription?',
        answer: 'No. It is a single one-time purchase with instant digital file download and no recurring fees.',
      },
    ],
  },
  {
    slug: 'small-business-bookkeeping',
    title: 'Small Business Bookkeeping & P&L Spreadsheet Kit – Excel & Google Sheets',
    subtitle: 'Track every dollar of income, expenses, and tax deductions in one automated workbook — built as a clean one-time alternative to monthly accounting software.',
    description:
      'Automated monthly and annual Profit & Loss (P&L) dashboard, income & expense transaction log, tax-category summary, and invoice tracker in Google Sheets and Excel (no macros), plus printable US Letter & A4 quick-start PDF.',
    priceUsd: 14.99,
    fileCountLabel: '2 files · Excel/Sheets + Quick-Start PDF',
    dodoProductId: 'pdt_0Ntl0SoVsjJNshWgSz0zS',
    checkoutUrl: 'https://checkout.dodopayments.com/buy/pdt_0Ntl0SoVsjJNshWgSz0zS?quantity=1',
    audience: 'Small business owners, solopreneurs, and side-hustle founders',
    category: 'Bookkeeping & Finance Spreadsheets',
    statusLabel: 'One-Time Purchase · No Subscription',
    ogImageR2Key: 'pins/mobile-detailing/pin-01-job-costing-calculator.png',
    ogImageAlt: 'Preview of the Small Business Bookkeeping & P&L Spreadsheet Kit.',
    previewSheets: [],
    deliverables: [
      {
        number: '01',
        name: 'Automated P&L Dashboard',
        format: 'XLSX + Google Sheets',
        summary: 'Monthly and annual revenue, expense, and net profit overview.',
        bullets: [
          'Zero-macro native formulas (SUMIFS) that work in Excel & Google Sheets',
          'Automatic monthly breakdown and category expense totals',
          'Built-in profit margin and cash-flow summary cards',
        ],
      },
      {
        number: '02',
        name: 'Income & Expense Transaction Log',
        format: 'XLSX + Google Sheets',
        summary: 'Plug-and-play ledger designed for fast weekly updates.',
        bullets: [
          'Dropdown tax categories for clean year-end tax prep',
          'Supports bank CSV copy-paste without breaking formulas',
        ],
      },
      {
        number: '03',
        name: 'Tax-Prep & Quick-Start Guide',
        format: 'US Letter & A4 PDF',
        summary: '5-minute setup checklist with sample entries.',
        bullets: [
          'Step-by-step category mapping for Schedule C style summaries',
          'Crisp print-verified checklist for weekly 10-minute bookkeeping',
        ],
      },
    ],
    highlights: [
      'Google Sheets & Excel compatible (no VBA macros)',
      'Automated monthly Profit & Loss & tax category summary',
      'Clean one-time purchase — zero monthly accounting fees',
      'Includes 5-minute quick-start setup guide with sample data',
    ],
    faqs: [
      {
        question: 'Does this bookkeeping spreadsheet work in both Excel and Google Sheets?',
        answer: 'Yes. It uses clean native formulas with zero macros so both Google Sheets and Microsoft Excel calculate automatically.',
      },
      {
        question: 'Is this a monthly subscription?',
        answer: 'No. Pay once and use the workbook across as many tax years as you like.',
      },
    ],
  },
  {
    slug: 'freelancer-client-os',
    title: 'Freelancer Invoice, Client Onboarding & Tax Kit – Templates & Tracker',
    subtitle: 'Look polished from first proposal to final payment. Minimalist invoice, client welcome packet, rate calculator, and quarterly tax checklist in one kit.',
    description:
      'Complete freelancer operating kit: automated project rate & margin calculator, minimalist printable/fillable invoice template, client onboarding welcome packet, and quarterly tax prep checklist in Excel, Google Sheets, US Letter & A4 PDFs.',
    priceUsd: 12.99,
    fileCountLabel: '2 files · Excel/Sheets + 2-Page PDF',
    dodoProductId: 'pdt_0Ntl0mpAPBfscmbFW0YKi',
    checkoutUrl: 'https://checkout.dodopayments.com/buy/pdt_0Ntl0mpAPBfscmbFW0YKi?quantity=1',
    audience: 'Freelancers, consultants, designers, and solo service providers',
    category: 'Freelancer Operations & Client Kits',
    statusLabel: 'One-Time Purchase · No Subscription',
    ogImageR2Key: 'pins/str-welcome-guide/pin-01-airbnb-welcome-book-template.png',
    ogImageAlt: 'Preview of the Freelancer Invoice, Client Onboarding & Tax Kit.',
    previewSheets: [],
    deliverables: [
      {
        number: '01',
        name: 'Minimalist Invoice & Payment Tracker',
        format: 'US Letter & A4 PDF + Sheets',
        summary: 'Clean, client-ready invoice paired with an unpaid-invoice log.',
        bullets: [
          'Clear line-item billing, payment terms, and late-fee policy block',
          'Tracks sent, pending, and paid invoices in one view',
        ],
      },
      {
        number: '02',
        name: 'Client Onboarding Welcome Packet',
        format: 'US Letter & A4 PDF',
        summary: 'Set scope, communication hours, and milestones on Day 1.',
        bullets: [
          'Prevents scope creep with clear revision and timeline expectations',
          'Print-verified in both color and grayscale',
        ],
      },
      {
        number: '03',
        name: 'Freelance Rate & Quarterly Tax Sheet',
        format: 'XLSX + Google Sheets',
        summary: 'Price projects by target hourly net and set aside tax automatically.',
        bullets: [
          'Factor billable vs. admin hours before quoting a flat-rate project',
          'Quarterly estimated tax reserve tracker included',
        ],
      },
    ],
    highlights: [
      'Client-ready minimalist invoice & onboarding packet',
      'Project rate calculator built for real billable hours',
      'Quarterly tax reserve & deduction checklist',
      'US Letter & A4 print-verified, zero recurring software fees',
    ],
    faqs: [
      {
        question: 'Can I customize the invoice and onboarding pages with my own business details?',
        answer: 'Yes. Editable spreadsheet and printable PDF formats let you fill in your business name, terms, and rates cleanly.',
      },
      {
        question: 'Do I need paid software to open the kit?',
        answer: 'No. Everything opens in free Google Sheets, Microsoft Excel, or any standard PDF reader.',
      },
    ],
  },
  {
    slug: 'etsy-seller-profit-tracker',
    title: 'Etsy & E-Commerce Fee, COGS & Profit Margin Tracker – Sheets & Excel',
    subtitle: 'Know your real net profit after listing fees, transaction fees, shipping labels, and material costs — stop guessing which products actually make money.',
    description:
      'E-commerce profit and inventory tracker for Etsy, Shopify, and digital/handmade sellers. Calculates listing fees, payment processing, shipping, Cost of Goods Sold (COGS), and net profit margin per product in Google Sheets and Excel.',
    priceUsd: 12.99,
    fileCountLabel: '2 files · Excel/Sheets + Pricing Guide PDF',
    dodoProductId: 'pdt_0Ntl0DU6dl9csrHKTVRBY',
    checkoutUrl: 'https://checkout.dodopayments.com/buy/pdt_0Ntl0DU6dl9csrHKTVRBY?quantity=1',
    audience: 'Etsy sellers, Shopify store owners, and digital/handmade creators',
    category: 'E-Commerce Pricing & Profit Calculators',
    statusLabel: 'One-Time Purchase · No Subscription',
    ogImageR2Key: 'pins/mobile-detailing/pin-04-complete-detailing-toolkit.png',
    ogImageAlt: 'Preview of the Etsy & E-Commerce Fee, COGS & Profit Margin Tracker.',
    previewSheets: [],
    deliverables: [
      {
        number: '01',
        name: 'Fee & Profit Margin Calculator',
        format: 'XLSX + Google Sheets',
        summary: 'Model listing, transaction, offsite-ad, and payment fees before pricing.',
        bullets: [
          'Shows exact break-even price and net margin % per SKU',
          'Works for both physical shipped goods and zero-shipping digital downloads',
        ],
      },
      {
        number: '02',
        name: 'COGS & Inventory Log',
        format: 'XLSX + Google Sheets',
        summary: 'Track material costs, packaging, and stock levels.',
        bullets: [
          'Calculates unit cost per item from bulk supply purchases',
          'Highlights top-margin bestsellers vs. low-profit SKUs',
        ],
      },
    ],
    highlights: [
      'Accounts for marketplace fees, shipping, and COGS automatically',
      'Works for both physical handmade shops and digital templates',
      'Zero macros — works cleanly in Google Sheets and Excel',
      'Includes quick-start pricing strategy guide PDF',
    ],
    faqs: [
      {
        question: 'Does this work for digital-only Etsy or Gumroad shops?',
        answer: 'Yes. Set shipping and physical packaging to zero and the calculator tracks platform fees and net margin per digital sale.',
      },
      {
        question: 'Are the formulas locked or editable?',
        answer: 'Summary formulas are cleanly structured and you can adjust fee percentages anytime if a marketplace updates its rates.',
      },
    ],
  },
  {
    slug: 'maldives-tourist-trip-os',
    title: 'Maldives Tourist Trip OS – Hidden Tax, Transfer & Split-Stay Kit',
    subtitle: 'See the real out-the-door Maldives trip cost before you book. Avoid +28.7% tax surprises, Friday ferry traps, IMUGA scam sites, and $500+ transfer shocks.',
    description:
      'Complete Maldives visitor planning kit: zero-macro Excel & Google Sheets budget calculator (10% Service Charge, 17% TGST, Green Tax, MVR conversion & Split-Stay comparison), 7-island MLE transfer guide, and 4-page printable Visitor Essentials PDF.',
    priceUsd: 12.99,
    fileCountLabel: '2 files · Excel/Sheets + 4-Page Visitor Guide PDF',
    dodoProductId: 'pdt_0Ntl0dDKcnIdSCjqXQ0QG',
    checkoutUrl: 'https://checkout.dodopayments.com/buy/pdt_0Ntl0dDKcnIdSCjqXQ0QG?quantity=1',
    audience: 'First-time Maldives travelers, honeymooners, and budget split-stay planners',
    category: 'Travel Budget & Island Logistics Kits',
    statusLabel: 'One-Time Purchase · No Subscription',
    ogImageR2Key: 'pins/str-welcome-guide/pin-01-airbnb-welcome-book-template.png',
    ogImageAlt: 'Preview of the Maldives Tourist Trip OS budget calculator and visitor guide.',
    previewSheets: [],
    deliverables: [
      {
        number: '01',
        name: 'Maldives Trip Budget & Hidden Tax Calculator',
        format: 'XLSX + Google Sheets',
        summary: 'Calculates true out-the-door cost across local islands, split-stays, and resorts.',
        bullets: [
          'Computes compounded 10% Service Charge + 17% TGST + Green Tax automatically',
          'Includes 7-island MLE transfer planner & USD-to-MVR (15.42) conversion',
          'Side-by-side Local Island vs. Split-Stay vs. Full Resort savings comparison',
        ],
      },
      {
        number: '02',
        name: 'Maldives Visitor Essentials Guide',
        format: '4-Page Printable PDF',
        summary: 'Arrival, IMUGA, cash, Friday ferry rules, Bikini Beach etiquette & packing list.',
        bullets: [
          'Free official IMUGA portal rules & crisp post-2013 USD bill requirements',
          'Sample 7-day Split-Stay itinerary & carry-on packing checklist',
        ],
      },
    ],
    highlights: [
      'Prevents hidden +28.7% compounded tax & seaplane transfer surprises',
      'Covers local island rules (Bikini Beach, Friday ferries, no-alcohol zones)',
      'Zero macros — works cleanly in Google Sheets and Microsoft Excel',
      'Includes 4-page print-ready PDF survival guide for offline travel',
    ],
    faqs: [
      {
        question: 'Does this cover both local islands and private resorts?',
        answer: 'Yes. You can compare local guesthouses (like Maafushi, Ukulhas, Dhigurah), private resorts, or a Smart Split-Stay combining both.',
      },
      {
        question: 'Can I use the PDF and spreadsheet offline while traveling?',
        answer: 'Yes. Once downloaded, both the Excel workbook and 4-page PDF work completely offline on your laptop or phone.',
      },
    ],
  },
  {
    slug: 'ramadan-2027-family-pro-bundle',
    title: 'Ramadan 2027 Aesthetic Planner & Journal Bundle – 82 Pages (Printable + iPad PDF)',
    subtitle: 'Minimal cream, sand & sage Ramadan 2027 planner: 114-Surah checklist, 30 daily Dua pages, 3 Ashra planners, Salah & Taraweeh trackers, Suhoor meals, Zakat log, Eid & Kids charts.',
    description:
      '82-page printable & iPad/GoodNotes Ramadan 2027 Planner & Journal Bundle (US Letter PDF): Ramadan Calendar, 30-Day Circles, 114-Surah Checklist, 30-Juz Grid, 30 Daily Pages with Duas, 3 Ashra Planners, Laylatul Qadr guide, Meal/Grocery/Zakat logs, Eid 6-page pack & Kids charts.',
    priceUsd: 4.99,
    fileCountLabel: '82-page aesthetic PDF · Printable + GoodNotes/iPad',
    dodoProductId: 'pdt_0NtlYmQd72uGBgWfHpwYE',
    checkoutUrl: 'https://checkout.dodopayments.com/buy/pdt_0NtlYmQd72uGBgWfHpwYE?quantity=1',
    audience: 'Muslim families, parents, and homeschoolers preparing for Ramadan 2027',
    category: 'Noor Family Studio · Seasonal Printables',
    statusLabel: 'One-Time Purchase · No Subscription',
    ogImageR2Key: 'pins/str-welcome-guide/pin-01-airbnb-welcome-book-template.png',
    ogImageAlt: 'Preview of the Ramadan 2027 Family Pro Bundle by Noor Family Studio.',
    previewSheets: [],
    deliverables: [
      {
        number: '01',
        name: '30-Day Quran Khatm, Salah & Kids Star Charts',
        format: 'Printable PDF (US Letter & A4)',
        summary: 'Visual daily worship, good-deed, and first-fast tracking for the whole family.',
        bullets: [
          '30-day Quran Khatm reading grid & daily Salah tracker',
          'Screen-free kids’ good-deed, fasting star chart, and gratitude prompts',
        ],
      },
      {
        number: '02',
        name: 'Suhoor/Iftar Meal Plan, Zakat Log & Eid Checklist',
        format: 'Printable PDF (US Letter & A4)',
        summary: 'Practical kitchen, charity, and Eid prep sheets in one coordinated bundle.',
        bullets: [
          '10-minute Suhoor & Iftar weekly meal planning + grocery sheets',
          'Simple 2.5% Zakat calculation worksheet, Sadaqah log & Eid gift budget',
        ],
      },
    ],
    highlights: [
      '19 coordinated printable pages for adults and children',
      'Works cleanly printed at home or annotated on GoodNotes / iPad',
      'Includes US Letter and A4 sizing with zero recurring fees',
    ],
    faqs: [
      {
        question: 'Can I print multiple copies for all my kids?',
        answer: 'Yes. Once purchased, you can print as many copies as you need for your household.',
      },
      {
        question: 'Does it work on iPad / GoodNotes as well as paper?',
        answer: 'Yes. It is delivered as a clean high-resolution PDF that works both printed and in tablet annotation apps.',
      },
    ],
  },
  {
    slug: 'little-stars-kids-ramadan-eid-2027-bundle',
    title: 'Little Stars Kids & Girls Ramadan & Eid 2027 Bundle (32 Pages + 16 Stickers)',
    subtitle: 'Sweet pastel activity book & planner for ages 5–12: 30-day star countdown, prayer & water-drop trackers, Good Deed Jar, puzzles, 16 transparent stickers & 2 Eid money envelopes.',
    description:
      '32-page pastel printable Ramadan & Eid 2027 Activity Book & Planner for kids and girls (ages 5–12) plus 16 transparent 300-DPI PNG stickers, word search, masjid maze, coloring pages, 2 printable Eid money envelopes (including Color-Your-Own), 6 Eid gift tags, and Certificate of Achievement.',
    priceUsd: 4.99,
    fileCountLabel: '32-page printable PDF + 16 transparent 300-DPI PNG stickers',
    dodoProductId: 'pdt_0Nu3R8XSarpSPZHWTROte',
    checkoutUrl: 'https://checkout.dodopayments.com/buy/pdt_0Nu3R8XSarpSPZHWTROte?quantity=1',
    audience: 'Muslim parents, teachers, and kids ages 5–12 preparing for Ramadan & Eid 2027',
    category: 'Noor Family Studio · Kids & Seasonal Printables',
    statusLabel: 'One-Time Purchase · Instant ZIP Download',
    ogImageR2Key: 'pins/str-welcome-guide/pin-01-airbnb-welcome-book-template.png',
    ogImageAlt: 'Little Stars Kids & Girls Ramadan & Eid 2027 Bundle preview.',
    previewSheets: [],
    deliverables: [
      {
        number: '01',
        name: '32-Page Pastel Kids Activity Book & Planner PDF',
        format: 'Printable A4 PDF (unlimited home copies)',
        summary: '30-day star countdown, daily prayer/hydration/mood logs, Good Deed Jar, word search, maze & coloring pages.',
        bullets: [
          'Includes 2 printable Eid Money Envelopes (pastel + Color-Your-Own)',
          'Includes 6 Eid Gift Tags & Ramadan Little Star Certificate',
        ],
      },
      {
        number: '02',
        name: '16 Cute Pastel 300-DPI PNG Stickers',
        format: 'Transparent PNG folder + printable sticker sheet',
        summary: 'Smiling crescent, pastel mosque, little girl & boy, reward medals & Eid cupcake.',
        bullets: [
          'Print on home sticker paper or use in GoodNotes / Canva',
        ],
      },
    ],
    highlights: [
      '32 pastel pages designed specifically for kids & girls ages 5–12',
      'Includes Color-Your-Own Eid money envelope + 16 transparent PNG stickers',
      'Print unlimited copies for your home or Islamic school classroom',
    ],
    faqs: [
      {
        question: 'What age group is Little Stars designed for?',
        answer: 'Ages 5–12. Younger kids love the coloring pages, stickers, and star countdown; older kids enjoy the daily prayer, hydration, and Good Deed Jar logs.',
      },
    ],
  },
  {
    slug: 'noor-ramadan-eid-watercolor-clipart-pack',
    title: 'Noor Ramadan & Eid Watercolor Clipart Pack (48 Transparent 300-DPI PNGs)',
    subtitle: '48 studio-grade 300-DPI transparent watercolor PNGs & calligraphy badges in navy, emerald, gold & cream — with Unlimited Commercial Use for POD, cards, stickers & crafts.',
    description:
      '48 high-resolution 300-DPI transparent PNG watercolor illustrations and hand-lettered Ramadan & Eid calligraphy badges (lanterns, crescent moons, prayer rug, Quran on rehal, dates, Arabic coffee pot, gift boxes, Eid envelopes, plus 16 lettering badges) with Unlimited Commercial Use.',
    priceUsd: 4.99,
    fileCountLabel: '48 transparent 300-DPI PNGs · Unlimited Commercial Use',
    dodoProductId: 'pdt_0Nu3RgDdry5eqJyRGUKAW',
    checkoutUrl: 'https://checkout.dodopayments.com/buy/pdt_0Nu3RgDdry5eqJyRGUKAW?quantity=1',
    audience: 'Crafters, Etsy/POD sellers, teachers, card makers & GoodNotes journalers',
    category: 'Noor Family Studio · Clipart & Stickers',
    statusLabel: 'One-Time Purchase · Commercial Use Included',
    ogImageR2Key: 'pins/str-welcome-guide/pin-01-airbnb-welcome-book-template.png',
    ogImageAlt: 'Noor Ramadan & Eid Watercolor Clipart 48-PNG Pack preview.',
    previewSheets: [],
    deliverables: [
      {
        number: '01',
        name: '48 Transparent 300-DPI PNG Illustrations & Badges',
        format: 'ZIP archive with 48 clean cutout PNGs',
        summary: '32 Ramadan & Eid watercolor objects/decor + 16 hand-lettered typography badges.',
        bullets: [
          'True transparent backgrounds — zero white boxes around artwork',
          'Works in Canva, GoodNotes, Cricut, Silhouette, Procreate & Photoshop',
        ],
      },
    ],
    highlights: [
      '48 cohesive navy, emerald, gold & cream watercolor PNGs at 300 DPI',
      'Unlimited Commercial Use License included for mugs, shirts, cards & client work',
      'Instant ZIP download under 20 MB',
    ],
    faqs: [
      {
        question: 'Can I sell mugs, cards, or stickers made with this clipart?',
        answer: 'Yes. Unlimited Commercial Use is included for finished physical or end products (you just cannot resell the raw PNG files as standalone clipart).',
      },
    ],
  },
  {
    slug: 'maldives-guesthouse-welcome-kit',
    title: 'Maldives Guesthouse Welcome Book & Direct-Quote Kit (B2B)',
    subtitle: 'Cut repetitive WhatsApp questions and save 15%–18% OTA commissions on direct bookings. Tailored for local island guesthouses across Maafushi, Ukulhas, Dhigurah & Thulusdhoo.',
    description:
      'Complete B2B kit for Maldives local island guesthouses: 4-page printable Guest Welcome Book (Wi-Fi, MLE speedboat times, Bikini Beach rules, excursions, IMUGA & checkout) plus zero-macro Excel/Google Sheets Direct-Quote & Tax Calculator (10% Service Charge, 17% TGST, $6 Green Tax & MVR).',
    priceUsd: 19.99,
    fileCountLabel: '2 files · Excel/Sheets Quote Calc + 4-Page Guest Binder PDF',
    dodoProductId: 'pdt_0NtmnRchYyv09FmyOorWE',
    checkoutUrl: 'https://checkout.dodopayments.com/buy/pdt_0NtmnRchYyv09FmyOorWE?quantity=1',
    audience: 'Maldives guesthouse owners, boutique island hotels, and local tour operators',
    category: 'Hospitality & Maldives B2B Toolkits',
    statusLabel: 'One-Time Purchase · No Subscription',
    ogImageR2Key: 'pins/str-welcome-guide/pin-01-airbnb-welcome-book-template.png',
    ogImageAlt: 'Preview of the Maldives Guesthouse Welcome Book and Direct-Quote Calculator.',
    previewSheets: [],
    deliverables: [
      {
        number: '01',
        name: 'Direct-Booking Quote & OTA Savings Calculator',
        format: 'XLSX + Google Sheets',
        summary: 'Quote direct WhatsApp inquiries in seconds with all Maldives taxes included.',
        bullets: [
          'Auto-calculates 10% Service Charge + 17% TGST + $6 Green Tax + Speedboat transfers',
          'Shows exact 15%–18% OTA commission saved per direct booking',
        ],
      },
      {
        number: '02',
        name: '4-Page Maldives Guesthouse Welcome Book',
        format: 'Printable PDF',
        summary: 'Room-ready guest binder covering Wi-Fi, boat times, Bikini Beach, and excursions.',
        bullets: [
          'Includes Friday ferry reminders, Bikini Beach etiquette, and IMUGA departure check',
          'Helps reception upsell snorkeling, sandbank, and fishing excursions',
        ],
      },
    ],
    highlights: [
      'Built specifically for Maldives local island guesthouse operations',
      'Helps convert WhatsApp inquiries into direct bookings without OTA fees',
      'Zero macros — works in Excel, Google Sheets, and any PDF printer',
    ],
    faqs: [
      {
        question: 'Can we get a custom-branded version with our guesthouse logo and boat times?',
        answer: 'Yes! Visit /maldives-guesthouses for our $350 Done-For-You branded guesthouse setup.',
      },
    ],
  },
  {
    slug: '2027-book-bingo-reading-journal',
    title: '2027 Book Bingo & Aesthetic Reading Journal Bundle (36 Pages + 24 Stickers)',
    subtitle: 'Track every book you read in 2027 with 5 themed Book Bingo boards, a 40-book coloring bookshelf, 12 monthly logs, 10 review pages, and 24 bookish PNG stickers.',
    description:
      'Complete 36-page Printable + GoodNotes iPad Reading Journal bundle for 2027. Includes Classic, Romance, Fantasy, Mystery & Growth Book Bingo 5x5 boards, 40-book Bookshelf Tracker, 50-book master log, TBR & quotes pages, and 24 transparent PNG stickers.',
    priceUsd: 4.99,
    fileCountLabel: '1 ZIP · 36-Page PDF + 24 PNG Stickers',
    dodoProductId: 'pdt_0NvQ3g1AUJSPglFhujiUz',
    checkoutUrl: 'https://checkout.dodopayments.com/buy/pdt_0NvQ3g1AUJSPglFhujiUz?quantity=1',
    audience: 'BookTok readers, GoodNotes users & printable journal lovers',
    category: 'Reading & Personal Growth Printables',
    statusLabel: 'One-Time Purchase · Instant Download',
    ogImageR2Key: 'book-bingo-2027/previews/pin-02-book-bingo-2027-journal-bundle.jpg',
    ogImageAlt: '2027 Book Bingo & 36-Page Reading Journal printable bundle preview.',
    previewSheets: [],
    deliverables: [
      {
        number: '01',
        name: '36-Page 2027 Book Bingo & Reading Journal PDF',
        format: 'Printable US Letter & GoodNotes PDF',
        summary: '5 themed 5x5 Book Bingo boards, 40-book coloring bookshelf, 12 monthly logs, 50-book log & 10 review sheets.',
        bullets: [
          'Includes Classic, Romance, Fantasy, Mystery & Non-Fiction Book Bingo cards',
          'Clean US Letter layout ready for home printing or GoodNotes on iPad',
        ],
      },
      {
        number: '02',
        name: '24 Bookish Pastel PNG Stickers',
        format: '24 Individual PNGs',
        summary: 'Pre-cropped bookish stickers (5 Stars, BookTok, TBR, Plot Twist, Cozy Read & genres).',
        bullets: [
          'Ready for GoodNotes, Notability, or printable sticker paper',
        ],
      },
    ],
    highlights: [
      'Instant digital download — no subscription',
      'Includes free 2-page starter preview at /book-bingo-2027/freebie',
      'Works on iPad GoodNotes/Notability or any home printer',
    ],
    faqs: [
      {
        question: 'Can I use this on my iPad in GoodNotes as well as printing it?',
        answer: 'Yes! The 36-page PDF imports straight into GoodNotes or Notability and prints cleanly on US Letter or A4 (fit-to-page).',
      },
    ],
  },
  {
    slug: '2027-vision-life-binder',
    title: '2027 Vision & Life Goal Binder — 32-Page Printable Kit + 16 Stickers',
    subtitle: 'Build a calmer, more intentional 2027 across 8 core life areas — Health, Honest Finances, Career, Faith & Gratitude, Family & Home, Growth, Travel, and Creative Projects.',
    description:
      'Complete 32-page Printable + GoodNotes 2027 Vision & Life Binder with 8 Life Area worksheets, 40 Intentional Habits checklist, Home/Digital/Budget reset sheets, 12 monthly focus logs, 4 quarterly reviews, and 16 PNG stickers.',
    priceUsd: 5.99,
    fileCountLabel: '1 ZIP · 32-Page PDF + 16 PNG Stickers',
    dodoProductId: 'pdt_0NvQ4DElRZTp3HMVja8rI',
    checkoutUrl: 'https://checkout.dodopayments.com/buy/pdt_0NvQ4DElRZTp3HMVja8rI?quantity=1',
    audience: 'Goal-setters, students, professionals & intentional planners',
    category: 'Goal Setting & Life Organization',
    statusLabel: 'One-Time Purchase · Instant Download',
    ogImageR2Key: 'vision-binder-2027/previews/pin-03-vision-binder-full-kit.jpg',
    ogImageAlt: '2027 Vision & Life Goal Binder 32-page printable bundle preview.',
    previewSheets: [],
    deliverables: [
      {
        number: '01',
        name: '32-Page 2027 Vision & Life Binder PDF',
        format: 'Printable US Letter & GoodNotes PDF',
        summary: '8 Life Area worksheets, 40 Intentional Habits checklist, Home/Digital/Budget resets & 12 monthly logs.',
        bullets: [
          'Includes 4 quarterly review pages and 3 vision collage grid pages',
          '100% clutter-free, ethical, family-safe layouts',
        ],
      },
      {
        number: '02',
        name: '16 Goal & Category PNG Stickers',
        format: '16 Individual PNGs',
        summary: 'Clean digital stickers for GoodNotes or printable binder tabs.',
        bullets: [
          'Matches the linen, forest, clay, and navy palette of the binder',
        ],
      },
    ],
    highlights: [
      'Covers 8 core life areas with measurable milestones',
      'Includes free 2-page Goal Map & 40 Habits PDF at /vision-binder-2027/freebie',
      'Works for ring binders, home printers, or iPad GoodNotes',
    ],
    faqs: [
      {
        question: 'Is this printable at home and usable on iPad?',
        answer: 'Yes — the 32-page PDF works in GoodNotes/Notability and prints cleanly for any standard ring binder.',
      },
    ],
  },
];

export function getPublicProductBySlug(slug: string): PublicProduct | undefined {
  return publicProducts.find(product => product.slug === slug);
}

export function buildProductOgMetadata(
  product: PublicProduct,
  siteOrigin: string = getPublicSiteOrigin(),
  r2BaseUrl: string = getR2PublicBaseUrl(),
): Metadata {
  const cleanSite = siteOrigin.replace(/\/+$/, '');
  const cleanR2 = r2BaseUrl.replace(/\/+$/, '');
  const canonicalUrl = `${cleanSite}/products/${product.slug}`;
  const ogImageUrl = `${cleanR2}/${product.ogImageR2Key}`;

  return {
    title: product.title,
    description: product.description,
    robots: { index: true, follow: true },
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: 'website',
      title: product.title,
      description: product.description,
      url: canonicalUrl,
      siteName: 'Studio OS',
      images: [
        {
          url: ogImageUrl,
          width: 1000,
          height: 1500,
          alt: product.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: product.title,
      description: product.description,
      images: [ogImageUrl],
    },
  };
}
