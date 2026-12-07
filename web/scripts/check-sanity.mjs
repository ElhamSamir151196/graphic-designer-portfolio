// Verifies the public dataset is reachable WITHOUT a token, using web/.env.local.
// Usage: npm run check:sanity
import { readFileSync, existsSync } from 'node:fs'
import { createClient } from '@sanity/client'

const envFile = new URL('../.env.local', import.meta.url)
if (!existsSync(envFile)) {
  console.error('✗ web/.env.local not found. Copy .env.example to .env.local first.')
  process.exit(1)
}
const env = Object.fromEntries(
  readFileSync(envFile, 'utf8')
    .split(/\r?\n/)
    .filter((l) => l.trim() && !l.trim().startsWith('#') && l.includes('='))
    .map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim()]),
)

const missing = ['VITE_SANITY_PROJECT_ID', 'VITE_SANITY_DATASET', 'VITE_SANITY_API_VERSION'].filter(
  (k) => !env[k] || env[k].startsWith('your_'),
)
if (missing.length) {
  console.error(`✗ Fill in ${missing.join(', ')} in web/.env.local`)
  process.exit(1)
}

const client = createClient({
  projectId: env.VITE_SANITY_PROJECT_ID,
  dataset: env.VITE_SANITY_DATASET,
  apiVersion: env.VITE_SANITY_API_VERSION,
  useCdn: false,
  perspective: 'published',
})

try {
  const counts = await client.fetch(`{
    "total": count(*[!(_id in path("_.**"))]),
    "siteSettings": count(*[_type == "siteSettings"]),
    "homePage": count(*[_type == "homePage"]),
    "projects": count(*[_type == "project"])
  }`)
  console.log(`✓ Connected to ${env.VITE_SANITY_PROJECT_ID}/${env.VITE_SANITY_DATASET} anonymously (public read).`)
  console.log('  Published documents:', counts)
} catch (err) {
  console.error('✗ Connection failed:', err.statusCode ?? '', err.message)
  if (err.statusCode === 401 || err.statusCode === 403) {
    console.error('  The dataset may be private. Set it to Public in sanity.io/manage → Datasets.')
  }
  if (err.statusCode === 404) console.error('  Check the project ID and dataset name.')
  process.exit(1)
}
