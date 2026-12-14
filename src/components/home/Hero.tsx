import heroNoteIcon from '../../assets/card-icons/heroNoteIcon.webp?no-inline'
import { Link } from 'react-router'
import building from '../../assets/home-building.jpg'
import CardIcon from '../ui/CardIcon'
import Icon from '../ui/Icon'

export default function Hero() {
  return (
    <section className="home-hero" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">Your technology partner</p>
          {/* <h1 id="hero-title">Technology. <br />Delivery. <br /><span>Digital <br />Transformation.</span></h1> */}
          <h1 id="hero-title">Enterprise-Grade <br />Delivery. <br /><span>for growing businesses.</span></h1>
          <p className="hero-description">We design, build and run websites, commerce platforms and digital products, led by people who have delivered for global brands, and managed with the discipline of a large programme.</p>
          <div className="hero-actions">
            <Link className="button" to="/contact">Talk to us <Icon name="arrow" /></Link>
            <Link className="button button-outline" to="/services">See what we build <Icon name="arrow" /></Link>
          </div>
          <ul className="hero-proof" aria-label="Our approach"><li><span aria-hidden="true">✓</span>Senior delivery teams</li><li><span aria-hidden="true">✓</span>Built to scale</li></ul>
        </div>
        <div className="hero-visual">
          <div className="hero-orbit" aria-hidden="true" /><div className="hero-small-orbit" aria-hidden="true" />
          <img className="hero-building" src={building} alt="Modern glass office building" fetchPriority="high" />
          <div className="hero-note"><CardIcon className="hero-note-icon" src={heroNoteIcon} aspectRatio="20 / 24" /><p>Build<br />Modernise<br />Scale</p></div>
        </div>
      </div>
    </section>
  )
}
