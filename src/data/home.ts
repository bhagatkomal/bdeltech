import { Award, Code2, FileCheck, Headset, MonitorPlay, Rocket, Search, UserRoundCheck } from 'lucide-react'
import type { IconFeature } from '../components/ui/DeliveryProcess'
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
  { id: 'websites-Web-applications', title: 'Websites & Web Applications', description: 'Fast, secure, SEO-ready sites and custom applications on WordPress, Laravel and modern JavaScript, built to be easy for your team to manage.', image: softwareIcon },
  { id: 'commerce-cms-pim', title: 'E-commerce, CMS & PIM', description: 'Store builds, migrations and product-data platforms that keep catalogues accurate across channels, backed by years of enterprise implementation experience.', image: commerceIcon },
  { id: 'delivery-programme-leadership', title: 'Delivery & Programme Leadership', description: 'Agile delivery, PMO setup and rescue for projects that are late, over budget or unclear. We plan, report and keep scope honest.', image: deliveryIcon },
  { id: 'ai-automation', title: 'AI & Automation', description: 'AI strategy, generative AI solutions, intelligent assistants, and RPA.', image: aiIcon },
  { id: 'cloud-modernisation', title: 'Cloud & Modernisation', description: 'Cloud migration, application modernisation, and infrastructure optimisation.', image: cloudIcon },
  { id: 'digital-marketing', title: 'Digital Marketing', description: 'Digital strategy, campaigns, content, and performance marketing that drive growth.', image: marketingIcon },
]

export const reasons: IconFeature[] = [
  { icon: Award, title: '13+ years', description: 'Our leadership brings 13+ years of enterprise delivery experience to every engagement.' },
  { icon: MonitorPlay, title: 'Weekly demos', description: 'You see working software every sprint, not a status slide.' },
  { icon: FileCheck, title: 'Defined scope, defined price', description: 'Change control and a 30-day warranty on every fixed-scope project.' },
  { icon: UserRoundCheck, title: 'Senior accountability', description: 'A named delivery lead on every account.' },
]

export const homeSteps: IconFeature[] = [
  { icon: Search, title: 'Discover', description: 'A short paid discovery to define scope, risk and budget.' },
  { icon: Code2, title: 'Build', description: 'Two-week sprints, demos and test evidence.' },
  { icon: Rocket, title: 'Launch', description: 'Security checks, performance tests and a rollback plan.' },
  { icon: Headset, title: 'Support', description: 'Care plans for updates, backups and improvements.' },
]

export const industries: { title: string; image: string; description: string }[] = [
  { title: 'Retail & E-commerce', image: retailSmallIcon, description: 'Faster stores, cleaner catalogues, smoother checkout.'},
  { title: 'Healthcare & Life Sciences', image: healthcareSmallIcon, description: 'Compliant, well-documented digital experiences.'},
  { title: 'Manufacturing', image: manufacturingSmallIcon, description: 'Product-data and portal systems that cut manual effort.'},
  { title: 'Financial Services', image: financeIcon, description: 'Secure, auditable web platforms.'},
  { title: 'Technology Companies', image: technologyIcon, description: 'Extra engineering capacity and delivery rigour.'},
  { title: 'Consumer & Digital', image: consumerIcon, description: 'Content-rich, multilingual products built to scale.'},
]
