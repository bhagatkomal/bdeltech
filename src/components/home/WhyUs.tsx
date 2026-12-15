import { reasons } from '../../data/home'
import team from '../../assets/home-team.jpg'

export default function WhyUs() {
  return (
    <section className="home-why" aria-labelledby="why-title">
      <div className="home-why-intro">
        <div>
          <p className="eyebrow">Why bdeltech</p>
          <h2 id="why-title">Built on experience. Delivered with discipline.</h2>
          <p className="section-description">Enterprise-grade delivery for growing businesses.</p>
        </div>
        <img className="home-team-photo" src={team} alt="A team collaborating around a table in an open, modern office" loading="lazy" />
      </div>
      <div className="home-why-grid">
        {reasons.map(({ icon: Symbol, title, description }) => (
          <article key={title}>
            <Symbol aria-hidden="true" />
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
