import { createClient } from '@sanity/client'
import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url'
import { sanityEnv } from './env'

/**
 * Public, read-only client.
 * - No token: the dataset is public, so published documents are readable anonymously.
 * - perspective "published": drafts are never returned, even if a token were added.
 */
export const sanityClient = createClient({
  projectId: sanityEnv.projectId,
  dataset: sanityEnv.dataset,
  apiVersion: sanityEnv.apiVersion,
  useCdn: sanityEnv.useCdn,
  perspective: 'published',
})

const builder = createImageUrlBuilder(sanityClient)
export const urlFor = (source: SanityImageSource) => builder.image(source).auto('format')
