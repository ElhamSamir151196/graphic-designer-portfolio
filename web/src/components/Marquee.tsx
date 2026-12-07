import { Fragment } from 'react'
import { useLocale } from '../lib/LocaleContext'
import type { HomePage } from '../lib/types'

/** Two scrolling ribbons: English keywords (dark) and highlights (mustard). Content is doubled for a seamless loop. */
export function Marquee({ home }: { home: HomePage | null }) {
  const { t } = useLocale()
  const keywords = (home?.marqueeItems ?? []).map((m) => t(m)).filter(Boolean) as string[]
  const highlights = (home?.highlights ?? []).map((h) => t(h)).filter(Boolean) as string[]
  if (!keywords.length && !highlights.length) return null

  return (
    <div className="overflow-hidden border-y-2 border-ink select-none" aria-hidden>
      {!!keywords.length && (
        <div className="bg-ink py-2.5 text-paper">
          <div className="marquee-track font-en text-xs font-extrabold tracking-wider uppercase sm:text-sm" dir="ltr">
            {[0, 1].map((copy) => (
              <Fragment key={copy}>
                {keywords.map((k, i) => (
                  <Fragment key={i}>
                    <span className={`mx-4 ${i === 0 ? 'text-mustard' : ''}`}>{i === 0 ? `✦ ${k}` : k}</span>
                    {i > 0 && i < keywords.length - 1 && <span className={`mx-4 ${i % 2 ? 'text-crimson' : 'text-mustard'}`}>✦</span>}
                  </Fragment>
                ))}
              </Fragment>
            ))}
          </div>
        </div>
      )}
      {!!highlights.length && (
        <div className="border-t border-ink/20 bg-mustard py-1.5 text-ink">
          <div className="marquee-track text-xs font-black">
            {[0, 1].map((copy) => (
              <Fragment key={copy}>
                {highlights.map((h, i) => (
                  <span key={i} className="mx-5">
                    {i === 0 ? '★' : '•'} {h}
                  </span>
                ))}
              </Fragment>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
