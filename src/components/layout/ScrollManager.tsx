import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Route-change behaviour for the single-page app:
 *  - new page: jump to the top and move focus to <main> (helps keyboard and screen-reader users)
 *  - hash link (e.g. /#programmes): scroll to the section, smoothly when already on the page
 */
export function ScrollManager() {
  const location = useLocation()
  const previousPath = useRef<string | null>(null)

  useEffect(() => {
    const isFirstLoad = previousPath.current === null
    const pathChanged = previousPath.current !== location.pathname
    previousPath.current = location.pathname

    if (pathChanged) window.scrollTo(0, 0)

    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1))
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const behavior: ScrollBehavior = pathChanged || reduceMotion ? 'auto' : 'smooth'

      // Lazy pages may not be rendered yet, so retry briefly until the target exists.
      let attempts = 0
      let timer: number | undefined
      const scrollToTarget = () => {
        const target = document.getElementById(id)
        if (target) {
          target.scrollIntoView({ behavior, block: 'start' })
        } else if (attempts < 40) {
          attempts += 1
          timer = window.setTimeout(scrollToTarget, 50)
        }
      }
      timer = window.setTimeout(scrollToTarget, pathChanged ? 80 : 0)
      return () => window.clearTimeout(timer)
    }

    if (pathChanged && !isFirstLoad) {
      document.getElementById('main-content')?.focus({ preventScroll: true })
    }
    return undefined
  }, [location.pathname, location.hash, location.key])

  return null
}
