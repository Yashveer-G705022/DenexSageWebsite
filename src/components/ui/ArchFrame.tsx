import type { ImageSpec } from '@/data/images'
import { cn } from '@/lib/cn'
import { SmartImage } from './SmartImage'

/** Builds an arch-shaped border radius (round top, soft bottom) that suits the image's aspect ratio. */
function archRadius(ratio: string, bottom = '2rem') {
  const [width, height] = ratio.split('/').map((part) => Number(part.trim()))
  const vertical = Math.min((width / height / 2) * 100, 72)
  return `50% 50% ${bottom} ${bottom} / ${vertical}% ${vertical}% ${bottom} ${bottom}`
}

interface ArchFrameProps {
  image: ImageSpec
  priority?: boolean
  className?: string
}

/** Arch-cropped photo with an offset gold outline: the signature hero image treatment. */
export function ArchFrame({ image, priority = false, className }: ArchFrameProps) {
  const radius = archRadius(image.ratio)

  return (
    <div className={cn('relative', className)}>
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-3.5 -translate-y-3.5 border border-gold-400/45 sm:translate-x-4 sm:-translate-y-4"
        style={{ borderRadius: radius }}
      />
      <div
        className="relative overflow-hidden shadow-lift ring-1 ring-white/10"
        style={{ borderRadius: radius }}
      >
        <SmartImage image={image} priority={priority} />
      </div>
    </div>
  )
}
