import { CogIcon } from '@sanity/icons/Cog'
import { defineField, defineType } from 'sanity'
import { optionalLocale, requiredLocale } from '../validation'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings / إعدادات الموقع',
  type: 'document',
  icon: CogIcon,
  groups: [
    { name: 'brand', title: 'Brand', default: true },
    { name: 'contact', title: 'Contact' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({ name: 'brandName', title: 'Brand name', type: 'localeString', group: 'brand', description: 'e.g. بوك ديزاين / Book Design', validation: requiredLocale }),
    defineField({ name: 'logoMark', title: 'Logo mark (text)', type: 'string', group: 'brand', description: 'Short monogram shown in the header, e.g. "BD"', validation: (r) => r.max(4) }),
    defineField({ name: 'logo', title: 'Logo image (optional)', type: 'localizedImage', group: 'brand' }),
    defineField({ name: 'ownerName', title: 'Owner name', type: 'localeString', group: 'brand', validation: requiredLocale }),
    defineField({ name: 'tagline', title: 'Tagline', type: 'localeString', group: 'brand', description: 'Under the brand name in the header', validation: optionalLocale }),
    defineField({ name: 'footerText', title: 'Footer text', type: 'localeText', group: 'brand', validation: optionalLocale }),

    defineField({
      name: 'whatsapp',
      title: 'WhatsApp number',
      type: 'string',
      group: 'contact',
      description: 'International format without + or spaces, e.g. 201157795244',
      validation: (r) => r.regex(/^\d{8,15}$/, { name: 'digits only' }),
    }),
    defineField({ name: 'whatsappDisplay', title: 'WhatsApp (as displayed)', type: 'string', group: 'contact', description: 'e.g. 01157795244' }),
    defineField({ name: 'email', title: 'Email', type: 'string', group: 'contact', validation: (r) => r.email() }),

    defineField({ name: 'seoTitle', title: 'SEO title', type: 'localeString', group: 'seo', validation: optionalLocale }),
    defineField({ name: 'seoDescription', title: 'SEO description', type: 'localeText', group: 'seo', validation: optionalLocale }),
    defineField({ name: 'ogImage', title: 'Social share image', type: 'image', group: 'seo', description: '1200×630 recommended' }),
  ],
  preview: { prepare: () => ({ title: 'Site settings / إعدادات الموقع' }) },
})
