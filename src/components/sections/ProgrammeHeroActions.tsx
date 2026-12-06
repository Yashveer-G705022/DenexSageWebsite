import { ButtonLink } from '@/components/ui/Button'

interface ProgrammeHeroActionsProps {
  /** Value pre-selected on the contact form. */
  enquiry: string
  anchorTo: string
  anchorLabel: string
}

export function ProgrammeHeroActions({ enquiry, anchorTo, anchorLabel }: ProgrammeHeroActionsProps) {
  return (
    <>
      <ButtonLink to={`/contact?enquiry=${enquiry}`} variant="gold" size="lg">
        Enquire About This Programme
      </ButtonLink>
      <ButtonLink to={anchorTo} variant="outline-light" size="lg" arrow={false}>
        {anchorLabel}
      </ButtonLink>
    </>
  )
}
