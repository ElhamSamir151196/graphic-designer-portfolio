import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Marquee } from './components/Marquee'
import { Services } from './components/Services'
import { Terms } from './components/Terms'
import { Workflow } from './components/Workflow'
import { Works } from './components/Works'
import { localeFromPath, ui } from './lib/i18n'
import { LocaleProvider } from './lib/LocaleContext'
import { usePageData } from './lib/usePageData'
import { useSeo } from './lib/useSeo'

const locale = localeFromPath(window.location.pathname)

export default function App() {
  const state = usePageData()
  useSeo(state.status === 'ready' ? state.data.settings : null, locale)

  if (state.status !== 'ready') {
    return (
      <div className="flex min-h-screen items-center justify-center p-6" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
        <p className={`scrap-card rounded-2xl px-6 py-4 text-sm font-black ${state.status === 'error' ? 'text-crimson' : 'text-muted'}`} role={state.status === 'error' ? 'alert' : 'status'}>
          {state.status === 'error' ? ui[locale].loadError : ui[locale].loading}
        </p>
      </div>
    )
  }

  const { settings, home, categories, projects, services, workflowSteps } = state.data

  return (
    <LocaleProvider locale={locale}>
      <div className="flex min-h-screen flex-col">
        <Header settings={settings} />
        <main className="flex-1">
          <About home={home} settings={settings} />
          <Marquee home={home} />
          <Works home={home} categories={categories} projects={projects} />
          <Services home={home} services={services} />
          <Workflow home={home} steps={workflowSteps} />
          <Terms home={home} />
          <Contact home={home} settings={settings} />
        </main>
        <Footer settings={settings} />
      </div>
    </LocaleProvider>
  )
}
