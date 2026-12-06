import { cn } from '@/lib/cn'

/** Shared styling for desktop navigation links. `solid` = header has scrolled to its light state. */
export function navLinkClasses(active: boolean, solid: boolean) {
  return cn(
    'relative rounded-full px-3 py-2 text-[0.9rem] font-semibold transition-colors duration-200',
    'after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-gold-400 after:transition-transform after:duration-300 hover:after:scale-x-100',
    active && 'after:scale-x-100',
    solid
      ? active
        ? 'text-navy-950'
        : 'text-navy-700 hover:text-navy-950'
      : active
        ? 'text-white'
        : 'text-white/80 hover:text-white',
  )
}
