import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/cn'

type Tone = 'light' | 'gold' | 'dark' | 'solid'
type Size = 'sm' | 'md' | 'lg'

const tones: Record<Tone, string> = {
  light: 'bg-navy-50 text-navy-600 ring-1 ring-navy-100',
  gold: 'bg-gold-50 text-gold-700 ring-1 ring-gold-100',
  dark: 'bg-white/8 text-gold-300 ring-1 ring-white/15',
  solid: 'bg-navy-900 text-gold-300',
}

const sizes: Record<Size, string> = {
  sm: 'h-10 w-10 rounded-xl [&>svg]:h-5 [&>svg]:w-5',
  md: 'h-12 w-12 rounded-2xl [&>svg]:h-6 [&>svg]:w-6',
  lg: 'h-14 w-14 rounded-2xl [&>svg]:h-7 [&>svg]:w-7',
}

interface IconBadgeProps {
  icon: LucideIcon
  tone?: Tone
  size?: Size
  className?: string
}

export function IconBadge({ icon: Icon, tone = 'light', size = 'md', className }: IconBadgeProps) {
  return (
    <span
      aria-hidden="true"
      className={cn('inline-grid shrink-0 place-items-center', tones[tone], sizes[size], className)}
    >
      <Icon strokeWidth={1.75} />
    </span>
  )
}
