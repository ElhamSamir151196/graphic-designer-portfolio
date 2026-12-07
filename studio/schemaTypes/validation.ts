import type { Rule } from 'sanity'

type Localized = { ar?: string; en?: string } | undefined

/** Error if Arabic is empty; warning (not blocking) if English is missing. */
export const requiredLocale = (rule: Rule) => [
  rule.custom((v: Localized) => (v?.ar?.trim() ? true : 'Arabic text is required')),
  rule.custom((v: Localized) => (!v?.ar || v?.en?.trim() ? true : 'English translation is missing')).warning(),
]

/** Optional field, but if Arabic is filled, nudge for English. */
export const optionalLocale = (rule: Rule) =>
  rule.custom((v: Localized) => (!v?.ar || v?.en?.trim() ? true : 'English translation is missing')).warning()
