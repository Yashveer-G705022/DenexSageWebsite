import { ArrowRight } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'gold' | 'royal' | 'outline' | 'outline-light'
type Size = 'sm' | 'md' | 'lg'

const base =
  'group/btn inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold tracking-tight whitespace-nowrap transition-all duration-300 ease-out-expo hover:scale-[1.02] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60'

const variants: Record<Variant, string> = {
  primary: 'bg-navy-900 text-white shadow-card hover:bg-navy-700',
  gold: 'bg-gold-400 text-navy-950 shadow-glow hover:bg-gold-300',
  royal: 'bg-navy-600 text-white shadow-card hover:bg-navy-700',
  outline:
    'border border-navy-900/25 text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-white',
  'outline-light':
    'border border-white/35 text-white hover:border-white hover:bg-white hover:text-navy-950',
}

const sizes: Record<Size, string> = {
  sm: 'px-5 py-2.5 text-sm',
  md: 'px-6 py-3 text-[0.95rem]',
  lg: 'px-8 py-4 text-base',
}

function buttonClasses(variant: Variant, size: Size, className?: string) {
  return cn(base, variants[variant], sizes[size], className)
}

interface BaseProps {
  variant?: Variant
  size?: Size
  /** Show a trailing arrow that nudges forward on hover. */
  arrow?: boolean
  className?: string
  children: ReactNode
}

function Arrow() {
  return (
    <ArrowRight
      aria-hidden="true"
      className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
    />
  )
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  arrow = true,
  className,
  children,
  ...rest
}: BaseProps & Omit<LinkProps, 'className' | 'children'>) {
  return (
    <Link {...rest} className={buttonClasses(variant, size, className)}>
      <span className="inline-flex items-center gap-2">{children}</span>
      {arrow && <Arrow />}
    </Link>
  )
}

export function Button({
  variant = 'primary',
  size = 'md',
  arrow = false,
  className,
  children,
  type = 'button',
  ...rest
}: BaseProps & Omit<ComponentProps<'button'>, 'className' | 'children'>) {
  return (
    <button {...rest} type={type} className={buttonClasses(variant, size, className)}>
      <span className="inline-flex items-center gap-2">{children}</span>
      {arrow && <Arrow />}
    </button>
  )
}
