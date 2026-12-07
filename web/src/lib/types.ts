import type { Localized } from './i18n'

export type LString = Localized<string>

/** A Sanity image field (localizedImage) as returned by GROQ. */
export type LImage = {
  _type?: string
  asset?: { _ref: string; _type?: string }
  hotspot?: { x: number; y: number; height: number; width: number }
  crop?: { top: number; bottom: number; left: number; right: number }
  alt?: LString
}

export type SectionHeading = { eyebrow?: LString; title?: LString; intro?: LString }
export type InfoCard = { _key: string; badge?: string; title?: LString; description?: LString }

export type SiteSettings = {
  brandName?: LString
  logoMark?: string
  logo?: LImage
  ownerName?: LString
  tagline?: LString
  footerText?: LString
  whatsapp?: string
  whatsappDisplay?: string
  email?: string
  seoTitle?: LString
  seoDescription?: LString
}

export type HomePage = {
  characterImage?: LImage
  characterCaption?: LString
  experienceBadge?: LString
  headline?: LString
  bio?: LString
  stats?: { _key: string; value: string; label?: LString }[]
  highlights?: (LString & { _key: string })[]
  marqueeItems?: (LString & { _key: string })[]
  workSection?: SectionHeading
  servicesSection?: SectionHeading
  workflowSection?: SectionHeading
  financialSection?: SectionHeading
  financialTerms?: InfoCard[]
  printingSection?: SectionHeading
  printingStandards?: InfoCard[]
  printingNote?: LString
  contactSection?: SectionHeading
  projectTypes?: (LString & { _key: string })[]
}

export type Category = { _id: string; title?: LString; slug?: string }

export type Project = {
  _id: string
  title?: LString
  slug?: string
  summary?: LString
  categoryId?: string
  categoryTitle?: LString
  coverImage?: LImage
  pages?: (LImage & { _key: string })[]
}

export type Service = { _id: string; tag?: string; title?: LString; description?: LString; features?: (LString & { _key: string })[]; order?: number }
export type WorkflowStep = { _id: string; order?: number; stageLabel?: LString; title?: LString; description?: LString }

export type PageData = {
  settings: SiteSettings | null
  home: HomePage | null
  categories: Category[]
  projects: Project[]
  services: Service[]
  workflowSteps: WorkflowStep[]
}
