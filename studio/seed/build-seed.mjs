// Builds seed.ndjson from the original HTML design's content.
// Arabic is copied verbatim from "Html file/index.html"; English is a translation.
// Fixed _ids make the import repeatable: re-importing with --replace overwrites, never duplicates.
// IDs use hyphens, NOT dots: Sanity treats dotted IDs (a.b) as private, so the public site could not read them.
//
//   node seed/build-seed.mjs
//   npx sanity dataset import seed/seed.ndjson --dataset production --replace
import { writeFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'

const L = (ar, en) => ({ _type: 'localeString', ar, en })
const T = (ar, en) => ({ _type: 'localeText', ar, en })
const key = (prefix, i) => `${prefix}${i + 1}`
const keyed = (prefix, items) => items.map((item, i) => ({ _key: key(prefix, i), ...item }))
// Spread into an image object: the importer uploads the file and replaces this with { asset: { _ref } }.
const asset = (file) => ({ _sanityAsset: `image@${pathToFileURL(fileURLToPath(new URL(`./assets/${file}`, import.meta.url))).href}` })
const heading = (eyebrow, title, intro) => ({
  _type: 'sectionHeading',
  eyebrow,
  title,
  ...(intro ? { intro } : {}),
})
const card = (badge, title, description) => ({ _type: 'infoCard', badge, title, description })

// ── Site settings ───────────────────────────────────────────────
const siteSettings = {
  _id: 'siteSettings',
  _type: 'siteSettings',
  brandName: L('بوك ديزاين', 'Book Design'),
  logoMark: 'BD',
  ownerName: L('مهاب عماد', 'Mohab Emad'),
  tagline: L('تصميم وتجهيز الكتب والبوسترات التعليمية', 'Educational book & poster design and print preparation'),
  footerText: T(
    'مهاب عماد — تصميم وتنسيق الكتب والمذكرات والبوسترات التعليمية والتجهيز الطباعي',
    'Mohab Emad — design and layout of educational books, study notes and posters, plus print preparation',
  ),
  whatsapp: '201157795244',
  whatsappDisplay: '01157795244',
  email: 'mohabemad741@gmail.com',
  seoTitle: L(
    'بوك ديزاين (Book Design) — معرض أعمال الجرافيك التعليمي والطباعة',
    'Book Design — Educational Graphic Design & Print Portfolio',
  ),
  seoDescription: T(
    'مهاب عماد — تصميم وتنسيق الكتب الخارجية والمذكرات الدراسية وبوسترات المراجعة وكتب اللغات، مع ملفات جاهزة تماماً للمطابع.',
    'Mohab Emad — design and layout of supplementary books, study notes, revision posters and language books, delivered as fully print-ready files.',
  ),
}

// ── Categories ──────────────────────────────────────────────────
const categories = [
  { id: 'books', slug: 'books-and-notes', ar: 'كتب وملازم', en: 'Books & Study Notes' },
  { id: 'chemistry', slug: 'chemistry-posters-a3', ar: 'بوسترات كيمياء A3', en: 'A3 Chemistry Posters' },
  { id: 'history', slug: 'history-posters-a4', ar: 'بوسترات تاريخ A4', en: 'A4 History Posters' },
  { id: 'english', slug: 'english-language', ar: 'لغة إنجليزية', en: 'English Language' },
].map((c, i) => ({
  _id: `category-${c.id}`,
  _type: 'category',
  title: L(c.ar, c.en),
  slug: { _type: 'slug', current: c.slug },
  order: i + 1,
}))

// ── Projects (covers are the design's placeholder artwork; replace with real work) ──
const projects = [
  {
    id: 'books-a4', cat: 'books', slug: 'educational-books-a4', img: 'books-a4.svg',
    title: L('كتب ومذكرات تعليمية A4', 'A4 Educational Books & Notes'),
    summary: T(
      'إخراج وتنسيق صفحات الكتب الدراسية والمذكرات بأسلوب منظم يبرز الشرح والأسئلة والمقارنات.',
      'Page layout for textbooks and study notes, organized to highlight explanations, questions and comparisons.',
    ),
  },
  {
    id: 'chemistry-a3', cat: 'chemistry', slug: 'chemistry-posters-a3', img: 'chemistry-a3.svg',
    title: L('بوسترات كيمياء A3', 'A3 Chemistry Posters'),
    summary: T(
      'بوسترات مراجعة مقاس A3 للمعادلات والتفاعلات والتحضير العضوي بتوزيع لوني يسهل الحفظ.',
      'A3 revision posters for equations, reactions and organic preparation, color-coded to make memorizing easier.',
    ),
  },
  {
    id: 'history-a4', cat: 'history', slug: 'history-posters-a4-landscape', img: 'history-a4.svg',
    title: L('بوسترات تاريخ A4 بالعرض', 'A4 Landscape History Posters'),
    summary: T(
      'بوسترات أفقية مقاس A4 لتجميع الشخصيات والتواريخ والمقارنات السريعة في ليالي الامتحان.',
      'Landscape A4 posters collecting key figures, dates and quick comparisons for the nights before exams.',
    ),
  },
  {
    id: 'english', cat: 'english', slug: 'english-books-and-notes', img: 'english.svg',
    title: L('كتب وملازم لغة إنجليزية', 'English Books & Study Notes'),
    summary: T(
      'تنسيق ثنائي اللغة لقواعد الجرامر والكلمات والتمارين بوضوح وتوازن بصري.',
      'Bilingual layout for grammar rules, vocabulary and exercises with clarity and visual balance.',
    ),
  },
].map((p, i) => {
  const image = () => ({ _type: 'localizedImage', ...asset(p.img), alt: p.title })
  return {
    _id: `project-${p.id}`,
    _type: 'project',
    title: p.title,
    slug: { _type: 'slug', current: p.slug },
    category: { _type: 'reference', _ref: `category-${p.cat}` },
    summary: p.summary,
    coverImage: image(),
    pages: [{ _key: 'page1', ...image() }],
    featured: true,
    order: i + 1,
  }
})

// ── Services ────────────────────────────────────────────────────
const services = [
  {
    id: 'book-layout', tag: 'A4 / B5',
    title: L('تنسيق الكتب والملازم', 'Book & Study Note Layout'),
    description: T(
      'إخراج وتنسيق الكتب الخارجية والمذكرات الدراسية بأسلوب منظم يبرز الشرح والأمثلة والأسئلة بوضوح.',
      'Layout of supplementary books and study notes in an organized style that clearly highlights explanations, examples and questions.',
    ),
    features: [
      L('جداول ومقارنات منظمة', 'Organized tables and comparisons'),
      L('تنسيق الأسئلة والنماذج', 'Formatted questions and model exams'),
      L('خطوط مريحة للقراءة', 'Comfortable, readable typography'),
    ],
  },
  {
    id: 'posters', tag: 'A3 / A4',
    title: L('البوسترات التعليمية', 'Educational Posters'),
    description: T(
      'تصميم بوسترات المراجعة النهائية (كيمياء A3، تاريخ A4 بالعرض، خرائط ذهنية ومخططات تفاعلية).',
      'Final-revision poster design (A3 chemistry, A4 landscape history, mind maps and interactive charts).',
    ),
    features: [
      L('بوسترات كيمياء A3', 'A3 chemistry posters'),
      L('بوسترات تاريخ A4 بالعرض', 'A4 landscape history posters'),
      L('تلخيص بصري سريع', 'Quick visual summaries'),
    ],
  },
  {
    id: 'covers', tag: 'COVERS',
    title: L('الأغلفة والهوية البصرية', 'Covers & Visual Identity'),
    description: T(
      'تصميم أغلفة كتب وملازم عصرية تعكس قوة المحتوى وتبني هوية مميزة لسلسلة المدرس أو الأكاديمية.',
      'Modern book and study-note covers that reflect the strength of the content and build a distinct identity for a teacher’s or academy’s series.',
    ),
    features: [
      L('غلاف أمامي وخلفي وكعب', 'Front cover, back cover and spine'),
      L('هوية بصرية موحدة للسلسلة', 'Unified visual identity for the series'),
      L('موك أب عرض احترافي', 'Professional presentation mockup'),
    ],
  },
  {
    id: 'prepress', tag: 'PREPRESS',
    title: L('التجهيز الطباعي وفصل الألوان', 'Prepress & Color Separation'),
    description: T(
      'إعداد الملفات النهائية للمطابع الأوفست والديجيتال بدون أخطاء في المقاسات أو الألوان أو الهوامش.',
      'Preparing final files for offset and digital printers with no errors in sizes, colors or margins.',
    ),
    features: [
      L('ضبط CMYK و Bleed', 'CMYK and bleed setup'),
      L('المونتاج وترتيب الملازم', 'Imposition and signature ordering'),
      L('تصدير PDF/X-1a معتمد', 'Certified PDF/X-1a export'),
    ],
  },
].map((s, i) => ({
  _id: `service-${s.id}`,
  _type: 'service',
  tag: s.tag,
  title: s.title,
  description: s.description,
  features: keyed('f', s.features),
  order: i + 1,
}))

// ── Workflow steps ──────────────────────────────────────────────
const workflowSteps = [
  {
    stage: L('المرحلة الأولى', 'Stage one'),
    title: L('استلام المحتوى وتحديد المواصفات', 'Receiving content & defining specs'),
    description: T(
      'استلام المادة العلمية (Word أو PDF)، وتحديد المقاس المطلوب، عدد الصفحات التقريبي، ومدة التسليم المتفق عليها.',
      'Receiving the material (Word or PDF) and agreeing on the page size, approximate page count and delivery time.',
    ),
  },
  {
    stage: L('المرحلة الثانية', 'Stage two'),
    title: L('تصميم عينة مبدئية واعتماد الهوية', 'Initial sample & style approval'),
    description: T(
      'تنفيذ عينة مبدئية (صفحتين أو بوستر نموذجي) لاختيار الألوان والخطوط وتوزيع العناصر واعتماد الشكل العام قبل التعميم.',
      'Producing an initial sample (two pages or a sample poster) to choose colors, fonts and layout, and approve the overall look before applying it throughout.',
    ),
  },
  {
    stage: L('المرحلة الثالثة', 'Stage three'),
    title: L('التنفيذ الكامل والمراجعة', 'Full production & review'),
    description: T(
      'إخراج كامل الصفحات أو البوسترات وإرسال نسخ المراجعة للملاحظات والتعديلات اللغوية والتنسيقية بدقة.',
      'Laying out all pages or posters and sending review copies for precise feedback on language and formatting.',
    ),
  },
  {
    stage: L('المرحلة الرابعة', 'Stage four'),
    title: L('التسليم النهائي الجاهز للطباعة', 'Final print-ready delivery'),
    description: T(
      'تسليم النسخ النهائية عالية الجودة جاهزة للمطبعة مباشرة (CMYK + Bleed) مع نسخة خفيفة للمشاركة الرقمية.',
      'Delivering high-quality final files ready to go straight to the printer (CMYK + bleed), plus a lightweight version for digital sharing.',
    ),
  },
].map((w, i) => ({
  _id: `workflowStep-${i + 1}`,
  _type: 'workflowStep',
  order: i + 1,
  stageLabel: w.stage,
  title: w.title,
  description: w.description,
}))

// ── Home page ───────────────────────────────────────────────────
const homePage = {
  _id: 'homePage',
  _type: 'homePage',
  characterCaption: L('مصمم ومخرج جرافيك تعليمي', 'Educational graphic designer & art director'),
  experienceBadge: L(
    'خبرة 8 سنوات في التصميم التعليمي والتجهيز الطباعي',
    '8 years of experience in educational design and print preparation',
  ),
  headline: L(
    'أهلاً بيكم، أنا مهاب عماد — مؤسس بوك ديزاين (Book Design)',
    'Welcome, I’m Mohab Emad — founder of Book Design',
  ),
  bio: T(
    'متخصص في تصميم وتنسيق الكتب الخارجية، المذكرات الدراسية، بوسترات المراجعة النهائية (كيمياء A3 وتاريخ A4 بالعرض)، وكتب اللغات بخبرة تمتد لأكثر من 8 سنوات. أركز على تحويل المادة العلمية إلى صفحات منظمة بصرياً تسهل على الطالب الفهم والاستيعاب، مع تسليم ملفات جاهزة تماماً للمطابع بأعلى دقة.',
    'I specialize in designing and laying out supplementary books, study notes, final-revision posters (A3 chemistry and A4 landscape history) and language books, with more than 8 years of experience. I focus on turning academic material into visually organized pages that make it easier for students to understand, and I deliver fully print-ready, high-resolution files.',
  ),
  stats: keyed('s', [
    { _type: 'stat', value: '8+', label: L('سنوات خبرة', 'Years of experience') },
    { _type: 'stat', value: '350+', label: L('كتاب وبوستر منفذ', 'Books & posters delivered') },
    { _type: 'stat', value: '100%', label: L('جاهزية للطباعة', 'Print-ready') },
  ]),
  highlights: keyed('h', [
    L('تصميم وتنسيق الكتب والمذكرات التعليمية', 'Design and layout of educational books and study notes'),
    L('بوسترات كيمياء A3 وبوسترات تاريخ A4 بالعرض', 'A3 chemistry posters and A4 landscape history posters'),
    L('كتب وملازم اللغة الإنجليزية', 'English language books and study notes'),
    L('تجهيز طباعي وفصل ألوان ومونتاج', 'Prepress, color separation and imposition'),
  ]),
  // The design shows these in English on both language versions.
  marqueeItems: keyed('m', [
    'BOOK DESIGN', 'EDITORIAL LAYOUT', 'A3 CHEMISTRY POSTERS', 'A4 HISTORY LANDSCAPE', 'ENGLISH WORKBOOKS', 'CMYK PREPRESS & IMPOSITION',
  ].map((s) => L(s, s))),

  workSection: heading(
    L('Selected Works • الأعمال والعينات', 'Selected Works'),
    L('نماذج وأقسام الأعمال', 'Work samples by category'),
    T(
      'اختر التصنيف لعرض المشاريع، واضغط على أي كارت لفتح العارض التفاعلي وتقليب الصفحات والتكبير.',
      'Choose a category to view projects, then click any card to open the interactive viewer to flip through and zoom into the pages.',
    ),
  ),
  servicesSection: heading(
    L('Expertise & Services • الخدمات', 'Expertise & Services'),
    L('خدمات التصميم التعليمي والطباعة', 'Educational design & print services'),
    T(
      'حلول متكاملة للمدرسين والمؤلفين ودور النشر والمنصات التعليمية.',
      'Complete solutions for teachers, authors, publishers and education platforms.',
    ),
  ),
  workflowSection: heading(
    L('4-Step Process • آلية العمل والاتفاق', '4-Step Process'),
    L('خطوات العمل من البداية للتسليم', 'From first brief to final delivery'),
    T(
      'نظام واضح ومرتب يضمن الالتزام بالمواعيد وجودة التنفيذ في كل مرحلة.',
      'A clear, organized process that keeps deadlines and quality on track at every stage.',
    ),
  ),

  financialSection: heading(
    L('Financial Terms • التعاملات المالية', 'Financial Terms'),
    L('نظام التسعير والدفعات والتعديلات', 'Pricing, payments & revisions'),
    T(
      'نلتزم بالوضوح التام في التكلفة ومواعيد السداد قبل بدء العمل لضمان حقوق الطرفين وسير التنفيذ بسلاسة:',
      'We are fully transparent about cost and payment dates before work begins, to protect both parties and keep the work running smoothly:',
    ),
  ),
  financialTerms: keyed('t', [
    card('50%', L('دفعة مقدمة عند الاتفاق', 'Advance payment on agreement'), T(
      'يتم سداد 50% من إجمالي قيمة العمل المتفق عليه كعربون جدية لحجز الموعد وبدء تصميم العينة والتنفيذ.',
      '50% of the agreed total is paid as a deposit to reserve the slot and start the sample design and production.',
    )),
    card('50%', L('الدفعة الثانية عند الاعتماد النهائي', 'Second payment on final approval'), T(
      'يتم سداد باقي المبلغ (50%) بعد مراجعة العمل واعتماده نهائياً وقبل إرسال الملفات المفتوحة / الجاهزة للطباعة مباشرة.',
      'The remaining 50% is paid after the work is reviewed and finally approved, right before the open / print-ready files are sent.',
    )),
    card('REV', L('سياسة التعديلات وطرق التحويل', 'Revisions policy & payment methods'), T(
      'يشمل الاتفاق جولتين من التعديلات المجانية على التنسيق والنصوص. التحويل متاح عبر إنستاباي (InstaPay) أو فودافون كاش أو التحويل البنكي.',
      'The agreement includes two free rounds of revisions to layout and text. Payment is accepted via InstaPay, Vodafone Cash or bank transfer.',
    )),
  ]),

  printingSection: heading(
    L('Printing & Prepress • الطباعة والتجهيز', 'Printing & Prepress'),
    L('المعايير الفنية للتجهيز الطباعي', 'Technical prepress standards'),
    T(
      'خبرة عملية مباشرة في التعامل مع المطابع الأوفست والديجيتال لضمان خروج الورق والألوان بأعلى جودة:',
      'Hands-on experience working with offset and digital printers to make sure paper and color come out at the highest quality:',
    ),
  ),
  printingStandards: keyed('p', [
    card('CMYK COLOR PROFILE', L('فصل ألوان دقيق', 'Accurate color separation'), T(
      'ضبط قيم الحبر والأسود الصريح للنصوص لتجنب بهتان الطباعة أو تداخل الألوان.',
      'Setting ink values and pure black for text to avoid faded prints or color misregistration.',
    )),
    card('BLEED & SAFE MARGINS', L('هوامش القص والأمان', 'Bleed & safe margins'), T(
      'إضافة هوامش القص (3-5 مم) ومراعاة مسافة التجليد الداخلي (Gutter) للكتب.',
      'Adding bleed (3–5 mm) and accounting for the inner binding gutter in books.',
    )),
    card('IMPOSITION & SIGNATURES', L('المونتاج وترتيب الملازم', 'Imposition & signatures'), T(
      'تجهيز ترتيب الصفحات للطباعة الأوفست والديجيتال وحساب سمك كعب الكتاب بدقة.',
      'Arranging page order for offset and digital printing and calculating the book’s spine thickness precisely.',
    )),
    card('PDF/X-1a • 300 DPI', L('تصدير معياري للمطابع', 'Printer-standard export'), T(
      'تضمين الخطوط (Embed Fonts) ودقة صور 300 DPI لضمان تسليم سلس لأي مطبعة.',
      'Embedded fonts and 300 DPI images for a smooth handoff to any printer.',
    )),
  ]),
  printingNote: T(
    'متاح الإشراف الفني وتوجيه اختيار نوع الورق والسلوفان المناسب لمشروعك.',
    'Technical supervision is available, including guidance on choosing the right paper and lamination for your project.',
  ),

  contactSection: heading(
    L('Contact • تواصل معي', 'Contact'),
    L('خلّينا نبدأ شغلنا سوا؟', 'Shall we start working together?'),
    T(
      'ابعتلي تفاصيل الكتاب أو المذكرة أو البوسترات المطلوبة، وهرد عليك بالتكلفة ومدة التنفيذ في أسرع وقت.',
      'Send me the details of the book, study notes or posters you need, and I’ll get back to you with the cost and timeline as soon as possible.',
    ),
  ),
  projectTypes: keyed('pt', [
    L('كتاب أو مذكرة A4', 'A4 book or study notes'),
    L('بوستر كيمياء A3', 'A3 chemistry poster'),
    L('بوستر تاريخ A4 بالعرض', 'A4 landscape history poster'),
    L('كتاب لغة إنجليزية', 'English language book'),
    L('غلاف + تجهيز طباعة', 'Cover + print preparation'),
  ]),
}

const docs = [siteSettings, homePage, ...categories, ...projects, ...services, ...workflowSteps]
writeFileSync(new URL('./seed.ndjson', import.meta.url), docs.map((d) => JSON.stringify(d)).join('\n') + '\n')
console.log(`Wrote ${docs.length} documents to seed/seed.ndjson`)
