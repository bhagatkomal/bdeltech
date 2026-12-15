import {
  BriefcaseBusiness, CalendarCheck, CodeXml, Globe, HeartHandshake, Layers,
  MessagesSquare, RefreshCw, Rocket, Search, ShieldCheck, UserCheck, Wrench,
  type LucideIcon,
} from 'lucide-react'

type Feature = { icon: LucideIcon; title: string; description: string }

export const commitments: Feature[] = [
  { icon: BriefcaseBusiness, title: '15+ years', description: 'of enterprise delivery experience across the founders’ careers' },
  { icon: Globe, title: 'Global brands', description: 'served across the founders’ careers' },
  { icon: Layers, title: '2 products', description: 'in development: Pujyam and GetMyDress' },
  { icon: CalendarCheck, title: 'Weekly demos', description: 'on every project' },
  { icon: ShieldCheck, title: '30-day warranty', description: 'on fixed-scope work' },
]

export const values: Feature[] = [
  { icon: HeartHandshake, title: 'Customer first', description: 'We start every project with a paid discovery, so we understand your problem before we quote a price.' },
  { icon: UserCheck, title: 'Ownership', description: 'Every account has a named delivery lead who is accountable for the result.' },
  { icon: MessagesSquare, title: 'Transparency', description: 'Weekly demos, written acceptance criteria and a plain-language status report. You always know where the project stands.' },
  { icon: RefreshCw, title: 'Continuous improvement', description: 'Every release ends with a retrospective, and we share what we learned with you.' },
]

export const steps: Feature[] = [
  { icon: Search, title: 'Discover', description: 'We agree scope, timeline and a fixed estimate before building.' },
  { icon: CodeXml, title: 'Build', description: 'Two-week sprints, each ending with a live demo.' },
  { icon: Rocket, title: 'Launch', description: 'Tested, secured and ready to roll back if needed.' },
  { icon: Wrench, title: 'Support', description: 'Updates, backups and improvements, with a 30-day warranty on fixed-scope work.' },
]

export type Leader = { name: string; role: string; bio?: string; photo?: string }

export const leaders: Leader[] = [
  {
    name: 'Aditya Arjula',
    role: 'CEO & Co-Founder',
    bio: 'Senior project and programme manager with 13+ years in enterprise delivery across SaaS, e-commerce, PIM, CMS and digital transformation.',
  },
  { name: 'Sanjay Singh', 
    role: 'Advisor',
    bio: 'Provides strategic guidance and business direction, focusing on technology delivery, operational excellence and sustainable growth. Supports leadership in aligning technology with business objectives.' },
  {
    name: 'Komal B',
    role: 'Technical Architect',
    bio: 'Technology professional with 10+ years of experience in frontend engineering, UI/UX, e-commerce and technical leadership. Focused on building scalable, user-centric digital products.',
  },
  { name: 'Ujwala A', 
    role: 'Manager Digital Marketing',
    bio: 'Develops digital marketing strategies to strengthen brand visibility, audience engagement and business growth through content strategy, digital campaigns and customer-centric initiatives.' },
]
