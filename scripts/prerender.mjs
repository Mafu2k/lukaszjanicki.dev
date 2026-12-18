// Wstawia wyrenderowany HTML strony do dist/index.html, żeby wyszukiwarki,
// podglądy linków i przeglądarki bez JS dostawały pełną treść od razu.
import { readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
const appHtml = await render()

let html = await readFile(path.join(dist, 'index.html'), 'utf8')
if (!html.includes('<div id="app"></div>')) throw new Error('Brak <div id="app"></div> w dist/index.html')
html = html.replace('<div id="app"></div>', `<div id="app">${appHtml}</div>`)

// Preload kroju głównego: łacina i łacina rozszerzona (polskie znaki są w tej drugiej).
const assets = await readdir(path.join(dist, 'assets'))
const preload = assets
  .filter(f => /^bricolage-grotesque-latin(-ext)?-wdth-normal.*\.woff2$/.test(f))
  .map(f => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`)
  .join('\n    ')
if (preload) html = html.replace('</title>', `</title>\n    ${preload}`)

await writeFile(path.join(dist, 'index.html'), html)
await rm(ssrDir, { recursive: true, force: true })
console.log(`prerender: ${appHtml.length} znaków HTML, preload fontów: ${preload ? 'tak' : 'nie'}`)
