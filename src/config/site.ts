export type PestId =
  | "cockroaches"
  | "bedbugs"
  | "ants"
  | "rodents"
  | "reptiles"
  | "flying";

export type PropertyId = "apartment" | "villa" | "office" | "restaurant";
export type SizeId = "small" | "medium" | "large";
export type AreaId =
  | "zamalek"
  | "mohandessin"
  | "dokki"
  | "agouza"
  | "downtown"
  | "maadi"
  | "new-cairo"
  | "other";
export type TimingId = "emergency" | "tomorrow" | "scheduled";

export interface Service {
  id: PestId;
  title: string;
  quoteLabel: string;
  shortLabel: string;
  description: string;
  treatment: string;
  visitDuration: string;
  assurance: string;
  icon: "bug" | "bed" | "ant" | "rat" | "lizard" | "spray";
  price: { min: number; max: number };
}

export const site = {
  name: "شركة مكافحة حشرات — الزمالك والقاهرة الكبرى",
  shortName: "شركة مكافحة حشرات",
  branchLabel: "الزمالك والقاهرة الكبرى",
  descriptor: "الزمالك والقاهرة الكبرى • خدمة 24 ساعة",
  rating: "4.9",
  ratingNote: "تقييمات عملاء الزمالك والقاهرة على خرائط جوجل",
  address: "1 شارع سيد البكري، محمد مظهر، الزمالك، القاهرة",
  phone: "0227354279",
  phoneDisplay: "02 2735 4279",
  // مهم: استبدل الرقم التالي برقم موبايل واتساب الفعلي بصيغة دولية بدون + أو مسافات.
  whatsappNumber: "201000000000",
  hours: "خدمة متواصلة 24 ساعة طوال أيام الأسبوع (طوارئ ومعاينة فورية)",
  url: "https://mokafaha-zamalek.vercel.app",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=1%20Sayed%20El%20Bakry%20Street%20Mohammed%20Mazhar%20Zamalek%20Cairo",
  email: "service@mokafaha-zamalek.com",
  currency: "ج.م",
  navigation: [
    { label: "الرئيسية", href: "#home" },
    { label: "خدمات الإبادة", href: "#services" },
    { label: "احسب التسعيرة", href: "#quote" },
    { label: "خطة العمل", href: "#process" },
    { label: "تواصل معنا", href: "#location" },
  ],
  trustStrip: [
    "بدون رائحة نفاذة",
    "آمن على الأطفال والحيوانات",
    "بدون مغادرة المنزل",
    "ضمان مكتوب ومتابعة",
  ],
  services: [
    {
      id: "cockroaches",
      title: "مكافحة الصراصير بالجل الألماني",
      quoteLabel: "الصراصير (جل ألماني بدون رائحة)",
      shortLabel: "الصراصير",
      description:
        "بدون رائحة وبدون تفريغ المطبخ أو مغادرة الشقة، يقضي على المستعمرة بالكامل.",
      treatment:
        "جل ألماني موضعي بدون رائحة وبدون تحريك أواني، مع معالجة مواضع التكاثر والشقوق.",
      visitDuration: "45 – 75 دقيقة",
      assurance: "متابعة موضعية وفق درجة الإصابة",
      icon: "bug",
      price: { min: 850, max: 1250 },
    },
    {
      id: "bedbugs",
      title: "مكافحة بق الفراش نهائياً",
      quoteLabel: "بق الفراش (معالجة عميقة وآمنة)",
      shortLabel: "بق الفراش",
      description:
        "فحص دقيق للمراتب والأثاث ومعالجة شاملة تقضي على الحشرة والبيض بضمان مكتوب.",
      treatment:
        "فحص عميق للمراتب والأثاث ومعالجة حرارية/موضعية للحشرة والبيض مع خطة متابعة.",
      visitDuration: "90 – 150 دقيقة",
      assurance: "زيارة متابعة مجدولة ضمن الخطة",
      icon: "bed",
      price: { min: 1800, max: 2700 },
    },
    {
      id: "ants",
      title: "مكافحة النمل والنمل الأبيض",
      quoteLabel: "النمل والنمل الأبيض",
      shortLabel: "النمل والنمل الأبيض",
      description:
        "حماية الأخشاب والأرضيات والأساسات بحقن ومعالجة وقائية طويلة الأمد.",
      treatment:
        "تتبع مسارات النمل ومعالجة العش، وحقن وقائي موضعي للأخشاب أو الأساسات عند الحاجة.",
      visitDuration: "60 – 120 دقيقة",
      assurance: "معالجة وقائية ممتدة حسب الحالة",
      icon: "ant",
      price: { min: 950, max: 1500 },
    },
    {
      id: "rodents",
      title: "مكافحة الفئران والقوارض",
      quoteLabel: "الفئران والقوارض",
      shortLabel: "الفئران والقوارض",
      description:
        "محطات طعوم آمنة ومغلقة بعيداً عن الأطفال مع سد نقاط الدخول ومنع عودتها.",
      treatment:
        "محطات طعوم مغلقة ومؤمّنة، ترصد الحركة وسد نقاط الدخول مع توصيات وقائية واضحة.",
      visitDuration: "60 – 90 دقيقة",
      assurance: "إعادة فحص المحطات ضمن المتابعة",
      icon: "rat",
      price: { min: 1200, max: 1800 },
    },
    {
      id: "reptiles",
      title: "مكافحة الأبراص والزواحف والناموس",
      quoteLabel: "الأبراص والزواحف",
      shortLabel: "الأبراص والزواحف",
      description:
        "حلول فعّالة للشقق الأرضية والحدائق والبلكونات والمطاعم.",
      treatment:
        "معالجة مواضع الاختباء والمداخل والمحيط الخارجي بمواد موضعية مع إرشادات منع العودة.",
      visitDuration: "60 – 100 دقيقة",
      assurance: "خطة تأمين للمداخل والمحيط",
      icon: "lizard",
      price: { min: 1100, max: 1650 },
    },
    {
      id: "flying",
      title: "عقود الوقاية للشركات والمطاعم والعيادات",
      quoteLabel: "الناموس والذباب / تعقيم شامل",
      shortLabel: "الناموس والذباب / تعقيم",
      description:
        "عقود وقاية للشركات والمطاعم والعيادات بزيارات هادئة وتقارير متابعة منتظمة.",
      treatment:
        "ضباب موضعي منخفض الرائحة لمواضع التكاثر، وبرنامج تعقيم ووقاية يناسب طبيعة المكان.",
      visitDuration: "45 – 90 دقيقة",
      assurance: "إمكانية جدولة زيارات وقائية دورية",
      icon: "spray",
      price: { min: 900, max: 1400 },
    },
  ] satisfies Service[],
  propertyTypes: [
    {
      id: "apartment",
      label: "شقة سكنية",
      description: "معالجة هادئة تحافظ على تفاصيل المنزل",
      icon: "building",
      multiplier: 1,
    },
    {
      id: "villa",
      label: "فيلا أو دوبلكس",
      description: "خطة للأدوار والحديقة والمداخل",
      icon: "home",
      multiplier: 1.55,
    },
    {
      id: "office",
      label: "مكتب أو عيادة",
      description: "تنفيذ منظم بدون تعطيل العمل",
      icon: "briefcase",
      multiplier: 1.2,
    },
    {
      id: "restaurant",
      label: "مطعم أو كافيه أو فندق",
      description: "بروتوكول خاص لمناطق التشغيل والتخزين",
      icon: "utensils",
      multiplier: 1.35,
    },
  ],
  sizeOptions: [
    { id: "small", label: "أقل من 120 م²", multiplier: 1 },
    { id: "medium", label: "120 – 250 م²", multiplier: 1.3 },
    { id: "large", label: "أكبر من 250 م²", multiplier: 1.65 },
  ],
  areas: [
    { id: "zamalek", label: "الزمالك", response: "استجابة سريعة من المقر" },
    { id: "mohandessin", label: "المهندسين", response: "تغطية يومية وطوارئ" },
    { id: "dokki", label: "الدقي", response: "تغطية يومية وطوارئ" },
    { id: "agouza", label: "العجوزة", response: "تغطية يومية وطوارئ" },
    { id: "downtown", label: "وسط البلد / جاردن سيتي", response: "موعد في نفس اليوم حسب المتاح" },
    { id: "maadi", label: "المعادي", response: "موعد في نفس اليوم حسب المتاح" },
    { id: "new-cairo", label: "القاهرة الجديدة / التجمع", response: "تنسيق مسبق لمسار الفريق" },
    { id: "other", label: "منطقة أخرى", response: "نؤكد التغطية والموعد عبر واتساب" },
  ],
  coverageAreas: [
    "الزمالك",
    "المهندسين",
    "الدقي",
    "العجوزة",
    "جاردن سيتي",
    "وسط البلد",
    "المنيل",
    "المعادي",
    "القاهرة الجديدة",
  ],
  timings: [
    { id: "emergency", label: "طوارئ اليوم", note: "أقرب فريق متاح" },
    { id: "tomorrow", label: "غداً", note: "ننسق الساعة على واتساب" },
    { id: "scheduled", label: "تحديد موعد", note: "اختر اليوم والفترة المناسبة" },
  ],
  process: [
    {
      number: "01",
      eyebrow: "نرى قبل أن نعالج",
      title: "فحص مصدر الإصابة، لا رش عشوائي",
      description:
        "يبدأ الفني من آثار النشاط ومسارات الحركة ونقاط الدخول. نحدد نوع الإصابة ودرجتها والأماكن الحساسة في منزلك قبل اختيار أي مادة.",
      detail: "تشخيص موثق • خطة واضحة • سعر مؤكد قبل التنفيذ",
      image:
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=88",
      alt: "غرفة معيشة حديثة نظيفة قبل الفحص والمعالجة",
    },
    {
      number: "02",
      eyebrow: "دقة بلا فوضى",
      title: "معالجة موضعية تحترم بيتك ويومك",
      description:
        "نستخدم الجل أو الحقن أو المحطات المغلقة حسب الحالة، مع حماية الأسطح والأواني. في أغلب حالات الصراصير لا تفريغ للمطبخ ولا مغادرة للشقة.",
      detail: "مواد معتمدة • رائحة شبه معدومة • تنظيف موضع العمل",
      image:
        "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1800&q=88",
      alt: "مطبخ عصري نظيف ومرتب مناسب للمعالجة الموضعية",
    },
    {
      number: "03",
      eyebrow: "النتيجة لا تنتهي عند الزيارة",
      title: "ضمان مكتوب ومتابعة تعرف خطواتها",
      description:
        "تحصل على تعليمات ما بعد المعالجة ومدة الضمان المناسبة للخدمة. إذا ظهر نشاط خلال الفترة المتفق عليها، نراجع الحالة وننسق المتابعة المجانية.",
      detail: "تعليمات مكتوبة • قناة تواصل مباشرة • متابعة حسب الخطة",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=88",
      alt: "منزل راق هادئ ونظيف بعد برنامج الحماية",
    },
  ],
  pillars: [
    {
      title: "مواد معتمدة وآمنة 100%",
      description:
        "بدون رائحة نفاذة، ومختارة بعناية للمنازل التي بها أطفال ومرضى حساسية وحيوانات أليفة، مع تعليمات استخدام دقيقة.",
      icon: "shield",
    },
    {
      title: "فحص وتشخيص قبل الرش",
      description:
        "نعالج مصدر الإصابة ومسارها بدلاً من الرش العشوائي؛ لذلك تكون المعالجة أقل إزعاجاً وأكثر استهدافاً.",
      icon: "search",
    },
    {
      title: "ضمان مكتوب ومتابعة مجانية",
      description:
        "ضمان واضح بحسب نوع الخدمة، ومراجعة مجانية عند ظهور إصابة خلال الفترة الموضحة في الاتفاق.",
      icon: "file",
    },
    {
      title: "سرعة استجابة 24/7",
      description:
        "فريق جاهز للزمالك والمناطق المجاورة، وتنسيق سريع لطلبات نفس اليوم والطوارئ في أي وقت.",
      icon: "clock",
    },
  ],
  faqs: [
    {
      question: "هل أحتاج لمغادرة الشقة أثناء الرش؟",
      answer:
        "في معظم معالجات الصراصير بالجل لا تحتاج إلى مغادرة الشقة أو تفريغ المطبخ. بعض الحالات الأخرى، مثل المعالجة بالضباب أو بق الفراش، قد تحتاج تهوية أو إخلاءً مؤقتاً لجزء محدد؛ يوضح الفني ذلك قبل البدء ويحدد زمن العودة الآمن.",
    },
    {
      question: "هل المواد آمنة على الأطفال والحيوانات الأليفة؟",
      answer:
        "نستخدم مواد معتمدة ونختار طريقة موضعية منخفضة الرائحة كلما سمحت الحالة. نراعي وجود الأطفال وكبار السن ومرضى الحساسية والحيوانات الأليفة في الخطة، ونطلب فقط الاحتياطات اللازمة للمادة المستخدمة بدلاً من تعليمات عامة مبالغ فيها.",
    },
    {
      question: "هل يوجد ضمان مكتوب؟",
      answer:
        "نعم. تُكتب مدة الضمان ونطاقها بحسب نوع الإصابة وطريقة المعالجة بعد الفحص. إذا ظهر نشاط مشمول بالضمان خلال الفترة المتفق عليها، تواصل معنا لمراجعة الحالة وتنسيق زيارة المتابعة المجانية.",
    },
    {
      question: "كم يستغرق وصول الفريق في الزمالك والمهندسين؟",
      answer:
        "طلبات الزمالك تُنسق مباشرة من مقرنا، وغالباً يمكن ترتيب زيارة في نفس اليوم للزمالك والمهندسين والدقي والعجوزة حسب جدول الفرق. في الطوارئ نعطيك أقرب توقع واقعي للوصول عبر الهاتف أو واتساب قبل تأكيد الطلب.",
    },
    {
      question: "هل السعر الظاهر في الحاسبة نهائي؟",
      answer:
        "هو نطاق استرشادي محسوب من نوع الإصابة والمكان والمساحة، وليس عرضاً ملزماً. نؤكد السعر النهائي على واتساب بعد مراجعة التفاصيل، وقد يتغير عند وجود إصابة شديدة أو متطلبات خاصة. لا يبدأ التنفيذ قبل موافقتك على السعر.",
    },
    {
      question: "هل يمكن تنفيذ الخدمة للمطاعم والعيادات خارج مواعيد العمل؟",
      answer:
        "نعم، يمكن تنسيق زيارة هادئة قبل التشغيل أو بعده، وإعداد برنامج زيارات دورية مع سجل للمتابعة ومحطات الطعوم والملاحظات الوقائية بما يناسب نشاط المكان.",
    },
  ],
} as const;

export const getService = (id: PestId) =>
  site.services.find((service) => service.id === id);

export const getProperty = (id: PropertyId) =>
  site.propertyTypes.find((property) => property.id === id);

export const getSize = (id: SizeId) =>
  site.sizeOptions.find((size) => size.id === id);

export const getArea = (id: AreaId) =>
  site.areas.find((area) => area.id === id);

export const getTiming = (id: TimingId) =>
  site.timings.find((timing) => timing.id === id);
