import type { Weekday } from '@/content/types'
import type { Lang } from './lang'

/*
 * Interface text. Business content (services, settings, FAQs) lives in the database;
 * only fixed UI labels belong here. New Arabic copy is marked `// review-ar`.
 */

const ar = {
  skipToContent: 'تخطَّ إلى المحتوى', // review-ar
  nav: {
    home: 'الرئيسية',
    services: 'الخدمات',
    ourWork: 'أعمالنا',
    reviews: 'آراء العملاء',
    about: 'من نحن',
    contact: 'تواصل معنا',
    products: 'المنتجات',
    business: 'للشركات والمجمعات', // review-ar
    privacy: 'سياسة الخصوصية',
  },
  menu: 'القائمة',
  mainNav: 'القائمة الرئيسية',
  switchLang: { label: 'English', aria: 'View this page in English' },

  cta: {
    whatsapp: 'واتساب',
    whatsappUs: 'راسلنا على واتساب',
    call: 'اتصل',
    callNow: 'اتصل الآن',
    directions: 'الاتجاهات على الخريطة', // review-ar
    priceOnWhatsapp: 'السعر عبر واتساب',
    priceFrom: (n: number) => `يبدأ من ${n} ريال`, // review-ar
    priceAfterInspection: 'السعر بعد معاينة العمل', // review-ar
  },

  hero: {
    // Approved copy, PROJECT_BRIEF.md §9.
    title: 'صيانة منزلك بثقة — القطع متوفرة والفني جاهز',
    sub: 'سباكة، كهرباء، وكاميرات مراقبة — من محلنا في غرناطة إلى بيتك، منذ 1999.',
  },

  /* Hero story captions, one per scene (brief §8.2). */
  story: {
    steps: [
      'إنارة تومض وخلاط ينقّط؟', // review-ar
      'يصل الفني ومعه القطع من محلنا',
      'الكهرباء: نصلح الإنارة فيعود الضوء ثابتًا', // review-ar
      'السباكة: نوقف التنقيط ونجرّب الخلاط', // review-ar
      'الكاميرات: نركّبها ونضبطها لتراقب بيتك', // review-ar
      'انتهى العمل، وجرّبنا كل شيء أمامك', // review-ar
    ],
    replay: 'إعادة عرض القصة', // review-ar
    scrollHint: 'مرّر للأسفل لمتابعة القصة', // review-ar
  },

  /* Small labels above section titles. */
  eyebrows: {
    services: 'ماذا نقدّم', // review-ar
    why: 'ما يميّزنا', // review-ar
    how: 'أربع خطوات', // review-ar
    work: 'معرض الأعمال', // review-ar
    reviews: 'ثقة عملائنا', // review-ar
    areas: 'نطاق الخدمة', // review-ar
    faq: 'قبل أن تسأل', // review-ar
    cta: 'نرد خلال دقائق', // review-ar
  },
  faqLead: 'لم تجد إجابتك؟ راسلنا على واتساب ونرد عليك.', // review-ar

  trust: {
    since: (year: number) => `منذ ${year}`,
    priceFirst: 'السعر قبل البدء', // review-ar
    emergency: 'طوارئ بعد الدوام', // review-ar
    parts: 'القطع من محلنا',
  },

  footer: {
    tagline:
      'محل أدوات صحية وكهربائية في حي غرناطة منذ 1999، مع خدمة التركيب والصيانة في بيتك.', // review-ar
    services: 'خدماتنا', // review-ar
    links: 'روابط', // review-ar
    contact: 'تواصل معنا',
    hours: 'ساعات العمل', // review-ar
    follow: 'تابعنا', // review-ar
    rights: 'جميع الحقوق محفوظة.',
    builtBy: 'تصميم وتطوير', // review-ar
  },

  days: {
    sat: 'السبت',
    sun: 'الأحد',
    mon: 'الاثنين',
    tue: 'الثلاثاء',
    wed: 'الأربعاء',
    thu: 'الخميس',
    fri: 'الجمعة',
  } satisfies Record<Weekday, string>,
  am: 'ص',
  pm: 'م',

  pages: {
    homeTitle: 'رياض هوم سوليوشن | سباكة وكهرباء وكاميرات في غرناطة، الرياض', // review-ar
    homeDescription:
      'محلنا في حي غرناطة بالرياض منذ 1999: سباكة وكهرباء وكاميرات مراقبة، والقطع متوفرة في محلنا. السعر عبر واتساب قبل البدء.', // review-ar
    servicesTitle: 'خدماتنا',
    servicesDescription:
      'جميع خدمات الصيانة المنزلية في الرياض: سباكة، كهرباء وإنارة، كاميرات وإنتركم وشبكات، دهانات، بلاط، وتنظيف.', // review-ar
    productsTitle: 'المنتجات',
    productsDescription:
      'أدوات صحية وكهربائية وإنارة وكاميرات ومواد بناء متوفرة في محلنا بحي غرناطة. اسألنا عبر واتساب.', // review-ar
    ourWorkTitle: 'أعمالنا',
    ourWorkDescription: 'صور وفيديوهات من أعمالنا في بيوت الرياض: سباكة وكهرباء وكاميرات وغيرها.', // review-ar
    reviewsTitle: 'آراء العملاء',
    reviewsDescription: 'تقييمات عملائنا على Google وفي موقعنا، وشاركنا رأيك بعد الخدمة.', // review-ar
    aboutTitle: 'من نحن',
    aboutDescription:
      'منذ 1999 في نفس المبنى بحي غرناطة: محل لمواد السباكة والكهرباء مع خدمة التركيب والصيانة.', // review-ar
    contactTitle: 'تواصل معنا',
    contactDescription:
      'راسلنا على واتساب أو اتصل بنا أو زر محلنا في حي غرناطة بالرياض.', // review-ar
    privacyTitle: 'سياسة الخصوصية',
    privacyDescription: 'ما البيانات التي نجمعها عبر نماذج الموقع، وكيف نستخدمها، وكيف تطلب حذفها.', // review-ar
  },

  notFound: {
    title: 'الصفحة غير موجودة', // review-ar
    body: 'ربما تغيّر رابط الصفحة. اختر إحدى خدماتنا أو راسلنا على واتساب.', // review-ar
    backHome: 'العودة إلى الرئيسية', // review-ar
  },

  breadcrumb: 'مسار التنقل', // review-ar
  describeService: {
    title: 'لم تجد خدمتك؟ صفها لنا',
    body: 'أرسل لنا وصف العمل عبر واتساب ونرد عليك بالتفاصيل والسعر.', // review-ar
  },
  details: 'التفاصيل',
  messagePreview: 'الرسالة التي ستصلنا', // review-ar

  common: {
    seeAll: 'عرض الكل', // review-ar
    askOnWhatsapp: 'اسأل على واتساب', // review-ar
    workGuarantee: 'ضمان 7 أيام على الشغل', // review-ar
    partsInStock: 'القطع متوفرة في محلنا',
    servicesCount: (n: number) => (n === 1 ? 'خدمة واحدة' : n === 2 ? 'خدمتان' : n <= 10 ? `${n} خدمات` : `${n} خدمة`), // review-ar
    shop: 'محلنا', // review-ar
    close: 'إغلاق', // review-ar
    previous: 'السابق', // review-ar
    next: 'التالي', // review-ar
    faqTitle: 'أسئلة شائعة', // review-ar
    areasNoteIntro: 'نخدم', // review-ar
    mapApprox: 'المواقع تقريبية', // review-ar
    north: 'ش', // review-ar
  },

  home: {
    servicesTitle: 'خدماتنا', // review-ar
    servicesLead: 'اختر الخدمة وراسلنا على واتساب، ونؤكد لك السعر والموعد قبل أن يبدأ الفني.', // review-ar
    allServices: 'كل الخدمات', // review-ar
    whyTitle: 'لماذا رياض هوم سوليوشن؟', // review-ar
    workTitle: 'من أعمالنا', // review-ar
    workLead: 'صور حقيقية من بيوت عملائنا في الرياض.', // review-ar
    allWork: 'كل الأعمال', // review-ar
    reviewsTitle: 'آراء عملائنا', // review-ar
    areasTitle: 'الأحياء التي نخدمها', // review-ar
    areasLead: 'نخدمك من محلنا في غرناطة إلى الأحياء القريبة.', // review-ar
    ctaTitle: 'تحتاج فنيًا؟ نحن جاهزون', // review-ar
    ctaBody: 'راسلنا على واتساب ونرد عليك بالسعر والموعد، أو اتصل بنا مباشرة.', // review-ar
    sceneLabel: 'رسم توضيحي لغرفة فيها إضاءة سقف ومغسلة وكاميرا مراقبة، وفني مع صندوق العدة', // review-ar
  },

  why: [
    {
      title: 'نؤكد السعر قبل البدء',
      body: 'أرسل صورة على واتساب، وتعرف السعر قبل أن يبدأ الفني أي عمل.', // review-ar
    },
    {
      title: 'القطع متوفرة في محلنا',
      body: 'يحضر الفني القطعة من محلنا في غرناطة، فينتهي العمل غالبًا في زيارة واحدة.', // review-ar
    },
    {
      title: 'منذ 1999',
      body: 'أكثر من 20 عامًا في نفس المبنى بحي غرناطة، فتعرف دائمًا أين تجدنا.', // review-ar
    },
    {
      title: 'ضمان 7 أيام على الشغل', // review-ar
      body: 'إذا ظهرت مشكلة في شغلنا خلال أسبوع من التركيب، نرجع ونصلحها بدون أجرة.', // review-ar
    },
  ],

  steps: {
    title: 'كيف نعمل', // review-ar
    items: [
      { title: 'راسلنا على واتساب', body: 'أرسل الخدمة التي تحتاجها، ومعها صورة إن أمكن.' }, // review-ar
      { title: 'نؤكد السعر والموعد', body: 'تعرف السعر قبل أن يبدأ أي عمل.' }, // review-ar
      { title: 'يصل الفني ومعه القطع', body: 'القطع من محلنا، فلا انتظار ولا زيارة ثانية غالبًا.' }, // review-ar
      { title: 'ننهي العمل ونجرّبه', body: 'نجرّب كل شيء أمامك قبل أن نغادر.' }, // review-ar
    ],
  },

  category: {
    servicesIn: (name: string) => `خدمات ${name}`, // review-ar
    about: 'عن الخدمة', // review-ar
    covers: 'ماذا تشمل', // review-ar
    other: 'خدمات أخرى', // review-ar
    allCategoriesLead: 'كل خدمات الصيانة المنزلية التي نقدمها في الرياض.', // review-ar
  },

  servicesHub: {
    gridLabel: 'أقسام الخدمات', // review-ar
    viewAll: (n: number) => `عرض كل الخدمات (${n})`, // review-ar
    more: (n: number) => `+${n} أخرى`, // review-ar
  },

  service: {
    options: 'المقاسات والخيارات', // review-ar
    includes: 'ماذا يشمل العمل', // review-ar
    excludes: 'لا يشمل', // review-ar
    parts: 'قطع متوفرة في محلنا', // review-ar
    related: 'خدمات ذات صلة', // review-ar
    previewNote: 'عند الضغط على زر واتساب تُفتح هذه الرسالة جاهزة، ويمكنك تعديلها أو إضافة التفاصيل قبل الإرسال.', // review-ar
    readyTitle: 'اطلب الخدمة الآن', // review-ar
    // Page title / description: Riyadh is what people type ("سباك في الرياض").
    seoTitle: (name: string) => `${name} في الرياض`, // review-ar
    seoDescription: (short: string) => `${short} نخدمك في الرياض، والسعر على واتساب.`, // review-ar
  },

  area: {
    nav: 'الأحياء', // review-ar
    seoTitle: (n: string) => `سباك وكهربائي في حي ${n} بالرياض`, // review-ar
    seoDescription: (n: string) =>
      `سباك وكهربائي منازل في حي ${n} بالرياض: تسليك مجاري، تركيب سخانات وخلاطات، وكاميرات مراقبة. اطلب على واتساب.`, // review-ar
    h1: (n: string) => `سباك وكهربائي في حي ${n}`, // review-ar
    lead: (n: string) =>
      `نخدم حي ${n} في الرياض: سباك لتسليك المجاري وتركيب السخانات والخلاطات، وكهربائي منازل للأفياش والإنارة والطبلونات، وفني كاميرات مراقبة وإنتركم.`, // review-ar
    distance: (km: number) => (km < 1 ? 'محلنا في نفس الحي تقريبًا.' : `محلنا في حي غرناطة على بعد ${km} كم تقريبًا.`), // review-ar
    servicesIn: (cat: string, n: string) => `${cat} في حي ${n}`, // review-ar
    more: 'كل الخدمات', // review-ar
    reviews: (n: string) => `آراء عملائنا في حي ${n}`, // review-ar
    nearby: 'أحياء قريبة نخدمها أيضًا', // review-ar
    faq: (n: string, km: number | null) => [
      {
        q: `هل تخدمون حي ${n}؟`,
        a: `نعم، حي ${n} من الأحياء التي نخدمها في الرياض. راسلنا على واتساب بالخدمة التي تحتاجها ونرتب موعد الزيارة.`,
      },
      ...(km === null
        ? []
        : [
            {
              q: km < 1 ? 'أين يقع محلكم؟' : `كم يبعد محلكم عن حي ${n}؟`,
              a: km < 1 ? 'محلنا في حي غرناطة نفسه: 2886 شارع أبي جعفر المنصور.' : `محلنا في حي غرناطة، على بعد ${km} كم تقريبًا من حي ${n}.`,
            },
          ]),
      {
        q: 'هل عندكم خدمة طوارئ؟',
        a: 'نعمل خلال مواعيد المحل، وفي الطوارئ الكبيرة مثل انقطاع الكهرباء أو تسرب ماء ظاهر اتصل بنا ونخدمك بعد إغلاق المحل أيضًا عند الضرورة.', // review-ar
      },
      {
        q: 'كيف أعرف السعر؟',
        a: 'أرسل صورة أو فيديو للعمل على واتساب ونخبرك بالسعر، أو نعاين العمل عندك ونخبرك بالسعر قبل البدء.',
      },
    ], // review-ar
  },

  products: {
    lead: 'أدوات صحية وكهربائية وإنارة وكاميرات ومواد بناء متوفرة في محلنا بحي غرناطة.', // review-ar
    noPrices: 'لا نعرض الأسعار في الموقع. اسألنا على واتساب ونرد عليك بالسعر والتوفر.', // review-ar
    askCategory: (name: string) => `اسأل عن ${name}`, // review-ar
    emptyCategory: 'نضيف منتجات هذا القسم قريبًا. اسألنا عن أي قطعة تحتاجها.', // review-ar
    sections: 'الأقسام', // review-ar
  },

  work: {
    lead: 'صور وفيديوهات من أعمالنا في بيوت الرياض.', // review-ar
    filterLabel: 'تصفية حسب الخدمة', // review-ar
    all: 'الكل',
    before: 'قبل',
    after: 'بعد',
    compare: 'اسحب للمقارنة بين قبل وبعد', // review-ar
    empty: 'نضيف صور أعمالنا قريبًا. تابعنا أو راسلنا على واتساب لتطلب صورًا لأعمال مشابهة.', // review-ar
    emptyFilter: 'لا توجد صور لهذه الخدمة بعد.', // review-ar
    open: 'عرض الصورة', // review-ar
    videosTitle: 'فيديوهات من أعمالنا', // review-ar
  },

  reviews: {
    lead: 'تقييمات عملائنا على Google وفي موقعنا.', // review-ar
    googleRating: 'تقييمنا على Google', // review-ar
    basedOn: (n: number) => `من ${n} ${n >= 3 && n <= 10 ? 'تقييمات' : 'تقييم'}`, // review-ar
    fromGoogle: 'تقييمات من Google', // review-ar
    seeOnGoogle: 'كل التقييمات على Google', // review-ar
    writeOnGoogle: 'اكتب تقييمك على Google', // review-ar
    siteReviews: 'تقييمات من موقعنا', // review-ar
    none: 'لا توجد تقييمات منشورة بعد. كن أول من يشاركنا رأيه.', // review-ar
    stars: (n: number) => `${n} من 5 نجوم`, // review-ar
    service: 'الخدمة', // review-ar
  },

  reviewForm: {
    title: 'شاركنا رأيك', // review-ar
    lead: 'رأيك يساعدنا ويساعد جيرانك على الاختيار. يظهر التقييم في الموقع بعد مراجعته.', // review-ar
    name: 'الاسم', // review-ar
    phone: 'رقم الجوال', // review-ar
    phoneHint: 'رقمك لن يظهر للزوار، نستخدمه فقط للتأكد من صحة الرأي.',
    phoneInvalid: 'أدخل رقم جوال صحيحًا مثل 05XXXXXXXX، أو رقمًا دوليًا مع رمز الدولة.', // review-ar
    area: 'الحي', // review-ar
    areaOther: 'حي آخر', // review-ar
    choose: 'اختر', // review-ar
    service: 'الخدمة التي حصلت عليها', // review-ar
    rating: 'تقييمك', // review-ar
    body: 'تعليقك', // review-ar
    photo: 'صور للعمل (اختياري)',
    photoHint: (max: number) => `حتى ${max} صور، ونصغّر حجمها تلقائيًا قبل الإرسال.`,
    consent: 'بإرسال التقييم توافق على نشر اسمك وحيّك وتعليقك في الموقع بعد المراجعة.', // review-ar
    submit: 'إرسال التقييم', // review-ar
    sending: 'جارٍ الإرسال…', // review-ar
    thanks: 'شكرًا لك! سيظهر تقييمك بعد مراجعته.', // review-ar
    another: 'إرسال تقييم آخر', // review-ar
    required: 'هذا الحقل مطلوب', // review-ar
    ratingRequired: 'اختر عدد النجوم', // review-ar
    tooLong: (max: number) => `الحد الأقصى ${max} حرفًا`, // review-ar
    photoType: 'اختر ملف صورة', // review-ar
    photoTooBig: 'الصورة كبيرة جدًا (الحد 10 ميجابايت)', // review-ar
    photoTooMany: (max: number) => `الحد الأقصى ${max} صور`,
    photoUnreadable: 'تعذّر فتح هذه الصورة، جرّب صورة أخرى',
    photoPreparing: 'جارٍ تجهيز الصور…',
    photoRemove: (n: number) => `حذف الصورة ${n}`,
    rateLimited: 'وصلنا تقييمات كثيرة من نفس الاتصال. حاول بعد ساعة أو راسلنا على واتساب.',
    failed: 'تعذّر إرسال التقييم. حاول مرة أخرى أو راسلنا على واتساب.', // review-ar
    unavailable: 'إرسال التقييمات غير متاح حاليًا. راسلنا على واتساب.', // review-ar
  },

  about: {
    lead: 'محل أدوات صحية وكهربائية مع خدمة التركيب والصيانة، في نفس المبنى بحي غرناطة منذ أكثر من 20 عامًا.', // review-ar
    storyTitle: 'قصتنا', // review-ar
    stats: {
      since: 'سنة التأسيس', // review-ar
      years: 'عامًا في نفس المبنى', // review-ar
      guarantee: 'أيام ضمان على الشغل', // review-ar
      areas: 'أحياء نخدمها', // review-ar
    },
    shopTitle: 'محلنا في غرناطة', // review-ar
    shopBody: 'أدوات صحية وكهربائية وإنارة ومواد بناء، ومنه يأخذ الفني القطعة التي يحتاجها بيتك.', // review-ar
    teamTitle: 'التركيب والصيانة في بيتك', // review-ar
    teamBody: 'سباكة وكهرباء وكاميرات: نؤكد السعر قبل البدء، والقطع من محلنا، وضمان 7 أيام على الشغل.', // review-ar
    whereTitle: 'أين نحن', // review-ar
    plusCode: 'الرمز الموقعي', // review-ar
    mapTitle: 'موقع رياض هوم سوليوشن على خرائط Google', // review-ar
    showMap: 'عرض الخريطة', // review-ar
  },

  contact: {
    whatsappBody: 'الأسرع: أرسل صورة أو فيديو للعمل، ونرد عليك بالسعر والموعد.', // review-ar
    callTitle: 'اتصل بنا', // review-ar
    callBody: 'للاستفسارات خلال مواعيد المحل، وللطوارئ الكبيرة بعد الدوام أيضًا.', // review-ar
    visitTitle: 'زر المحل', // review-ar
    formTitle: 'اطلب زيارة فني', // review-ar
    formLead: 'املأ البيانات، وسيفتح واتساب برسالة جاهزة ترسلها لنا.', // review-ar
    name: 'الاسم', // review-ar
    district: 'الحي', // review-ar
    service: 'الخدمة', // review-ar
    description: 'وصف المشكلة', // review-ar
    descriptionHint: 'مثال: تسريب تحت مغسلة المطبخ منذ يومين', // review-ar
    submit: 'متابعة على واتساب', // review-ar
    note: 'لا نحفظ هذه البيانات في الموقع، فهي تصلنا فقط عبر واتساب.', // review-ar
    otherService: 'خدمة أخرى', // review-ar
    hoursTitle: 'ساعات العمل', // review-ar
  },
}

