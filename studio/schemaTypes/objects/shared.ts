import { defineField, defineType } from 'sanity'
import { optionalLocale, requiredLocale } from '../validation'

/** Image with bilingual alt text (accessibility + SEO). */
export const localizedImage = defineType({
  name: 'localizedImage',
  title: 'Image',
  type: 'image',
  options: { hotspot: true },
  fields: [
    defineField({ name: 'alt', title: 'Alt text / النص البديل', type: 'localeString', validation: optionalLocale }),
  ],
})

/** Eyebrow + title + intro used at the top of each home page section. */
export const sectionHeading = defineType({
  name: 'sectionHeading',
  title: 'Section heading',
  type: 'object',
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow / عنوان صغير', type: 'localeString', description: 'e.g. "Selected Works • الأعمال والعينات"', validation: optionalLocale }),
    defineField({ name: 'title', title: 'Title / العنوان', type: 'localeString', validation: requiredLocale }),
    defineField({ name: 'intro', title: 'Intro / مقدمة', type: 'localeText', validation: optionalLocale }),
  ],
})

/** Number + label, e.g. "8+ / سنوات خبرة". */
export const stat = defineType({
  name: 'stat',
  title: 'Stat',
  type: 'object',
  fields: [
    defineField({ name: 'value', title: 'Value', type: 'string', description: 'e.g. 8+, 350+, 100%', validation: (r) => r.required() }),
    defineField({ name: 'label', title: 'Label', type: 'localeString', validation: requiredLocale }),
  ],
  preview: { select: { title: 'value', subtitle: 'label.ar' } },
})

/** Badge + title + description card: financial terms and prepress standards. */
export const infoCard = defineType({
  name: 'infoCard',
  title: 'Info card',
  type: 'object',
  fields: [
    defineField({ name: 'badge', title: 'Badge', type: 'string', description: 'Short label, e.g. "50%", "REV", "CMYK COLOR PROFILE"' }),
    defineField({ name: 'title', title: 'Title', type: 'localeString', validation: requiredLocale }),
    defineField({ name: 'description', title: 'Description', type: 'localeText', validation: requiredLocale }),
  ],
  preview: { select: { title: 'title.ar', subtitle: 'badge' } },
})
