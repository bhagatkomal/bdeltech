import type { ComponentType } from 'react'
import HomePage from '../pages/HomePage'
import AboutPage from '../pages/AboutPage'
import ServicesPage from '../pages/ServicesPage'
import SolutionsPage from '../pages/SolutionsPage'
import IndustriesPage from '../pages/IndustriesPage'
import WorkPage from '../pages/WorkPage'
import InsightsPage from '../pages/InsightsPage'
import CareersPage from '../pages/CareersPage'
import ContactPage from '../pages/ContactPage'

type PublicPage = {
  path: string
  label: string
  title: string
  description: string
  Component: ComponentType
}

export const companyDescription = 'bdeltech is a Bengaluru-based technology company offering software development, digital commerce, websites, project delivery leadership and quality engineering services.'

export const publicPages: PublicPage[] = [
  {
    path: '/',
    label: 'Home',
    title: 'bdeltech | Software Development & Digital Technology Company',
    description: companyDescription,
    Component: HomePage,
  },
  {
    path: '/about',
    label: 'About Us',
    title: 'About Us | Enterprise Delivery Experience | bdeltech',
    description: 'Meet bdeltech, a Bengaluru-based technology company bringing enterprise-grade software delivery, transparent planning and digital solutions to growing businesses.',
    Component: AboutPage,
  },
  {
    path: '/services',
    label: 'Services',
    title: 'Software Development & Digital Services | bdeltech',
    description: "Explore bdeltech's software development, digital commerce, websites, delivery leadership and quality engineering services for growing businesses.",
    Component: ServicesPage,
  },
  {
    path: '/solutions',
    label: 'Solutions',
    title: 'Digital Transformation & Business Solutions | bdeltech',
    description: 'Explore bdeltech solutions for enterprise modernisation, e-commerce transformation, AI adoption and digital product development.',
    Component: SolutionsPage,
  },
  {
    path: '/industries',
    label: 'Industries',
    title: 'Industries We Serve | bdeltech',
    description: 'See how bdeltech supports retail, healthcare, manufacturing, financial services and technology businesses with engineering and digital delivery.',
    Component: IndustriesPage,
  },
  {
    path: '/work',
    label: 'Case Studies',
    title: 'Case Studies in Technology & Digital Delivery | bdeltech',
    description: 'Explore selected bdeltech projects in e-commerce, enterprise modernisation, AI-powered support, product development and cloud migration.',
    Component: WorkPage,
  },
  {
    path: '/insights',
    label: 'Insights',
    title: 'Technology, AI & Digital Transformation Insights | bdeltech',
    description: 'Read bdeltech perspectives on AI in business, software modernisation, digital customer experiences and workplace automation.',
    Component: InsightsPage,
  },
  {
    path: '/careers',
    label: 'Careers',
    title: 'Technology Careers & Open Roles | bdeltech',
    description: 'Explore open roles, team culture and professional growth at bdeltech. Find a role and start a conversation with the talent team.',
    Component: CareersPage,
  },
  {
    path: '/contact',
    label: 'Contact Us',
    title: 'Contact Us | bdeltech',
    description: 'Contact bdeltech in Bangalore to discuss your software development, AI and automation, cloud modernisation or digital transformation project.',
    Component: ContactPage,
  },
]
