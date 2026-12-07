import { useLocale } from '../lib/LocaleContext'
import type { HomePage, WorkflowStep } from '../lib/types'
import { Heading, cycle } from './ui'

const stageColors = ['text-crimson', 'text-tealPrint', 'text-ink'] as const

export function Workflow({ home, steps }: { home: HomePage | null; steps: WorkflowStep[] }) {
  const { t } = useLocale()
  if (!steps.length) return null

  return (
    <section id="workflow" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-8">
        <Heading data={home?.workflowSection} tone="crimson" />
      </div>
      <ol className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => {
          const last = i === steps.length - 1
          return (
            <li key={s._id} className="scrap-card relative rounded-3xl p-6">
              <div className="mb-4 flex items-center justify-between">
                <div className={`relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink font-display text-base font-bold shadow-2xs ${last ? 'bg-ink text-mustard' : 'bg-paper'}`}>
                  {String(s.order ?? i + 1).padStart(2, '0')}
                  <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-crimson" />
                </div>
                <span className={`text-xs font-black ${last ? 'text-crimson' : cycle(stageColors, i)}`}>{t(s.stageLabel)}</span>
              </div>
              <h3 className="mb-2 text-base font-black text-ink sm:text-lg">{t(s.title)}</h3>
              <p className="text-xs leading-relaxed text-muted sm:text-sm">{t(s.description)}</p>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
