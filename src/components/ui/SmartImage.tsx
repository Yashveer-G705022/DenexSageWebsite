import { ImageIcon } from 'lucide-react'
import { useState } from 'react'
import type { ImageSpec } from '@/data/images'
import { cn } from '@/lib/cn'
import { resolveImage } from '@/lib/resolveImage'
import { ArchLines } from './ArchLines'

interface SmartImageProps {
  image: ImageSpec
  /** Applied to the wrapper: use it for rounding, shadows and sizing. */
  className?: string
  /** Fill the parent instead of reserving space from the image's aspect ratio. */
  fill?: boolean
  /** Above-the-fold images load eagerly with high priority. */
  priority?: boolean
  objectPosition?: string
}

/**
 * Renders a manifest image (src/data/images.ts) with a reserved aspect ratio, a fade-in on load
 * and a branded fallback when the file is missing or fails to load.
 */
export function SmartImage({ image, className, fill = false, priority = false, objectPosition }: SmartImageProps) {
  const src = resolveImage(image.key)
  // Callers may position the image themselves (e.g. `absolute`); only default to `relative` otherwise.
  const positioned = /\b(absolute|fixed|sticky|relative)\b/.test(className ?? '')

  return (
    <div
      className={cn(
        !positioned && 'relative',
        'isolate overflow-hidden bg-navy-900',
        fill && 'h-full w-full',
        className,
      )}
      style={fill ? undefined : { aspectRatio: image.ratio }}
    >
      {src ? (
        <LoadedImage key={src} src={src} image={image} priority={priority} objectPosition={objectPosition} />
      ) : (
        <ImagePlaceholder image={image} />
      )}
    </div>
  )
}

interface LoadedImageProps {
  src: string
  image: ImageSpec
  priority: boolean
  objectPosition?: string
}

function LoadedImage({ src, image, priority, objectPosition }: LoadedImageProps) {
  const [state, setState] = useState<'loading' | 'loaded' | 'failed'>('loading')

  if (state === 'failed') return <ImagePlaceholder image={image} />

  return (
    <img
      src={src}
      alt={image.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      onLoad={() => setState('loaded')}
      onError={() => setState('failed')}
      style={objectPosition ? { objectPosition } : undefined}
      className={cn(
        'absolute inset-0 h-full w-full object-cover transition-opacity duration-700',
        state === 'loaded' ? 'opacity-100' : 'opacity-0',
      )}
    />
  )
}

/** Branded stand-in. In development it prints the expected file name so you know what to add. */
function ImagePlaceholder({ image }: { image: ImageSpec }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex items-center justify-center overflow-hidden bg-linear-to-br from-navy-700 via-navy-800 to-navy-950 @container"
    >
      <ArchLines className="absolute inset-x-0 bottom-0 h-[130%] w-full text-white/10" />
      <ImageIcon
        className="absolute right-3 bottom-3 h-6 w-6 text-white/35 @md:static @md:h-8 @md:w-8"
        strokeWidth={1.5}
      />
      {import.meta.env.DEV && (
        <div className="absolute inset-x-0 bottom-0 bg-navy-950/85 px-3 py-2.5 text-left text-[11px] leading-snug text-navy-100 backdrop-blur-sm">
          <p className="font-mono font-semibold break-all text-gold-300">
            src/assets/images/{image.key}.jpg
          </p>
          <p className="hidden text-navy-200 @xs:block">
            Priority {image.priority} · {image.size}
          </p>
          <p className="line-clamp-2 hidden text-navy-300 @sm:block">{image.brief}</p>
        </div>
      )}
    </div>
  )
}
