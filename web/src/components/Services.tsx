import { useLocale } from '../lib/LocaleContext'
import type { HomePage, Service } from '../lib/types'
import { Heading, cycle } from './ui'

const variants = [
  { bg: '#FCFBF7', tilt: '-rotate-[0.7deg]', tape: 'bg-crimson/45 right-6', num: 'text-crimson', tag: 'bg-cream' },
  { bg: '#FFF9DC', tilt: 'rotate-[0.7deg]', tape: 'bg-mustard left-6', num: 'text-ink', tag: 'bg-white/80' },
  { bg: '#EBF4FD', tilt: '-rotate-[0.6deg]', tape: 'bg-skyNote right-6', num: 'text-tealPrint', tag: 'bg-white/80' },
  { bg: '#FCEEF2', tilt: 'rotate-[0.6deg]', tape: 'bg-pinkNote left-6', num: 'text-crimson', tag: 'bg-white/80' },
] as const

export function Services({ home, services }: { home: HomePage | null; services: Service[] }) {
  const { t } = useLocale()
  if (!services.length) return null

  return (
    <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-8">
        <Heading data={home?.servicesSection} tone="teal" />
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => {
          const v = cycle(variants, i)
          return (
            <div key={s._id} className={`scrap-card scallop-card rounded-t-2xl p-6 hover:rotate-0 ${v.tilt}`} style={{ backgroundColor: v.bg, ['--card-bg' as string]: v.bg }}>
              <div className={`washi-tape -top-2 h-3.5 w-16 rounded-xs ${v.tape}`} />
              <div className="mb-3 flex items-center justify-between">
                <span className={`font-display text-xs font-bold ${v.num}`}>{String(s.order ?? i + 1).padStart(2, '0')}</span>
                {s.tag && <span className={`rounded-lg border border-ink/10 px-2.5 py-0.5 text-[11px] font-extrabold text-ink ${v.tag}`} dir="ltr">{s.tag}</span>}
              </div>
              <h3 className="mb-2 text-lg font-black text-ink">{t(s.title)}</h3>
              <p className="mb-4 text-xs leading-relaxed text-muted sm:text-sm">{t(s.description)}</p>
              {!!s.features?.length && (
                <ul className="space-y-1.5 text-xs font-extrabold text-ink/85">
                  {s.features.map((f) => (
                    <li key={f._key}>✓ {t(f)}</li>
                  ))}
                </ul>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
