import logoColour from '@/assets/brand/logo.png'
import logoLight from '@/assets/brand/logo-light.png'
import { cn } from '@/lib/cn'

interface LogoProps {
  /**
   * "dark" = full-colour logo for light backgrounds.
   * "light" = white-lettering version for dark (navy) backgrounds.
   */
  tone?: 'dark' | 'light'
  /** Size the logo by height (e.g. "h-12"); the width follows the artwork. */
  className?: string
  /** Use when the logo sits next to text that already names the brand. */
  decorative?: boolean
}

/** Both logo files share the same pixel dimensions. */
const LOGO_WIDTH = 720
const LOGO_HEIGHT = 192

export function Logo({ tone = 'dark', className, decorative = false }: LogoProps) {
  return (
    <img
      src={tone === 'light' ? logoLight : logoColour}
      alt={decorative ? '' : 'DenexSage Leadership'}
      width={LOGO_WIDTH}
      height={LOGO_HEIGHT}
      decoding="async"
      draggable={false}
      className={cn('block w-auto max-w-none select-none', className)}
    />
  )
}
