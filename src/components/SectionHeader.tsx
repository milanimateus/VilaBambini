import { HeartLeafDivider } from './Icons'

interface SectionHeaderProps {
  eyebrow: string
  title: string
  subtitle?: string
  align?: 'center' | 'left'
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: SectionHeaderProps) {
  const isCentered = align === 'center'

  return (
    <header className={isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'}>
      <p className="text-xs font-bold tracking-[0.22em] text-sage-dark uppercase">{eyebrow}</p>

      <h2 className="mt-2.5 font-serif text-3xl leading-tight font-semibold text-forest sm:text-4xl">
        {title}
      </h2>

      <div className={isCentered ? 'mt-3.5 flex justify-center' : 'mt-3.5 flex justify-start'}>
        <HeartLeafDivider />
      </div>

      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-brown/90 sm:text-lg">{subtitle}</p>
      )}
    </header>
  )
}
