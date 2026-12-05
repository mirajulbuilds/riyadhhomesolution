/*
 * Ads readiness (review of 2026-12-05): starting prices, the guarantee, and the four landing
 * pages for Google Ads. Built at build time only (imported from content/view.ts).
 *
 * RULE: nothing here may be invented. Every value the owner has not given yet is `null`, and the
 * page shows a clearly marked placeholder such as "[PRICE: tap replacement]" in its place.
 * Before going live, every `null` and every [CONFIRM: …] must be replaced with the owner's answer.
 */

type Bi = { ar: string; en: string }

/** A starting price ("from X SAR") for one common job. price = null → placeholder. */
export interface StartingPrice {
  key: string
  label: Bi
  /** SAR, whole number, from the owner. */
  price: number | null
}

/*
 * Owner 2026-12-05: there is no fixed price list (the price is agreed per job), but approximate
 * "from" prices may be shown. Taken from the plumbing price list the owner sent (prices incl. VAT),
 * rounded UP to the next 5 SAR so a customer is never quoted less than the page says.
 * Electrical and CCTV: no prices given, so those pages show none.
 */
export const STARTING_PRICES: StartingPrice[] = [
  { key: 'mixer-tap', label: { ar: 'تغيير خلاط', en: 'Mixer tap replacement' }, price: 60 },
  { key: 'angle-valve', label: { ar: 'تغيير محبس زاوية', en: 'Angle valve replacement' }, price: 35 },
  { key: 'bidet-sprayer', label: { ar: 'تغيير شطاف', en: 'Bidet sprayer replacement' }, price: 30 },
  { key: 'unclogging', label: { ar: 'تسليك انسداد مغسلة أو حوض', en: 'Sink or basin unclogging' }, price: 80 },
  { key: 'float-valve', label: { ar: 'تغيير عوامة خزان', en: 'Tank float valve replacement' }, price: 70 },
  { key: 'western-toilet', label: { ar: 'تركيب كرسي إفرنجي', en: 'Western toilet installation' }, price: 120 },
  { key: 'water-heater-install', label: { ar: 'تركيب سخان جديد', en: 'New water heater installation' }, price: 70 },
  { key: 'concealed-heater-install', label: { ar: 'تركيب سخان مخفي جديد', en: 'New concealed water heater installation' }, price: 100 },
  { key: 'heater-thermostat', label: { ar: 'تغيير ثرموستات السخان', en: 'Water heater thermostat replacement' }, price: 50 },
  { key: 'heater-element', label: { ar: 'تغيير قلب السخان', en: 'Water heater element replacement' }, price: 60 },
]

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
      ar: 'سباك من فريقنا، والقطع من محلنا في حي غرناطة: خلاطات وشطافات ومحابس، وتسليك انسدادات، ومغاسل وكراسي. أرسل صورة على واتساب ونؤكد لك السعر قبل البدء.', // review-ar
      en: 'A plumber from our own team, with parts from our Ghirnatah shop: mixer taps, bidet sprayers and valves, blockages, basins and toilets. Send a photo on WhatsApp and we confirm the price before we start.',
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
    prices: ['mixer-tap', 'angle-valve', 'bidet-sprayer', 'unclogging', 'float-valve', 'western-toilet'],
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
    prices: ['water-heater-install', 'concealed-heater-install', 'heater-thermostat', 'heater-element'],
    waMessage: { ar: 'السلام عليكم، أحتاج تركيب أو إصلاح سخان.', en: 'Hello, I need a water heater installed or repaired.' }, // review-ar
  },
  {
    slug: 'electrician',
    category: 'electrical',
    title: { ar: 'كهربائي منازل في الرياض', en: 'Home electrician in Riyadh' },
    intro: {
      ar: 'كهربائي من فريقنا، والقطع من محلنا في حي غرناطة: سبوت لايت وبانيل ولمبات، وأفياش ومفاتيح، وطبلونات وفحص أعطال. نؤكد لك السعر عبر واتساب قبل البدء.', // review-ar
      en: 'An electrician from our own team, with parts from our Ghirnatah shop: spotlights, panel lights and bulbs, sockets and switches, breaker panels and fault finding. Price confirmed on WhatsApp before we start.',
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
    prices: [],
    waMessage: { ar: 'السلام عليكم، أحتاج كهربائي.', en: 'Hello, I need an electrician.' }, // review-ar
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
    prices: [],
    waMessage: { ar: 'السلام عليكم، أحتاج تركيب كاميرات مراقبة أو إنتركم.', en: 'Hello, I need CCTV cameras or an intercom installed.' }, // review-ar
  },
]

/** Placeholder text the pages show for a missing value. */
export const placeholder = (what: string) => `[${what}]`

/** Starting prices shown on a category page (by category slug). */
export const CATEGORY_PRICES: Record<string, string[]> = {
  plumbing: STARTING_PRICES.map((p) => p.key),
}

export interface PriceRow {
  key: string
  label: string
  price: number | null
  placeholder: string
}

export function priceRows(keys: string[], lang: 'ar' | 'en'): PriceRow[] {
  return keys
    .map((key) => STARTING_PRICES.find((p) => p.key === key))
    .filter((p): p is StartingPrice => !!p)
    .map((p) => ({ key: p.key, label: p.label[lang], price: p.price, placeholder: `PRICE: ${p.label.en}` }))
}
