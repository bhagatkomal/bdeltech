type CardIconProps = {
  className: string
  src: string
  aspectRatio?: string
}

export default function CardIcon({ className, src, aspectRatio = '1' }: CardIconProps) {
  return <img className={className} src={src} alt="" loading="lazy" decoding="async" style={{ aspectRatio, display: 'block', height: 'auto', flexShrink: 0 }} />
}
