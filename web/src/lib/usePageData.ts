import { useEffect, useState } from 'react'
import { sanityClient } from './sanity'
import { PAGE_QUERY } from './queries'
import type { PageData } from './types'

type State = { status: 'loading' } | { status: 'ready'; data: PageData } | { status: 'error'; error: Error }

export function usePageData(): State {
  const [state, setState] = useState<State>({ status: 'loading' })

  useEffect(() => {
    let active = true
    sanityClient
      .fetch<PageData>(PAGE_QUERY)
      .then((data) => active && setState({ status: 'ready', data }))
      .catch((error: Error) => {
        console.error('[sanity]', error)
        if (active) setState({ status: 'error', error })
      })
    return () => {
      active = false
    }
  }, [])

  return state
}
