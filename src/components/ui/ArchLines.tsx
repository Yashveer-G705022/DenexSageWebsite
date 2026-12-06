import { cn } from '@/lib/cn'

interface ArchLinesProps {
  className?: string
  count?: number
}

/** Decorative concentric arches: the brand's recurring "institution" motif. */
export function ArchLines({ className, count = 6 }: ArchLinesProps) {
  return (
    <svg
      viewBox="0 0 600 720"
      fill="none"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      focusable="false"
      className={cn('pointer-events-none', className)}
    >
      {Array.from({ length: count }, (_, index) => {
        const inset = 38 * index
        const left = 30 + inset
        const right = 570 - inset
        const radius = (right - left) / 2
        const top = 40 + inset
        return (
          <path
            key={index}
            d={`M${left} 720V${top + radius}A${radius} ${radius} 0 0 1 ${right} ${top + radius}V720`}
            stroke="currentColor"
            strokeWidth="1.25"
          />
        )
      })}
    </svg>
  )
}
