/**
 * Pinterest RSS Auto-Publish Schedule
 *
 * Non-negotiable rules (see pinterest-marketing playbook):
 * 1. NEVER change `id`, `productSlug`, or `publishAt` of a pin after it has been published.
 *    The `id` is the RSS `<guid>`; changing it republishes a duplicate pin.
 * 2. One unique `r2Key` (1000x1500 PNG/JPG under 500 KB) per pin.
 * 3. Pins remain gated (`approved: false`) until owner reviews and flips them live.
 * 4. Secular seasonal and evergreen topics only — no religious-holiday pins.
 */

export interface PinterestPin {
  readonly id: string;
  readonly board: string;
  readonly title: string;
  readonly description: string;
  readonly altText: string;
  readonly productSlug: string;
  /** Optional custom landing path (e.g. `/tools/maldives-calculator`) instead of `/products/<slug>`. */
  readonly targetPath?: string | undefined;
  /** Optional site-local image path (e.g. `/noor/previews/noor-etsy-flatlay-01-overview.jpg`). */
  readonly imagePath?: string | undefined;
  /** Optional custom R2 artwork key. When omitted, resolves to `/pins/feed/<id>.png`. */
  readonly r2Key?: string | undefined;
  readonly publishAt: string;
  readonly approved: boolean;
}

/**
 * Products whose pins are held back from the RSS feed and the publishing schedule.
 * To restore a product's pins, delete its slug here; the pins themselves are unchanged.
 */
export const pausedPinProductSlugs: ReadonlySet<string> = new Set([
  'str-welcome-guide', // Paused 2 Jan 2027: no Dodo product, so visitors cannot buy it.
]);

/**
 * Single queued pins held back from the RSS feed and the publishing schedule.
 * To restore one, delete its id here; the pin itself is unchanged.
 */
export const pausedPinIds: ReadonlySet<string> = new Set([
  // Paused 2 Jan 2027: the picture and title show a wrong countdown to Ramadan (expected 8 Feb 2027).
  'nr-pin-27-auto',
  'nr-pin-34-auto',
  'nr-pin-41-auto',
  'nr-pin-47-auto',
  'nr-pin-48-auto',
  'nr-pin-55-auto',
  'nr-pin-62-auto',
  'nr-pin-66-auto',
  'nr-pin-67-auto',
  // Paused 2 Jan 2027: vision binder pins that showed $5.99. Their pictures are corrected to $4.99, so these can be restored.
  'dc-pin-07-auto',
  'dc-pin-15-auto',
  'dc-pin-23-auto',
  // Paused 2 Jan 2027: Book Bingo, held until the owner confirms it fits the halal-only rule.
  'dc-pin-02-auto',
  'dc-pin-04-auto',
  'dc-pin-06-auto',
  'dc-pin-08-auto',
  'dc-pin-10-auto',
  'dc-pin-12-auto',
  'dc-pin-14-auto',
  'dc-pin-16-auto',
  'dc-pin-18-auto',
  'dc-pin-20-auto',
  'dc-pin-22-auto',
  'dc-pin-24-auto',
  'dc-pin-26-auto',
  'dc-pin-28-auto',
  'dc-pin-30-auto',
]);

export function isPinActive(pin: PinterestPin): boolean {
  return pin.approved && !pausedPinProductSlugs.has(pin.productSlug) && !pausedPinIds.has(pin.id);
}

