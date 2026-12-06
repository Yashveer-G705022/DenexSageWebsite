import type { GlanceItem } from '@/data/programmeDetails'

interface GlanceCardProps {
  title?: string
  items: GlanceItem[]
}

export function GlanceCard({ title = 'Programme at a Glance', items }: GlanceCardProps) {
  return (
    <aside
      aria-label={title}
      className="rounded-3xl bg-white p-7 shadow-card ring-1 ring-navy-900/5 sm:p-8"
    >
      <p className="eyebrow flex items-center gap-3 text-gold-700">
        <span aria-hidden="true" className="h-px w-6 bg-current opacity-60" />
        {title}
      </p>
      <dl className="mt-6 divide-y divide-navy-900/8">
        {items.map((item) => (
          <div key={item.label} className="py-4 first:pt-0 last:pb-0">
            <dt className="text-xs font-bold tracking-widest text-navy-500 uppercase">{item.label}</dt>
            <dd className="mt-1.5 font-medium text-navy-950">{item.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  )
}
