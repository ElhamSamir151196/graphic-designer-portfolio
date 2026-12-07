import { defineField, defineType } from 'sanity'
import { LANGUAGES } from '../languages'
import { directionalInput } from '../../components/DirectionalInput'

// Field-level localization: { ar: '...', en: '...' } on the same document.
// Chosen over document-level translation because every document here (projects,
// services, home page) has identical structure and images in both languages.

const fieldsFor = (type: 'string' | 'text', rows?: number) =>
  LANGUAGES.map((lang) =>
    defineField({
      name: lang.id,
      title: lang.title,
      type,
      ...(type === 'text' ? { rows } : {}),
      components: { input: directionalInput(lang.dir) },
    }),
  )

const fieldset = { options: { collapsible: false, columns: 1 } }

export const localeString = defineType({
  name: 'localeString',
  title: 'Localized string',
  type: 'object',
  ...fieldset,
  fields: fieldsFor('string'),
})

export const localeText = defineType({
  name: 'localeText',
  title: 'Localized text',
  type: 'object',
  ...fieldset,
  fields: fieldsFor('text', 4),
})
