import { ArchLines } from './ArchLines'

/** Layered navy backdrop shared by the home hero and inner-page heroes. */
export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(60% 65% at 88% 8%, rgb(49 80 155 / 0.55), transparent 70%), radial-gradient(45% 50% at 0% 100%, rgb(210 170 78 / 0.14), transparent 70%)',
        }}
      />
      <div
        className="bg-dots-light absolute inset-0 opacity-60"
        style={{
          maskImage: 'radial-gradient(70% 70% at 75% 25%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(70% 70% at 75% 25%, black, transparent)',
        }}
      />
      <ArchLines className="absolute right-0 bottom-0 hidden h-full w-[56%] text-white/[0.07] lg:block" />
    </div>
  )
}
