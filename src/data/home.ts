import softwareIcon from '../assets/card-icons/softwareIcon.webp?no-inline'
import aiIcon from '../assets/card-icons/aiIcon.webp?no-inline'
import cloudIcon from '../assets/card-icons/cloudIcon.webp?no-inline'
import commerceIcon from '../assets/card-icons/commerceIcon.webp?no-inline'
import deliveryIcon from '../assets/card-icons/deliveryIcon.webp?no-inline'
import marketingIcon from '../assets/card-icons/marketingIcon.webp?no-inline'
import retailSmallIcon from '../assets/card-icons/retailSmallIcon.webp?no-inline'
import healthcareSmallIcon from '../assets/card-icons/healthcareSmallIcon.webp?no-inline'
import manufacturingSmallIcon from '../assets/card-icons/manufacturingSmallIcon.webp?no-inline'
import financeIcon from '../assets/card-icons/financeIcon.webp?no-inline'
import technologyIcon from '../assets/card-icons/technologyIcon.webp?no-inline'
import consumerIcon from '../assets/card-icons/consumerIcon.webp?no-inline'

type HomeService = { id: string; title: string; description: string; image: string }
export const services: HomeService[] = [
  { id: 'software-development', title: 'Software Development', description: 'Web applications, mobile products, enterprise systems, and API development.', image: softwareIcon },
  { id: 'ai-automation', title: 'AI & Automation', description: 'AI strategy, generative AI solutions, intelligent assistants, and RPA.', image: aiIcon },
  { id: 'cloud-modernisation', title: 'Cloud & Modernisation', description: 'Cloud migration, application modernisation, and infrastructure optimisation.', image: cloudIcon },
  { id: 'digital-commerce', title: 'Digital Commerce', description: 'E-commerce development, PIM platforms, and scalable marketplaces.', image: commerceIcon },
  { id: 'project-delivery', title: 'Project & Delivery', description: 'Product leadership, agile delivery, PMO services, and transformation.', image: deliveryIcon },
  { id: 'digital-marketing', title: 'Digital Marketing', description: 'Digital strategy, campaigns, content, and performance marketing that drive growth.', image: marketingIcon },
]

export const statistics = [
  { value: '15+', label: 'Years of delivery' },
  { value: '120+', label: 'Products launched' },
  { value: '96%', label: 'Client retention' },
] as const

export const industries: { title: string; image: string }[] = [
  { title: 'Retail & E-commerce', image: retailSmallIcon },
  { title: 'Healthcare & Life Sciences', image: healthcareSmallIcon },
  { title: 'Manufacturing', image: manufacturingSmallIcon },
  { title: 'Financial Services', image: financeIcon },
  { title: 'Technology Companies', image: technologyIcon },
  { title: 'Consumer & Digital', image: consumerIcon },
]
