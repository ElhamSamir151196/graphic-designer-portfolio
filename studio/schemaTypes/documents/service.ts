import { CaseIcon } from '@sanity/icons/Case'
import { defineArrayMember, defineField, defineType } from 'sanity'
import { requiredLocale } from '../validation'

export const service = defineType({
  name: 'service',
  title: 'Service / خدمة',
  type: 'document',
  icon: CaseIcon,
  fields: [
    defineField({ name: 'tag', title: 'Tag', type: 'string', description: 'Small label, e.g. "A4 / B5", "COVERS", "PREPRESS"' }),
    defineField({ name: 'title', title: 'Title', type: 'localeString', validation: requiredLocale }),
    defineField({ name: 'description', title: 'Description', type: 'localeText', validation: requiredLocale }),
    defineField({
      name: 'features',
      title: 'Features (✓ list)',
      type: 'array',
      of: [defineArrayMember({ type: 'localeString' })],
      validation: (r) => r.max(6),
    }),
    defineField({ name: 'order', title: 'Display order', type: 'number', description: 'Also shown as the 01, 02… number.', initialValue: 1 }),
  ],
  orderings: [{ title: 'Display order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title.ar', subtitle: 'tag', order: 'order' },
    prepare: ({ title, subtitle, order }) => ({ title: `${String(order ?? '').padStart(2, '0')} · ${title ?? ''}`, subtitle }) },
})
