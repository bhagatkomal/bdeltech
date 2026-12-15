import type { LucideIcon } from 'lucide-react'
import '../../styles/delivery-process.css'

export type IconFeature = { icon: LucideIcon; title: string; description: string }

type DeliveryProcessProps = {
  layout: 'home' | 'about'
  eyebrow?: string
  introduction: string
  steps: readonly IconFeature[]
}

export default function DeliveryProcess({ layout, eyebrow, introduction, steps }: DeliveryProcessProps) {
  return (
    <section className={`delivery-process ${layout}-process`} aria-labelledby="process-title">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id="process-title">How we work</h2>
      <p className="section-description">{introduction}</p>
      <ol>
        {steps.map(({ icon: Symbol, title, description }, index) => (
          <li key={title}>
            <Symbol aria-hidden="true" />
            <h3><span>{String(index + 1).padStart(2, '0')}</span> {title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
