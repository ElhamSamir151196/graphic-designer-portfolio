import { ImagesIcon } from '@sanity/icons/Images'
import { defineArrayMember, defineField, defineType } from 'sanity'
import { requiredLocale } from '../validation'

export const project = defineType({
  name: 'project',
  title: 'Project / مشروع',
  type: 'document',
  icon: ImagesIcon,
  fields: [
    defineField({ name: 'title', title: 'Title / اسم المشروع', type: 'localeString', validation: requiredLocale }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: (doc: any) => doc.title?.en || doc.title?.ar, maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category / التصنيف',
      type: 'reference',
      to: [{ type: 'category' }],
      validation: (r) => r.required(),
    }),
    defineField({ name: 'summary', title: 'Short description / وصف مختصر', type: 'localeText', validation: requiredLocale }),
    defineField({
      name: 'coverImage',
      title: 'Cover image / صورة الغلاف',
      type: 'localizedImage',
      description: 'Shown on the gallery card.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'pages',
      title: 'Pages / صفحات المعاينة',
      type: 'array',
      description: 'Page images for the flip-through viewer, in reading order.',
      of: [defineArrayMember({ type: 'localizedImage' })],
      options: { layout: 'grid' },
    }),
    defineField({ name: 'featured', title: 'Featured', type: 'boolean', initialValue: false }),
    defineField({ name: 'order', title: 'Display order', type: 'number', initialValue: 0 }),
  ],
  orderings: [
    { title: 'Display order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
    { title: 'Newest first', name: 'createdDesc', by: [{ field: '_createdAt', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'title.ar', subtitle: 'category.title.ar', media: 'coverImage' },
  },
})
