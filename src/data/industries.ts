import retailIcon from '../assets/card-icons/retailIcon.webp?no-inline'
import healthcareIcon from '../assets/card-icons/healthcareIcon.webp?no-inline'
import manufacturingIcon from '../assets/card-icons/manufacturingIcon.webp?no-inline'
import financeIcon from '../assets/card-icons/financeIcon.webp?no-inline'
import technologyIcon from '../assets/card-icons/technologyIcon.webp?no-inline'
import consumerIcon from '../assets/card-icons/consumerIcon.webp?no-inline'

type IndustrySector = { title: string; description: string; image: string; imageSource?: 'home' }

export const industrySectors: IndustrySector[] = [
  { title: 'Retail & E-commerce', description: 'Digital commerce, PIM, marketplaces, integrations, and customer experiences.', image: retailIcon },
  { title: 'Healthcare & Life Sciences', description: 'Digital platforms supporting regulated environments and better outcomes.', image: healthcareIcon },
  { title: 'Manufacturing', description: 'Connected systems, automation, and digital transformation.', image: manufacturingIcon },
  { title: 'Financial Services', description: 'Secure platforms, automation, and exceptional customer experiences.', image: financeIcon, imageSource: 'home' },
  { title: 'Technology Companies', description: 'Engineering, product development, and accelerated innovation.', image: technologyIcon, imageSource: 'home' },
  { title: 'Consumer & Digital', description: 'Digital products, platforms, engagement, and sustainable growth.', image: consumerIcon, imageSource: 'home' },
]
