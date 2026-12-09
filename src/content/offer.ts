/*
 * Ads readiness (review of 2026-12-05): starting prices, the guarantee, and the four landing
 * pages for Google Ads. Built at build time only (imported from content/view.ts).
 *
 * RULE: nothing here may be invented. Every value the owner has not given yet is `null`, and the
 * page shows a clearly marked placeholder such as "[PRICE: tap replacement]" in its place.
 * Before going live, every `null` and every [CONFIRM: …] must be replaced with the owner's answer.
 */

type Bi = { ar: string; en: string }

/**
 * A starting price ("from X SAR") for one service, keyed by the service slug. The label is the
 * service name from the seed (content/view.ts looks it up).
 */
export interface StartingPrice {
  /** Service slug. */
  key: string
  /** Owner's starting labour price in SAR, VAT INCLUDED (owner 2026-12-09), without parts. */
  labour: number
}

/*
 * Owner 2026-12-09: these numbers are the final prices the customer pays, VAT already included (VAT is
 * taken out of them, not added on top), so the site shows them exactly as written. Prices shown to
 * customers must include VAT (Ministry of Commerce / ZATCA): the note under the list says so.
 *
 * Owner 2026-12-08 (price forms 1 and 2 in chat): starting labour prices, parts extra. Many
 * were taken from fanni.sa's public price list (VAT removed, rounded) and then edited by the owner.
 * Owner 2026-12-09 (price form 3): 11 prices changed. No minimum labour charge: small jobs
 * are welcome, they bring leads.
 * Services not listed here show no price ("Price on WhatsApp").
 */
export const STARTING_PRICES: StartingPrice[] = [
  { key: 'new-water-heater-installation', labour: 80 },
  { key: 'new-concealed-water-heater-installation', labour: 120 },
  { key: 'water-heater-replacement', labour: 90 },
  { key: 'concealed-water-heater-replacement', labour: 120 },
  { key: 'water-heater-thermostat-replacement', labour: 50 },
  { key: 'water-heater-element-replacement', labour: 70 },
  { key: 'mixer-tap-replacement', labour: 60 },
  { key: 'bidet-sprayer-replacement', labour: 30 },
  { key: 'shower-head-replacement', labour: 30 },
  { key: 'angle-valve-hose-replacement', labour: 35 },
  { key: 'basin-waste-replacement', labour: 35 },
  { key: 'sink-basin-blockage-clearing', labour: 95 },
  { key: 'drain-blockage-clearing', labour: 100 },
  { key: 'tank-float-valve-replacement', labour: 75 },
  { key: 'water-pump-installation', labour: 130 },
  { key: 'submersible-pump-installation', labour: 145 },
  { key: 'toilet-seat-cover-replacement', labour: 45 },
  { key: 'western-toilet-installation', labour: 150 },
  { key: 'squat-toilet-installation', labour: 185 },
  { key: 'squat-toilet-cistern-installation', labour: 75 },
  { key: 'basin-installation', labour: 90 },
  { key: 'vanity-basin-installation', labour: 150 },
  { key: 'double-vanity-installation', labour: 250 },
  { key: 'shower-set-installation', labour: 120 },
  { key: 'floor-drain-installation', labour: 50 },
  { key: 'washing-machine-connection', labour: 120 },
  { key: 'spotlight-installation-replacement', labour: 20 },
  { key: 'surface-panel-light', labour: 30 },
  { key: 'light-bulb-change-installation', labour: 20 },
  { key: 'socket-installation', labour: 30 },
  { key: 'ac-heater-switch', labour: 35 },
  { key: 'exhaust-fan-installation', labour: 45 },
  { key: 'doorbell-replacement', labour: 55 },
  { key: 'hidden-led-strip', labour: 25 },
  { key: 'street-pole-light-installation', labour: 65 },
  { key: 'wall-flood-light', labour: 80 },
  { key: 'washer-dryer-power-point', labour: 135 },
  { key: 'new-intercom-installation', labour: 215 },
  { key: 'intercom-repair', labour: 135 },
  { key: 'tv-system-installation', labour: 95 },
  { key: 'smart-lock-installation', labour: 150 },
  { key: 'curtain-rod-installation', labour: 75 },
  { key: 'shelf-installation', labour: 75 },
  { key: 'mirror-installation', labour: 70 },
  { key: 'picture-hanging', labour: 55 },
  { key: 'ac-wooden-frame-installation', labour: 65 },
  { key: 'tv-wall-mounting', labour: 90 },
]

export const startingPrice = (slug: string): number | null => {
  const p = STARTING_PRICES.find((x) => x.key === slug)
  return p ? p.labour : null
}

/** Owner 2026-12-05: a 7-day guarantee on our workmanship. */
export const GUARANTEE: Bi | null = {
  ar: 'ضمان 7 أيام على شغل اليد: إذا ظهرت مشكلة في شغلنا خلال أسبوع من التركيب، نرجع ونصلحها بدون أجرة.', // review-ar
  en: '7-day workmanship guarantee: if a problem with our work shows up within a week of the job, we come back and fix it free of labour charge.',
}

