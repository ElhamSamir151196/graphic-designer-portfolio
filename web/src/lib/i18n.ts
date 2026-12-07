export type Locale = 'ar' | 'en'
export const DEFAULT_LOCALE: Locale = 'ar'

export type Localized<T = string> = Partial<Record<Locale, T>>

/** Pick the requested language, falling back to Arabic (the primary language). */
export function t<T>(value: Localized<T> | undefined | null, locale: Locale): T | undefined {
  if (!value) return undefined
  return value[locale] ?? value[DEFAULT_LOCALE]
}

export const dirFor = (locale: Locale) => (locale === 'ar' ? 'rtl' : 'ltr')

/** Arabic lives at "/", English at "/en". */
export const localeFromPath = (path: string): Locale => (/^\/en(\/|$)/.test(path) ? 'en' : 'ar')
export const pathFor = (locale: Locale) => (locale === 'en' ? '/en' : '/')

/** Arabic plural for "page" (صفحة / صفحتان / صفحات). */
export function pageCount(n: number, locale: Locale) {
  if (locale === 'en') return `${n} ${n === 1 ? 'page' : 'pages'}`
  if (n === 2) return 'صفحتان'
  if (n >= 3 && n <= 10) return `${n} صفحات`
  return `${n} صفحة`
}

/**
 * Interface labels (navigation, buttons, form labels). These are part of the UI,
 * not editorial content, so they live in code rather than in Sanity.
 */
export const ui = {
  ar: {
    nav: {
      about: 'نبذة عني',
      work: 'الأعمال',
      services: 'الخدمات',
      workflow: 'آلية العمل',
      finance: 'التعاملات المالية',
      prepress: 'الطباعة والتجهيز',
      contact: 'تواصل معي',
    },
    navLabel: 'التنقل السريع',
    switchLang: 'English',
    aboutBadge: 'نبذة عني',
    printReady: '✓ جاهز للطباعة',
    viewWork: 'استعرض الأعمال والعينات ↓',
    startProject: 'تواصل لبدء مشروعك',
    showing: 'المعروض:',
    all: 'الكل',
    categoriesLabel: 'تصنيفات الأعمال',
    openViewer: 'فتح المعاينة وتقليب الصفحات',
    arrow: '←',
    noProjects: 'لا توجد أعمال في هذا التصنيف بعد.',
    close: 'إغلاق العارض',
    prev: 'السابق',
    next: 'التالي',
    zoomIn: 'تكبير',
    zoomOut: 'تصغير',
    pageOf: (i: number, n: number) => `صفحة ${i} من ${n}`,
    whatsappLabel: 'واتساب مباشر (WhatsApp)',
    whatsappChat: 'محادثة واتساب',
    emailLabel: 'البريد الإلكتروني',
    sendEmail: 'إرسال إيميل',
    copy: 'نسخ',
    copied: 'تم النسخ ✓',
    noteTitle: 'أرسل ملاحظة سريعة (Quick Note)',
    nameLabel: 'الاسم أو اسم الأكاديمية',
    namePlaceholder: 'مثال: أستاذ محمد / دار نشر...',
    typeLabel: 'نوع المشروع',
    detailsLabel: 'تفاصيل العمل (عدد الصفحات / المقاس / الموعد)',
    detailsPlaceholder: 'اكتب تفاصيل مشروعك هنا...',
    sendWhatsapp: 'إرسال عبر واتساب ←',
    sendMail: 'إرسال عبر البريد الإلكتروني',
    msgName: 'الاسم',
    msgType: 'نوع المشروع',
    msgDetails: 'التفاصيل',
    msgGreeting: 'مرحباً، أريد الاستفسار عن مشروع:',
    loading: 'جاري التحميل…',
    loadError: 'تعذر تحميل المحتوى. حاول تحديث الصفحة.',
    characterAlt: 'صورة الكاركتر',
  },
  en: {
    nav: {
      about: 'About',
      work: 'Work',
      services: 'Services',
      workflow: 'Process',
      finance: 'Payments',
      prepress: 'Printing',
      contact: 'Contact',
    },
    navLabel: 'Quick navigation',
    switchLang: 'العربية',
    aboutBadge: 'About',
    printReady: '✓ Print-ready',
    viewWork: 'Browse work samples ↓',
    startProject: 'Start your project',
    showing: 'Showing:',
    all: 'All',
    categoriesLabel: 'Work categories',
    openViewer: 'Open preview & flip pages',
    arrow: '→',
    noProjects: 'No projects in this category yet.',
    close: 'Close viewer',
    prev: 'Previous',
    next: 'Next',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    pageOf: (i: number, n: number) => `Page ${i} of ${n}`,
    whatsappLabel: 'WhatsApp',
    whatsappChat: 'Chat on WhatsApp',
    emailLabel: 'Email',
    sendEmail: 'Send email',
    copy: 'Copy',
    copied: 'Copied ✓',
    noteTitle: 'Send a quick note',
    nameLabel: 'Your name or academy',
    namePlaceholder: 'e.g. Mr. Mohamed / Publisher…',
    typeLabel: 'Project type',
    detailsLabel: 'Project details (pages / size / deadline)',
    detailsPlaceholder: 'Describe your project here…',
    sendWhatsapp: 'Send via WhatsApp →',
    sendMail: 'Send via email',
    msgName: 'Name',
    msgType: 'Project type',
    msgDetails: 'Details',
    msgGreeting: 'Hello, I would like to ask about a project:',
    loading: 'Loading…',
    loadError: 'Could not load content. Please refresh the page.',
    characterAlt: 'Character illustration',
  },
} as const

export type UI = (typeof ui)[Locale]
