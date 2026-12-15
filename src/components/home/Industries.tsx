import { industries } from '../../data/home'
import CardIcon from '../ui/CardIcon'

export default function Industries() {
  return (
    <section id="industries" className="home-section home-industries" aria-labelledby="industries-title">
      <div className="container">
        <p className="eyebrow">Industries we serve</p>
        <h2 id="industries-title">Different industries. One delivery standard.</h2>
        <div className="home-industries-grid">
          {industries.map(({ title, image, description }) => <article className="home-industry-card" key={title}><CardIcon className="home-industry-icon" src={image} /><h3>{title}</h3><p>{description}</p></article>)}
        </div>
      </div>
    </section>
  )
}
