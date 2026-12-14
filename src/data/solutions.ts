import transformationIcon from '../assets/card-icons/transformationIcon.webp?no-inline'
import ecommerceIcon from '../assets/card-icons/ecommerceIcon.webp?no-inline'
import modernisationIcon from '../assets/card-icons/modernisationIcon.webp?no-inline'
import aiIcon from '../assets/card-icons/aiIcon.webp?no-inline'
import softwareIcon from '../assets/card-icons/softwareIcon.webp?no-inline'

type Solution = { title: string; description: string; image: string }

export const solutions: Solution[] = [
  { title: 'Digital Transformation', description: 'Modernise legacy applications, processes, and customer experiences.', image: transformationIcon },
  { title: 'E-commerce Transformation', description: 'Build connected digital commerce experiences across channels.', image: ecommerceIcon },
  { title: 'Enterprise Modernisation', description: 'Move from legacy platforms to scalable modern architectures.', image: modernisationIcon },
  { title: 'AI-Powered Business', description: 'Identify and implement AI opportunities across operations and journeys.', image: aiIcon },
  { title: 'Product & Platform Development', description: 'Turn ideas into scalable, market-ready digital products.', image: softwareIcon },
]
