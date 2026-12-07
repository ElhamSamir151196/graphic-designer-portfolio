// Single source of truth for supported languages.
// Arabic is the primary language (required); English is optional but recommended.
export const LANGUAGES = [
  { id: 'ar', title: 'العربية (Arabic)', dir: 'rtl', isDefault: true },
  { id: 'en', title: 'English', dir: 'ltr', isDefault: false },
] as const

export type LanguageId = (typeof LANGUAGES)[number]['id']
export const DEFAULT_LANGUAGE: LanguageId = 'ar'