export const pinterestFeedItems: readonly PinterestPin[] = [
  {
    id: 'mdp-pin-01-job-costing',
    board: 'Mobile Detailing Business Pricing & Calculators',
    title: 'Mobile Detailing Job Costing Calculator – Price by Target Margin',
    description:
      'Calculate real mobile car detailing costs across labor hours, diluted chemicals, round-trip miles, and monthly overhead. Built-in target-margin formulas help prevent markup underpricing. Includes 3-tab Excel/Google Sheets workbook (no macros) and a quick-start guide. Built for independent mobile detailers. #mobiledetailing #detailingbusiness #jobcosting',
    altText:
      'Preview of the Mobile Detailing Job Costing Calculator and Margin vs. Markup guide showing a $100 job cost at 40% target margin yielding a $166.67 quoted price.',
    productSlug: 'mobile-detailing-planner',
    r2Key: 'pins/mobile-detailing/pin-01-job-costing-calculator.png',
    publishAt: '2026-11-25T16:00:00+05:00',
    approved: true,
  },
  {
    id: 'mdp-pin-02-service-menu',
    board: 'Mobile Detailing Business Pricing & Calculators',
    title: 'Mobile Car Detailing Service Menu Template – Printable PDF (US & A4)',
    description:
      'Present clear detailing packages by vehicle size (sedan, mid-size SUV, large SUV/truck) plus optional add-ons and upfront exclusions. Clean printable PDF with blank price slots so you enter your own calculator-derived rates. Prints cleanly in color or grayscale on US Letter and A4 paper. #cardetailing #servicemenu #smallbusinesstemplates',
    altText:
      'Preview of the printable Mobile Car Detailing Service Menu PDF showing Tier 1 Maintenance Wash, Tier 2 Interior Deep Clean, and Tier 3 Full Detail with blank vehicle-size price slots.',
    productSlug: 'mobile-detailing-planner',
    r2Key: 'pins/mobile-detailing/pin-02-service-menu-template.png',
    publishAt: '2026-11-26T18:00:00+05:00',
    approved: true,
  },
  {
    id: 'mdp-pin-03-vehicle-inspection',
    board: 'Mobile Detailing Business Pricing & Calculators',
    title: 'Pre-Service Vehicle Inspection Form – 1-Page Detailing Checklist',
    description:
      'Walk around every vehicle with customers before detailing begins. This 1-page clipboard-ready PDF includes an original 5-view exterior diagram, defect code legend (scratch, dent, chip, curb rash), interior condition checklist, and customer pre-service acknowledgment block. Grayscale print safe in US Letter and A4. #mobiledetailing #vehicleinspection #autodetailing',
    altText:
      'Preview of the 1-page Pre-Service Vehicle Inspection Checklist PDF featuring top, side, front, and rear car outlines, defect code legend, interior checklist, and signature lines.',
    productSlug: 'mobile-detailing-planner',
    r2Key: 'pins/mobile-detailing/pin-03-vehicle-inspection-form.png',
    publishAt: '2026-11-27T18:00:00+05:00',
    approved: true,
  },
  {
    id: 'mdp-pin-04-complete-toolkit',
    board: 'Mobile Detailing Business Pricing & Calculators',
    title: 'Mobile Detailing Business Planner – Calculator, Menu & Inspection Kit',
    description:
      'Organize quoting and on-site walkarounds without monthly software subscriptions. Includes a deterministic Excel/Google Sheets job-costing calculator, printable tiered service menu, 1-page vehicle inspection form, and 15-minute quick-start guide in US Letter and A4 formats. Designed for solo and small-crew mobile detailers. #mobiledetailingbusiness #smallbusinessplanner #detailing',
    altText:
      'Collage preview of the 4-file Mobile Detailing Business Planner showing the printable Service Menu, 1-page Vehicle Inspection Form, and Quick-Start Guide.',
    productSlug: 'mobile-detailing-planner',
    r2Key: 'pins/mobile-detailing/pin-04-complete-detailing-toolkit.png',
    publishAt: '2026-11-28T18:00:00+05:00',
    approved: true,
  },
  {
    id: 'str-pin-01-welcome-book-kit',
    board: 'Short-Term Rental & Airbnb Host Welcome Books',
    title: 'Airbnb Guest Welcome Book Template – 4-Page Printable PDF (US & A4)',
    description:
      'Give every short-term rental guest a clean, binder-ready welcome book with Wi-Fi details, house rules, appliance quick-start notes, local favorites, and a 5-minute checkout checklist. Includes US Letter and A4 PDFs tested for crisp color and black-and-white printing. Built for Airbnb, Vrbo, and guesthouse hosts. #airbnbhost #welcomebook #shorttermrental',
    altText:
      'Editorial preview of the 4-page printable Airbnb Guest Welcome Book showing the Welcome & Wi-Fi sheet layered over the Checkout & Turnover Checklist.',
    productSlug: 'str-welcome-guide',
    r2Key: 'pins/str-welcome-guide/pin-01-airbnb-welcome-book-template.png',
    publishAt: '2026-11-29T19:30:00+05:00',
    approved: true,
  },
  {
    id: 'str-pin-02-stop-repetitive-texts',
    board: 'Short-Term Rental & Airbnb Host Welcome Books',
    title: 'Stop Answering the Same Airbnb Wi-Fi & Check-In Texts – Page 1 Card',
    description:
      'Put your Wi-Fi network, password, check-in access code, check-out time, host contact, and local emergency numbers right on Page 1 of your guest welcome binder. Clean printable PDF in US Letter and A4 formats so guests find answers in seconds without messaging you late at night. #airbnbhosting #vacationrental #hosttips',
    altText:
      'Close-up preview of Page 1 of the Guest Welcome Book featuring Wi-Fi credentials, check-in access code, host contact details, and local emergency numbers.',
    productSlug: 'str-welcome-guide',
    r2Key: 'pins/str-welcome-guide/pin-02-stop-repetitive-guest-texts.png',
    publishAt: '2026-11-30T18:00:00+05:00',
    approved: true,
  },
  {
    id: 'str-pin-03-house-rules-appliances',
    board: 'Short-Term Rental & Airbnb Host Welcome Books',
    title: 'Airbnb House Rules & Home Appliance Quick-Start Guide Template',
    description:
      'Lay out quiet hours, parking instructions, and clear quick-start cards for heating/AC, TV streaming remotes, kitchen coffee maker, and trash/recycling on one tidy printable page. Helps short-term rental hosts prevent avoidable guest confusion. Included in both US Letter and A4 PDF formats. #airbnbhouserules #strhost #guestguide',
    altText:
      'Infographic preview of the Airbnb House Rules and Home Systems Quick-Start page highlighting Quiet Hours, Heating & AC, TV Remotes, and Trash/Laundry.',
    productSlug: 'str-welcome-guide',
    r2Key: 'pins/str-welcome-guide/pin-03-house-rules-appliance-guide.png',
    publishAt: '2026-12-01T18:00:00+05:00',
    approved: true,
  },
  {
    id: 'str-pin-04-checkout-turnover',
    board: 'Short-Term Rental & Airbnb Host Welcome Books',
    title: '5-Minute Airbnb Guest Checkout & Host Turnover Checklist (Printable)',
    description:
      'Make departures effortless with a clear 5-minute guest checkout list (dishes, towels, trash, thermostat, chargers, keys) paired with an internal host essentials restock and damage check on the same sheet. Printable US Letter and A4 PDF for Airbnb, Vrbo, and boutique guesthouse turnovers. #airbnbcheckout #turnoverchecklist #vacationrentalhost',
    altText:
      'Warm checklist pin showing 5 guest departure steps above the printable Checkout & Turnover Checklist PDF with host restock and maintenance boxes.',
    productSlug: 'str-welcome-guide',
    r2Key: 'pins/str-welcome-guide/pin-04-checkout-turnover-checklist.png',
    publishAt: '2026-12-02T18:00:00+05:00',
    approved: true,
  },
  // --- Auto-published 14-day queue (2 pins/day, Dec 4 – Dec 17, 2026) ---
  {
    id: 'mdp-auto-05-margin-vs-markup',
    board: 'Mobile Detailing Business Pricing & Calculators',
    title: 'Margin vs. Markup in Auto Detailing – Stop Losing $26 Per Job',
    description:
      'Marking up a $100 detailing cost by 40% quotes $140 (only 28.6% margin). A true 40% target margin requires $166.67. Use our deterministic Excel and Google Sheets calculator to price labor, chemicals, mileage, and overhead accurately with zero macros. #mobiledetailing #pricingcalculator #detailingbusiness',
    altText:
      'Dockly pin explaining Margin vs. Markup math for mobile auto detailing businesses with the 4-file calculator and printable kit.',
    productSlug: 'mobile-detailing-planner',
    publishAt: '2026-12-04T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'str-auto-05-wifi-checkin-sheet',
    board: 'Short-Term Rental & Airbnb Host Welcome Books',
    title: 'Airbnb Wi-Fi & Check-In Sheet – Clean Page 1 Welcome Template',
    description:
      'Put your Wi-Fi network, password, entry code, checkout time, host phone, and emergency contacts on one scannable opening page. Binder-ready printable PDF in both US Letter and A4 formats for Airbnb, Vrbo, and guesthouse hosts. #airbnbhost #guestwelcomebook #vacationrental',
    altText:
      'Dockly pin for the Airbnb Wi-Fi and Check-In Welcome Page 1 printable PDF template in US Letter and A4.',
    productSlug: 'str-welcome-guide',
    publishAt: '2026-12-04T18:00:00+05:00',
    approved: true,
  },
  {
    id: 'mdp-auto-06-chemical-cost-tracker',
    board: 'Mobile Detailing Business Pricing & Calculators',
    title: 'Track Diluted Chemical Cost Per Detail – Excel & Sheets Calculator',
    description:
      'Stop guessing how much soap, degreaser, ceramic spray, and interior dressing each vehicle uses. Calculate diluted chemical cost per ounce alongside labor hours and travel miles in a macro-free Excel and Google Sheets workbook. #autodetailing #jobcosting #smallbusinesstools',
    altText:
      'Dockly pin for tracking diluted chemical costs per vehicle detail in Excel and Google Sheets.',
    productSlug: 'mobile-detailing-planner',
    publishAt: '2026-12-05T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'str-auto-06-appliance-quickstart',
    board: 'Short-Term Rental & Airbnb Host Welcome Books',
    title: 'Short-Term Rental Appliance Guide – HVAC, TV & Coffee Quick-Start',
    description:
      'Reduce late-night thermostat and TV remote questions with four structured quick-start cards for Heating & AC, TV streaming, kitchen coffee maker, and trash/laundry. Printable US Letter and A4 PDF ready to slip into your guest binder. #shorttermrental #airbnbhosting #hosttips',
    altText:
      'Dockly pin for the Short-Term Rental Appliance Quick-Start Guide covering HVAC, TV remotes, coffee, and trash.',
    productSlug: 'str-welcome-guide',
    publishAt: '2026-12-05T18:00:00+05:00',
    approved: true,
  },
  {
    id: 'mdp-auto-07-vehicle-size-tiers',
    board: 'Mobile Detailing Business Pricing & Calculators',
    title: 'Detailing Price List by Vehicle Size – Sedan, SUV & Truck Menu PDF',
    description:
      'Present clean tiered packages across Sedan, Mid-Size SUV, and Large SUV/Truck with blank price slots for your own calculator-derived rates. Includes Page 2 for add-ons, exclusions, and booking policies in US Letter and A4. #cardetailing #servicemenu #mobiledetailing',
    altText:
      'Dockly pin for the printable Detailing Service Menu Template organized by Sedan, Mid-Size SUV, and Large SUV/Truck.',
    productSlug: 'mobile-detailing-planner',
    publishAt: '2026-12-06T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'str-auto-07-local-dining-guide',
    board: 'Short-Term Rental & Airbnb Host Welcome Books',
    title: 'Printable Local Recommendations Page – Airbnb Dining & Essentials',
    description:
      'Share your favorite neighborhood coffee shops, dinner spots, supermarkets, pharmacies, and transit options in a tidy 1-page printable table. Included in our 4-page US Letter and A4 Guest Welcome Book PDF. #airbnbguide #localrecommendations #vrbohost',
    altText:
      'Dockly pin for the printable Local Favorites and Essentials page inside the 4-page Airbnb Guest Welcome Book.',
    productSlug: 'str-welcome-guide',
    publishAt: '2026-12-06T18:00:00+05:00',
    approved: true,
  },
  {
    id: 'mdp-auto-08-clipboard-walkaround',
    board: 'Mobile Detailing Business Pricing & Calculators',
    title: '3-Minute Vehicle Walkaround Form – Protect Your Detailing Business',
    description:
      'Document pre-existing scratches, dents, chips, and curb rash with customers before touching the paint. This 1-page clipboard-safe PDF features a 5-view exterior diagram, defect legend, interior check, and sign-off block. #vehicleinspection #mobiledetailing #detailingforms',
    altText:
      'Dockly pin for the 1-page Pre-Service Vehicle Walkaround Inspection Form with 5-view car outline and customer sign-off.',
    productSlug: 'mobile-detailing-planner',
    publishAt: '2026-12-07T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'str-auto-08-guest-checkout-list',
    board: 'Short-Term Rental & Airbnb Host Welcome Books',
    title: 'Simple 5-Minute Airbnb Checkout List – Printable Guest Departure Sheet',
    description:
      'Keep guest checkouts quick and polite with 6 clear steps (dishes, towels, trash, thermostat, chargers, keys) paired with a host turnover restock check on the same sheet. Includes US Letter and A4 printable PDFs. #airbnbcheckout #guestchecklist #shorttermrental',
    altText:
      'Dockly pin for the 5-Minute Airbnb Guest Checkout and Host Turnover Checklist printable PDF.',
    productSlug: 'str-welcome-guide',
    publishAt: '2026-12-07T18:00:00+05:00',
    approved: true,
  },
  {
    id: 'mdp-auto-09-overhead-mileage-math',
    board: 'Mobile Detailing Business Pricing & Calculators',
    title: 'Include Fuel, Mileage & Monthly Overhead in Every Detailing Quote',
    description:
      'Mobile detailers often forget van fuel, insurance, and equipment overhead when quoting jobs. Our 3-tab Excel and Google Sheets calculator rolls round-trip miles and monthly fixed costs into every quote automatically. #mobiledetailingbusiness #jobcosting #smallbusinessfinance',
    altText:
      'Dockly pin showing how to include fuel, round-trip mileage, and monthly overhead in mobile detailing job quotes.',
    productSlug: 'mobile-detailing-planner',
    publishAt: '2026-12-08T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'str-auto-09-grayscale-binder-print',
    board: 'Short-Term Rental & Airbnb Host Welcome Books',
    title: 'Black-and-White Friendly Airbnb Welcome Book – Crisp Home Printing',
    description:
      'Need a sharp guest binder without paying for color print shops? Every page of our 4-page Guest Welcome Book PDF is verified for crisp black-and-white grayscale printing in both US Letter and international A4 sizes. #airbnbprintable #welcomebook #vacationrentalhost',
    altText:
      'Dockly pin highlighting grayscale-safe home printing for the 4-page Airbnb Guest Welcome Book in US Letter and A4.',
    productSlug: 'str-welcome-guide',
    publishAt: '2026-12-08T18:00:00+05:00',
    approved: true,
  },
  {
    id: 'mdp-auto-10-addons-exclusions-sheet',
    board: 'Mobile Detailing Business Pricing & Calculators',
    title: 'Detailing Add-Ons & Exclusions Page – Prevent Scope Creep Upfront',
    description:
      'Set clear expectations for pet hair removal, stain extraction, headlight restoration, and weather rescheduling before booking. Page 2 of our printable Service Menu Template keeps add-ons and policies crystal clear. #cardetailing #detailingbusiness #clientpolicies',
    altText:
      'Dockly pin for the Detailing Add-Ons, Exclusions, and Booking Policies Page 2 printable template.',
    productSlug: 'mobile-detailing-planner',
    publishAt: '2026-12-09T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'str-auto-10-house-rules-quiet-hours',
    board: 'Short-Term Rental & Airbnb Host Welcome Books',
    title: 'Clear Airbnb House Rules Sheet – Quiet Hours, Parking & Security',
    description:
      'Communicate quiet hours, registered guest limits, parking rules, smoking/pet policies, and lock instructions politely on one clean printable page. Part of the 4-page US Letter and A4 Short-Term Rental Welcome Book. #airbnbhouserules #strhost #guestbinder',
    altText:
      'Dockly pin for the printable Airbnb House Rules sheet covering quiet hours, parking, pets, and security.',
    productSlug: 'str-welcome-guide',
    publishAt: '2026-12-09T18:00:00+05:00',
    approved: true,
  },
  {
    id: 'mdp-auto-11-no-subscription-kit',
    board: 'Mobile Detailing Business Pricing & Calculators',
    title: 'Start Mobile Detailing Without Monthly Software Subscriptions',
    description:
      'Run accurate quoting and professional clipboard inspections offline from day one. One-time download includes the 57-formula Excel/Sheets job-costing workbook, Service Menu PDF, 1-Page Inspection Form, and 15-Minute Quick-Start Guide. #mobiledetailing #solobusiness #smallbusinesskit',
    altText:
      'Dockly pin for the one-time purchase Mobile Detailing Business Planner kit with zero monthly software fees.',
    productSlug: 'mobile-detailing-planner',
    publishAt: '2026-12-10T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'str-auto-11-host-turnover-restock',
    board: 'Short-Term Rental & Airbnb Host Welcome Books',
    title: 'Airbnb Host Turnover & Restock Checklist – Consistent Property Resets',
    description:
      'Pair guest departure instructions with an internal host essentials restock and damage check on Page 4 of your welcome book kit. Built for Airbnb, Vrbo, and boutique guesthouse hosts in US Letter and A4 formats. #turnoverchecklist #airbnbcleaning #strhost',
    altText:
      'Dockly pin for the Airbnb Host Turnover and Essentials Restock Checklist printable sheet.',
    productSlug: 'str-welcome-guide',
    publishAt: '2026-12-10T18:00:00+05:00',
    approved: true,
  },
  {
    id: 'mdp-auto-12-15min-setup-guide',
    board: 'Mobile Detailing Business Pricing & Calculators',
    title: '15-Minute Mobile Detailing Pricing Setup – Step-by-Step Guide PDF',
    description:
      'Go from download to your first margin-verified detailing quote in 15 minutes. The 3-page Quick-Start Guide walks through baseline costs, populating your Service Menu, and printing grayscale-safe clipboard forms. #mobiledetailing #businesssetup #detailingtips',
    altText:
      'Dockly pin for the 15-Minute Mobile Detailing Quick-Start Setup Guide included in the 4-file planner kit.',
    productSlug: 'mobile-detailing-planner',
    publishAt: '2026-12-11T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'str-auto-12-emergency-contacts-card',
    board: 'Short-Term Rental & Airbnb Host Welcome Books',
    title: 'Guest Emergency & Host Contact Sheet – Short-Term Rental Essential',
    description:
      'Make sure every guest can find your host/co-host phone, nearest hospital, 24-hour pharmacy, and property address immediately on arrival. Clean printable Page 1 layout in US Letter and A4 formats. #vacationrental #airbnbhost #guestsafety',
    altText:
      'Dockly pin for the Guest Emergency and Host Contact Sheet on Page 1 of the Short-Term Rental Welcome Book.',
    productSlug: 'str-welcome-guide',
    publishAt: '2026-12-11T18:00:00+05:00',
    approved: true,
  },
  {
    id: 'mdp-auto-13-5view-car-diagram',
    board: 'Mobile Detailing Business Pricing & Calculators',
    title: '5-View Exterior Vehicle Damage Diagram – Printable Inspection Sheet',
    description:
      'Mark scratches, dents, paint chips, and curb rash accurately on top, left, right, front, and rear vehicle outlines before starting any detail. Clipboard-ready 0.78-inch top margin in US Letter and A4 PDFs. #autodetailing #inspectionform #cardetailing',
    altText:
      'Dockly pin for the 5-view exterior vehicle damage diagram on the 1-page Pre-Service Inspection Form.',
    productSlug: 'mobile-detailing-planner',
    publishAt: '2026-12-12T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'str-auto-13-vrbo-direct-booking-book',
    board: 'Short-Term Rental & Airbnb Host Welcome Books',
    title: 'Brand-Neutral Guest Welcome Book – Works for Airbnb, Vrbo & Cabins',
    description:
      'Whether you list on Airbnb, Vrbo, or take direct bookings, this clean 4-page printable PDF works across every property with zero platform branding. Includes Wi-Fi, house rules, local favorites, and checkout checklist. #vrbohost #directbookings #welcomebook',
    altText:
      'Dockly pin for the brand-neutral 4-page Guest Welcome Book PDF for Airbnb, Vrbo, cabins, and guesthouses.',
    productSlug: 'str-welcome-guide',
    publishAt: '2026-12-12T18:00:00+05:00',
    approved: true,
  },
  {
    id: 'mdp-auto-14-offline-excel-sheets',
    board: 'Mobile Detailing Business Pricing & Calculators',
    title: 'Offline Detailing Job Costing Spreadsheet – Zero Macros or Links',
    description:
      'Works cleanly in Microsoft Excel, Google Sheets, and LibreOffice Calc with 57 deterministic formulas and zero security warnings. Price solo or small-crew mobile detailing jobs reliably from your desk or van. #exceltemplate #googlesheets #mobiledetailing',
    altText:
      'Dockly pin for the offline, macro-free Mobile Detailing Job Costing spreadsheet for Excel, Sheets, and LibreOffice.',
    productSlug: 'mobile-detailing-planner',
    publishAt: '2026-12-13T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'str-auto-14-multi-property-print',
    board: 'Short-Term Rental & Airbnb Host Welcome Books',
    title: 'Print One Welcome Book Template Across All Your Rental Units',
    description:
      'Standardize guest binders across multiple short-term rental units with a single one-time PDF download. Fill in each unit’s Wi-Fi, entry code, appliance notes, and local tips in US Letter or A4 format. #shorttermrental #propertymanagement #airbnbhost',
    altText:
      'Dockly pin showing how hosts can print the 4-page Guest Welcome Book template across multiple rental properties.',
    productSlug: 'str-welcome-guide',
    publishAt: '2026-12-13T18:00:00+05:00',
    approved: true,
  },
  {
    id: 'mdp-auto-15-grayscale-clipboard-pdf',
    board: 'Mobile Detailing Business Pricing & Calculators',
    title: 'Cheap Black-and-White Clipboard Forms for Daily Detailing Jobs',
    description:
      'Print stacks of crisp Pre-Service Inspection Forms and Tiered Service Menus on any standard black-and-white office printer. Verified high-contrast grayscale layout in both US Letter and A4 sizes. #mobiledetailing #printableforms #smallbusiness',
    altText:
      'Dockly pin for grayscale-verified printable Mobile Detailing clipboard forms in US Letter and A4.',
    productSlug: 'mobile-detailing-planner',
    publishAt: '2026-12-14T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'str-auto-15-cut-repetitive-messages',
    board: 'Short-Term Rental & Airbnb Host Welcome Books',
    title: 'Answer Top Guest Questions on Arrival – 4-Page Printable Host Binder',
    description:
      'Wi-Fi password, lockbox code, thermostat settings, coffee maker, nearby supermarket, and checkout steps — all organized into 4 clean pages guests actually read. Includes US Letter and A4 printable PDFs. #airbnbhosting #guestexperience #welcomebook',
    altText:
      'Dockly pin for the 4-page printable Host Binder designed to answer common guest arrival questions.',
    productSlug: 'str-welcome-guide',
    publishAt: '2026-12-14T18:00:00+05:00',
    approved: true,
  },
  {
    id: 'mdp-auto-16-labor-hourly-rate-calc',
    board: 'Mobile Detailing Business Pricing & Calculators',
    title: 'Price Mobile Detailing Labor Hours Accurately – Target-Margin Sheet',
    description:
      'Enter your hourly labor cost, estimated detail duration, chemical usage, and target profit margin to get an exact customer quote before loading the van. Includes 3-tab workbook plus printable service menu and inspection form. #detailingpricing #mobiledetailing #jobcosting',
    altText:
      'Dockly pin for pricing mobile detailing labor hours with a target-margin Excel and Google Sheets calculator.',
    productSlug: 'mobile-detailing-planner',
    publishAt: '2026-12-15T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'str-auto-16-international-a4-us-letter',
    board: 'Short-Term Rental & Airbnb Host Welcome Books',
    title: 'Airbnb Guest Welcome Book in Both US Letter & International A4',
    description:
      'Hosting in North America, Europe, or worldwide? Every download includes properly proportioned US Letter (8.5 x 11 in) and A4 (210 x 297 mm) PDFs with zero awkward scaling or clipped margins. #airbnbhost #a4printable #shorttermrental',
    altText:
      'Dockly pin highlighting dual US Letter and international A4 print sizing for the 4-page Airbnb Guest Welcome Book.',
    productSlug: 'str-welcome-guide',
    publishAt: '2026-12-15T18:00:00+05:00',
    approved: true,
  },
  {
    id: 'mdp-auto-17-interior-condition-check',
    board: 'Mobile Detailing Business Pricing & Calculators',
    title: 'Interior Condition & Valuables Check – Pre-Service Detailing Sheet',
    description:
      'Log seat stains, carpet wear, dashboard condition, and personal valuables alongside the 5-view exterior diagram before starting work. Single-page printable PDF with customer signature block for solo and crew detailers. #interiordetailing #mobiledetailing #checklists',
    altText:
      'Dockly pin for the Interior Condition and Valuables Checklist inside the 1-page Vehicle Inspection Form.',
    productSlug: 'mobile-detailing-planner',
    publishAt: '2026-12-16T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'str-auto-17-neighborhood-insider-tips',
    board: 'Short-Term Rental & Airbnb Host Welcome Books',
    title: 'Host Insider Tip & Neighborhood Guide – Printable Welcome Book Page',
    description:
      'Highlight your best local coffee spot, brunch place, pharmacy, and transit tip in a structured Page 3 layout that looks clean in any binder sleeve. Part of our 4-page US Letter and A4 Guest Welcome Book PDF. #airbnbguide #hosttips #vacationrental',
    altText:
      'Dockly pin for the Neighborhood Essentials and Host Insider Tip page of the Guest Welcome Book.',
    productSlug: 'str-welcome-guide',
    publishAt: '2026-12-16T18:00:00+05:00',
    approved: true,
  },
  {
    id: 'mdp-auto-18-solo-detailer-ops-pack',
    board: 'Mobile Detailing Business Pricing & Calculators',
    title: 'Solo Mobile Detailer Operating Kit – Quote, Present & Inspect',
    description:
      'Everything a solo mobile detailer needs to quote by real margin, hand over a clean tiered service menu, and document pre-service vehicle condition on a clipboard. 7 files in Excel/Sheets + US Letter & A4 PDFs. #mobiledetailing #smallbusiness #detailingkit',
    altText:
      'Dockly pin for the complete 7-file Solo Mobile Detailer Operating Kit for quoting, menus, and inspections.',
    productSlug: 'mobile-detailing-planner',
    publishAt: '2026-12-17T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'str-auto-18-complete-4page-host-kit',
    board: 'Short-Term Rental & Airbnb Host Welcome Books',
    title: 'Complete 4-Page Short-Term Rental Welcome Book – Instant Printable PDF',
    description:
      'Give guests a polished arrival experience from check-in to checkout: Page 1 Wi-Fi & Contacts, Page 2 House Rules & Appliances, Page 3 Local Favorites, and Page 4 Checkout & Turnover Checklist. US Letter + A4 included. #shorttermrental #airbnbwelcomebook #hostkit',
    altText:
      'Dockly pin for the complete 4-page Short-Term Rental Welcome Book printable PDF kit.',
    productSlug: 'str-welcome-guide',
    publishAt: '2026-12-17T18:00:00+05:00',
    approved: true,
  },
  {
    id: 'bk-auto-01-bookkeeping-spreadsheet',
    board: 'Small Business Bookkeeping & Profit Spreadsheets',
    title: 'Small Business Bookkeeping Spreadsheet – Automated P&L in Sheets & Excel',
    description:
      'Replace monthly accounting subscriptions with a clean one-time Google Sheets and Excel bookkeeping workbook. Automatically calculates monthly Profit & Loss, cash flow, and tax-ready expense categories with zero macros. #smallbusinessbookkeeping #googlesheetstemplate #bookkeeping',
    altText:
      'Dockly pin for the Automated Small Business Bookkeeping & Profit & Loss Spreadsheet Kit in Google Sheets and Excel.',
    productSlug: 'small-business-bookkeeping',
    publishAt: '2026-12-18T08:30:00+05:00',
    approved: true,
  },
  {
    id: 'fl-auto-01-minimalist-invoice-kit',
    board: 'Freelancer Templates, Invoices & Client Kits',
    title: 'Minimalist Freelance Invoice & Payment Tracker – Printable & Digital',
    description:
      'Send clean, client-ready invoices and track sent, pending, and paid bills in one place. Includes US Letter and A4 printable PDFs plus a Google Sheets & Excel payment log with zero subscriptions. #freelanceinvoice #invoicetemplate #freelancetips',
    altText:
      'Dockly pin for the Minimalist Freelance Invoice Template and Payment Tracker inside the Freelancer Client Kit.',
    productSlug: 'freelancer-client-os',
    publishAt: '2026-12-18T13:30:00+05:00',
    approved: true,
  },
  {
    id: 'et-auto-01-etsy-fee-calculator',
    board: 'Etsy Seller Pricing & Profit Margin Calculators',
    title: 'Etsy Fee & Profit Margin Calculator – Know Real Net Profit Per Order',
    description:
      'Stop guessing whether your handmade or digital products make money. Model listing fees, transaction fees, shipping labels, and material costs in Excel & Google Sheets to price every SKU profitably. #etsysellertips #etsyspreadsheet #profitmargin',
    altText:
      'Dockly pin for the Etsy & E-Commerce Fee and Profit Margin Calculator spreadsheet.',
    productSlug: 'etsy-seller-profit-tracker',
    publishAt: '2026-12-18T18:30:00+05:00',
    approved: true,
  },
  {
    id: 'bk-auto-02-tax-prep-expense-log',
    board: 'Small Business Bookkeeping & Profit Spreadsheets',
    title: 'Tax-Prep Expense Tracker – Categorize Business Deductions in 10 Min/Week',
    description:
      'Organize receipts, software, mileage, and supplies into clean tax-ready categories all year round. Paste bank CSV rows straight into the transaction ledger with native SUMIFS formulas — works in Excel and Google Sheets. #taxprep #smallbusinessfinance #expensetracker',
    altText:
      'Dockly pin for the Tax-Prep Business Expense Tracker and Category Summary sheet.',
    productSlug: 'small-business-bookkeeping',
    publishAt: '2026-12-19T08:30:00+05:00',
    approved: true,
  },
  {
    id: 'fl-auto-02-client-onboarding-packet',
    board: 'Freelancer Templates, Invoices & Client Kits',
    title: 'Freelance Client Onboarding Welcome Packet – Stop Scope Creep Early',
    description:
      'Set clear project timelines, communication hours, revision limits, and payment milestones on Day 1. Print-verified in US Letter and A4 for consultants, designers, and solo service businesses. #clientonboarding #freelancebusiness #solopreneur',
    altText:
      'Dockly pin for the Freelance Client Onboarding Welcome Packet printable template.',
    productSlug: 'freelancer-client-os',
    publishAt: '2026-12-19T13:30:00+05:00',
    approved: true,
  },
  {
    id: 'et-auto-02-cogs-inventory-tracker',
    board: 'Etsy Seller Pricing & Profit Margin Calculators',
    title: 'COGS & Handmade Inventory Spreadsheet – Track Supply Cost Per Unit',
    description:
      'Turn bulk supply purchases into exact unit costs, track packaging overhead, and spot your highest-margin bestsellers across Etsy, Shopify, or digital downloads. Zero macros in Excel & Google Sheets. #inventorytracker #smallbusinessowner #etsyshop',
    altText:
      'Dockly pin for the COGS and Handmade Inventory Spreadsheet inside the Etsy Seller Profit Tracker.',
    productSlug: 'etsy-seller-profit-tracker',
    publishAt: '2026-12-19T18:30:00+05:00',
    approved: true,
  },
  {
    id: 'bk-auto-03-monthly-cashflow-dashboard',
    board: 'Small Business Bookkeeping & Profit Spreadsheets',
    title: 'Monthly Cash Flow & Net Profit Dashboard – Zero-Macro Business Sheet',
    description:
      'See every month side by side: gross revenue, operating expenses, net profit, and margin percentage in one clean spreadsheet dashboard. Built for solo founders who want clarity without QuickBooks fees. #cashflow #businessplanner #googlesheets',
    altText:
      'Dockly pin for the Monthly Cash Flow & Net Profit Dashboard spreadsheet.',
    productSlug: 'small-business-bookkeeping',
    publishAt: '2026-12-20T08:30:00+05:00',
    approved: true,
  },
  {
    id: 'fl-auto-03-rate-and-quarterly-tax',
    board: 'Freelancer Templates, Invoices & Client Kits',
    title: 'Freelance Hourly Rate & Quarterly Tax Reserve Calculator – Sheets & PDF',
    description:
      'Price flat-rate projects around real billable vs. admin hours and automatically track what to set aside for quarterly estimated taxes. Includes Excel/Sheets workbook and printable US Letter & A4 checklists. #freelancerates #quarterlytaxes #sidehustle',
    altText:
      'Dockly pin for the Freelance Rate & Quarterly Tax Reserve Calculator.',
    productSlug: 'freelancer-client-os',
    publishAt: '2026-12-20T13:30:00+05:00',
    approved: true,
  },
  {
    id: 'et-auto-03-digital-vs-physical-margin',
    board: 'Etsy Seller Pricing & Profit Margin Calculators',
    title: 'Digital & Handmade Product Pricing Guide – Break-Even Before You List',
    description:
      'Compare break-even prices, discount room, and real net profit for digital templates and shipped products before publishing a listing. Includes Excel, Google Sheets, and printable pricing strategy guide. #digitalproducts #etsyseller #pricingstrategy',
    altText:
      'Dockly pin for the Digital & Handmade Product Pricing Guide and Break-Even Calculator.',
    productSlug: 'etsy-seller-profit-tracker',
    publishAt: '2026-12-20T18:30:00+05:00',
    approved: true,
  },
  {
    id: 'mv-tool-01-hidden-tax-calc',
    board: 'Maldives Travel Budget, Local Islands & Split-Stay Tips',
    title: 'Free Maldives Hidden Tax Calculator – See the +28.7% Resort & Guesthouse Math',
    description:
      'Before booking the Maldives, calculate the real out-the-door price with compounded 10% Service Charge, 17% TGST, Green Tax, and MLE airport transfers. Free interactive tool at Dockly. #maldivestravel #maldivesbudget #maldivestips',
    altText:
      'Free interactive Maldives Hidden Tax and Transfer Calculator showing Service Charge, TGST, Green Tax, and MVR conversion.',
    productSlug: 'maldives-tourist-trip-os',
    targetPath: '/tools/maldives-calculator',
    publishAt: '2026-12-10T09:00:00+05:00',
    approved: true,
  },
  {
    id: 'et-tool-01-free-fee-calc',
    board: 'Etsy Seller Pricing & Profit Margin Calculators',
    title: 'Free Etsy Fee & Profit Margin Calculator – Check Net Profit Per Order',
    description:
      'Calculate Etsy $0.20 listing fees, 6.5% transaction fees, 3% + $0.25 payment fees, shipping labels, and COGS live in your browser before pricing your shop listings. #etsycalculator #etsysellertips #smallbusiness',
    altText:
      'Free interactive Etsy Fee and Profit Margin Calculator showing per-order net profit and margin percentage.',
    productSlug: 'etsy-seller-profit-tracker',
    targetPath: '/tools/etsy-fee-calculator',
    publishAt: '2026-12-10T14:00:00+05:00',
    approved: true,
  },
  {
    id: 'mv-tool-02-split-stay-savings',
    board: 'Maldives Travel Budget, Local Islands & Split-Stay Tips',
    title: 'Save $1,500+ in the Maldives – Local Island + Resort Split-Stay Calculator',
    description:
      'Compare 7 nights at a full resort + seaplane against a Smart Split-Stay (5 nights local island + 2 nights resort) with our free interactive Maldives budget calculator. #maldivesonaBudget #maldivessplitstay #islandhopping',
    altText:
      'Maldives Split-Stay Calculator comparing local island guesthouse stays against full resort seaplane trips.',
    productSlug: 'maldives-tourist-trip-os',
    targetPath: '/tools/maldives-calculator',
    publishAt: '2026-12-11T09:00:00+05:00',
    approved: true,
  },
  {
    id: 'mv-pin-01-budget-transfer-os',
    board: 'Maldives Travel Budget, Local Islands & Split-Stay Tips',
    title: 'Maldives Tourist Trip OS – Excel Budget Planner & 4-Page Visitor PDF',
    description:
      'Avoid +28.7% tax surprises, Friday public ferry traps, and $500+ seaplane shocks. Includes 3-tab Excel/Google Sheets planner, 7 local island transfer tables, and 4-page offline visitor survival PDF. #maldivesplanner #maldivestravelguide #travelspreadsheet',
    altText:
      'Preview of the Maldives Tourist Trip OS Excel calculator and 4-page printable visitor essentials PDF.',
    productSlug: 'maldives-tourist-trip-os',
    publishAt: '2026-12-11T14:00:00+05:00',
    approved: true,
  },
  {
    id: 'et-tool-02-net-margin-check',
    board: 'Etsy Seller Pricing & Profit Margin Calculators',
    title: 'Free Etsy Offsite Ads & Shipping Profit Check – Stop Underpricing SKUs',
    description:
      'Toggle 15% Etsy Offsite Ads, shipping label costs, and digital vs. physical presets to verify your real net profit margin before running a sale. #etsyseller #handmadebusiness #digitaldownloads',
    altText:
      'Free Etsy Offsite Ads and Shipping Profit Calculator preview.',
    productSlug: 'etsy-seller-profit-tracker',
    targetPath: '/tools/etsy-fee-calculator',
    publishAt: '2026-12-12T09:00:00+05:00',
    approved: true,
  },
  {
    id: 'mv-pin-02-local-island-rules',
    board: 'Maldives Travel Budget, Local Islands & Split-Stay Tips',
    title: 'Maldives Local Island Rules – IMUGA, Crisp USD Bills, Bikini Beach & Friday Ferries',
    description:
      'Know the exact Maldives visitor rules before landing at MLE: free official IMUGA portal, crisp post-2013 USD bill rule, Friday ferry pause, and Bikini Beach etiquette in our printable 4-page PDF + Excel kit. #maldiveslocalislands #maafushi #dhigurah',
    altText:
      'Maldives Visitor Essentials 4-page PDF guide covering IMUGA, USD cash rules, Friday ferries, and local island etiquette.',
    productSlug: 'maldives-tourist-trip-os',
    publishAt: '2026-12-12T14:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-01-ramadan-2027-bundle',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Ramadan 2027 Family Pro Bundle – 82 Printable Pages for Parents & Kids',
    description:
      'Prepare early for Ramadan 2027 with 82 coordinated printable pages: 30-day Quran Khatm & Salah tracker, kids good-deed & fasting star charts, Suhoor/Iftar meal plans, Zakat log, and Eid checklist. #ramadan2027 #ramadanplanner #muslimfamily',
    altText:
      'Ramadan 2027 Family Pro Bundle 82-page printable PDF preview by Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    publishAt: '2026-12-21T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'mv-tool-03-mvr-cash-and-seaplane',
    board: 'Maldives Travel Budget, Local Islands & Split-Stay Tips',
    title: 'Maldives Speedboat vs. Seaplane Cost – Free Transfer & Budget Calculator',
    description:
      'Compare public ferries ($2-$5), shared speedboats ($25-$75), and seaplanes ($450-$850+ RT) plus official MVR conversion before booking your Maldives islands. #maldivestransfers #maldivesbudget #maldivesislands',
    altText:
      'Free Maldives transfer and budget calculator comparing ferry, speedboat, and seaplane costs.',
    productSlug: 'maldives-tourist-trip-os',
    targetPath: '/tools/maldives-calculator',
    publishAt: '2026-12-22T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'et-tool-03-breakeven-pricing',
    board: 'Etsy Seller Pricing & Profit Margin Calculators',
    title: 'Free Etsy Break-Even Calculator – Price Digital & Handmade Items Profitably',
    description:
      'Check exact listing, transaction, and payment processing fees before running a 20% discount or free shipping promo on Etsy. #etsypricing #etsysellertips #digitalproducts',
    altText:
      'Free Etsy break-even and profit margin calculator preview.',
    productSlug: 'etsy-seller-profit-tracker',
    targetPath: '/tools/etsy-fee-calculator',
    publishAt: '2026-12-23T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-02-kids-ramadan-charts',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Screen-Free Kids Ramadan 2027 Star Charts & Good-Deed Tracker PDF',
    description:
      'Help kids build excitement for Ramadan 2027 with half-day & full-day fasting star charts, daily kindness prompts, and gratitude pages in US Letter & A4 PDF. #kidsramadan #ramadanactivities #islamicprintables',
    altText:
      'Kids Ramadan 2027 star charts and good-deed tracker printable PDF.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    publishAt: '2026-12-24T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'bk-auto-04-no-subscription-pl',
    board: 'Small Business Bookkeeping & Profit Spreadsheets',
    title: 'Ditch Monthly Accounting Fees – Simple Small Business P&L Spreadsheet',
    description:
      'Track revenue, categorized expenses, and net profit in Excel and Google Sheets with zero macros and zero monthly subscriptions. #smallbusinessbookkeeping #profitandloss #googlesheets',
    altText:
      'Small business Profit & Loss spreadsheet kit preview.',
    productSlug: 'small-business-bookkeeping',
    publishAt: '2026-12-25T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'fl-auto-04-client-onboarding-pack',
    board: 'Freelancer Templates, Invoices & Client Kits',
    title: 'Stop Scope Creep on Day 1 – Freelancer Onboarding & Invoice Kit',
    description:
      'Set clear timelines, communication rules, and payment terms with a minimalist 2-page PDF onboarding & invoice pack plus rate calculator. #freelancetips #clientonboarding #invoicetemplate',
    altText:
      'Freelancer onboarding packet and rate calculator preview.',
    productSlug: 'freelancer-client-os',
    publishAt: '2026-12-26T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-03-zakat-suhoor-planner',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Ramadan 2027 Suhoor Meal Plan & 2.5% Zakat Worksheet – Printable Bundle',
    description:
      'Plan 10-minute Suhoor & Iftar meals, track 30 days of Sadaqah, and calculate 2.5% Zakat cleanly in one 82-page printable PDF bundle. #suhoor #zakat #ramadan2027',
    altText:
      'Ramadan 2027 Suhoor meal planner and Zakat worksheet preview.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    publishAt: '2026-12-27T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-free-01-countdown-kit',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Ramadan 2027 Aesthetic 82-Page Planner & Free 3-Page Countdown PDF',
    description:
      'Preview our minimal cream & gold 82-page Ramadan 2027 Planner & Journal (114-Surah checklist, 30 daily Dua pages, Ashra 1-3, Meal/Zakat & Eid pack) plus download the free 3-page countdown PDF at Noor Family Studio. #ramadan2027 #ramadanplanner #islamicplanner',
    altText:
      'Flat-lay preview of the 82-page Ramadan 2027 Aesthetic Planner & Journal Bundle.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/noor-etsy-flatlay-01-overview.jpg',
    publishAt: '2026-12-13T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-free-02-zakat-estimator',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '114-Surah Checklist, 30-Juz Grid & Free 2.5% Zakat Calculator (Ramadan 2027)',
    description:
      'Estimate your 2.5% Zakat online and explore the 82-page Ramadan 2027 Planner with 114-Surah checklist, 30-Day Salah & Taraweeh trackers, and 30 daily Dua pages. #zakatcalculator #ramadan2027 #qurantracker',
    altText:
      'Flat-lay preview of the Quran, 114-Surah checklist, and Salah tracker pages.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/noor-etsy-flatlay-02-quran-salah.jpg',
    publishAt: '2026-12-14T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-04-watercolor-clipart',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '48 Ramadan & Eid Watercolor Clipart PNGs (300 DPI + Commercial Use)',
    description:
      'Download 48 transparent 300-DPI watercolor Ramadan & Eid illustrations and hand-lettered calligraphy badges for GoodNotes, Cricut, cards, mugs & crafts at Noor Family Studio ($4.99). #ramadanclipart #eidclipart #watercolorpng',
    altText: 'Noor Ramadan & Eid 48-PNG watercolor clipart bundle hero preview.',
    productSlug: 'noor-ramadan-eid-watercolor-clipart-pack',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-01-watercolor-clipart-bundle.jpg',
    publishAt: '2026-12-15T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-05-sage-quran-planner',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Minimalist Sage Quran & Ibadah Planner 2027 (Printable + GoodNotes)',
    description:
      'Stay consistent in Ramadan 2027 with our 114-Surah checklist, 30-Juz grid, Salah tracker & daily intention log ($4.99). #quranplanner #ramadan2027 #goodnotesplanner',
    altText: 'Sage minimalist Quran Planner 2027 flat-lay preview.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-02-sage-quran-planner-2027.jpg',
    publishAt: '2026-12-16T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-06-blush-muslimah-bundle',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Blush Muslimah Ramadan & Quran Planner Aesthetic 2027',
    description:
      'Organize Ramadan 2027 in a soft blush & gold aesthetic: 82 hyperlinked pages for iPad/GoodNotes & US Letter/A4 home printing ($4.99). #muslimahplanner #ramadanplanner #ipadplanner',
    altText: 'Blush & gold Muslimah Ramadan & Quran planner preview.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-03-blush-muslimah-3in1-bundle.jpg',
    publishAt: '2026-12-17T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-07-terracotta-ramadan',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Minimalist Line-Art 82-Page Ramadan Planner 2027 Printable PDF',
    description:
      'Clean terracotta & cream 82-page hyperlinked Ramadan 2027 planner with 30 daily Dua pages, Ashra 1-3, Suhoor meals & Zakat log ($4.99). #ramadanprintable #minimalistplanner #ramadan2027',
    altText: 'Minimalist line-art Ramadan 2027 planner cover preview.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-04-terracotta-lineart-ramadan.jpg',
    publishAt: '2026-12-18T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-08-6in1-muslim-bundle',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Muslim Planner Bundle 2027 – Printable & GoodNotes Digital PDF',
    description:
      'Plan faith, focus & barakah all year with our 2027 Ramadan & Quran planner bundle — US Letter, A4 & GoodNotes ready ($4.99). #muslimplanner #ramadan2027 #digitalplanner',
    altText: '2027 Muslim Planner Bundle fanned linen covers preview.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-05-6in1-muslim-planner-bundle.jpg',
    publishAt: '2026-12-19T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-09-little-stars-kids',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Little Stars Kids & Girls Ramadan 2027 Activity Book + Stickers + Eid Envelopes',
    description:
      '32-page pastel Ramadan & Eid 2027 activity book for kids ages 5–12: 30-day star countdown, prayer & water trackers, Good Deed Jar, word search, maze, 16 stickers & Color-Your-Own Eid money envelopes ($4.99). #ramadanforkids #ramadanactivities #eidenvelopes',
    altText: 'Little Stars Kids & Girls Ramadan & Eid 2027 32-page bundle preview.',
    productSlug: 'little-stars-kids-ramadan-eid-2027-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-06-little-stars-kids-girls-bundle.jpg',
    publishAt: '2026-12-20T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-10-kids-countdown',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '30-Day Ramadan Star Countdown for Kids (Ages 5–12 Printable PDF)',
    description: 'Color a star every day of Ramadan! Part of our 32-page Little Stars Kids & Girls Ramadan & Eid 2027 Bundle + 16 pastel stickers ($4.99). #ramadancountdown #ramadanforkids #muslimkids',
    altText: '30-Day Ramadan Star Countdown printable page for kids.',
    productSlug: 'little-stars-kids-ramadan-eid-2027-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-dec22-kids-star-countdown.jpg',
    publishAt: '2026-12-22T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-11-good-deed-jar',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Ramadan Good Deed Jar Printable Activity Sheet (Kids & Families)',
    description: 'Encourage daily kindness and sadaqah with our printable Ramadan Good Deed Jar inside the 32-page Little Stars Kids Bundle ($4.99). #gooddeedjar #ramadanactivities #muslimparenting',
    altText: 'Printable Ramadan Good Deed Jar worksheet for kids.',
    productSlug: 'little-stars-kids-ramadan-eid-2027-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-dec23-kids-good-deed-jar.jpg',
    publishAt: '2026-12-23T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-12-eid-money-envelopes',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Color-Your-Own Printable Eid Money Envelopes (Eidi Packets PDF)',
    description: 'Kids love coloring, cutting, and folding their own Eid Mubarak money envelopes! Included with 32 activity pages & 16 stickers ($4.99). #eidenvelopes #eidcrafts #eid2027',
    altText: 'Color-Your-Own printable Eid money envelope template.',
    productSlug: 'little-stars-kids-ramadan-eid-2027-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-dec24-eid-money-envelopes.jpg',
    publishAt: '2026-12-24T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-13-16-pastel-stickers',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '16 Cute Pastel Ramadan & Eid Stickers (300 DPI Transparent PNGs)',
    description: 'Adorable pastel crescent moon, mosque, Good Deed Hero, My First Fast medal & Eid cupcake stickers included in the Little Stars Kids Bundle ($4.99). #ramadanstickers #goodnotesstickers #kidsprintables',
    altText: '16 cute pastel Ramadan & Eid watercolor stickers.',
    productSlug: 'little-stars-kids-ramadan-eid-2027-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-dec25-16-pastel-stickers.jpg',
    publishAt: '2026-12-25T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-14-eid-gift-tags',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Printable Eid Gift Tags & Treat Bag Labels (6 Pastel Designs)',
    description: 'Cut and tie sweet Eid Mubarak gift tags onto treat bags, sweets & family gifts — included in Little Stars ($4.99). #eidgifttags #eidmubarak #eid2027',
    altText: '6 printable pastel Eid Mubarak gift tags.',
    productSlug: 'little-stars-kids-ramadan-eid-2027-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-dec26-eid-gift-tags.jpg',
    publishAt: '2026-12-26T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-15-clipart-objects',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '16 Watercolor Ramadan Objects Clipart (300 DPI Transparent PNGs)',
    description: 'Brass lanterns, crescent moons, dates, dallah, prayer mat & Quran on rehal — part of our 48-PNG Watercolor Clipart Pack with Commercial Use ($4.99). #ramadanclipart #islamicclipart #watercolorpng',
    altText: '16 watercolor Ramadan objects clipart sheet.',
    productSlug: 'noor-ramadan-eid-watercolor-clipart-pack',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-dec27-clipart-objects.jpg',
    publishAt: '2026-12-27T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-16-clipart-badges',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '16 Hand-Lettered Ramadan & Eid Calligraphy Badges (Transparent PNG)',
    description: 'Ramadan Mubarak, Eid Mubarak, My First Ramadan, Laylatul Qadr & Suhoor calligraphy badges in navy, emerald & gold watercolor ($4.99 + Commercial Use). #eidcalligraphy #ramadanpng #clipartbundle',
    altText: '16 hand-lettered Ramadan & Eid watercolor badges.',
    productSlug: 'noor-ramadan-eid-watercolor-clipart-pack',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-dec28-clipart-badges.jpg',
    publishAt: '2026-12-28T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-17-clipart-cozy-decor',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '16 Cozy Ramadan & Eid Watercolor Clipart (POD & Card Ready)',
    description: 'Mosque dome, Eid balloons, mint tea, countdown plaque & crescent wreath — 48 transparent 300-DPI PNGs with Unlimited Commercial Use ($4.99). #eidclipart #podclipart #ramadan2027',
    altText: '16 cozy Ramadan & Eid watercolor clipart illustrations.',
    productSlug: 'noor-ramadan-eid-watercolor-clipart-pack',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-dec29-clipart-cozy-decor.jpg',
    publishAt: '2026-12-29T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-18-transparent-proof',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Transparent 300 DPI Islamic Clipart PNGs — Zero White Background!',
    description: 'Clean 300-DPI cutouts for Canva, Cricut, GoodNotes, mugs, shirts & Eid cards. 48 watercolor PNGs + Commercial Use ($4.99). #cricutramadan #transparentpng #islamicart',
    altText: 'Transparent background proof of 300 DPI Ramadan clipart.',
    productSlug: 'noor-ramadan-eid-watercolor-clipart-pack',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-dec30-transparent-png-proof.jpg',
    publishAt: '2026-12-30T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-19-free-countdown',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Free 3-Page Ramadan 2027 Countdown & First-Fast Chart PDF',
    description: 'Download our free 3-page Ramadan 2027 starter PDF (zero email needed) or grab the full 82-page aesthetic planner for $4.99 at Noor Family Studio. #freeramadanprintable #ramadan2027',
    altText: 'Free 3-page Ramadan 2027 countdown PDF preview.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor/freebie',
    imagePath: '/noor/previews/pin-dec31-free-countdown-pdf.jpg',
    publishAt: '2026-12-31T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-20-114-surah',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '114-Surah Checklist & 30-Juz Ramadan 2027 Tracker (Printable + iPad)',
    description: 'Track every Surah and Juz cleanly in our 82-page aesthetic cream & sage Ramadan 2027 Planner & Journal ($4.99). #qurantracker #ramadan2027 #surahchecklist',
    altText: '114-Surah and 30-Juz Ramadan 2027 tracker spread.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-jan01-114-surah-checklist.jpg',
    publishAt: '2027-01-01T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-21-30-daily-ashra',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '30 Daily Ramadan Dua Pages + 1st, 2nd & 3rd Ashra Planners (2027)',
    description: 'Dedicated daily reflection pages with pre-defined Duas, Laylatul Qadr odd-nights guide & 30-day Taraweeh tracker — 82 pages ($4.99). #ramadanduas #laylatulqadr #ramadan2027',
    altText: '30 daily Ramadan pages and Ashra 1-3 planners preview.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-jan02-30-daily-ashra.jpg',
    publishAt: '2027-01-02T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-22-suhoor-zakat',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Suhoor & Iftar Meal Planner, Grocery List & Zakat Log (2027 PDF)',
    description: 'Plan nourishing Suhoor & Iftar meals, organize groceries, and log Sadaqah/Zakat in one calm 82-page Ramadan 2027 PDF ($4.99). #suhoormealplan #iftarprep #ramadan2027',
    altText: 'Suhoor meal planner and Zakat log preview.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-jan03-suhoor-meal-zakat.jpg',
    publishAt: '2027-01-03T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-23-zakat-estimator',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Free 2.5% Zakat Calculator Online + Ramadan 2027 Planner',
    description: 'Calculate your 2.5% Zakat in seconds free online and download our 82-page Ramadan 2027 Planner ($4.99) at Noor Family Studio. #zakatcalculator #ramadanprep #ramadan2027',
    altText: 'Free 2.5% Zakat calculator and Ramadan 2027 planner.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-jan04-free-zakat-estimator.jpg',
    publishAt: '2027-01-04T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-24-kids-certificate',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Printable Ramadan Star Certificate & Activity Book for Kids ($4.99)',
    description: 'Celebrate your child on Eid morning with a printable Ramadan Star Certificate, 30-day countdown, word search, maze & 16 stickers ($4.99). #ramadancertificate #eid2027 #kidsactivities',
    altText: 'Printable Ramadan Little Star Certificate of Achievement.',
    productSlug: 'little-stars-kids-ramadan-eid-2027-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-jan05-kids-certificate-puzzle.jpg',
    publishAt: '2027-01-05T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'bb-pin-01-book-bingo-2027-freebie',
    board: '2027 Reading Challenge & Book Bingo Printables',
    title: 'Free 2027 Book Bingo Printable PDF — 5x5 Reading Challenge',
    description:
      'Kick off your 2027 reading challenge with this free printable 2027 Book Bingo 5x5 card + coloring bookshelf tracker. Upgrade anytime to the full 36-page Reading Journal + 24 Bookish Stickers ($4.99). #bookbingo #2027readingchallenge #booktok #readingjournal',
    altText: 'Free 2027 Book Bingo 5x5 printable reading challenge PDF.',
    productSlug: '2027-book-bingo-reading-journal',
    targetPath: '/book-bingo-2027',
    imagePath: '/book-bingo-2027/previews/pin-01-book-bingo-2027-classic.jpg',
    publishAt: '2026-12-27T17:00:00+05:00',
    approved: true,
  },
  {
    id: 'bb-pin-02-reading-journal-bundle',
    board: '2027 Reading Challenge & Book Bingo Printables',
    title: '2027 Book Bingo & Reading Journal Bundle (36 Pages + 24 Stickers)',
    description:
      'Everything for your 2027 reading goals: 5 themed Book Bingo boards (Classic, Romance, Fantasy, Mystery, Non-Fiction), 12 monthly logs, 50-book tracker, 10 review pages & 24 PNG stickers ($4.99). #readingjournal #bookbingo2027 #goodnotes',
    altText: '2027 Book Bingo and 36-page Reading Journal printable bundle.',
    productSlug: '2027-book-bingo-reading-journal',
    targetPath: '/book-bingo-2027',
    imagePath: '/book-bingo-2027/previews/pin-02-book-bingo-2027-journal-bundle.jpg',
    publishAt: '2026-12-28T17:00:00+05:00',
    approved: true,
  },
  {
    id: 'bb-pin-03-bookshelf-tracker',
    board: '2027 Reading Challenge & Book Bingo Printables',
    title: '2027 Printable Bookshelf Tracker — Color 40 Books You Read',
    description:
      'Color each book spine and write the title as you finish every read in 2027! Grab the free printable bookshelf tracker or the full 36-page Book Bingo & Reading Journal PDF ($4.99). #bookshelftracker #readingtracker #bookish',
    altText: '2027 printable 40-book coloring bookshelf tracker PDF.',
    productSlug: '2027-book-bingo-reading-journal',
    targetPath: '/book-bingo-2027',
    imagePath: '/book-bingo-2027/previews/pin-03-bookshelf-tracker-2027.jpg',
    publishAt: '2026-12-29T17:00:00+05:00',
    approved: true,
  },
  {
    id: 'bb-pin-04-booktok-stickers-bundle',
    board: '2027 Reading Challenge & Book Bingo Printables',
    title: '2027 BookTok Reading Challenge Kit — 5 Bingo Cards + 24 Stickers',
    description:
      'Printable & GoodNotes iPad 2027 Reading Journal with 5 Book Bingo themes, monthly TBR & favorite quotes logs, plus 24 bookish PNG stickers ($4.99 instant download). #booktok #bookbingo #digitalreadingjournal',
    altText: '2027 BookTok Reading Challenge Kit with 5 Bingo cards and 24 stickers.',
    productSlug: '2027-book-bingo-reading-journal',
    targetPath: '/book-bingo-2027',
    imagePath: '/book-bingo-2027/previews/pin-04-bookish-stickers-2027.jpg',
    publishAt: '2026-12-30T17:00:00+05:00',
    approved: true,
  },
  {
    id: 'vb-pin-01-8-areas-freebie',
    board: '2027 Vision Binder & Intentional Goal Planners',
    title: 'Free 2027 Vision Binder — 8 Life Areas Goal Map Printable PDF',
    description:
      'Plan a calmer, more intentional 2027 across 8 life areas: Health, Finances, Career, Faith & Character, Family & Home, Growth, Travel & Creative Projects. Free 2-page PDF + full 32-page Life Binder ($4.99). #visionbinder #2027goals #lifebinder',
    altText: 'Free 2027 Vision Board 8 Life Areas printable goal map PDF.',
    productSlug: '2027-vision-life-binder',
    targetPath: '/vision-binder-2027',
    imagePath: '/vision-binder-2027/previews/pin-01-vision-binder-8-areas.jpg',
    publishAt: '2026-12-27T17:30:00+05:00',
    approved: true,
  },
  {
    id: 'vb-pin-02-40-habits',
    board: '2027 Vision Binder & Intentional Goal Planners',
    title: '40 Intentional Habits & Goals Checklist for 2027 (Free PDF)',
    description:
      'Simple, realistic daily and weekly habits for health, saving money, home resets, and personal growth in 2027. Download the free 2-page checklist or grab the full 32-page Vision & Life Binder ($4.99). #2027goalslist #habittracker #lifebinder',
    altText: '40 Intentional Habits and Goals checklist for 2027.',
    productSlug: '2027-vision-life-binder',
    targetPath: '/vision-binder-2027',
    imagePath: '/vision-binder-2027/previews/pin-02-vision-binder-40-habits.jpg',
    publishAt: '2026-12-28T17:30:00+05:00',
    approved: true,
  },
  {
    id: 'vb-pin-03-full-binder-kit',
    board: '2027 Vision Binder & Intentional Goal Planners',
    title: '2027 Vision & Life Binder — 32 Printable Pages + 16 Stickers ($4.99)',
    description:
      'Complete 32-page 2027 Vision & Life Binder with 8 Life Area worksheets, 12 monthly focus & habit trackers, quarterly reviews, home/digital resets & 16 PNG stickers. US Letter & GoodNotes ready. #visionbinder2027 #goalplanner #printableplanner',
    altText: '32-page 2027 Vision and Life Binder printable bundle preview.',
    productSlug: '2027-vision-life-binder',
    targetPath: '/vision-binder-2027',
    imagePath: '/vision-binder-2027/previews/pin-03-vision-binder-full-kit.jpg',
    publishAt: '2026-12-29T17:30:00+05:00',
    approved: true,
  },
  {
    id: 'vb-pin-04-reset-checklist',
    board: '2027 Vision Binder & Intentional Goal Planners',
    title: '2027 Home, Digital & Budget Reset Checklists — Life Binder Kit',
    description:
      'Start 2027 organized with step-by-step room reset, digital declutter, and monthly savings checklists inside our 32-page Vision & Life Binder ($4.99). #homereset #digitaldeclutter #2027planner',
    altText: '2027 Home, Digital and Budget Reset checklists preview.',
    productSlug: '2027-vision-life-binder',
    targetPath: '/vision-binder-2027',
    imagePath: '/vision-binder-2027/previews/pin-04-life-binder-reset-checklist.jpg',
    publishAt: '2026-12-30T17:30:00+05:00',
    approved: true,
  },
  {
    id: 'vb-pin-05-3d-clay-5-steps',
    board: '2027 Vision Binder & Intentional Goal Planners',
    title: '5 Steps to Make 2027 Your Best Year — Vision Board & Goal Binder PDF',
    description:
      'Clarify what matters most, set clear goals, build calm daily habits, and stay consistent & grateful in 2027. Download the free 2-page Goal Map PDF or full 32-page Vision & Life Binder ($4.99). #visionboard2027 #2027goals #visionbinder',
    altText: '3D clay style 5 Steps to Make 2027 Your Best Year Pinterest pin.',
    productSlug: '2027-vision-life-binder',
    targetPath: '/vision-binder-2027',
    imagePath: '/vision-binder-2027/previews/pin-05-3d-clay-5-steps-2027.jpg',
    publishAt: '2026-12-27T18:00:00+05:00',
    approved: true,
  },
  {
    id: 'vb-pin-06-3d-clay-8-areas',
    board: '2027 Vision Binder & Intentional Goal Planners',
    title: '2027 8 Life Areas Vision Binder — Printable Goal & Habit Kit ($4.99)',
    description:
      'Organize 2027 across 8 life areas: Health & Energy, Honest Finances, Career & Skills, Faith & Gratitude, Family & Home, Personal Growth, Travel & Nature, and Creative Projects. #visionbinder #2027visionboard #lifebinder',
    altText: '3D clay style 2027 8 Life Areas Vision Binder Pinterest pin.',
    productSlug: '2027-vision-life-binder',
    targetPath: '/vision-binder-2027',
    imagePath: '/vision-binder-2027/previews/pin-06-3d-clay-8-areas-2027.jpg',
    publishAt: '2026-12-28T18:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-25-muslimah-discipline',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Muslimah 2027: Intentional Discipline & Daily Routine Planner ($4.99)',
    description:
      'Begin with Fajr & Dua, set clear Niyyah, plan your day calmly, guard your focus, and stay consistent & grateful. Pair with our 82-page Printable + GoodNotes Ramadan 2027 Planner ($4.99) at Noor Family Studio. #muslimahplanner #islamicroutine #ramadan2027',
    altText: '3D clay art Muslimah 2027 intentional discipline Pinterest pin.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-clay-01-muslimah-discipline-2027.jpg',
    publishAt: '2026-12-27T19:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-26-muslimah-daily-routine',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Muslimah Daily Routine — 2027 Planner & 114-Surah Quran Tracker PDF',
    description:
      'Fajr & Morning Adhkar, Daily Quran Pages, 5 Daily Salah On Time, Focused Work, Family & Home Care, and Evening Muhasabah. Track it all inside our 82-page printable + GoodNotes planner ($4.99). #muslimahroutine #qurantracker #islamicplanner',
    altText: '3D clay art Muslimah Daily Routine 2027 planner and Quran tracker pin.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-clay-02-muslimah-daily-routine-2027.jpg',
    publishAt: '2026-12-28T19:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-27-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Start Preparing Calmly Today — 42 Days To Ramadan 2027',
    description:
      'Start Preparing Calmly Today. 82-Page Printable + iPad PDF ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'Start Preparing Calmly Today printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-27.jpg',
    publishAt: '2027-01-06T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-28-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Track Your 2027 Quran Khatm — 114-Surah Checklist',
    description:
      'Track Your 2027 Quran Khatm. Printable 30-Juz & Surah Tracker. Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'Track Your 2027 Quran Khatm printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-28.jpg',
    publishAt: '2027-01-07T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-29-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '5 Daily Salah & Morning Adhkar — Muslimah Daily Routine',
    description:
      '5 Daily Salah & Morning Adhkar. 82-Page Planner ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: '5 Daily Salah & Morning Adhkar printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-29.jpg',
    publishAt: '2027-01-08T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-30-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '30-Day Star Chart (Ages 5–12) — Kids Ramadan Countdown',
    description:
      '30-Day Star Chart (Ages 5–12). 32 Pages + 16 Stickers ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: '30-Day Star Chart (Ages 5–12) printable preview from Noor Family Studio.',
    productSlug: 'little-stars-kids-ramadan-eid-2027-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-30.jpg',
    publishAt: '2027-01-09T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-31-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '300-DPI Transparent PNG Pack — 48 Watercolor Clipart',
    description:
      '300-DPI Transparent PNG Pack. Commercial Use Included ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: '300-DPI Transparent PNG Pack printable preview from Noor Family Studio.',
    productSlug: 'noor-ramadan-eid-watercolor-clipart-pack',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-31.jpg',
    publishAt: '2027-01-10T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-32-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Stress-Free Family Meal Prep — Suhoor & Iftar Planner',
    description:
      'Stress-Free Family Meal Prep. Meal Plans + Grocery Lists. Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'Stress-Free Family Meal Prep printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-32.jpg',
    publishAt: '2027-01-11T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-33-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Build Kindness All Ramadan — Good Deed Jar For Kids',
    description:
      'Build Kindness All Ramadan. Little Stars Kids Bundle ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'Build Kindness All Ramadan printable preview from Noor Family Studio.',
    productSlug: 'little-stars-kids-ramadan-eid-2027-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-33.jpg',
    publishAt: '2027-01-12T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-34-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Mercy, Forgiveness & Refuge — 35 Days To Ramadan 2027',
    description:
      'Mercy, Forgiveness & Refuge. 30 Daily Dua & Ibadah Pages. Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'Mercy, Forgiveness & Refuge printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-34.jpg',
    publishAt: '2027-01-13T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-35-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '7 Steps to Barakah & Focus — Intentional Muslimah',
    description:
      '7 Steps to Barakah & Focus. Printable + GoodNotes Ready. Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: '7 Steps to Barakah & Focus printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-35.jpg',
    publishAt: '2027-01-14T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-36-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Cute Islamic Kids Sticker Sheet — 16 Pastel Stickers',
    description:
      'Cute Islamic Kids Sticker Sheet. Included in Kids Bundle ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'Cute Islamic Kids Sticker Sheet printable preview from Noor Family Studio.',
    productSlug: 'little-stars-kids-ramadan-eid-2027-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-36.jpg',
    publishAt: '2027-01-15T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-37-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Clean PNGs for Canva & Etsy — Zero White Background',
    description:
      'Clean PNGs for Canva & Etsy. 48 Watercolor PNGs ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'Clean PNGs for Canva & Etsy printable preview from Noor Family Studio.',
    productSlug: 'noor-ramadan-eid-watercolor-clipart-pack',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-37.jpg',
    publishAt: '2027-01-16T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-38-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Minimalist Aesthetic PDF — Sage Quran Planner 2027',
    description:
      'Minimalist Aesthetic PDF. A4 + US Letter + GoodNotes. Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'Minimalist Aesthetic PDF printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-38.jpg',
    publishAt: '2027-01-17T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-39-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Color-Your-Own Kids Craft — Eid Money Envelopes',
    description:
      'Color-Your-Own Kids Craft. Instant Printable PDF ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'Color-Your-Own Kids Craft printable preview from Noor Family Studio.',
    productSlug: 'little-stars-kids-ramadan-eid-2027-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-39.jpg',
    publishAt: '2027-01-18T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-40-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '82-Page Hyperlinked Planner — Terracotta Line Art',
    description:
      '82-Page Hyperlinked Planner. Instant PDF Download ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: '82-Page Hyperlinked Planner printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-40.jpg',
    publishAt: '2027-01-19T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-41-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '3-in-1 Ramadan & Quran Bundle — 28 Days To Ramadan 2027',
    description:
      '3-in-1 Ramadan & Quran Bundle. Download 82-Page Bundle ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: '3-in-1 Ramadan & Quran Bundle printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-41.jpg',
    publishAt: '2027-01-20T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-42-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '16 Hand-Lettered Calligraphy PNGs — Watercolor Eid Badges',
    description:
      '16 Hand-Lettered Calligraphy PNGs. 300-DPI Transparent PNGs ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: '16 Hand-Lettered Calligraphy PNGs printable preview from Noor Family Studio.',
    productSlug: 'noor-ramadan-eid-watercolor-clipart-pack',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-42.jpg',
    publishAt: '2027-01-21T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-43-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Faith, Focus & Barakah 2027 — 6-In-1 Muslim Planner',
    description:
      'Faith, Focus & Barakah 2027. 82 Coordinated Pages ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'Faith, Focus & Barakah 2027 printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-43.jpg',
    publishAt: '2027-01-22T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-44-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '30-Day Ramadan Family Starter — Free Countdown Pdf',
    description:
      '30-Day Ramadan Family Starter. Download Free PDF at /noor. Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: '30-Day Ramadan Family Starter printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-44.jpg',
    publishAt: '2027-01-23T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-45-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Calculate 2.5% Zakat + Track — Zakat & Sadaqah Log',
    description:
      'Calculate 2.5% Zakat + Track. Free Estimator + Planner. Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'Calculate 2.5% Zakat + Track printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-45.jpg',
    publishAt: '2027-01-24T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-46-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'DIY Printable Watercolor Crafts — Eid Gift Tags & Cards',
    description:
      'DIY Printable Watercolor Crafts. 48 PNGs Commercial Use ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'DIY Printable Watercolor Crafts printable preview from Noor Family Studio.',
    productSlug: 'noor-ramadan-eid-watercolor-clipart-pack',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-46.jpg',
    publishAt: '2027-01-25T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-47-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Start Preparing Calmly Today — 6 Weeks To Ramadan 2027',
    description:
      'Start Preparing Calmly Today. 82-Page Printable + iPad PDF ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'Start Preparing Calmly Today printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-47.jpg',
    publishAt: '2027-01-26T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-48-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Track Your 2027 Quran Khatm — 21 Days To Ramadan 2027',
    description:
      'Track Your 2027 Quran Khatm. Printable 30-Juz & Surah Tracker. Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'Track Your 2027 Quran Khatm printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-48.jpg',
    publishAt: '2027-01-27T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-49-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '5 Daily Salah & Morning Adhkar — Muslimah Daily Routine',
    description:
      '5 Daily Salah & Morning Adhkar. 82-Page Planner ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: '5 Daily Salah & Morning Adhkar printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-49.jpg',
    publishAt: '2027-01-28T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-50-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '30-Day Star Chart (Ages 5–12) — Kids Ramadan Countdown',
    description:
      '30-Day Star Chart (Ages 5–12). 32 Pages + 16 Stickers ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: '30-Day Star Chart (Ages 5–12) printable preview from Noor Family Studio.',
    productSlug: 'little-stars-kids-ramadan-eid-2027-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-50.jpg',
    publishAt: '2027-01-29T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-51-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '300-DPI Transparent PNG Pack — 48 Watercolor Clipart',
    description:
      '300-DPI Transparent PNG Pack. Commercial Use Included ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: '300-DPI Transparent PNG Pack printable preview from Noor Family Studio.',
    productSlug: 'noor-ramadan-eid-watercolor-clipart-pack',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-51.jpg',
    publishAt: '2027-01-30T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-52-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Stress-Free Family Meal Prep — Suhoor & Iftar Planner',
    description:
      'Stress-Free Family Meal Prep. Meal Plans + Grocery Lists. Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'Stress-Free Family Meal Prep printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-52.jpg',
    publishAt: '2027-01-31T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-53-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Build Kindness All Ramadan — Good Deed Jar For Kids',
    description:
      'Build Kindness All Ramadan. Little Stars Kids Bundle ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'Build Kindness All Ramadan printable preview from Noor Family Studio.',
    productSlug: 'little-stars-kids-ramadan-eid-2027-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-53.jpg',
    publishAt: '2027-02-01T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-54-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Mercy, Forgiveness & Refuge — 3 Ashra Reflections',
    description:
      'Mercy, Forgiveness & Refuge. 30 Daily Dua & Ibadah Pages. Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'Mercy, Forgiveness & Refuge printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-54.jpg',
    publishAt: '2027-02-02T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-55-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '7 Steps to Barakah & Focus — 14 Days To Ramadan 2027',
    description:
      '7 Steps to Barakah & Focus. Printable + GoodNotes Ready. Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: '7 Steps to Barakah & Focus printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-55.jpg',
    publishAt: '2027-02-03T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-56-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Cute Islamic Kids Sticker Sheet — 16 Pastel Stickers',
    description:
      'Cute Islamic Kids Sticker Sheet. Included in Kids Bundle ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'Cute Islamic Kids Sticker Sheet printable preview from Noor Family Studio.',
    productSlug: 'little-stars-kids-ramadan-eid-2027-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-56.jpg',
    publishAt: '2027-02-04T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-57-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Clean PNGs for Canva & Etsy — Zero White Background',
    description:
      'Clean PNGs for Canva & Etsy. 48 Watercolor PNGs ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'Clean PNGs for Canva & Etsy printable preview from Noor Family Studio.',
    productSlug: 'noor-ramadan-eid-watercolor-clipart-pack',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-57.jpg',
    publishAt: '2027-02-05T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-58-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Minimalist Aesthetic PDF — Sage Quran Planner 2027',
    description:
      'Minimalist Aesthetic PDF. A4 + US Letter + GoodNotes. Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'Minimalist Aesthetic PDF printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-58.jpg',
    publishAt: '2027-02-06T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-59-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Color-Your-Own Kids Craft — Eid Money Envelopes',
    description:
      'Color-Your-Own Kids Craft. Instant Printable PDF ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'Color-Your-Own Kids Craft printable preview from Noor Family Studio.',
    productSlug: 'little-stars-kids-ramadan-eid-2027-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-59.jpg',
    publishAt: '2027-02-07T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-60-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '82-Page Hyperlinked Planner — Terracotta Line Art',
    description:
      '82-Page Hyperlinked Planner. Instant PDF Download ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: '82-Page Hyperlinked Planner printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-60.jpg',
    publishAt: '2027-02-08T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-61-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '3-in-1 Ramadan & Quran Bundle — Blush Muslimah Set',
    description:
      '3-in-1 Ramadan & Quran Bundle. Download 82-Page Bundle ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: '3-in-1 Ramadan & Quran Bundle printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-61.jpg',
    publishAt: '2027-02-09T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-62-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '16 Hand-Lettered Calligraphy PNGs — 7 Days To Ramadan 2027',
    description:
      '16 Hand-Lettered Calligraphy PNGs. 300-DPI Transparent PNGs ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: '16 Hand-Lettered Calligraphy PNGs printable preview from Noor Family Studio.',
    productSlug: 'noor-ramadan-eid-watercolor-clipart-pack',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-62.jpg',
    publishAt: '2027-02-10T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-63-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Faith, Focus & Barakah 2027 — 6-In-1 Muslim Planner',
    description:
      'Faith, Focus & Barakah 2027. 82 Coordinated Pages ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'Faith, Focus & Barakah 2027 printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-63.jpg',
    publishAt: '2027-02-11T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-64-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: '30-Day Ramadan Family Starter — Free Countdown Pdf',
    description:
      '30-Day Ramadan Family Starter. Download Free PDF at /noor. Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: '30-Day Ramadan Family Starter printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-64.jpg',
    publishAt: '2027-02-12T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-65-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Calculate 2.5% Zakat + Track — Zakat & Sadaqah Log',
    description:
      'Calculate 2.5% Zakat + Track. Free Estimator + Planner. Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'Calculate 2.5% Zakat + Track printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-65.jpg',
    publishAt: '2027-02-13T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-66-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'DIY Printable Watercolor Crafts — 3 Days To Ramadan 2027',
    description:
      'DIY Printable Watercolor Crafts. 48 PNGs Commercial Use ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'DIY Printable Watercolor Crafts printable preview from Noor Family Studio.',
    productSlug: 'noor-ramadan-eid-watercolor-clipart-pack',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-66.jpg',
    publishAt: '2027-02-14T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'nr-pin-67-auto',
    board: 'Ramadan 2027 Family Planners & Kids Activities',
    title: 'Start Preparing Calmly Today — 6 Weeks To Ramadan 2027',
    description:
      'Start Preparing Calmly Today. 82-Page Printable + iPad PDF ($4.99). Printable PDF & GoodNotes ready at Noor Family Studio. #ramadan2027 #muslimplanner #islamicprintables',
    altText: 'Start Preparing Calmly Today printable preview from Noor Family Studio.',
    productSlug: 'ramadan-2027-family-pro-bundle',
    targetPath: '/noor',
    imagePath: '/noor/previews/pin-noor-auto-67.jpg',
    publishAt: '2027-02-15T10:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-01-auto',
    board: '2027 Vision Binder & Intentional Goal Planners',
    title: '5 Steps to Your Best Year — 2027 Vision Binder',
    description:
      '5 Steps to Your Best Year. Free 2-Page PDF + 32p Kit ($4.99). Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: '5 Steps to Your Best Year printable preview.',
    productSlug: '2027-vision-life-binder',
    targetPath: '/vision-binder-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-01.jpg',
    publishAt: '2027-01-01T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-02-auto',
    board: '2027 Reading Challenge & Book Bingo Printables',
    title: '5x5 Reading Challenge PDF — 2027 Book Bingo',
    description:
      '5x5 Reading Challenge PDF. Download Free Printable PDF. Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: '5x5 Reading Challenge PDF printable preview.',
    productSlug: '2027-book-bingo-reading-journal',
    targetPath: '/book-bingo-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-02.jpg',
    publishAt: '2027-01-03T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-03-auto',
    board: '2027 Vision Binder & Intentional Goal Planners',
    title: 'Health, Finances, Faith & Home — 8 Life Areas Map',
    description:
      'Health, Finances, Faith & Home. 32-Page Life Binder ($4.99). Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: 'Health, Finances, Faith & Home printable preview.',
    productSlug: '2027-vision-life-binder',
    targetPath: '/vision-binder-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-03.jpg',
    publishAt: '2027-01-04T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-04-auto',
    board: '2027 Reading Challenge & Book Bingo Printables',
    title: '36 Pages + 24 Bookish Stickers — 2027 Reading Journal',
    description:
      '36 Pages + 24 Bookish Stickers. Printable + GoodNotes ($4.99). Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: '36 Pages + 24 Bookish Stickers printable preview.',
    productSlug: '2027-book-bingo-reading-journal',
    targetPath: '/book-bingo-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-04.jpg',
    publishAt: '2027-01-05T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-05-auto',
    board: '2027 Vision Binder & Intentional Goal Planners',
    title: '2027 Daily & Weekly Checklist — 40 Intentional Habits',
    description:
      '2027 Daily & Weekly Checklist. Download Free 2-Page PDF. Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: '2027 Daily & Weekly Checklist printable preview.',
    productSlug: '2027-vision-life-binder',
    targetPath: '/vision-binder-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-05.jpg',
    publishAt: '2027-01-07T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-06-auto',
    board: '2027 Reading Challenge & Book Bingo Printables',
    title: 'Color 40 Books You Read in 2027 — Bookshelf Tracker',
    description:
      'Color 40 Books You Read in 2027. Free Printable + Full Kit. Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: 'Color 40 Books You Read in 2027 printable preview.',
    productSlug: '2027-book-bingo-reading-journal',
    targetPath: '/book-bingo-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-06.jpg',
    publishAt: '2027-01-09T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-07-auto',
    board: '2027 Vision Binder & Intentional Goal Planners',
    title: 'Declutter & Budget Checklists — Home & Digital Reset',
    description:
      'Declutter & Budget Checklists. 32-Page Binder + 16 Stickers. Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: 'Declutter & Budget Checklists printable preview.',
    productSlug: '2027-vision-life-binder',
    targetPath: '/vision-binder-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-07.jpg',
    publishAt: '2027-01-10T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-08-auto',
    board: '2027 Reading Challenge & Book Bingo Printables',
    title: '5 Bingo Themes + 50-Book Log — Booktok Bundle 2027',
    description:
      '5 Bingo Themes + 50-Book Log. Instant PDF Download ($4.99). Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: '5 Bingo Themes + 50-Book Log printable preview.',
    productSlug: '2027-book-bingo-reading-journal',
    targetPath: '/book-bingo-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-08.jpg',
    publishAt: '2027-01-11T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-09-auto',
    board: '2027 Vision Binder & Intentional Goal Planners',
    title: '5 Steps to Your Best Year — 2027 Vision Binder',
    description:
      '5 Steps to Your Best Year. Free 2-Page PDF + 32p Kit ($4.99). Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: '5 Steps to Your Best Year printable preview.',
    productSlug: '2027-vision-life-binder',
    targetPath: '/vision-binder-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-09.jpg',
    publishAt: '2027-01-13T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-10-auto',
    board: '2027 Reading Challenge & Book Bingo Printables',
    title: '5x5 Reading Challenge PDF — 2027 Book Bingo',
    description:
      '5x5 Reading Challenge PDF. Download Free Printable PDF. Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: '5x5 Reading Challenge PDF printable preview.',
    productSlug: '2027-book-bingo-reading-journal',
    targetPath: '/book-bingo-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-10.jpg',
    publishAt: '2027-01-15T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-11-auto',
    board: '2027 Vision Binder & Intentional Goal Planners',
    title: 'Health, Finances, Faith & Home — 8 Life Areas Map',
    description:
      'Health, Finances, Faith & Home. 32-Page Life Binder ($4.99). Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: 'Health, Finances, Faith & Home printable preview.',
    productSlug: '2027-vision-life-binder',
    targetPath: '/vision-binder-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-11.jpg',
    publishAt: '2027-01-16T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-12-auto',
    board: '2027 Reading Challenge & Book Bingo Printables',
    title: '36 Pages + 24 Bookish Stickers — 2027 Reading Journal',
    description:
      '36 Pages + 24 Bookish Stickers. Printable + GoodNotes ($4.99). Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: '36 Pages + 24 Bookish Stickers printable preview.',
    productSlug: '2027-book-bingo-reading-journal',
    targetPath: '/book-bingo-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-12.jpg',
    publishAt: '2027-01-17T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-13-auto',
    board: '2027 Vision Binder & Intentional Goal Planners',
    title: '2027 Daily & Weekly Checklist — 40 Intentional Habits',
    description:
      '2027 Daily & Weekly Checklist. Download Free 2-Page PDF. Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: '2027 Daily & Weekly Checklist printable preview.',
    productSlug: '2027-vision-life-binder',
    targetPath: '/vision-binder-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-13.jpg',
    publishAt: '2027-01-19T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-14-auto',
    board: '2027 Reading Challenge & Book Bingo Printables',
    title: 'Color 40 Books You Read in 2027 — Bookshelf Tracker',
    description:
      'Color 40 Books You Read in 2027. Free Printable + Full Kit. Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: 'Color 40 Books You Read in 2027 printable preview.',
    productSlug: '2027-book-bingo-reading-journal',
    targetPath: '/book-bingo-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-14.jpg',
    publishAt: '2027-01-21T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-15-auto',
    board: '2027 Vision Binder & Intentional Goal Planners',
    title: 'Declutter & Budget Checklists — Home & Digital Reset',
    description:
      'Declutter & Budget Checklists. 32-Page Binder + 16 Stickers. Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: 'Declutter & Budget Checklists printable preview.',
    productSlug: '2027-vision-life-binder',
    targetPath: '/vision-binder-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-15.jpg',
    publishAt: '2027-01-22T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-16-auto',
    board: '2027 Reading Challenge & Book Bingo Printables',
    title: '5 Bingo Themes + 50-Book Log — Booktok Bundle 2027',
    description:
      '5 Bingo Themes + 50-Book Log. Instant PDF Download ($4.99). Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: '5 Bingo Themes + 50-Book Log printable preview.',
    productSlug: '2027-book-bingo-reading-journal',
    targetPath: '/book-bingo-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-16.jpg',
    publishAt: '2027-01-23T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-17-auto',
    board: '2027 Vision Binder & Intentional Goal Planners',
    title: '5 Steps to Your Best Year — 2027 Vision Binder',
    description:
      '5 Steps to Your Best Year. Free 2-Page PDF + 32p Kit ($4.99). Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: '5 Steps to Your Best Year printable preview.',
    productSlug: '2027-vision-life-binder',
    targetPath: '/vision-binder-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-17.jpg',
    publishAt: '2027-01-25T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-18-auto',
    board: '2027 Reading Challenge & Book Bingo Printables',
    title: '5x5 Reading Challenge PDF — 2027 Book Bingo',
    description:
      '5x5 Reading Challenge PDF. Download Free Printable PDF. Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: '5x5 Reading Challenge PDF printable preview.',
    productSlug: '2027-book-bingo-reading-journal',
    targetPath: '/book-bingo-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-18.jpg',
    publishAt: '2027-01-27T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-19-auto',
    board: '2027 Vision Binder & Intentional Goal Planners',
    title: 'Health, Finances, Faith & Home — 8 Life Areas Map',
    description:
      'Health, Finances, Faith & Home. 32-Page Life Binder ($4.99). Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: 'Health, Finances, Faith & Home printable preview.',
    productSlug: '2027-vision-life-binder',
    targetPath: '/vision-binder-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-19.jpg',
    publishAt: '2027-01-28T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-20-auto',
    board: '2027 Reading Challenge & Book Bingo Printables',
    title: '36 Pages + 24 Bookish Stickers — 2027 Reading Journal',
    description:
      '36 Pages + 24 Bookish Stickers. Printable + GoodNotes ($4.99). Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: '36 Pages + 24 Bookish Stickers printable preview.',
    productSlug: '2027-book-bingo-reading-journal',
    targetPath: '/book-bingo-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-20.jpg',
    publishAt: '2027-01-29T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-21-auto',
    board: '2027 Vision Binder & Intentional Goal Planners',
    title: '2027 Daily & Weekly Checklist — 40 Intentional Habits',
    description:
      '2027 Daily & Weekly Checklist. Download Free 2-Page PDF. Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: '2027 Daily & Weekly Checklist printable preview.',
    productSlug: '2027-vision-life-binder',
    targetPath: '/vision-binder-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-21.jpg',
    publishAt: '2027-01-31T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-22-auto',
    board: '2027 Reading Challenge & Book Bingo Printables',
    title: 'Color 40 Books You Read in 2027 — Bookshelf Tracker',
    description:
      'Color 40 Books You Read in 2027. Free Printable + Full Kit. Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: 'Color 40 Books You Read in 2027 printable preview.',
    productSlug: '2027-book-bingo-reading-journal',
    targetPath: '/book-bingo-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-22.jpg',
    publishAt: '2027-02-02T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-23-auto',
    board: '2027 Vision Binder & Intentional Goal Planners',
    title: 'Declutter & Budget Checklists — Home & Digital Reset',
    description:
      'Declutter & Budget Checklists. 32-Page Binder + 16 Stickers. Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: 'Declutter & Budget Checklists printable preview.',
    productSlug: '2027-vision-life-binder',
    targetPath: '/vision-binder-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-23.jpg',
    publishAt: '2027-02-03T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-24-auto',
    board: '2027 Reading Challenge & Book Bingo Printables',
    title: '5 Bingo Themes + 50-Book Log — Booktok Bundle 2027',
    description:
      '5 Bingo Themes + 50-Book Log. Instant PDF Download ($4.99). Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: '5 Bingo Themes + 50-Book Log printable preview.',
    productSlug: '2027-book-bingo-reading-journal',
    targetPath: '/book-bingo-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-24.jpg',
    publishAt: '2027-02-04T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-25-auto',
    board: '2027 Vision Binder & Intentional Goal Planners',
    title: '5 Steps to Your Best Year — 2027 Vision Binder',
    description:
      '5 Steps to Your Best Year. Free 2-Page PDF + 32p Kit ($4.99). Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: '5 Steps to Your Best Year printable preview.',
    productSlug: '2027-vision-life-binder',
    targetPath: '/vision-binder-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-25.jpg',
    publishAt: '2027-02-06T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-26-auto',
    board: '2027 Reading Challenge & Book Bingo Printables',
    title: '5x5 Reading Challenge PDF — 2027 Book Bingo',
    description:
      '5x5 Reading Challenge PDF. Download Free Printable PDF. Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: '5x5 Reading Challenge PDF printable preview.',
    productSlug: '2027-book-bingo-reading-journal',
    targetPath: '/book-bingo-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-26.jpg',
    publishAt: '2027-02-08T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-27-auto',
    board: '2027 Vision Binder & Intentional Goal Planners',
    title: 'Health, Finances, Faith & Home — 8 Life Areas Map',
    description:
      'Health, Finances, Faith & Home. 32-Page Life Binder ($4.99). Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: 'Health, Finances, Faith & Home printable preview.',
    productSlug: '2027-vision-life-binder',
    targetPath: '/vision-binder-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-27.jpg',
    publishAt: '2027-02-09T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-28-auto',
    board: '2027 Reading Challenge & Book Bingo Printables',
    title: '36 Pages + 24 Bookish Stickers — 2027 Reading Journal',
    description:
      '36 Pages + 24 Bookish Stickers. Printable + GoodNotes ($4.99). Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: '36 Pages + 24 Bookish Stickers printable preview.',
    productSlug: '2027-book-bingo-reading-journal',
    targetPath: '/book-bingo-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-28.jpg',
    publishAt: '2027-02-10T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-29-auto',
    board: '2027 Vision Binder & Intentional Goal Planners',
    title: '2027 Daily & Weekly Checklist — 40 Intentional Habits',
    description:
      '2027 Daily & Weekly Checklist. Download Free 2-Page PDF. Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: '2027 Daily & Weekly Checklist printable preview.',
    productSlug: '2027-vision-life-binder',
    targetPath: '/vision-binder-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-29.jpg',
    publishAt: '2027-02-12T15:00:00+05:00',
    approved: true,
  },
  {
    id: 'dc-pin-30-auto',
    board: '2027 Reading Challenge & Book Bingo Printables',
    title: 'Color 40 Books You Read in 2027 — Bookshelf Tracker',
    description:
      'Color 40 Books You Read in 2027. Free Printable + Full Kit. Instant printable PDF & GoodNotes bundle at Dockly Studio. #2027planner #goalsetting #printablepdf',
    altText: 'Color 40 Books You Read in 2027 printable preview.',
    productSlug: '2027-book-bingo-reading-journal',
    targetPath: '/book-bingo-2027',
    imagePath: '/vision-binder-2027/previews/pin-dockly-auto-30.jpg',
    publishAt: '2027-02-14T15:00:00+05:00',
    approved: true,
  },
];

