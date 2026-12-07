import { ArrowRightIcon } from '@sanity/icons/ArrowRight'
import { defineField, defineType } from 'sanity'
import { optionalLocale, requiredLocale } from '../validation'

export const workflowStep = defineType({
  name: 'workflowStep',
  title: 'Workflow step / خطوة عمل',
  type: 'document',
  icon: ArrowRightIcon,
  fields: [
    defineField({ name: 'order', title: 'Step number', type: 'number', validation: (r) => r.required().min(1) }),
    defineField({ name: 'stageLabel', title: 'Stage label', type: 'localeString', description: 'e.g. "المرحلة الأولى / Stage one"', validation: optionalLocale }),
    defineField({ name: 'title', title: 'Title', type: 'localeString', validation: requiredLocale }),
    defineField({ name: 'description', title: 'Description', type: 'localeText', validation: requiredLocale }),
  ],
  orderings: [{ title: 'Step number', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title.ar', order: 'order' },
    prepare: ({ title, order }) => ({ title: `${String(order ?? '').padStart(2, '0')} · ${title ?? ''}` }) },
})
