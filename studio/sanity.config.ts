import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { dataset, projectId } from './env'
import { schemaTypes, SINGLETON_TYPES } from './schemaTypes'
import { structure } from './structure'

// Authentication: Studio access uses Sanity login (Google / GitHub / email)
// for members invited in sanity.io/manage → Members. No tokens are bundled here.
export default defineConfig({
  name: 'default',
  title: 'Book Design CMS',
  projectId,
  dataset,

  plugins: [
    structureTool({ structure }),
    // GROQ playground for checking queries; only visible to logged-in members.
    visionTool({ defaultApiVersion: '2025-02-19' }),
  ],

  schema: {
    types: schemaTypes,
    // Singletons cannot be created from the global "+ Create" menu.
    templates: (templates) => templates.filter(({ schemaType }) => !SINGLETON_TYPES.has(schemaType)),
  },

  document: {
    // Singletons: only publish/discard/restore. No duplicate or delete.
    actions: (actions, { schemaType }) =>
      SINGLETON_TYPES.has(schemaType)
        ? actions.filter(({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : actions,
  },
})
