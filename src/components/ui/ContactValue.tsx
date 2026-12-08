import { cn } from '@/lib/cn'

interface ContactValueProps {
  type: 'email' | 'phone' | 'address'
  value: string
  className?: string
}

/** Renders a contact detail (mailto:/tel: link where relevant), or a "To be updated" placeholder if empty. */
export function ContactValue({ type, value, className }: ContactValueProps) {
  if (!value) {
    return <span className={cn('italic opacity-70', className)}>To be updated</span>
  }
  if (type === 'email') {
    return (
      <a href={`mailto:${value}`} className={cn('hover:underline', className)}>
        {value}
      </a>
    )
  }
  if (type === 'phone') {
    return (
      <a href={`tel:${value.replace(/[^\d+]/g, '')}`} className={cn('hover:underline', className)}>
        {value}
      </a>
    )
  }
  return <span className={className}>{value}</span>
}
