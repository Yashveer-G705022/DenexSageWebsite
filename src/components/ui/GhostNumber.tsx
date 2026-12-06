import { cn } from '@/lib/cn'

interface GhostNumberProps {
  value: string
  className?: string
}

/**
 * Large, faint decorative numeral. Rendered through a pseudo-element so it is purely visual:
 * it never reaches assistive technology and is not treated as low-contrast text.
 */
export function GhostNumber({ value, className }: GhostNumberProps) {
  return (
    <span
      aria-hidden="true"
      data-value={value}
      className={cn(
        'font-display leading-none font-extrabold tabular-nums after:content-[attr(data-value)]',
        className,
      )}
    />
  )
}
