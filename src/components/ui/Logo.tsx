import { useId } from 'react'
import { cn } from '@/lib/cn'

export function LogoMark({ className }: { className?: string }) {
  const gradientId = useId()
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <linearGradient id={gradientId} x1="4" y1="2" x2="36" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1b2e5f" />
          <stop offset="1" stopColor="#0a1430" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill={`url(#${gradientId})`} />
      <rect
        x="0.5"
        y="0.5"
        width="39"
        height="39"
        rx="10.5"
        stroke="#d2aa4e"
        strokeOpacity="0.35"
      />
      <path
        d="M10.5 31V19.5a9.5 9.5 0 0 1 19 0V31"
        stroke="#fff"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="m15.5 27.5 4.5-5 4.5 5"
        stroke="#d2aa4e"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

interface LogoProps {
  /** "light" = white wordmark for dark backgrounds. */
  tone?: 'dark' | 'light'
  className?: string
}

/** Typographic brand treatment: arch mark + DenexSage / LEADERSHIP wordmark. */
export function Logo({ tone = 'dark', className }: LogoProps) {
  const light = tone === 'light'
  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <LogoMark className="h-10 w-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-[1.3rem] font-extrabold tracking-tight',
            light ? 'text-white' : 'text-navy-950',
          )}
        >
          DenexSage
        </span>{' '}
        <span
          className={cn(
            'mt-1.5 text-[0.62rem] font-bold tracking-[0.36em] uppercase',
            light ? 'text-gold-300' : 'text-gold-700',
          )}
        >
          Leadership
        </span>
      </span>
    </span>
  )
}