export interface LandingPage {
  slug: string
  /** Category whose WhatsApp message, sticky bar and tracking this page uses. */
  category: string
  title: Bi
  intro: Bi
  includes: { ar: string[]; en: string[] }
  /** Keys into STARTING_PRICES shown on this page. */
  prices: string[]
  waMessage: Bi
  /**
   * true while the owner has not confirmed what this job includes (no matching service in the
   * seed yet): the page shows a placeholder banner and must not go live.
   */
  needsConfirmation?: boolean
}

/*
 * Copy comes from the approved service text in content/seed (category "covers" and service
 * descriptions), so no new claims are made.
 */
export const LANDING_PAGES: LandingPage[] = [
  {
    // Replaces "water leak repair" (owner 2026-12-05: no leak repair inside walls, no leak detector).
    slug: 'plumber',
    category: 'plumbing',
    title: { ar: 'سباك في الرياض', en: 'Plumber in Riyadh' },
    intro: {
      ar: 'يتوفر سباك في الرياض، والقطع من محلنا في حي غرناطة: خلاطات وشطافات ومحابس، وتسليك انسدادات، ومغاسل وكراسي. أرسل صورة على واتساب ونؤكد لك السعر قبل البدء.', // review-ar
      en: 'Plumber available in Riyadh, with parts from our Ghirnatah shop: mixer taps, bidet sprayers and valves, blockages, basins and toilets. Send a photo on WhatsApp and we confirm the price before we start.',
    },
    includes: {
      ar: [
        'تغيير الخلاطات والشطافات والمحابس', // review-ar
        'تسليك انسداد المغاسل والأحواض والصرف', // review-ar
        'تركيب المغاسل والكراسي والدشات', // review-ar
        'المضخات والغطاسات وعوامات الخزانات', // review-ar
        'تمديد وتوصيل الغسالات', // review-ar
      ],
      en: [
        'Mixer taps, bidet sprayers and valves',
        'Sink, basin and drain blockages',
        'Basins, toilets and showers',
        'Water pumps, submersible pumps and tank float valves',
        'Washing machine connections',
      ],
    },
    prices: ['mixer-tap-replacement', 'angle-valve-hose-replacement', 'bidet-sprayer-replacement', 'sink-basin-blockage-clearing', 'drain-blockage-clearing', 'tank-float-valve-replacement', 'western-toilet-installation', 'water-pump-installation'],
    waMessage: { ar: 'السلام عليكم، أحتاج سباك.', en: 'Hello, I need a plumber.' }, // review-ar
  },
  {
    slug: 'water-heater',
    category: 'plumbing',
    title: { ar: 'تركيب وإصلاح السخانات في الرياض', en: 'Water heater installation & repair in Riyadh' },
    intro: {
      ar: 'تركيب السخانات العادية والمخفية وتغييرها وإصلاحها، والسخان والقطع من محلنا في حي غرناطة أو نركّب السخان الذي اشتريته. نؤكد لك السعر عبر واتساب قبل البدء.', // review-ar
      en: 'Standard and concealed water heaters installed, replaced and repaired, with the heater and parts from our Ghirnatah shop, or we fit the one you bought. Price confirmed on WhatsApp before we start.',
    },
    includes: {
      ar: [
        'تركيب سخان جديد عادي أو مخفي', // review-ar
        'تغيير السخان القديم', // review-ar
        'تغيير الثرموستات والمقاومة', // review-ar
        'تركيب أو تغيير مفتاح السخان', // review-ar
        'فحص التسريب وتشغيل السخان قبل المغادرة', // review-ar
      ],
      en: [
        'New standard or concealed water heater installation',
        'Old water heater replacement',
        'Thermostat and heating element replacement',
        'Water heater switch installation or replacement',
        'Leak check and test run before we leave',
      ],
    },
    prices: ['new-water-heater-installation', 'new-concealed-water-heater-installation', 'water-heater-replacement', 'concealed-water-heater-replacement', 'water-heater-thermostat-replacement', 'water-heater-element-replacement'],
    waMessage: { ar: 'السلام عليكم، أحتاج تركيب أو إصلاح سخان.', en: 'Hello, I need a water heater installed or repaired.' }, // review-ar
  },
  {
    slug: 'electrician',
    category: 'electrical',
    title: { ar: 'كهربائي منازل في الرياض', en: 'Home electrician in Riyadh' },
    intro: {
      ar: 'يتوفر كهربائي منازل في الرياض، والقطع من محلنا في حي غرناطة: سبوت لايت وبانيل ولمبات، وأفياش ومفاتيح، وطبلونات وفحص أعطال. نؤكد لك السعر عبر واتساب قبل البدء.', // review-ar
      en: 'Home electrician available in Riyadh, with parts from our Ghirnatah shop: spotlights, panel lights and bulbs, sockets and switches, breaker panels and fault finding. Price confirmed on WhatsApp before we start.',
    },
    includes: {
      ar: [
        'تركيب وتغيير السبوت لايت والبانيل واللمبات', // review-ar
        'الأفياش ومفاتيح المكيفات والسخانات', // review-ar
        'مفاتيح الطبلون الرئيسي والفرعي وفحص الأعطال', // review-ar
        'الثريات وأشرطة الليد المخفية', // review-ar
        'الإنارة الخارجية والكشافات', // review-ar
      ],
      en: [
        'Spotlights, panel lights and bulbs',
        'Sockets and AC / water heater switches',
        'Main and sub-panel breakers, fault finding',
        'Chandeliers and hidden LED strips',
        'Outdoor lights and flood lights',
      ],
    },
    prices: ['spotlight-installation-replacement', 'socket-installation', 'ac-heater-switch', 'exhaust-fan-installation', 'light-bulb-change-installation', 'doorbell-replacement'],
    waMessage: { ar: 'السلام عليكم، أحتاج كهربائي.', en: 'Hello, I need an electrician.' }, // review-ar
  },
  {
    // Many people search plumber and electrician together (سباك كهربائي); one page for both.
    slug: 'plumber-electrician',
    category: 'plumbing',
    title: { ar: 'سباك وكهربائي في الرياض', en: 'Plumber & electrician in Riyadh' },
    intro: {
      ar: 'يتوفر سباك وكهربائي في الرياض، والقطع من محلنا في حي غرناطة: خلاطات وشطافات وتسليك انسدادات، وسبوت لايت وأفياش وطبلونات. أرسل صورة على واتساب ونؤكد لك السعر قبل البدء.', // review-ar
      en: 'Plumber and electrician available in Riyadh, with parts from our Ghirnatah shop: mixer taps, bidet sprayers and blockages, spotlights, sockets and breaker panels. Send a photo on WhatsApp and we confirm the price before we start.',
    },
    includes: {
      ar: [
        'تغيير الخلاطات والشطافات والمحابس', // review-ar
        'تسليك انسداد المغاسل والأحواض والصرف', // review-ar
        'تركيب وتغيير السخانات', // review-ar
        'تركيب وتغيير السبوت لايت والأفياش والمفاتيح', // review-ar
        'مفاتيح الطبلون وفحص الأعطال الكهربائية', // review-ar
      ],
      en: [
        'Mixer taps, bidet sprayers and valves',
        'Sink, basin and drain blockages',
        'Water heater installation and replacement',
        'Spotlights, sockets and switches',
        'Breaker panels and electrical fault finding',
      ],
    },
    prices: ['mixer-tap-replacement', 'bidet-sprayer-replacement', 'sink-basin-blockage-clearing', 'new-water-heater-installation', 'spotlight-installation-replacement', 'socket-installation', 'ac-heater-switch'],
    waMessage: { ar: 'السلام عليكم، أحتاج سباك أو كهربائي.', en: 'Hello, I need a plumber or an electrician.' }, // review-ar
  },
  {
    slug: 'cctv-intercom',
    category: 'cctv-intercom-network',
    title: { ar: 'تركيب كاميرات المراقبة والإنتركم في الرياض', en: 'CCTV & intercom installation in Riyadh' },
    intro: {
      ar: 'تركيب كاميرات المراقبة والإنتركم بجميع أنواعها حسب اختيارك، ونجهّز كل شيء على جوالك قبل أن نغادر. نؤكد لك السعر عبر واتساب قبل البدء.', // review-ar
      en: 'CCTV cameras and intercoms of all types, your choice of brand, and we set everything up on your phone before we leave. Price confirmed on WhatsApp before we start.',
    },
    includes: {
      ar: [
        'كاميرات المراقبة الداخلية والخارجية', // review-ar
        'كاميرات الأبواب', // review-ar
        'الإنتركم: تركيب وإصلاح وتغيير', // review-ar
        'ضبط المشاهدة على الجوال قبل المغادرة', // review-ar
      ],
      en: [
        'Indoor and outdoor security cameras',
        'Door cameras',
        'Intercoms: install, repair, replace',
        'Viewing set up on your phone before we leave',
      ],
    },
    prices: ['new-intercom-installation', 'intercom-repair'],
    waMessage: { ar: 'السلام عليكم، أحتاج تركيب كاميرات مراقبة أو إنتركم.', en: 'Hello, I need CCTV cameras or an intercom installed.' }, // review-ar
  },
]

/** Placeholder text the pages show for a missing value. */
export const placeholder = (what: string) => `[${what}]`

export interface PriceRow {
  key: string
  label: string
  price: number | null
  placeholder: string
}

/**
 * "From X SAR" rows for these service slugs, in the given order. `nameOf` gives the service name in
 * the page language; slugs without a price or without a live service are left out.
 */
export function priceRows(keys: string[], nameOf: (slug: string) => string | null): PriceRow[] {
  return keys.flatMap((key) => {
    const price = startingPrice(key)
    const label = nameOf(key)
    return price != null && label ? [{ key, label, price, placeholder: '' }] : []
  })
}
