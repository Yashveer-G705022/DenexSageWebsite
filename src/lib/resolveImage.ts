/**
 * Resolves a manifest key (see src/data/images.ts) to a bundled image URL.
 * Any file placed under src/assets/images/<key>.<ext> is picked up automatically,
 * so photos can be dropped in without touching the code.
 */
const modules = import.meta.glob<string>(
  '/src/assets/images/**/*.{jpg,jpeg,png,webp,avif,svg,JPG,JPEG,PNG,WEBP}',
  { eager: true, query: '?url', import: 'default' },
)

const index = new Map<string, string>()

for (const [path, url] of Object.entries(modules)) {
  const key = path.replace('/src/assets/images/', '').replace(/\.[^./]+$/, '')
  index.set(key, url)
}

export function resolveImage(key: string): string | undefined {
  return index.get(key)
}