type Strings = typeof ar

const en: Strings = {
  skipToContent: 'Skip to content',
  nav: {
    home: 'Home',
    services: 'Services',
    ourWork: 'Our Work',
    reviews: 'Reviews',
    about: 'About',
    contact: 'Contact',
    products: 'Products',
    business: 'For businesses',
    privacy: 'Privacy Policy',
  },
  menu: 'Menu',
  mainNav: 'Main navigation',
  switchLang: { label: 'العربية', aria: 'عرض هذه الصفحة بالعربية' },

  cta: {
    whatsapp: 'WhatsApp',
    whatsappUs: 'Message us on WhatsApp',
    call: 'Call',
    callNow: 'Call now',
    directions: 'Get directions',
    priceOnWhatsapp: 'Price on WhatsApp',
    priceFrom: (n: number) => `From SAR ${n}`,
    priceAfterInspection: 'Price after we see the job',
  },

  hero: {
    title: 'Home maintenance you can trust — parts in stock, technician ready',
    sub: 'Plumbing, electrical and CCTV — from our shop in Ghirnatah to your home, since 1999.',
  },

  story: {
    steps: [
      'A flickering light and a dripping tap?',
      'Our technician arrives with the parts from our shop',
      'Electrical: the faulty light is fixed and steady',
      'Plumbing: the drip stops and the tap is tested',
      'CCTV: the camera is set up and watching your home',
      'Job done, and tested in front of you',
    ],
    replay: 'Replay the story',
    scrollHint: 'Scroll to follow the story',
  },

  eyebrows: {
    services: 'What we do',
    why: 'What sets us apart',
    how: 'Four steps',
    work: 'Gallery',
    reviews: 'Customer trust',
    areas: 'Service area',
    faq: 'Before you ask',
    cta: 'We reply within minutes',
  },
  faqLead: 'Didn’t find your answer? Message us on WhatsApp and we’ll reply.',

  trust: {
    since: (year: number) => `Since ${year}`,
    priceFirst: 'Price agreed first',
    emergency: 'After-hours emergencies',
    parts: 'Parts from our shop',
  },

  footer: {
    tagline:
      'A plumbing and electrical supplies shop in Ghirnatah since 1999, with installation and maintenance at your home.',
    services: 'Our services',
    links: 'Links',
    contact: 'Contact us',
    hours: 'Opening hours',
    follow: 'Follow us',
    rights: 'All rights reserved.',
    builtBy: 'Designed & built by',
  },

  days: { sat: 'Sat', sun: 'Sun', mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri' },
  am: 'AM',
  pm: 'PM',

  pages: {
    homeTitle: 'Riyadh Home Solution | Plumbing, Electrical & CCTV',
    homeDescription:
      'Our shop in Ghirnatah, Riyadh since 1999: plumbing, electrical and CCTV with parts in stock. Price confirmed on WhatsApp first.',
    servicesTitle: 'Our services',
    servicesDescription:
      'Every home maintenance service we offer in Riyadh: plumbing, electrical and lighting, CCTV, intercom and network, painting, tiles and cleaning.',
    productsTitle: 'Products',
    productsDescription:
      'Sanitary ware, electrical supplies, lighting, cameras and building materials in stock at our Ghirnatah shop. Ask us on WhatsApp.',
    ourWorkTitle: 'Our work',
    ourWorkDescription: 'Photos and videos of our work in Riyadh homes: plumbing, electrical, CCTV and more.',
    reviewsTitle: 'Reviews',
    reviewsDescription: 'What our customers say on Google and on our site — and share your own after a job.',
    aboutTitle: 'About us',
    aboutDescription:
      'In the same Ghirnatah building since 1999: a plumbing and electrical supplies shop with installation and maintenance.',
    contactTitle: 'Contact us',
    contactDescription:
      'Message us on WhatsApp, call, or visit our shop in Ghirnatah, Riyadh.',
    privacyTitle: 'Privacy Policy',
    privacyDescription: 'What data our website forms collect, how we use it, and how to ask us to delete it.',
  },

  notFound: {
    title: 'Page not found',
    body: 'The link may have changed. Pick one of our services or message us on WhatsApp.',
    backHome: 'Back to home',
  },

  breadcrumb: 'Breadcrumb',
  describeService: {
    title: "Didn't find your service? Describe it to us",
    body: 'Send us a short description on WhatsApp and we’ll reply with the details and price.',
  },
  details: 'Details',
  messagePreview: 'The message we’ll receive',

  common: {
    seeAll: 'See all',
    askOnWhatsapp: 'Ask on WhatsApp',
    workGuarantee: '7-day work guarantee',
    partsInStock: 'Parts in stock at our shop',
    servicesCount: (n: number) => (n === 1 ? '1 service' : `${n} services`),
    shop: 'Our shop',
    close: 'Close',
    previous: 'Previous',
    next: 'Next',
    faqTitle: 'Frequently asked questions',
    areasNoteIntro: 'We cover',
    mapApprox: 'Locations are approximate',
    north: 'N',
  },

  home: {
    servicesTitle: 'Our services',
    servicesLead: 'Pick a service and message us on WhatsApp — we confirm the price and time before the technician starts.',
    allServices: 'All services',
    whyTitle: 'Why Riyadh Home Solution?',
    workTitle: 'Our work',
    workLead: 'Real photos from our customers’ homes in Riyadh.',
    allWork: 'See all our work',
    reviewsTitle: 'What our customers say',
    areasTitle: 'Areas we cover',
    areasLead: 'From our shop in Ghirnatah we serve the districts around it.',
    ctaTitle: 'Need a technician? We’re ready',
    ctaBody: 'Message us on WhatsApp and we’ll reply with the price and time — or call us directly.',
    sceneLabel: 'Illustration of a room with ceiling spotlights, a basin and a security camera, and a technician with a toolbox',
  },

  why: [
    { title: 'Price agreed before we start', body: 'Send a photo on WhatsApp and you know the price before the technician starts any work.' },
    { title: 'Parts in stock at our shop', body: 'The technician brings the part from our Ghirnatah shop, so the job is usually done in one visit.' },
    { title: 'Since 1999', body: 'Over 20 years in the same building in Ghirnatah — you always know where to find us.' },
    { title: '7-day workmanship guarantee', body: 'If a problem with our work shows up within a week of the job, we come back and fix it free of labour charge.' },
  ],

  steps: {
    title: 'How we work',
    items: [
      { title: 'Message us on WhatsApp', body: 'Tell us what you need, with a photo if you can.' },
      { title: 'We confirm price and time', body: 'You know the price before any work starts.' },
      { title: 'The technician arrives with the parts', body: 'Parts come from our shop — no waiting, usually no second visit.' },
      { title: 'We finish and test', body: 'We test everything with you before we leave.' },
    ],
  },

  category: {
    servicesIn: (name: string) => `${name === 'Tiles' ? 'Tiling' : name} services`,
    about: 'About the service',
    covers: 'What it covers',
    other: 'Other services',
    allCategoriesLead: 'Every home maintenance service we offer in Riyadh.',
  },

  servicesHub: {
    gridLabel: 'Service categories',
    viewAll: (n: number) => `View all ${n} services`,
    more: (n: number) => `+${n} more`,
  },

  service: {
    options: 'Sizes and options',
    includes: 'What’s included',
    excludes: 'Not included',
    parts: 'Parts we stock',
    related: 'Related services',
    previewNote: 'Tapping WhatsApp opens this message ready to send — you can edit it or add details first.',
    readyTitle: 'Book this service',
    seoTitle: (name: string) => `${name} in Riyadh`,
    seoDescription: (short: string) => `${short} Serving Riyadh; price on WhatsApp.`,
  },

  area: {
    nav: 'Areas',
    seoTitle: (n: string) => `Plumber & electrician in ${n}, Riyadh`,
    seoDescription: (n: string) =>
      `Plumber and home electrician in ${n}, Riyadh: drain unblocking, water heaters, mixer taps and CCTV cameras. Book on WhatsApp.`,
    h1: (n: string) => `Plumber & electrician in ${n}`,
    lead: (n: string) =>
      `We serve ${n} in Riyadh: a plumber for blocked drains, water heaters and mixer taps, a home electrician for sockets, lighting and breaker panels, and a technician for CCTV cameras and intercoms.`,
    distance: (km: number) => (km < 1 ? 'Our shop is right in this district.' : `Our shop in Ghirnatah is about ${km} km away.`),
    servicesIn: (cat: string, n: string) => `${cat} in ${n}`,
    more: 'All services',
    reviews: (n: string) => `What customers in ${n} say`,
    nearby: 'Nearby areas we also cover',
    faq: (n: string, km: number | null) => [
      {
        q: `Do you serve ${n}?`,
        a: `Yes, ${n} is one of the Riyadh districts we cover. Message us on WhatsApp with the job you need and we'll arrange a visit.`,
      },
      ...(km === null
        ? []
        : [
            {
              q: km < 1 ? 'Where is your shop?' : `How far is your shop from ${n}?`,
              a: km < 1 ? 'Our shop is right in this district, in Ghirnatah.' : `Our shop is in Ghirnatah, about ${km} km from ${n}.`,
            },
          ]),
      {
        q: 'Do you handle emergencies?',
        a: 'We work during shop hours. For serious emergencies like a power cut or a visible water leak, call us and we can also come after the shop closes.',
      },
      {
        q: 'How do I get a price?',
        a: 'Send a photo or video of the job on WhatsApp and we tell you the price, or we look at the job at your place and tell you the price before we start.',
      },
    ],
  },

  products: {
    lead: 'Sanitary ware, electrical supplies, lighting, cameras and building materials in stock at our Ghirnatah shop.',
    noPrices: 'We don’t list prices on the site — ask on WhatsApp and we’ll reply with price and availability.',
    askCategory: (name: string) => `Ask about ${name.toLowerCase()}`,
    emptyCategory: 'Items for this section are being added. Ask us about any part you need.',
    sections: 'Sections',
  },

  work: {
    lead: 'Photos and videos of our work in Riyadh homes.',
    filterLabel: 'Filter by service',
    all: 'All',
    before: 'Before',
    after: 'After',
    compare: 'Drag to compare before and after',
    empty: 'Photos of our work are coming soon. Message us on WhatsApp to see examples of similar jobs.',
    emptyFilter: 'No photos for this service yet.',
    open: 'View photo',
    videosTitle: 'Videos of our work',
  },

  reviews: {
    lead: 'What our customers say on Google and on our website.',
    googleRating: 'Our Google rating',
    basedOn: (n: number) => `from ${n} reviews`,
    fromGoogle: 'Reviews from Google',
    seeOnGoogle: 'See all reviews on Google',
    writeOnGoogle: 'Write a review on Google',
    siteReviews: 'Reviews from our website',
    none: 'No published reviews yet — be the first to share yours.',
    stars: (n: number) => `${n} out of 5 stars`,
    service: 'Service',
  },

  reviewForm: {
    title: 'Share your experience',
    lead: 'Your feedback helps us and your neighbours. Reviews appear on the site after we check them.',
    name: 'Name',
    phone: 'Mobile number',
    phoneHint: 'Your number won’t be shown to visitors — we only use it to check the review is genuine.',
    phoneInvalid: 'Enter a valid mobile number, e.g. 05XXXXXXXX, or an international number with its country code.',
    area: 'Area',
    areaOther: 'Another area',
    choose: 'Choose',
    service: 'Service you had',
    rating: 'Your rating',
    body: 'Your review',
    photo: 'Photos of the work (optional)',
    photoHint: (max: number) => `Up to ${max} photos — we shrink them automatically before sending.`,
    consent: 'By sending, you agree we may publish your name, area and review on this site after checking it.',
    submit: 'Send review',
    sending: 'Sending…',
    thanks: 'Thanks — your review will appear after approval.',
    another: 'Send another review',
    required: 'This field is required',
    ratingRequired: 'Please choose a star rating',
    tooLong: (max: number) => `Maximum ${max} characters`,
    photoType: 'Please choose an image file',
    photoTooBig: 'That photo is too large (10 MB max)',
    photoTooMany: (max: number) => `${max} photos at most`,
    photoUnreadable: 'We couldn’t open that photo — please try another one',
    photoPreparing: 'Preparing photos…',
    photoRemove: (n: number) => `Remove photo ${n}`,
    rateLimited: 'We’ve had many reviews from this connection. Please try again in an hour, or message us on WhatsApp.',
    failed: 'We couldn’t send your review. Please try again or message us on WhatsApp.',
    unavailable: 'Reviews can’t be sent right now. Please message us on WhatsApp.',
  },

  about: {
    lead: 'A plumbing and electrical supplies shop with installation and maintenance, in the same Ghirnatah building for over 20 years.',
    storyTitle: 'Our story',
    stats: {
      since: 'Founded',
      years: 'years in the same building',
      guarantee: 'days’ guarantee on our work',
      areas: 'districts covered',
    },
    shopTitle: 'Our shop in Ghirnatah',
    shopBody: 'Plumbing, electrical, lighting and building supplies — where the technician picks up the parts your home needs.',
    teamTitle: 'Fitting and maintenance at your home',
    teamBody: 'Plumbing, electrical and CCTV: the price agreed before we start, parts from our shop and a 7-day guarantee on the work.',
    whereTitle: 'Where we are',
    plusCode: 'Plus Code',
    mapTitle: 'Riyadh Home Solution on Google Maps',
    showMap: 'Show map',
  },

  contact: {
    whatsappBody: 'Fastest: send a photo or video of the job and we reply with the price and time.',
    callTitle: 'Call us',
    callBody: 'For questions during shop hours — and for serious emergencies after hours too.',
    visitTitle: 'Visit the shop',
    formTitle: 'Request a visit',
    formLead: 'Fill this in and WhatsApp opens with a ready-to-send message.',
    name: 'Name',
    district: 'Area',
    service: 'Service',
    description: 'Describe the problem',
    descriptionHint: 'e.g. leak under the kitchen sink for two days',
    submit: 'Continue on WhatsApp',
    note: 'We don’t store this form — it only reaches us through WhatsApp.',
    otherService: 'Something else',
    hoursTitle: 'Opening hours',
  },
}

export const strings: Record<Lang, Strings> = { ar, en }
export type { Strings }
