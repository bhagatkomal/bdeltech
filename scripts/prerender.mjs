import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const tempDir = await mkdtemp('node_modules/.bdeltech-prerender-')
try {
  await build({
    publicDir: false,
    build: {
      ssr: 'src/entry-server.tsx',
      outDir: tempDir,
    },
  })

  const { publicPaths, renderPage, sitemap } = await import(pathToFileURL(join(tempDir, 'entry-server.js')).href)
  if (process.argv.includes('--update-sitemap')) {
    await writeFile('public/sitemap.xml', sitemap)
  } else {
    if (await readFile('public/sitemap.xml', 'utf8') !== sitemap) {
      throw new Error('Sitemap is out of date. Run npm run sitemap and rebuild.')
    }
    await prerender(publicPaths, renderPage)
  }
} finally {
  await rm(tempDir, { recursive: true, force: true })
}

async function prerender(publicPaths, renderPage) {
  const shell = await readFile('dist/index.html', 'utf8')
  if (!shell.includes('<!--page-seo-->') || !shell.includes('<div id="root"></div>')) {
    throw new Error('Prerendering requires a fresh Vite build with the SEO and root placeholders.')
  }
  for (const path of [...publicPaths, '/404']) {
    const { head, body } = renderPage(path)
    const html = shell.replace('<!--page-seo-->', () => head).replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
    const output = path === '/' ? 'dist/index.html' : `dist${path}.html`
    await writeFile(output, html)
  }

  console.log(`Prerendered ${publicPaths.length} pages and the 404 page.`)
}
