import team from '../assets/home-team.jpg'
import office from '../assets/about-original-0.jpg'
import meeting from '../assets/work-meeting.jpg'
import workspace from '../assets/about-original-2.jpg'
import desk from '../assets/solutions-original-0.jpg'

export const workProjects = [
  { category: 'Retail', title: 'E-commerce Platform', description: 'A scalable commerce platform with integrated fulfilment and customer experiences.', image: team, imageAlt: 'Colleagues collaborating around a table in a modern office' },
  { category: 'Modernisation', title: 'Enterprise Application', description: 'Reimagined legacy systems with a cloud-native architecture.', image: office, imageAlt: 'People working in an office with floor-to-ceiling windows' },
  { category: 'Automation', title: 'AI-Powered Assistant', description: 'An intelligent tool that improves support and team productivity.', image: meeting, imageAlt: 'Colleagues gathered around a conference table' },
  { category: 'Strategy', title: 'Digital Transformation', description: 'Connected systems and automation to improve operational efficiency.', image: meeting, imageAlt: 'Colleagues gathered around a conference table' },
  { category: 'Product', title: 'Product Platform', description: 'A scalable platform built for a rapidly growing business.', image: workspace, imageAlt: 'Laptop on a wooden desk beside plants and a lounge chair' },
  { category: 'Cloud', title: 'Cloud Migration', description: 'A resilient cloud foundation with improved performance and control.', image: desk, imageAlt: 'Desk with a laptop, headphones and plants' },
] as const