export function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export function resolvePinUrls(pin: PinterestPin, siteOrigin: string, r2BaseUrl: string) {
  const cleanSite = siteOrigin.replace(/\/+$/, '');
  const cleanR2 = r2BaseUrl.replace(/\/+$/, '');
  const targetPath = pin.targetPath ?? `/products/${pin.productSlug}`;
  if (pin.imagePath) {
    const cleanImg = pin.imagePath.startsWith('/') ? pin.imagePath : `/${pin.imagePath}`;
    return {
      link: `${cleanSite}${targetPath}`,
      imageUrl: `${cleanSite}${cleanImg}`,
      mediaType: cleanImg.toLowerCase().endsWith('.jpg') || cleanImg.toLowerCase().endsWith('.jpeg')
        ? 'image/jpeg'
        : 'image/png',
    };
  }
  if (pin.r2Key) {
    const cleanKey = pin.r2Key.replace(/^\/+/, '');
    return {
      link: `${cleanSite}${targetPath}`,
      imageUrl: `${cleanR2}/${cleanKey}`,
      mediaType: cleanKey.toLowerCase().endsWith('.jpg') || cleanKey.toLowerCase().endsWith('.jpeg')
        ? 'image/jpeg'
        : 'image/png',
    };
  }
  return {
    link: `${cleanSite}${targetPath}`,
    imageUrl: `${cleanSite}/pins/feed/${pin.id}.png`,
    mediaType: 'image/png',
  };
}

