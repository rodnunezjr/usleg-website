import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import about from '../src/content/about.json' with { type: 'json' }
import chapters from '../src/content/chapters.json' with { type: 'json' }
import conference from '../src/content/conference.json' with { type: 'json' }

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')

const pages = [
  {
    url: '/',
    files: ['index.html'],
    title: 'US LEG | US Leadership Executive Group',
    description:
      'US Leadership Executive Group (US LEG) is a peer-level forum for CEOs and Presidents. Members meet monthly over lunch across South Louisiana.',
  },
  {
    url: '/about-us',
    // GitHub Pages serves about-us.html at /about-us with HTTP 200.
    // The directory index covers /about-us/, which Pages redirects folders to.
    files: ['about-us.html', 'about-us/index.html'],
    title: 'About Us | US LEG',
    description: about.story,
  },
  {
    url: '/chapters',
    files: ['chapters.html', 'chapters/index.html'],
    title: 'Chapters | US LEG',
    description: chapters.subtitle,
  },
  {
    url: '/conference',
    files: ['conference.html', 'conference/index.html'],
    title: 'Conference | US LEG',
    description: conference.subtitle,
  },
]

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function applyDocument(template, { title, description, body }) {
  // React 19 emits image preloads into the render string; keep them out of #root
  // so the client markup matches during hydration.
  const markup = body.replace(/<link rel="preload" as="image"[^>]*>/g, '')
  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapeHtml(description)}" />`,
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${escapeHtml(title)}" />`,
    )
    .replace('<div id="root"></div>', `<div id="root">${markup}</div>`)
}

async function writePage(relativePath, html) {
  const target = path.join(dist, relativePath)
  await mkdir(path.dirname(target), { recursive: true })
  await writeFile(target, html)
}

const template = await readFile(path.join(dist, 'index.html'), 'utf8')
if (!template.includes('<div id="root"></div>')) {
  throw new Error('Built index.html is missing the empty root element.')
}

const vite = await createServer({
  root,
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
})

try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.tsx')

  for (const page of pages) {
    const body = render(page.url)
    if (!body || (!body.includes('US LEG') && !body.includes('US Leadership'))) {
      throw new Error(`Prerender for ${page.url} did not include page content.`)
    }
    const html = applyDocument(template, { ...page, body })
    for (const file of page.files) {
      await writePage(file, html)
    }
  }

  const notFoundBody = render('/page-not-found')
  await writePage(
    '404.html',
    applyDocument(template, {
      title: 'Page not found | US LEG',
      description:
        'US Leadership Executive Group (US LEG) is a peer-level forum for CEOs and Presidents. Members meet monthly over lunch across South Louisiana.',
      body: notFoundBody,
    }),
  )
} finally {
  await vite.close()
}
