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

export const STARTING_PRICES: StartingPrice[] = [
  { key: 'mixer-tap', label: { ar: 'تغيير خلاط', en: 'Mixer tap replacement' }, price: null },
  { key: 'angle-valve', label: { ar: 'تغيير محبس زاوية', en: 'Angle valve replacement' }, price: null },
  { key: 'water-heater-install', label: { ar: 'تركيب سخان جديد', en: 'New water heater installation' }, price: null },
  { key: 'water-heater-repair', label: { ar: 'إصلاح سخان (ثرموستات / مقاومة)', en: 'Water heater repair (thermostat / element)' }, price: null },
  { key: 'drain-blockage', label: { ar: 'تسليك انسداد مغسلة أو صرف', en: 'Sink or drain blockage clearing' }, price: null },
  { key: 'water-leak', label: { ar: 'إصلاح تسريب مياه', en: 'Water leak repair' }, price: null },
  { key: 'socket', label: { ar: 'تركيب أو تغيير فيش', en: 'Socket installation / replacement' }, price: null },
  { key: 'spotlight', label: { ar: 'تركيب سبوت لايت (للقطعة)', en: 'Spotlight installation (per light)' }, price: null },
  { key: 'breaker', label: { ar: 'تغيير مفتاح طبلون', en: 'Breaker replacement' }, price: null },
  { key: 'cctv-camera', label: { ar: 'تركيب كاميرا مراقبة (للكاميرا)', en: 'CCTV camera installation (per camera)' }, price: null },
  { key: 'intercom', label: { ar: 'تركيب إنتركم', en: 'Intercom installation' }, price: null },
]

/** What the business really guarantees. null → placeholder on every page that shows it. */
export const GUARANTEE: Bi | null = null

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
 * descriptions), so no new claims are made. Water leak repair is not one of the listed
 * services yet: its list is a placeholder until the owner confirms it.
 */
export const LANDING_PAGES: LandingPage[] = [
  {
    slug: 'water-leak-repair',
    category: 'plumbing',
    title: { ar: 'إصلاح تسريب المياه في الرياض', en: 'Water leak repair in Riyadh' },
    intro: {
      ar: 'فني سباكة من فريقنا، والقطع من محلنا في حي غرناطة. أرسل صورة التسريب على واتساب ونؤكد لك السعر قبل البدء.', // review-ar
      en: 'A plumber from our own team, with parts from our shop in Ghirnatah. Send a photo of the leak on WhatsApp and we confirm the price before we start.',
    },
    includes: {
      ar: ['[CONFIRM: ما الذي يشمله إصلاح التسريب؟]'],
      en: ['[CONFIRM: what does water leak repair include?]'],
    },
    prices: ['water-leak', 'angle-valve', 'mixer-tap'],
    waMessage: { ar: 'السلام عليكم، عندي تسريب مياه وأحتاج سباك.', en: 'Hello, I have a water leak and need a plumber.' }, // review-ar
    needsConfirmation: true,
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
    prices: ['water-heater-install', 'water-heater-repair'],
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
    prices: ['socket', 'spotlight', 'breaker'],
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
    prices: ['cctv-camera', 'intercom'],
    waMessage: { ar: 'السلام عليكم، أحتاج تركيب كاميرات مراقبة أو إنتركم.', en: 'Hello, I need CCTV cameras or an intercom installed.' }, // review-ar
  },
]

/** Placeholder text the pages show for a missing value. */
export const placeholder = (what: string) => `[${what}]`
