import { TagIcon } from '@sanity/icons/Tag'
import { defineField, defineType } from 'sanity'
import { requiredLocale } from '../validation'

export const category = defineType({
  name: 'category',
  title: 'Category / تصنيف',
  type: 'document',
  icon: TagIcon,
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'localeString', validation: requiredLocale }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'Used for filtering/URLs. Generated from the English title.',
      options: { source: (doc: any) => doc.title?.en || doc.title?.ar, maxLength: 64 },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'order', title: 'Display order', type: 'number', initialValue: 0 }),
  ],
  orderings: [{ title: 'Display order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title.ar', subtitle: 'title.en' } },
})
