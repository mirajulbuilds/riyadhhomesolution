import type { SettingsValues } from '@/content/types'

// Business data from PROJECT_BRIEF.md §2. Arabic written for the site is marked `// review-ar`.
export const seedSettings: SettingsValues = {
  brand: { ar: 'رياض هوم سوليوشن', en: 'Riyadh Home Solution' },

  phone_display: '0500569163',
  phone_e164: '+966500569163',
  whatsapp_number: '966500569163',

  address: {
    street: { ar: '2886 شارع أبي جعفر المنصور', en: '2886 Abi Jafar Al Mansour St' },
    district: { ar: 'حي غرناطة', en: 'Ghirnatah' },
    city: { ar: 'الرياض', en: 'Riyadh' },
    postal_code: '13242',
    country: 'SA',
  },
  plus_code: 'QPWX+2JM Riyadh',
  maps_url: 'https://maps.app.goo.gl/DU7jN7hfts3gSaf66',
  // The shop's verified Google Business listing marker: the !3d / !4d values in the URL that
  // maps_url resolves to (not the @ viewport centre, and not the plus-code centre).
  shop_lat: 24.7950505,
  shop_lng: 46.7489991,

  hours: [
    { days: ['sat', 'sun', 'mon', 'tue', 'wed', 'thu'], opens: '08:00', closes: '23:30' },
    { days: ['fri'], opens: '12:30', closes: '23:30' },
  ],
  // Optional line under the hours, e.g. for Ramadan; empty = not shown.
  hours_note: { ar: '', en: '' },
  emergency: {
    ar: 'طوارئ بعد ساعات العمل عند الضرورة',
    en: 'After-hours emergencies when needed',
  },

  since_year: 1999,
  years_in_building: 20,
  technicians: 10,
  // 0 = count the service areas below (shown as "9+" on the About page).
  areas_count: 0,

  // lat/lng: district centres from OpenStreetMap (Nominatim/Overpass, 2026-10). Ash Shuhada is
  // the official name given to the Ghirnatah area in 2005 and has no separate OSM boundary, so
  // its pin sits just south-west of Ghirnatah's.
  service_areas: [
    { key: 'ghirnatah', ar: 'غرناطة', en: 'Ghirnatah', lat: 24.7919, lng: 46.7443 },
    { key: 'qurtubah', ar: 'قرطبة', en: 'Qurtubah', lat: 24.8162, lng: 46.7358 },
    { key: 'ash-shuhada', ar: 'الشهداء', en: 'Ash Shuhada', lat: 24.786, lng: 46.739 },
    { key: 'al-hamra', ar: 'الحمراء', en: 'Al Hamra', lat: 24.7755, lng: 46.7535 },
    { key: 'al-yarmuk', ar: 'اليرموك', en: 'Al Yarmuk', lat: 24.8079, lng: 46.7835 },
    { key: 'al-falah', ar: 'الفلاح', en: 'Al Falah', lat: 24.7963, lng: 46.7088 },
    { key: 'al-izdihar', ar: 'الازدهار', en: 'Al Izdihar', lat: 24.7794, lng: 46.7181 },
    { key: 'at-taawun', ar: 'التعاون', en: 'At Taawun', lat: 24.7743, lng: 46.6989 },
    { key: 'al-wadi', ar: 'الوادي', en: 'Al Wadi', lat: 24.7894, lng: 46.6914 },
  ],
  service_areas_note: {
    ar: 'والأحياء المجاورة، والأحياء الأبعد حسب نوع العمل', // review-ar
    en: 'and nearby districts; farther areas depending on the job',
  },

  // Each icon stays hidden until its URL is filled in from the admin panel.
  social: { facebook: '', instagram: '', tiktok: '', snapchat: '' },

  story: {
    // Arabic story text is the approved copy from PROJECT_BRIEF.md §9.
    ar: [
      'منذ عام 1999 ونحن نخدم بيوت الرياض.',
      'بدأنا محلًا لمواد السباكة والكهرباء، ومنذ أكثر من عشرين عامًا ونحن في نفس المبنى في حي غرناطة. مع الوقت صار عملاؤنا يطلبون منّا تركيب ما يشترونه، فكوّنّا فريقًا من أكثر من 10 فنيين يعملون معنا يوميًا.',
      'اليوم نجمع الاثنين: القطعة من محلنا، والفني من فريقنا.',
    ],
    en: [
      'We have been serving homes in Riyadh since 1999.',
      'We started as a plumbing and electrical supplies shop, and for more than twenty years we have been in the same building in Ghirnatah. Over time our customers began asking us to install what they bought, so we built a team of more than 10 technicians who work with us every day.',
      'Today we bring the two together: the part from our shop and the technician from our team.',
    ],
  },

  google_place_id: '',

  // Real photos of the shop and team, uploaded from the admin panel (Storage bucket "site").
  site_images: { about_shop: '', about_team: '' },

  home_faq: [
    {
      q_ar: 'هل الفنيون من فريقكم أم من جهات خارجية؟', // review-ar
      a_ar: 'جميع الفنيين من فريقنا ويعملون معنا يوميًا، وعددهم أكثر من 10 فنيين.', // review-ar
      q_en: 'Are the technicians your own staff?',
      a_en: 'Yes. Every technician is part of our own team — more than 10 of them work with us every day.',
    },
    {
      q_ar: 'كيف أعرف السعر قبل بدء العمل؟', // review-ar
      a_ar: 'أرسل لنا الخدمة المطلوبة عبر واتساب، ويُفضّل مع صورة، ونؤكد لك السعر والموعد قبل أن يبدأ الفني.', // review-ar
      q_en: 'How do I know the price before work starts?',
      a_en: 'Send us the service you need on WhatsApp, ideally with a photo, and we confirm the price and time before the technician starts.',
    },
    {
      q_ar: 'هل يوجد ضمان على الشغل؟', // review-ar
      a_ar: 'نعم، ضمان 7 أيام على شغل اليد: إذا ظهرت مشكلة في شغلنا خلال أسبوع من التركيب، نرجع ونصلحها بدون أجرة.', // review-ar
      q_en: 'Is your work guaranteed?',
      a_en: 'Yes. Our workmanship has a 7-day guarantee: if a problem with our work shows up within a week, we come back and fix it free of labour charge.',
    },
    {
      q_ar: 'هل تحضرون القطع معكم؟', // review-ar
      a_ar: 'نعم، معظم القطع متوفرة في محلنا بحي غرناطة، فيحضرها الفني معه وينتهي العمل غالبًا في زيارة واحدة.', // review-ar
      q_en: 'Do you bring the parts?',
      a_en: 'Yes. Most parts are in stock at our shop in Ghirnatah, so the technician brings them along and the job is usually done in one visit.',
    },
    {
      q_ar: 'هل تعملون في الطوارئ وأيام الجمعة؟', // review-ar
      a_ar: 'نعم، نعمل طوال أيام الأسبوع بما فيها الجمعة خلال مواعيد المحل الموضحة أسفل الصفحة، وفي الطوارئ الكبيرة نخدمك بعد إغلاق المحل أيضًا.', // review-ar
      q_en: 'Do you handle emergencies and work on Fridays?',
      a_en: 'Yes. We work every day, Fridays included, during the shop hours shown at the bottom of the page — and for serious emergencies we can also come after hours.',
    },
    {
      q_ar: 'ما الأحياء التي تخدمونها؟', // review-ar
      a_ar: 'غرناطة، قرطبة، الشهداء، الحمراء، اليرموك، الفلاح، الازدهار، التعاون، الوادي والأحياء المجاورة، والأحياء الأبعد حسب نوع العمل.', // review-ar
      q_en: 'Which districts do you cover?',
      a_en: 'Ghirnatah, Qurtubah, Ash Shuhada, Al Hamra, Al Yarmuk, Al Falah, Al Izdihar, At Taawun, Al Wadi and nearby districts — farther areas depending on the job.',
    },
  ],
}
