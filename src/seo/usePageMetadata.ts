import { useEffect } from 'react'
import { getPageMetadata } from './metadata'

export default function usePageMetadata(pathname: string) {
  useEffect(() => {
    const tags = getPageMetadata(pathname).map(({ tag, attributes, text }) => {
      const element = document.createElement(tag)
      element.setAttribute('data-seo', '')
      for (const [name, value] of Object.entries(attributes ?? {})) {
        element.setAttribute(name, value)
      }
      if (text !== undefined) element.textContent = text
      return element
    })

    document.head.querySelectorAll('[data-seo]').forEach(element => element.remove())
    document.head.append(...tags)
  }, [pathname])
}
