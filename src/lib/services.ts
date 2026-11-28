import type { MarkName } from "@/components/Marks";

export type Service = {
  slug: string;
  name: string;
  line: string; // the promise, one line
  mark: MarkName; // cave mark that represents it
  intro: string;
  signals: string[]; // when you need it
  steps: { title: string; text: string }[];
  deliverables: { title: string; mark: MarkName }[];
  work: string[]; // related project slugs
  cover: [string, number]; // project slug + image index
};

// Draft copy for the studio to review.
export const services: Service[] = [
  {
    slug: "launch",
    name: "إطلاق",
    line: "ابدأ كبيرًا من اليوم الأول.",
    mark: "root",
    intro: "علامة جديدة تولد الآن. نبني معك الاسم والفكرة والهوية كاملة، بحيث تدخل السوق وكأنها موجودة فيه منذ سنوات.",
    signals: ["عندك منتج أو خدمة جديدة بلا اسم ولا هوية.", "تبغى تدخل سوقًا مزدحمًا بفكرة واضحة.", "تحتاج كل شيء جاهزًا قبل يوم الإطلاق."],
    steps: [
      { title: "نفهم", text: "جلسات مع المؤسسين، وبحث في السوق والجمهور والمنافسين." },
      { title: "نسمّي", text: "نطوّر الاسم ونختبره لغويًا وثقافيًا وقانونيًا." },
      { title: "نصمّم", text: "الشعار، والألوان، والخطوط، والنظام البصري كاملًا." },
      { title: "نطلق", text: "تطبيقات الإطلاق، ودليل الهوية، ومرافقتك في الأشهر الأولى." },
    ],
    deliverables: [
      { title: "استراتيجية العلامة", mark: "depth" },
      { title: "الاسم", mark: "signal" },
      { title: "الشعار والنظام البصري", mark: "arch" },
      { title: "نبرة الصوت", mark: "flow" },
      { title: "تطبيقات الإطلاق", mark: "light" },
      { title: "دليل الهوية", mark: "trace" },
    ],
    work: ["caracal", "velide", "charbull"],
    cover: ["caracal", 2],
  },
  {
    slug: "refresh",
    name: "تجديد",
    line: "ابقَ حاضرًا، وابقَ ذا قيمة.",
    mark: "flow",
    intro: "علامتك معروفة، لكنها بدأت تبدو أكبر من عمرها. نحدّثها دون أن نفقد ما بناه الناس معها من ثقة وذاكرة.",
    signals: ["هويتك لا تعمل جيدًا على الشاشات والتطبيقات الجديدة.", "جمهورك تغيّر ولم تتغيّر معه.", "عندك تطبيقات كثيرة غير متّسقة."],
    steps: [
      { title: "نراجع", text: "تدقيق كامل لكل نقاط التواصل الحالية." },
      { title: "نحتفظ", text: "نحدد ما يجب أن يبقى: الأصول التي يعرفها الناس." },
      { title: "نطوّر", text: "نحدّث الشعار والنظام دون كسر الذاكرة." },
      { title: "ننتقل", text: "خطة انتقال مرحلية تحمي العلامة أثناء التغيير." },
    ],
    deliverables: [
      { title: "تدقيق العلامة", mark: "depth" },
      { title: "الشعار المحدّث", mark: "arch" },
      { title: "نظام بصري مرن", mark: "flow" },
      { title: "مكتبة القوالب", mark: "trace" },
      { title: "خطة الانتقال", mark: "light" },
      { title: "دليل الهوية", mark: "root" },
    ],
    work: ["wahed", "urwa"],
    cover: ["wahed", 2],
  },
  {
    slug: "reposition",
    name: "إعادة تموضع",
    line: "لا تنافس على المكان. اصنع مكانك.",
    mark: "signal",
    intro: "حين يتشابه الجميع، يربح من يقف في مكان لا يقف فيه غيره. نعيد تعريف ما تقف عليه علامتك، ثم نعيد بناء صوتها وشكلها حول ذلك.",
    signals: ["تشبه منافسيك أكثر مما تختلف عنهم.", "تريد الانتقال لفئة سعرية أو جمهور مختلف.", "توسّعت خدماتك ولم تعد هويتك تعبّر عنك."],
    steps: [
      { title: "نبحث", text: "خريطة المنافسين، ومقابلات مع العملاء، وتحليل الفجوات." },
      { title: "نختار", text: "موقع واحد واضح تقف عليه العلامة، وما تتركه خلفها." },
      { title: "نصوغ", text: "الرسالة، والقصة، ونبرة الصوت الجديدة." },
      { title: "نعبّر", text: "نترجم الموقع الجديد إلى هوية وتجربة." },
    ],
    deliverables: [
      { title: "خريطة السوق", mark: "depth" },
      { title: "التموضع والرسالة", mark: "signal" },
      { title: "قصة العلامة", mark: "trace" },
      { title: "نبرة الصوت", mark: "flow" },
      { title: "الهوية المحدّثة", mark: "arch" },
      { title: "خطة الإطلاق", mark: "light" },
    ],
    work: ["urwa", "caracal"],
    cover: ["urwa", 3],
  },
  {
    slug: "experience",
    name: "تجربة",
    line: "اجعل اللقاء يُروى.",
    mark: "light",
    intro: "الفعالية ليست مكانًا فقط. هي حكاية تبدأ من الدعوة، وتصل ذروتها في لحظة واحدة، ثم تبقى في ذاكرة من حضر.",
    signals: ["عندك فعالية أو معرض أو إطلاق يحتاج هوية خاصة.", "تريد تجربة يتكلم عنها الناس بعد انتهائها.", "تحتاج كل التفاصيل متّسقة من الورق إلى المكان."],
    steps: [
      { title: "الحكاية", text: "نكتب مسار الزائر: قبل، وأثناء، وبعد." },
      { title: "الهوية", text: "هوية الفعالية، والدعوات، والتذاكر، والبرنامج." },
      { title: "المكان", text: "اللافتات، والإرشاد، والسينوغرافيا، والضوء." },
      { title: "الأثر", text: "الفيلم، والصور، والتذكارات التي تبقى." },
    ],
    deliverables: [
      { title: "هوية الفعالية", mark: "arch" },
      { title: "الدعوات والمطبوعات", mark: "trace" },
      { title: "الإرشاد واللافتات", mark: "signal" },
      { title: "تصميم المكان", mark: "depth" },
      { title: "الفيلم التعريفي", mark: "light" },
      { title: "التذكارات", mark: "root" },
    ],
    work: ["mh"],
    cover: ["mh", 14],
  },
  {
    slug: "product",
    name: "منتج",
    line: "هوية تُمسك باليد.",
    mark: "fissure",
    intro: "التغليف هو أول لقاء حقيقي بين علامتك والناس. نصمّمه ليُرى من بعيد، ويُفهم في ثانية، ويُحتفظ به بعد الاستخدام.",
    signals: ["عندك منتج جديد يحتاج تغليفًا.", "منتجك يضيع بين المنافسين على الرف.", "تبغى تجربة فتح تستحق التصوير والمشاركة."],
    steps: [
      { title: "الرف", text: "ندرس أين سيقف منتجك وبجانب من." },
      { title: "البنية", text: "الشكل، والخامة، وطريقة الفتح." },
      { title: "السطح", text: "الرسوم، والكتابة، والطباعة الخاصة." },
      { title: "التنفيذ", text: "نماذج حقيقية ومتابعة مع المطبعة." },
    ],
    deliverables: [
      { title: "استراتيجية التغليف", mark: "depth" },
      { title: "تصميم العبوة", mark: "fissure" },
      { title: "الرسوم والشخصيات", mark: "trace" },
      { title: "اختيار الخامات", mark: "root" },
      { title: "النماذج الأولية", mark: "arch" },
      { title: "ملفات الطباعة", mark: "signal" },
    ],
    work: ["wahed", "caracal", "velide"],
    cover: ["wahed", 9],
  },
  {
    slug: "place",
    name: "مكان",
    line: "علامتك، حين تُبنى.",
    mark: "arch",
    intro: "قبل أن يوضع حجر، نريك المكان كما سيكون: الكتلة، والخامة، والضوء في كل ساعة. ثم نحمل الهوية إلى الجدران والمداخل.",
    signals: ["عندك مشروع عقاري يحتاج تصوّرًا مقنعًا.", "تريد أن تختبر الخامات والضوء قبل التنفيذ.", "تحتاج هوية بيئية لمبنى أو مقر."],
    steps: [
      { title: "الفكرة", text: "نقرأ المخطط والموقع والطابع المعماري." },
      { title: "النموذج", text: "نموذج ثلاثي الأبعاد دقيق بالخامات الحقيقية." },
      { title: "الضوء", text: "نختبر المكان نهارًا وغسقًا وليلًا." },
      { title: "العرض", text: "لقطات وأفلام جاهزة للتسويق والاعتماد." },
    ],
    deliverables: [
      { title: "النموذج ثلاثي الأبعاد", mark: "depth" },
      { title: "لقطات خارجية", mark: "arch" },
      { title: "لقطات داخلية", mark: "light" },
      { title: "دراسة الخامات", mark: "root" },
      { title: "الهوية البيئية", mark: "signal" },
      { title: "فيلم المشروع", mark: "flow" },
    ],
    work: ["jeddah-villa", "villa-27"],
    cover: ["jeddah-villa", 10],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
