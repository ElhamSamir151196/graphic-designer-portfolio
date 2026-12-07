// Shared by sanity.config.ts (browser) and sanity.cli.ts (node).
// SANITY_STUDIO_* variables are loaded from .env / .env.local by the Sanity CLI.
// Use literal `process.env.SANITY_STUDIO_X` reads: the bundler replaces them statically.
const check = (name: string, value: string | undefined): string => {
  if (!value || value.startsWith('your_')) {
    throw new Error(`Missing ${name}. Copy studio/.env.example to studio/.env.local and fill it in.`)
  }
  return value
}

export const projectId = check('SANITY_STUDIO_PROJECT_ID', process.env.SANITY_STUDIO_PROJECT_ID)
export const dataset = check('SANITY_STUDIO_DATASET', process.env.SANITY_STUDIO_DATASET)
