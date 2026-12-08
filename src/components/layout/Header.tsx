import { Menu } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Logo } from '@/components/ui/Logo'
import { partnerCta, primaryNav } from '@/data/navigation'
import { cn } from '@/lib/cn'
import { MobileMenu } from './MobileMenu'
import { navLinkClasses } from './navStyles'
import { ProgrammesMenu } from './ProgrammesMenu'

export function Header() {
  const location = useLocation()
  const { pathname, hash } = location
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState({ open: false, key: location.key })
  const toggleRef = useRef<HTMLButtonElement>(null)
  // The menu closes automatically when the route changes (a new location key).
  const menuOpen = menu.open && menu.key === location.key
  const closeMenu = useCallback(() => setMenu((current) => ({ ...current, open: false })), [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Transparent over the dark page hero, solid and light once the page is scrolled.
  const solid = scrolled

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300',
          solid
            ? 'bg-white/90 shadow-[0_1px_0_rgb(10_20_48/0.06),0_12px_32px_-16px_rgb(10_20_48/0.25)] backdrop-blur-xl'
            : 'surface-dark bg-transparent',
        )}
      >
        <Container
          className={cn(
            'flex items-center justify-between gap-6 transition-[height] duration-300',
            solid ? 'h-[4.5rem]' : 'h-20',
          )}
        >
          <Link to="/" className="shrink-0 rounded-xl">
            {/* Both variants stay mounted so the swap on scroll never waits for an image to load. */}
            <Logo tone="dark" className={cn('h-11 sm:h-12', !solid && 'hidden')} />
            <Logo tone="light" className={cn('h-11 sm:h-12', solid && 'hidden')} />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-0.5 xl:flex">
            {primaryNav.map((item) => {
              const active = item.isActive(pathname, hash)
              if (item.children) {
                return <ProgrammesMenu key={item.label} item={item} active={active} solid={solid} />
              }
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={navLinkClasses(active, solid)}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-3">
            <ButtonLink
              to={partnerCta.to}
              size="sm"
              arrow={false}
              variant={solid ? 'primary' : 'gold'}
              className="max-sm:hidden"
            >
              {partnerCta.label}
            </ButtonLink>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenu({ open: true, key: location.key })}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-haspopup="dialog"
              className={cn(
                'grid h-11 w-11 place-items-center rounded-full border transition-colors xl:hidden',
                solid
                  ? 'border-navy-900/15 text-navy-900 hover:bg-navy-900/5'
                  : 'border-white/25 text-white hover:bg-white/10',
              )}
            >
              <Menu aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  )
}
