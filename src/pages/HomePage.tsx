import DeliveryProcess from '../components/ui/DeliveryProcess'
import { homeSteps } from '../data/home'
import Hero from '../components/home/Hero'
import Services from '../components/home/Services'
import WhyUs from '../components/home/WhyUs'
import Industries from '../components/home/Industries'
import ContactBanner from '../components/home/ContactBanner'
import '../styles/home.css'

export default function HomePage() {
  return (
    <div className="home-page">
      <Hero />
      <Services />
      <WhyUs />
      <DeliveryProcess
        layout="home"
        eyebrow="Our delivery process"
        introduction="Four clear steps. No surprises."
        steps={homeSteps}
      />
      <Industries />
      <ContactBanner />
    </div>
  )
}