export interface PinterestScheduleSummary {
  readonly totalApproved: number;
  readonly liveCount: number;
  readonly upcomingCount: number;
  readonly nowIso: string;
  readonly todayDate: string;
  readonly todayPins: readonly PinterestPin[];
  readonly nextUpcoming: readonly PinterestPin[];
  readonly recentLive: readonly PinterestPin[];
}

const STUDIO_TZ_OFFSET_MS = 5 * 60 * 60 * 1000;

export function summarizePinterestSchedule(
  items: readonly PinterestPin[],
  now: Date,
  options: { readonly upcomingLimit?: number; readonly recentLimit?: number } = {},
): PinterestScheduleSummary {
  const nowMs = now.getTime();
  const todayDate = new Date(nowMs + STUDIO_TZ_OFFSET_MS).toISOString().slice(0, 10);
  const approved = items.filter(pin => isPinActive(pin) && !Number.isNaN(Date.parse(pin.publishAt)));

  const live = approved
    .filter(pin => Date.parse(pin.publishAt) <= nowMs)
    .sort((a, b) => Date.parse(b.publishAt) - Date.parse(a.publishAt));

  const upcoming = approved
    .filter(pin => Date.parse(pin.publishAt) > nowMs)
    .sort((a, b) => Date.parse(a.publishAt) - Date.parse(b.publishAt));

  const todayPins = approved
    .filter(pin => pin.publishAt.slice(0, 10) === todayDate)
    .sort((a, b) => Date.parse(a.publishAt) - Date.parse(b.publishAt));

  return {
    totalApproved: approved.length,
    liveCount: live.length,
    upcomingCount: upcoming.length,
    nowIso: now.toISOString(),
    todayDate,
    todayPins,
    nextUpcoming: upcoming.slice(0, options.upcomingLimit ?? 6),
    recentLive: live.slice(0, options.recentLimit ?? 4),
  };
}

