import DeliveryProcess from '../components/ui/DeliveryProcess'
import { Link } from 'react-router'
import office from '../assets/about-original-0.jpg'
import team from '../assets/home-team.jpg'
import workspace from '../assets/about-original-2.jpg'
import missionIcon from '../assets/card-icons/missionIcon.webp?no-inline'
import visionIcon from '../assets/card-icons/visionIcon.webp?no-inline'
import LeadershipCard from '../components/about/LeadershipCard'
import CardIcon from '../components/ui/CardIcon'
import Icon from '../components/ui/Icon'
import { commitments, leaders, steps, values } from '../data/about'
import '../styles/about.css'

function ContactLink() {
  return <Link className="button" to="/contact">Work with us <Icon name="arrow" /></Link>
}

function Introduction() {
  return (
    <>
      <section className="about-hero" aria-labelledby="about-title">
        <div>
          <p className="eyebrow">About bdeltech</p>
          <h1 id="about-title">Delivery discipline from the enterprise world, <span>built for growing businesses.</span></h1>
          <p>bdeltech is a Bengaluru-based technology company. We build websites, commerce platforms and digital products, and we run them the way large programmes are run: clear scope, weekly demos and no surprises.</p>
          <ContactLink />
        </div>
        <img src={office} alt="People working in a bright modern office with floor-to-ceiling windows" fetchPriority="high" />
      </section>
      <ul className="about-proof" aria-label="Founder experience and company commitments">
        {commitments.map(({ icon: Symbol, title, description }) => (
          <li key={title}>
            <Symbol aria-hidden="true" />
            <strong>{title}</strong> {description}
          </li>
        ))}
      </ul>
    </>
  )
}

function Story() {
  return (
    <section className="about-story" aria-labelledby="story-title">
      <div>
        <h2 id="story-title">Our story</h2>
        <img src={team} alt="Colleagues discussing a project around a table" loading="lazy" />
      </div>
      <div>
        <p>bdeltech was founded by Sanjay and Aditya Arjula, who spent 15+ years delivering technology programmes for global enterprises across SaaS, ecommerce, product information management (PIM), CMS, healthcare technology, automotive and consumer electronics.</p>
        <p>Across those programmes, the same pattern kept repeating: capable teams, but projects that slipped because scope was vague, testing came late, and nobody owned the outcome. Small and mid-sized businesses rarely get access to the delivery discipline that large enterprises take for granted.</p>
        <p>We started bdeltech to change that. We bring enterprise-grade planning, quality and transparency to businesses that need a reliable technology partner without a big-vendor price tag or timeline.</p>
        <p>Whether it's a product catalogue for a consumer electronics brand, a dealer portal for an automotive supplier, or a store for a growing retailer, the standard is the same: clear scope, honest estimates and software that works on launch day.</p>
      </div>
    </section>
  )
}

function Principles() {
  return (
    <section aria-labelledby="values-title">
      <h2 id="values-title">What we believe</h2>
      <div className="about-values">
        {values.map(({ icon: Symbol, title, description }) => (
          <article key={title}>
            <Symbol aria-hidden="true" />
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <div className="about-purpose">
        <article>
          <CardIcon src={missionIcon} className="about-purpose-icon" />
          <h3>Mission</h3>
          <p>To make good technology delivery accessible to every ambitious business, not just the ones with enterprise budgets.</p>
        </article>
        <article>
          <CardIcon src={visionIcon} className="about-purpose-icon" />
          <h3>Vision</h3>
          <p>To be the delivery partner growing businesses trust with their most important digital projects.</p>
        </article>
      </div>
    </section>
  )
}

export default function AboutPage() {
  return (
    <div className="about-page container">
      <Introduction />
      <Story />
      <Principles />
      <DeliveryProcess
        layout="about"
        introduction="Four steps, every project. You always know what happens next and what it costs."
        steps={steps}
      />
      <section id="team" aria-labelledby="leadership-title">
        <h2 id="leadership-title">Meet our leadership</h2>
        <div className="about-leaders">
          {leaders.map(leader => <LeadershipCard key={leader.name} {...leader} />)}
        </div>
      </section>
      <section className="about-culture" aria-labelledby="culture-title">
        <img src={workspace} alt="A laptop and plants beside a comfortable chair in a home workspace" loading="lazy" />
        <div>
          <h2 id="culture-title">Our culture</h2>
          <p>We're a remote-first team based in Karnataka. We hire for curiosity and reliability, train through real projects, and review every line of code before it ships. If you like learning by building, see our Careers page.</p>
          <Link className="button" to="/careers">Explore Careers <Icon name="arrow" /></Link>
        </div>
      </section>
      <section className="about-cta" aria-labelledby="about-cta-title">
        <h2 id="about-cta-title">Let's build something that matters.</h2>
        <div>
          <ContactLink />
          <Link className="button button-outline" to="/careers">Join the team <Icon name="arrow" /></Link>
        </div>
      </section>
    </div>
  )
}
