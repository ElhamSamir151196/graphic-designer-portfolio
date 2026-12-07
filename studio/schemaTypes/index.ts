import { localeString, localeText } from './objects/localized'
import { infoCard, localizedImage, sectionHeading, stat } from './objects/shared'
import { category } from './documents/category'
import { project } from './documents/project'
import { service } from './documents/service'
import { workflowStep } from './documents/workflowStep'
import { siteSettings } from './singletons/siteSettings'
import { homePage } from './singletons/homePage'

export const SINGLETON_TYPES = new Set(['siteSettings', 'homePage'])

export const schemaTypes = [
  // objects
  localeString,
  localeText,
  localizedImage,
  sectionHeading,
  stat,
  infoCard,
  // singletons
  siteSettings,
  homePage,
  // collections
  project,
  category,
  service,
  workflowStep,
]
