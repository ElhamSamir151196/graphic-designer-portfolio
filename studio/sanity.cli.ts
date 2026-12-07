import { defineCliConfig } from 'sanity/cli'
import { dataset, projectId } from './env'

export default defineCliConfig({
  api: { projectId, dataset },
  server: { port: 3333 },
  studioHost: process.env.SANITY_STUDIO_HOSTNAME || undefined,
  // Hosted at https://graphic-designer-portfolio.sanity.studio
  deployment: { appId: 'e5sf0khwf86x44jfqal8d821' },
})
