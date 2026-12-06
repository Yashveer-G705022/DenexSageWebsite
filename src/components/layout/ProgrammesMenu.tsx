import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { IconBadge } from '@/components/ui/IconBadge'
import type { NavItem } from '@/data/navigation'
import { cn } from '@/lib/cn'
import { navLinkClasses } from './navStyles'

interface ProgrammesMenuProps {
  item: NavItem
  active: boolean
  solid: boolean
}

/** "Our Programmes" link with an accessible hover/focus/click dropdown. */
export function ProgrammesMenu({ item, active, solid }: ProgrammesMenuProps) {
  const location = useLocation()
  const [state, setState] = useState({ open: false, key: location.key })
  // Closes automatically on navigation (the location key changes).
  const open = state.open && state.key === location.key
  const setOpen = (value: boolean) => setState({ open: value, key: location.key })
  const wrapperRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeTimer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  const openMenu = () => {
    window.clearTimeout(closeTimer.current)
    setOpen(true)
  }
  const closeMenuSoon = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setOpen(false), 140)
  }

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onMouseEnter={openMenu}
      onMouseLeave={closeMenuSoon}
      onBlur={(event) => {
        if (!wrapperRef.current?.contains(event.relatedTarget as Node | null)) setOpen(false)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false)
          toggleRef.current?.focus()
        }
      }}
    >
      <div className="flex items-center">
        <Link
          to={item.to}
          aria-current={active ? 'page' : undefined}
          className={cn(navLinkClasses(active, solid), 'pr-1.5')}
        >
          {item.label}
        </Link>
        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="programmes-menu"
          aria-label="Show programmes"
          onClick={() => setOpen(!open)}
          className={cn(
            '-ml-1 rounded-full p-1.5 transition-colors focus-visible:outline-offset-0',
            solid ? 'text-navy-700 hover:text-navy-950' : 'text-white/80 hover:text-white',
          )}
        >
          <ChevronDown
            aria-hidden="true"
            className={cn('h-4 w-4 transition-transform duration-300', open && 'rotate-180')}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && item.children && (
          <motion.div
            id="programmes-menu"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute top-full left-1/2 w-[25rem] -translate-x-1/2 pt-3"
          >
            <div className="rounded-3xl bg-white p-3 shadow-lift ring-1 ring-navy-900/5">
              <ul>
                {item.children.map((child) => (
                  <li key={child.to}>
                    <Link
                      to={child.to}
                      className="group/item flex items-start gap-4 rounded-2xl p-3 transition-colors hover:bg-navy-50"
                    >
                      <IconBadge icon={child.icon} tone="light" size="sm" />
                      <span className="min-w-0">
                        <span className="block text-[0.95rem] leading-snug font-bold text-navy-950">
                          {child.label}
                        </span>
                        <span className="mt-0.5 block text-sm leading-snug text-body">{child.tagline}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to="/#programmes"
                className="group/all mt-1 flex items-center justify-between rounded-2xl bg-navy-50 px-4 py-3 text-sm font-semibold text-navy-800 transition-colors hover:bg-navy-100"
              >
                View all programmes and services
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover/all:translate-x-1"
                />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
