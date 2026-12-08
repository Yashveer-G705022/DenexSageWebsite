import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ButtonLink } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'
import { partnerCta, primaryNav } from '@/data/navigation'
import { siteConfig } from '@/data/site'
import { cn } from '@/lib/cn'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)
  const [programmesOpen, setProgrammesOpen] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  // Focus trap, Escape to close, scroll lock and focus restoration while the menu is open.
  useEffect(() => {
    if (!open) return undefined

    const previouslyFocused = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseRef.current()
        return
      }
      if (event.key !== 'Tab' || !panelRef.current) return

      const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKeyDown)
      previouslyFocused?.focus()
    }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            aria-hidden="true"
            className="fixed inset-0 z-[60] bg-navy-950/60 backdrop-blur-sm xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => onClose()}
          />
          <motion.div
            key="panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="surface-dark fixed top-0 right-0 z-[70] flex h-dvh w-[min(100%,24rem)] flex-col overflow-y-auto bg-navy-950 text-white shadow-2xl xl:hidden"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex h-20 shrink-0 items-center justify-between px-6">
              <Link to="/" className="rounded-xl">
                <Logo tone="light" className="h-11" />
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => onClose()}
                aria-label="Close menu"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 px-6 pt-4 pb-6">
              <ul>
                {primaryNav.map((item) => {
                  const active = item.isActive(pathname, hash)

                  if (item.children) {
                    return (
                      <li key={item.label} className="border-b border-white/10">
                        <div className="flex items-center justify-between">
                          <Link
                            to={item.to}
                            aria-current={active ? 'page' : undefined}
                            className={cn(
                              'flex-1 py-4 text-xl font-semibold',
                              active ? 'text-gold-300' : 'text-white',
                            )}
                          >
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            aria-expanded={programmesOpen}
                            aria-controls="mobile-programmes"
                            aria-label="Show programmes"
                            onClick={() => setProgrammesOpen((value) => !value)}
                            className="grid h-11 w-11 place-items-center rounded-full text-white/80 hover:bg-white/10"
                          >
                            <ChevronDown
                              aria-hidden="true"
                              className={cn('h-5 w-5 transition-transform', programmesOpen && 'rotate-180')}
                            />
                          </button>
                        </div>
                        <AnimatePresence initial={false}>
                          {programmesOpen && (
                            <motion.ul
                              id="mobile-programmes"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: 'easeOut' }}
                              className="overflow-hidden"
                            >
                              {item.children.map((child) => (
                                <li key={child.to}>
                                  <Link
                                    to={child.to}
                                    className="block rounded-xl py-3 pl-4 text-[0.95rem] text-navy-100 hover:bg-white/5 hover:text-white"
                                  >
                                    <span className="block font-semibold">{child.label}</span>
                                    <span className="block text-sm text-navy-300">{child.tagline}</span>
                                  </Link>
                                </li>
                              ))}
                              <li className="pb-3">
                                <Link
                                  to="/#programmes"
                                  className="block py-2 pl-4 text-sm font-semibold text-gold-300"
                                >
                                  View all programmes and services
                                </Link>
                              </li>
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </li>
                    )
                  }

                  return (
                    <li key={item.label} className="border-b border-white/10">
                      <Link
                        to={item.to}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'block py-4 text-xl font-semibold',
                          active ? 'text-gold-300' : 'text-white',
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <div className="sticky bottom-0 shrink-0 border-t border-white/10 bg-navy-950 px-6 py-6">
              <ButtonLink to={partnerCta.to} variant="gold" size="lg" className="w-full">
                {partnerCta.label}
              </ButtonLink>
              <p className="mt-5 text-center text-sm text-navy-300">{siteConfig.tagline}</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
