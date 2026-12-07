import { useMemo, useState } from 'react'
import { pageCount } from '../lib/i18n'
import { useLocale } from '../lib/LocaleContext'
import type { Category, HomePage, Project } from '../lib/types'
import { ProjectViewer } from './ProjectViewer'
import { Heading, SanityImg, cycle } from './ui'

const tilts = ['-1.2deg', '1.1deg', '-0.9deg', '1deg'] as const
const tapes = ['rgb(245 213 93 / 0.78)', 'rgb(217 56 41 / 0.45)', 'rgb(207 228 250 / 0.88)', 'rgb(250 212 223 / 0.88)'] as const

export function Works({ home, categories, projects }: { home: HomePage | null; categories: Category[]; projects: Project[] }) {
  const { locale, ui, t } = useLocale()
  const [active, setActive] = useState<string>('all')
  const [open, setOpen] = useState<Project | null>(null)

  const counts = useMemo(() => {
    const map = new Map<string, number>()
    projects.forEach((p) => p.categoryId && map.set(p.categoryId, (map.get(p.categoryId) ?? 0) + 1))
    return map
  }, [projects])

  // Hide empty categories so visitors never land on a blank filter.
  const visibleCategories = categories.filter((c) => counts.get(c._id))
  const shown = active === 'all' ? projects : projects.filter((p) => p.categoryId === active)

  const tabs = [{ id: 'all', label: `${ui.all} (${projects.length})` }, ...visibleCategories.map((c) => ({ id: c._id, label: `${t(c.title)} (${counts.get(c._id)})` }))]

  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Heading data={home?.workSection} tone="mustard" underline />
        </div>
        <span className="self-start rounded-xl border border-ink/12 bg-paper px-3.5 py-2 text-xs font-extrabold text-muted md:self-auto">
          {ui.showing} <strong className="font-black text-ink">{shown.length}</strong>
        </span>
      </div>

      <div role="tablist" aria-label={ui.categoriesLabel} className="mb-8 flex flex-wrap items-center gap-2">
        {tabs.map((tab) => {
          const selected = tab.id === active
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="projects-grid"
              onClick={() => setActive(tab.id)}
              className={
                selected
                  ? 'cursor-pointer rounded-full bg-ink px-4 py-2 text-xs font-black text-paper shadow-xs transition sm:text-sm'
                  : 'cursor-pointer rounded-full border border-ink/15 bg-paper px-4 py-2 text-xs font-extrabold text-ink/80 transition hover:bg-mustard/50 sm:text-sm'
              }
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      <div id="projects-grid" role="tabpanel" className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
        {shown.length === 0 && <p className="text-sm font-bold text-muted">{ui.noProjects}</p>}
        {shown.map((p) => {
          const i = projects.indexOf(p)
          const pages = p.pages?.length || (p.coverImage?.asset ? 1 : 0)
          return (
            <article key={p._id} className="group relative" style={{ transform: `rotate(${cycle(tilts, i)})` }}>
              <div className="washi-tape -top-2.5 right-7 h-5 w-24 rounded-xs" style={{ backgroundColor: cycle(tapes, i) }} />
              <div className="red-pin top-3 left-5" />
              <button
                type="button"
                onClick={() => setOpen(p)}
                className="scrap-card flex h-full w-full cursor-pointer flex-col justify-between rounded-3xl p-4 text-start sm:p-5"
              >
                <div className="w-full">
                  <div className="relative mb-4 aspect-[16/10.5] w-full overflow-hidden rounded-2xl border border-ink/12 bg-cream">
                    <SanityImg image={p.coverImage} width={640} alt={t(p.title)} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                    {pages > 0 && (
                      <span className="absolute bottom-2.5 left-2.5 rounded-xl bg-ink/90 px-3 py-1 text-[11px] font-black text-paper">{pageCount(pages, locale)}</span>
                    )}
                  </div>
                  {p.categoryTitle && (
                    <span className="mb-1.5 inline-block rounded-full bg-mustard/55 px-3 py-0.5 text-[11px] font-black text-ink">{t(p.categoryTitle)}</span>
                  )}
                  <h3 className="mb-1 text-lg font-black text-ink transition-colors group-hover:text-crimson">{t(p.title)}</h3>
                  <p className="text-xs leading-relaxed text-muted sm:text-sm">{t(p.summary)}</p>
                </div>
                <div className="mt-4 flex w-full items-center justify-between border-t border-ink/10 pt-3.5 text-xs font-black text-ink transition-colors group-hover:text-crimson">
                  <span>{ui.openViewer}</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-ink/20 transition group-hover:bg-ink group-hover:text-paper" aria-hidden>
                    {ui.arrow}
                  </span>
                </div>
              </button>
            </article>
          )
        })}
      </div>

      {open && <ProjectViewer project={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
