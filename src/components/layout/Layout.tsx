import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { Footer } from './Footer'
import { Header } from './Header'

export function Layout() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-gold-400 focus:px-5 focus:py-3 focus:font-semibold focus:text-navy-950 focus:shadow-lift"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="outline-hidden">
        <Suspense fallback={<div aria-hidden="true" className="min-h-[80vh] bg-navy-950" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
