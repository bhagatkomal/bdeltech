import qualityIcon from '../assets/card-icons/qualityIcon.webp?no-inline'
import { services } from './home'

export const serviceOfferings = [
  ...services,
  {
    id: 'quality-engineering',
    title: 'Quality Engineering',
    description: 'Functional testing, automation, API testing, and security assurance.',
    image: qualityIcon,
  },
]
