import {
  BrainCircuit, ChartNoAxesCombined, ClipboardList, Cloud, CodeXml, Coffee,
  FileCode2, LayoutTemplate, PanelsTopLeft, ShieldCheck, ShoppingCart, Terminal,
  type LucideIcon,
} from 'lucide-react'

interface Capability {
  title: string
  description: string
  icon: LucideIcon
}

export interface Service extends Capability {
  id: string
  bestFor?: string
  capabilities?: Capability[]
}

export const coreServices: Service[] = [
  {
    id: 'software-development',
    title: 'Software Development',
    icon: CodeXml,
    description: 'Custom web applications, APIs, enterprise systems and mobile-ready products, built on the stack that fits your problem:',
    capabilities: [
      { title: 'Python', icon: Terminal, description: 'Django, FastAPI, automation scripts, data processing and integrations.' },
      { title: 'Java', icon: Coffee, description: 'Spring Boot services, enterprise back ends and API platforms.' },
      { title: 'PHP / WordPress / Laravel', icon: PanelsTopLeft, description: 'Business websites, portals and custom applications.' },
      { title: 'JavaScript / TypeScript', icon: FileCode2, description: 'React and Node.js front ends and APIs.' },
    ],
  },
  {
    id: 'commerce-cms-pim',
    title: 'Digital Commerce',
    icon: ShoppingCart,
    description: 'E-commerce builds, store migrations, PIM platforms and marketplaces that keep product data accurate across every channel. Backed by years of enterprise e-commerce and PIM delivery.',
    bestFor: 'Retailers, brands and manufacturers with growing catalogues.',
  },
  {
    id: 'websites-Web-applications',
    title: 'Websites & CMS',
    icon: LayoutTemplate,
    description: 'Fast, secure, SEO-ready websites on WordPress and modern CMS platforms, easy for your team to manage, with care plans after launch.',
    bestFor: 'SMEs, clinics, schools, professionals and agencies.',
  },
  {
    id: 'delivery-programme-leadership',
    title: 'Project & Delivery Leadership',
    icon: ClipboardList,
    description: 'Agile delivery, PMO setup, programme management and rescue for projects that are late, over budget or unclear. We plan, report and keep scope honest.',
    bestFor: 'Teams that have the developers but need delivery control.',
  },
  {
    id: 'quality-engineering',
    title: 'Quality Engineering',
    icon: ShieldCheck,
    description: 'Functional testing, test automation, API testing and security checks, as an add-on to your project or as a stand-alone service for your own team.',
    bestFor: 'Product teams without dedicated QA.',
  },
]

export const additionalServices: Service[] = [
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    icon: BrainCircuit,
    description: 'Practical automation, document workflows and assistants for specific business tasks.',
  },
  {
    id: 'cloud-modernisation',
    title: 'Cloud & Modernisation',
    icon: Cloud,
    description: 'Hosting setup, migrations and performance optimisation.',
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    icon: ChartNoAxesCombined,
    description: 'SEO, content and performance campaigns to drive traffic to what we build.',
  },
]

export const serviceOfferings = [...coreServices, ...additionalServices]
