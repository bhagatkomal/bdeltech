import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'
import { publicPages } from './routes/publicPages'
import { getPageMetadata, siteUrl } from './seo/metadata'

export const publicPaths = publicPages.map(({ path }) => path)
export const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...publicPaths.map(path => `  <url><loc>${new URL(path, siteUrl).href}</loc></url>`),
  '</urlset>',
  '',
].join('\n')

export function renderPage(path: string) {
  const head = renderToStaticMarkup(getPageMetadata(path).map(({ tag: Tag, attributes, text }, index) => (
    <Tag key={index} data-seo="" {...attributes}>
      {text}
    </Tag>
  )))
  const body = renderToString(<StaticRouter location={path}><App /></StaticRouter>)
  return { head, body }
}
