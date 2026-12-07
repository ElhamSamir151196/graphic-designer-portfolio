import type { ReactNode } from 'react'
import type { SanityImageSource } from '@sanity/image-url'
import { urlFor } from '../lib/sanity'
import { useLocale } from '../lib/LocaleContext'
import type { LImage, SectionHeading } from '../lib/types'

const tones = {
  crimson: 'bg-crimson/12 text-crimson border-crimson/25',
  mustard: 'bg-mustard/60 text-ink border-ink/15',
  teal: 'bg-tealPrint/12 text-tealPrint border-tealPrint/25',
} as const
export type Tone = keyof typeof tones

export function Pill({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <span className={`mb-2 inline-block rounded-full border px-3 py-1 text-xs font-black ${tones[tone]}`}>{children}</span>
}

/** Eyebrow pill + H2 + intro, read from a Sanity sectionHeading. */
export function Heading({ data, tone, underline, size = 'lg' }: { data?: SectionHeading; tone: Tone; underline?: boolean; size?: 'lg' | 'md' }) {
  const { t } = useLocale()
  const eyebrow = t(data?.eyebrow)
  const intro = t(data?.intro)
  return (
    <>
      {eyebrow && <Pill tone={tone}>{eyebrow}</Pill>}
      <h2 className={size === 'lg' ? 'text-2xl font-black text-ink sm:text-4xl' : 'mb-3 text-xl font-black text-ink sm:text-2xl'}>
        {t(data?.title)}
        {underline && <span className="ms-2 inline-block h-1.5 w-24 rounded-full bg-mustard align-middle" />}
      </h2>
      {intro && <p className={size === 'lg' ? 'mt-1.5 max-w-2xl text-sm text-muted' : 'mb-5 text-sm leading-relaxed text-muted'}>{intro}</p>}
    </>
  )
}

/** Responsive Sanity image with localized alt text. */
export function SanityImg({ image, width, className, alt, eager }: { image?: LImage; width: number; className?: string; alt?: string; eager?: boolean }) {
  const { t } = useLocale()
  if (!image?.asset) return null
  const source = image as SanityImageSource
  const src = urlFor(source).width(width).fit('max').url()
  const srcSet = [1, 2].map((d) => `${urlFor(source).width(width * d).fit('max').url()} ${d}x`).join(', ')
  return (
    <img
      src={src}
      srcSet={srcSet}
      alt={alt ?? t(image.alt) ?? ''}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
    />
  )
}

/** Cycle through decorative variants so repeated cards don't look identical. */
export const cycle = <T,>(items: readonly T[], i: number): T => items[i % items.length]
