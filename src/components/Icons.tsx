import type { SVGProps } from 'react'
import type { HighlightIconName } from '../types/store'

type IconProps = SVGProps<SVGSVGElement>

const baseStroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export function WhatsAppIcon({ className = 'h-5 w-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...baseStroke} {...props}>
      <path d="M3 21l1.65-3.8A9 9 0 1 1 8.8 20.35L3 21z" />
      <path d="M9.5 8.8c.2-.4.5-.4.8-.4h.6c.2 0 .5.1.6.4l.8 1.9c.1.3.1.5-.1.7l-.5.6c-.1.1-.2.3-.1.5.5 1 1.3 1.8 2.3 2.3.2.1.4 0 .5-.1l.6-.5c.2-.2.5-.2.7-.1l1.9.8c.3.1.4.4.4.6v.6c0 .3 0 .6-.4.8-.6.4-1.6.6-2.7.2-1.8-.6-3.7-2-5-3.7-1.1-1.4-1.7-2.8-1.6-4.1.1-.8.4-1.3.8-1.5z" />
    </svg>
  )
}

export function InstagramIcon({ className = 'h-5 w-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...baseStroke} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function MapPinIcon({ className = 'h-5 w-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...baseStroke} {...props}>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z" />
      <circle cx="12" cy="10" r="2.75" />
    </svg>
  )
}

export function NavigationIcon({ className = 'h-5 w-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...baseStroke} {...props}>
      <polygon points="3 11 21 3 13 21 11 13 3 11" />
    </svg>
  )
}

export function ClockIcon({ className = 'h-5 w-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...baseStroke} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}

export function InfoIcon({ className = 'h-5 w-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...baseStroke} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 16v-4" />
      <circle cx="12" cy="8.25" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function MenuIcon({ className = 'h-6 w-6', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...baseStroke} {...props}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  )
}

export function CloseIcon({ className = 'h-6 w-6', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...baseStroke} {...props}>
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </svg>
  )
}

export function ChevronLeftIcon({ className = 'h-5 w-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...baseStroke} {...props}>
      <path d="M15 6l-6 6 6 6" />
    </svg>
  )
}

export function ChevronRightIcon({ className = 'h-5 w-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...baseStroke} {...props}>
      <path d="M9 6l6 6-6 6" />
    </svg>
  )
}

export function ArrowUpIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...baseStroke} {...props}>
      <path d="M12 19V5" />
      <path d="M6 11l6-6 6 6" />
    </svg>
  )
}

export function StarIcon({
  filled = true,
  className = 'h-4 w-4',
  ...props
}: IconProps & { filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2.8l2.75 5.58 6.15.9-4.45 4.33 1.05 6.13L12 16.84l-5.5 2.9 1.05-6.13-4.45-4.33 6.15-.9L12 2.8z" />
    </svg>
  )
}

export function SparklesIcon({ className = 'h-5 w-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...baseStroke} {...props}>
      <path d="M12 3l1.7 4.8L18.5 9.5l-4.8 1.7L12 16l-1.7-4.8L5.5 9.5l4.8-1.7L12 3z" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" />
    </svg>
  )
}

export function GiftIcon({ className = 'h-5 w-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...baseStroke} {...props}>
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8" />
      <path d="M12 8v13" />
      <path d="M12 8H8.5a2.5 2.5 0 1 1 0-5C11 3 12 8 12 8z" />
      <path d="M12 8h3.5a2.5 2.5 0 1 0 0-5C13 3 12 8 12 8z" />
    </svg>
  )
}

export function HeartHandIcon({ className = 'h-5 w-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...baseStroke} {...props}>
      <path d="M12 20.5s-7.5-4.7-7.5-10A4.5 4.5 0 0 1 12 7.2a4.5 4.5 0 0 1 7.5 3.3c0 5.3-7.5 10-7.5 10z" />
    </svg>
  )
}

export function CarIcon({ className = 'h-5 w-5', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...baseStroke} {...props}>
      <path d="M5 11l1.8-4.5A2 2 0 0 1 8.66 5.25h6.68a2 2 0 0 1 1.86 1.25L19 11" />
      <rect x="3" y="11" width="18" height="6" rx="2" />
      <circle cx="7.5" cy="17" r="1.5" />
      <circle cx="16.5" cy="17" r="1.5" />
    </svg>
  )
}

export function HighlightIcon({
  name,
  className = 'h-5 w-5',
}: {
  name: HighlightIconName
  className?: string
}) {
  switch (name) {
    case 'sparkles':
      return <SparklesIcon className={className} />
    case 'gift':
      return <GiftIcon className={className} />
    case 'heart-hand':
      return <HeartHandIcon className={className} />
    case 'car':
      return <CarIcon className={className} />
  }
}

export function HeartLeafDivider({
  className = 'h-5 w-36',
  tone = 'light',
}: {
  className?: string
  tone?: 'light' | 'dark'
}) {
  const lineColor = tone === 'dark' ? '#EFE3CE' : '#7D8C5C'
  const leafPrimary = tone === 'dark' ? '#EFE3CE' : '#7D8C5C'
  const heartColor = tone === 'dark' ? '#C6945E' : '#2E4A29'

  return (
    <svg viewBox="0 0 160 22" fill="none" aria-hidden="true" className={className}>
      <line
        x1="8"
        y1="11"
        x2="54"
        y2="11"
        stroke={lineColor}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity={tone === 'dark' ? '0.45' : '0.6'}
      />
      <line
        x1="106"
        y1="11"
        x2="152"
        y2="11"
        stroke={lineColor}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity={tone === 'dark' ? '0.45' : '0.6'}
      />
      <circle cx="4" cy="11" r="2" fill="#C6945E" />
      <circle cx="156" cy="11" r="2" fill="#C6945E" />
      {/* Folhinhas esquerda */}
      <path d="M66 11c-3-4-8-5-11-3 2 4 6 5 11 3z" fill={leafPrimary} opacity={tone === 'dark' ? '0.85' : '1'} />
      <path d="M62 12c-3 3-6 5-10 4 1-3 5-5 10-4z" fill="#C6945E" opacity="0.9" />
      {/* Coração central */}
      <path
        d="M80 17.5s-6-4-6-7.7A3.3 3.3 0 0 1 80 7.7a3.3 3.3 0 0 1 6 2.1c0 3.7-6 7.7-6 7.7z"
        fill={heartColor}
      />
      {/* Folhinhas direita */}
      <path d="M94 11c3-4 8-5 11-3-2 4-6 5-11 3z" fill={leafPrimary} opacity={tone === 'dark' ? '0.85' : '1'} />
      <path d="M98 12c3 3 6 5 10 4-1-3-5-5-10-4z" fill="#C6945E" opacity="0.9" />
    </svg>
  )
}