export function selectDuePins(
  items: readonly PinterestPin[],
  now: Date,
  options: { readonly board?: string | undefined } = {},
): PinterestPin[] {
  const nowMs = now.getTime();
  const boardFilter = options.board?.trim().toLowerCase();

  return items
    .filter(pin => {
      if (!isPinActive(pin)) return false;
      const publishMs = Date.parse(pin.publishAt);
      if (Number.isNaN(publishMs) || publishMs > nowMs) return false;
      if (boardFilter && !pin.board.toLowerCase().includes(boardFilter)) return false;
      return true;
    })
    .sort((a, b) => Date.parse(b.publishAt) - Date.parse(a.publishAt));
}

export function renderPinterestRssXml(
  items: readonly PinterestPin[],
  options: {
    readonly now: Date;
    readonly siteOrigin: string;
    readonly r2BaseUrl: string;
    readonly board?: string | undefined;
  },
): string {
  const cleanSite = options.siteOrigin.replace(/\/+$/, '');
  const due = selectDuePins(items, options.now, { board: options.board });
  const channelTitle = options.board?.trim()
    ? `Studio OS Pinterest Feed – ${options.board.trim()}`
    : 'Studio OS Pinterest Feed';
  const selfLink = options.board?.trim()
    ? `${cleanSite}/rss.xml?board=${encodeURIComponent(options.board.trim())}`
    : `${cleanSite}/rss.xml`;

  const itemsXml = due
    .map(pin => {
      const { link, imageUrl, mediaType } = resolvePinUrls(pin, cleanSite, options.r2BaseUrl);
      const pubDate = new Date(pin.publishAt).toUTCString();
      return [
        '    <item>',
        `      <guid isPermaLink="false">${escapeXml(pin.id)}</guid>`,
        `      <title>${escapeXml(pin.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <description>${escapeXml(pin.description)}</description>`,
        `      <category>${escapeXml(pin.board)}</category>`,
        `      <pubDate>${escapeXml(pubDate)}</pubDate>`,
        `      <enclosure url="${escapeXml(imageUrl)}" type="${mediaType}" length="0" />`,
        `      <media:content url="${escapeXml(imageUrl)}" medium="image" type="${mediaType}" width="1000" height="1500" />`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(channelTitle)}</title>`,
    `    <link>${escapeXml(cleanSite)}</link>`,
    '    <description>Approved digital product templates, calculators, and printable operating toolkits from Studio OS.</description>',
    '    <language>en-us</language>',
    `    <atom:link href="${escapeXml(selfLink)}" rel="self" type="application/rss+xml" />`,
    `    <lastBuildDate>${escapeXml(options.now.toUTCString())}</lastBuildDate>`,
    ...(itemsXml ? [itemsXml] : []),
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}
