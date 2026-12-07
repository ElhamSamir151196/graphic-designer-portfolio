import { useLocale } from '../lib/LocaleContext'
import type { HomePage } from '../lib/types'
import { Heading, cycle } from './ui'

const badgeStyles = ['bg-ink text-mustard', 'bg-crimson text-white', 'bg-tealPrint text-white'] as const
const labelStyles = ['text-crimson', 'text-tealPrint', 'text-ink', 'text-crimson'] as const

/** Financial terms + printing standards, side by side. */
export function Terms({ home }: { home: HomePage | null }) {
  const { t } = useLocale()
  const terms = home?.financialTerms ?? []
  const standards = home?.printingStandards ?? []
  if (!terms.length && !standards.length) return null

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div id="finance" className="scrap-card relative scroll-mt-24 rounded-3xl p-6 sm:p-8">
          <div className="washi-tape -top-2.5 right-8 h-5 w-24 rotate-2 rounded-xs bg-mustard" />
          <div className="red-pin top-4 left-6" />
          <Heading data={home?.financialSection} tone="mustard" size="md" />
          <div className="space-y-3">
            {terms.map((c, i) => (
              <div key={c._key} className="flex items-start gap-3 rounded-2xl border border-ink/12 bg-cream p-4">
                {c.badge && (
                  <span className={`mt-0.5 flex h-8 min-w-8 shrink-0 items-center justify-center rounded-xl px-1 font-display text-xs font-bold ${cycle(badgeStyles, i)}`} dir="ltr">
                    {c.badge}
                  </span>
                )}
                <div>
                  <div className="text-sm font-black text-ink">{t(c.title)}</div>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted sm:text-sm">{t(c.description)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="prepress" className="scrap-card relative scroll-mt-24 rounded-3xl p-6 sm:p-8">
          <div className="washi-tape -top-2.5 left-8 h-5 w-24 -rotate-2 rounded-xs bg-skyNote" />
          <div className="red-pin top-4 right-6" />
          <Heading data={home?.printingSection} tone="teal" size="md" />
          <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {standards.map((c, i) => (
              <div key={c._key} className="rounded-2xl border border-ink/12 bg-cream p-3.5">
                {c.badge && <div className={`mb-1 font-en text-xs font-extrabold ${cycle(labelStyles, i)}`} dir="ltr">{c.badge}</div>}
                <div className="text-sm font-black text-ink">{t(c.title)}</div>
                <p className="mt-1 text-xs leading-relaxed text-muted">{t(c.description)}</p>
              </div>
            ))}
          </div>
          {home?.printingNote && (
            <div className="flex items-center justify-between gap-2 rounded-2xl bg-ink p-3.5 text-xs font-bold text-paper">
              <span>{t(home.printingNote)}</span>
              <span className="shrink-0 rounded-lg bg-mustard px-2.5 py-1 font-en font-extrabold text-ink">PREPRESS</span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
