function required(name: keyof ImportMetaEnv): string {
  const value = import.meta.env[name]
  if (!value || value.startsWith('your_')) {
    throw new Error(`Missing env var ${name}. Copy web/.env.example to web/.env.local and fill it in.`)
  }
  return value
}

export const sanityEnv = {
  projectId: required('VITE_SANITY_PROJECT_ID'),
  dataset: required('VITE_SANITY_DATASET'),
  apiVersion: required('VITE_SANITY_API_VERSION'),
  useCdn: import.meta.env.VITE_SANITY_USE_CDN !== 'false',
}
