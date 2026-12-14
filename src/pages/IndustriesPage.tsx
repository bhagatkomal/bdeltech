import building from '../assets/home-building.jpg'
import ContactCallout from '../components/ui/ContactCallout'
import CardIcon from '../components/ui/CardIcon'
import { industrySectors } from '../data/industries'
import '../styles/industries.css'

export default function IndustriesPage() {
  return (
    <div className="industries-page">
      <div className="container">
        <section className="industries-introduction" aria-labelledby="industries-page-title">
          <div className="industries-introduction-copy">
            <p className="eyebrow">Industries</p>
            <h1 id="industries-page-title"><span>Built for diverse </span><span>industries. Focused on </span><span>real business impact.</span></h1>
            <p className="industries-summary">We understand the unique needs of each industry and deliver solutions that create measurable value.</p>
          </div>
          <img className="industries-hero-photo" src={building} alt="A modern glass office building reflecting the sky" fetchPriority="high" />
        </section>

        <section className="industry-sectors" aria-label="Industries we serve">
          {industrySectors.map(({ title, description, image, imageSource }) => (
            <article className="industry-sector-card" key={title}>
              {imageSource === 'home' ? (
                <span className="industry-sector-icon industry-sector-icon--additional">
                  <CardIcon className="industry-sector-glyph" src={image} />
                </span>
              ) : (
                <CardIcon className="industry-sector-icon" src={image} />
              )}
              <h2>{title}</h2><p>{description}</p>
            </article>
          ))}
        </section>
      </div>
      <ContactCallout
        titleId="industries-contact-title"
        eyebrow="Your industry. Our expertise."
        title="Let’s build solutions that work for you."
        buttonLabel="Consult us"
        showRing={false}
      />
    </div>
  )
}
