import { serviceOfferings } from '../data/services'
import { companyDescription, publicPages } from '../routes/publicPages'

export const siteUrl = 'https://www.bdeltech.com'
const brand = 'bdeltech'
const logoUrl = `${siteUrl}/logo-primary.svg`
const socialImage = `${siteUrl}/social-card.png`
const organizationId = `${siteUrl}/#organization`

type HeadTag = {
  tag: 'title' | 'meta' | 'link' | 'script'
  attributes?: Record<string, string>
  text?: string
}

export function getPageMetadata(pathname: string): HeadTag[] {
  const path = pathname.replace(/\/+$/, '') || '/'
  const page = publicPages.find(({ path: candidate }) => path === candidate)
  if (!page) {
    return [
      { tag: 'title', text: 'Page not found | bdeltech' },
      { tag: 'meta', attributes: { name: 'robots', content: 'noindex,follow' } },
    ]
  }

  const url = new URL(page.path, siteUrl).href
  const { title, description } = page
  const graph: object[] = [
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: brand,
      url: `${siteUrl}/`,
      logo: logoUrl,
      email: 'contact@bdeltech.com',
      sameAs: ['https://www.linkedin.com/company/bdel-tech/'],
      description: companyDescription,
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: brand,
      alternateName: 'bdeltech.com',
      publisher: { '@id': organizationId },
    },
  ]

  if (page.path !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: page.label, item: url },
      ],
    })
  }

  if (page.path === '/about') {
    graph.push({
      '@type': 'AboutPage',
      '@id': url,
      url,
      name: title,
      description,
      about: { '@id': organizationId },
      isPartOf: { '@id': `${siteUrl}/#website` },
    })
  }

  if (page.path === '/services') {
    for (const service of serviceOfferings) {
      const serviceUrl = `${url}#${service.id}`
      graph.push({
        '@type': 'Service',
        '@id': serviceUrl,
        url: serviceUrl,
        name: service.title,
        description: service.description,
        provider: { '@id': organizationId },
      })
    }
  }

  return [
    { tag: 'title', text: title },
    ...Object.entries({
      description,
      'application-name': brand,
      robots: 'index,follow',
      'twitter:card': 'summary_large_image',
      'twitter:title': title,
      'twitter:description': description,
      'twitter:image': socialImage,
      'twitter:image:alt': 'bdeltech logo',
    }).map(([name, content]): HeadTag => ({ tag: 'meta', attributes: { name, content } })),
    ...Object.entries({
      'og:type': 'website',
      'og:site_name': brand,
      'og:title': title,
      'og:description': description,
      'og:url': url,
      'og:image': socialImage,
      'og:image:type': 'image/png',
      'og:image:width': '1200',
      'og:image:height': '630',
      'og:image:alt': 'bdeltech logo',
    }).map(([property, content]): HeadTag => ({ tag: 'meta', attributes: { property, content } })),
    { tag: 'link', attributes: { rel: 'canonical', href: url } },
    {
      tag: 'script',
      attributes: { type: 'application/ld+json' },
      text: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c'),
    },
  ]
}
