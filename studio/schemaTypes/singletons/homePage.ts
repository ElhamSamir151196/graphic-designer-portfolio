import { HomeIcon } from '@sanity/icons/Home'
import { defineArrayMember, defineField, defineType } from 'sanity'
import { optionalLocale, requiredLocale } from '../validation'

export const homePage = defineType({
  name: 'homePage',
  title: 'Home page / الصفحة الرئيسية',
  type: 'document',
  icon: HomeIcon,
  groups: [
    { name: 'about', title: 'About / نبذة', default: true },
    { name: 'sections', title: 'Section headings' },
    { name: 'financial', title: 'Financial terms / التعاملات المالية' },
    { name: 'printing', title: 'Printing / الطباعة' },
    { name: 'contact', title: 'Contact / تواصل' },
  ],
  fields: [
    // About / hero
    defineField({ name: 'characterImage', title: 'Character image / صورة الكاركتر', type: 'localizedImage', group: 'about' }),
    defineField({ name: 'characterCaption', title: 'Character caption', type: 'localeString', group: 'about', description: 'e.g. مصمم ومخرج جرافيك تعليمي', validation: optionalLocale }),
    defineField({ name: 'experienceBadge', title: 'Experience badge / شارة الخبرة', type: 'localeString', group: 'about', validation: optionalLocale }),
    defineField({ name: 'headline', title: 'Welcome headline / العنوان الترحيبي', type: 'localeString', group: 'about', validation: requiredLocale }),
    defineField({ name: 'bio', title: 'Bio / النبذة الشخصية', type: 'localeText', group: 'about', validation: requiredLocale }),
    defineField({
      name: 'stats',
      title: 'Stats / الأرقام',
      type: 'array',
      group: 'about',
      of: [defineArrayMember({ type: 'stat' })],
      validation: (r) => r.max(4),
    }),
    defineField({
      name: 'highlights',
      title: 'Highlights (★ list)',
      type: 'array',
      group: 'about',
      of: [defineArrayMember({ type: 'localeString' })],
    }),
    defineField({
      name: 'marqueeItems',
      title: 'Scrolling ribbon items',
      type: 'array',
      group: 'about',
      description: 'e.g. EDITORIAL LAYOUT, A3 CHEMISTRY POSTERS',
      of: [defineArrayMember({ type: 'localeString' })],
    }),

    // Section headings
    defineField({ name: 'workSection', title: 'Works section', type: 'sectionHeading', group: 'sections' }),
    defineField({ name: 'servicesSection', title: 'Services section', type: 'sectionHeading', group: 'sections' }),
    defineField({ name: 'workflowSection', title: 'Workflow section', type: 'sectionHeading', group: 'sections' }),

    // Financial terms
    defineField({ name: 'financialSection', title: 'Heading', type: 'sectionHeading', group: 'financial' }),
    defineField({
      name: 'financialTerms',
      title: 'Terms',
      type: 'array',
      group: 'financial',
      description: 'Advance payment, final payment, revisions & payment methods',
      of: [defineArrayMember({ type: 'infoCard' })],
    }),

    // Printing & prepress
    defineField({ name: 'printingSection', title: 'Heading', type: 'sectionHeading', group: 'printing' }),
    defineField({
      name: 'printingStandards',
      title: 'Standards',
      type: 'array',
      group: 'printing',
      of: [defineArrayMember({ type: 'infoCard' })],
    }),
    defineField({ name: 'printingNote', title: 'Footnote', type: 'localeText', group: 'printing', validation: optionalLocale }),

    // Contact
    defineField({ name: 'contactSection', title: 'Heading', type: 'sectionHeading', group: 'contact' }),
    defineField({
      name: 'projectTypes',
      title: 'Project types (contact form dropdown)',
      type: 'array',
      group: 'contact',
      of: [defineArrayMember({ type: 'localeString' })],
    }),
  ],
  preview: { prepare: () => ({ title: 'Home page / الصفحة الرئيسية' }) },
})
