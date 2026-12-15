import { CheckCircle2, ChevronDown } from 'lucide-react'
import { Link } from 'react-router'
import workspace from '../assets/about-original-2.jpg'
import Icon from '../components/ui/Icon'
import { additionalServices, coreServices, serviceOfferings, type Service } from '../data/services'
import '../styles/services.css'

const commitments = ['Senior-led delivery', 'Weekly demos', 'Written scope']

function ServiceNavigation() {
  return (
    <details className="service-navigation" onKeyDown={event => {
      if (event.key === 'Escape') {
        event.currentTarget.open = false
        event.currentTarget.querySelector('summary')?.focus()
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false
    }}>
      <summary>Jump to service <ChevronDown size={18} aria-hidden="true" /></summary>
      <nav aria-label="Services">
        {serviceOfferings.map(({ id, title }) => (
          <Link key={id} to={`/services#${id}`} onClick={() => document.getElementById(id)?.focus()}>
            {title}
          </Link>
        ))}
      </nav>
    </details>
  )
}

function ServiceCard({ id, title, description, icon: Symbol, bestFor, capabilities }: Service) {
  return (
    <article className={capabilities ? 'service-card service-feature' : 'service-card'} id={id} tabIndex={-1} aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}><Symbol aria-hidden="true" />{title}</h3>
      <p>{description}</p>
      {capabilities && (
        <ul className="service-technologies">
          {capabilities.map(({ title, description, icon: Technology }) => (
            <li key={title}>
              <Technology aria-hidden="true" />
              <h4>{title}</h4>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      )}
      {bestFor && <p className="service-audience"><strong>Best for</strong> {bestFor}</p>}
    </article>
  )
}

export default function ServicesPage() {
  return (
    <div className="services-page">
      <section className="services-introduction container" aria-labelledby="services-title">
        <div>
          <p className="eyebrow">Our services</p>
          <h1 id="services-title">Services built around <span>outcomes, not hours.</span></h1>
          <p>From a first website to a full platform, we plan, build, test and support the technology your business runs on. Led by senior delivery, managed with weekly demos and written scope.</p>
          <ul aria-label="Delivery commitments">
            {commitments.map(item => <li key={item}><CheckCircle2 size={18} aria-hidden="true" />{item}</li>)}
          </ul>
        </div>
        <img src={workspace} alt="A laptop and plants beside a comfortable chair in a home workspace" fetchPriority="high" />
      </section>

      <section className="services-core container" aria-labelledby="core-title">
        <div className="services-heading">
          <h2 id="core-title">Our core services</h2>
          <ServiceNavigation />
        </div>
        <div className="services-grid">
          {coreServices.map(service => <ServiceCard key={service.id} {...service} />)}
        </div>
      </section>

      <section className="services-additional container" aria-labelledby="additional-title">
        <h2 id="additional-title">Also available</h2>
        <div className="services-grid">
          {additionalServices.map(service => <ServiceCard key={service.id} {...service} />)}
        </div>
      </section>

      <div className="container">
        <section className="services-contact" aria-labelledby="services-contact-title">
          <h2 id="services-contact-title">Not sure which service you need?</h2>
          <p>Tell us the problem. We'll recommend the right approach and give you an honest estimate within 3 working days.</p>
          <Link className="button" to="/contact">Start a conversation <Icon name="arrow" /></Link>
        </section>
      </div>
    </div>
  )
}
