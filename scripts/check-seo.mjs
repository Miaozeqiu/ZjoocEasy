import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const dist = process.argv[2] || '.vitepress/dist'
const read = file => readFileSync(join(dist, file), 'utf8')
const origin = 'https://pages.zaizhexue.top'
const paths = ['/', '/home/about', '/home/web-plugin', '/home/frequently-asked-questions', '/home/log']
const sitemap = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
assert.deepEqual(sitemap.sort(), paths.map(path => origin + path).sort())
assert.ok(read('robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'))
const llms = read('llms.txt')
const { redirects } = JSON.parse(readFileSync('edgeone.json', 'utf8'))
const titles = new Set()
const descriptions = new Set()
const files = readdirSync(dist, { recursive: true }).filter(file => file.endsWith('.html'))
for (const file of files) {
  const html = read(file)
  const head = html.split('</head>')[0]
  const body = html.split('<body>')[1].split('<script')[0]
  const path = file === 'index.html' ? '/' : '/' + file.slice(0, -5).replaceAll('\\', '/')
  const one = regex => {
    const matches = [...head.matchAll(regex)]
    assert.equal(matches.length, 1, file + ' ' + regex)
    return matches[0][1]
  }
  const robots = one(/name="robots" content="([^"]+)"/g)
  if (!paths.includes(path)) {
    assert.match(robots, /^noindex\b/, file)
    continue
  }
  assert.match(robots, /^index\b/, file)
  const url = origin + path
  assert.ok(redirects.some(r => r.source === '/' + file.replaceAll('\\', '/') && r.destination === path && r.statusCode === 301))
  assert.ok(llms.includes('(' + url + ')'))
  assert.equal(one(/rel="canonical" href="([^"]+)"/g), url)
  assert.equal(one(/property="og:url" content="([^"]+)"/g), url)
  const title = one(/<title>([^<]+)<\/title>/g)
  const description = one(/name="description" content="([^"]+)"/g)
  titles.add(title)
  descriptions.add(description)
  for (const [key, value] of Object.entries({ title, description, image: origin + '/images/home/share.png' })) {
    assert.equal(one(new RegExp('property="og:' + key + '" content="([^"]+)"', 'g')), value)
    assert.equal(one(new RegExp('name="twitter:' + key + '" content="([^"]+)"', 'g')), value)
  }
  assert.equal(body.match(/<h1[ >]/g)?.length, 1, file)
  const graph = JSON.parse(one(/<script type="application\/ld\+json">(.+?)<\/script>/g))['@graph']
  const page = graph.find(item => item.url === url && item['@type'].endsWith('Page'))
  assert.equal(page.name, title)
  if (path !== '/') assert.equal(page.breadcrumb.itemListElement.at(-1).item, url)
  if (path === '/' || path === '/home/about') {
    const app = graph.find(item => item['@type'] === 'SoftwareApplication')
    assert.ok(llms.includes('/releases/tag/v' + app.softwareVersion + ')'))
    for (const feature of app.featureList) assert.ok(body.includes(feature))
  }
  if (path === '/home/frequently-asked-questions') {
    assert.equal(page['@type'], 'FAQPage')
    assert.equal(page.mainEntity.length, body.match(/<details\b/g).length)
    for (const q of page.mainEntity) {
      assert.ok(body.includes('id="' + new URL(q.url).hash.slice(1) + '"'))
      assert.ok(body.includes(q.name) && body.includes(q.acceptedAnswer.text))
      assert.ok(llms.includes(q.url))
    }
  }
}
assert.equal(titles.size, paths.length)
assert.equal(descriptions.size, paths.length)
const png = readFileSync(join(dist, 'images/home/share.png'))
assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630])
console.log('SEO checks passed for %d canonical and %d non-indexable pages.', paths.length, files.length - paths.length)
