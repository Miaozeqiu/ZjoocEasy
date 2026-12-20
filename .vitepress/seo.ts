import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import type { HeadConfig, UserConfig } from 'vitepress'
import { bank, features, greasyFork, installer, name, origin, questions, repository, scriptCat } from './assistant'

// The first published version in the changelog is the site's release record.
const log = readFileSync(new URL('../home/log.md', import.meta.url), 'utf8')
const release = log.match(/\[v(\d+\.\d+\.\d+)\]\(https:\/\/github\.com\/Miaozeqiu\/ZjoocEasyJS\/releases\/tag\/v\1\)/)
if (!release) throw new Error('Missing release link in home/log.md')
const version = release[1]
const releaseUrl = repository + '/releases/tag/v' + version

const pages: Record<string, { title: string, description: string }> = {
  '/': {
    title: '在浙学助手｜免费浏览器脚本、课件连播与在线题库',
    description: '在浙学助手是用于在浙学平台的免费桌面浏览器脚本，支持题边答案、自动答题、课件自动播放、粘贴解锁与验证码识别。查看安装指南或访问 ZError 在线题库。',
  },
  '/home/about': {
    title: '功能介绍与下载',
    description: '了解在浙学助手的使用场景、登录要求和快捷键，查看四项功能演示及 GitHub、脚本猫、Greasy Fork 的安装入口。',
  },
  '/home/web-plugin': {
    title: '安装指南｜用脚本猫安装在浙学助手',
    description: '以 Microsoft Edge 为例，图解如何安装脚本猫、允许用户脚本、安装在浙学助手并确认面板正常显示。',
  },
  '/home/frequently-asked-questions': {
    title: '常见问题与故障排查',
    description: '解决助手面板不显示、登录提示、答题入口缺失和视频卡顿等问题，了解课程进度检查和 OCS 题库配置方法。',
  },
  '/home/log': {
    title: '版本更新日志',
    description: `查看在浙学助手 v${version} 和历史版本的发布日期、新增功能、使用体验改进与问题修复。`,
  },
}

function schema(path: string, title: string, description: string) {
  const url = origin + path
  const site = { '@id': origin + '/#website' }
  const app = { '@id': origin + '/#assistant' }
  const isFAQ = path === '/home/frequently-asked-questions'
  const graph: object[] = [
    { '@type': 'WebSite', ...site, name, url: origin + '/', inLanguage: 'zh-CN' },
    {
      '@type': isFAQ ? 'FAQPage' : 'WebPage', '@id': url + '#page',
      url, name: title, description, isPartOf: site, about: app, inLanguage: 'zh-CN',
      mainEntity: isFAQ ? questions.map(q => ({
        '@type': 'Question', name: q.title, url: url + '#' + q.id,
        acceptedAnswer: { '@type': 'Answer', text: q.answer },
      })) : undefined,
      breadcrumb: path !== '/' ? {
        '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name, item: origin + '/' },
          { '@type': 'ListItem', position: 2, name: pages[path].title, item: url },
        ],
      } : undefined,
    },
  ]
  if (path === '/' || path === '/home/about') {
    graph.push({
      '@type': 'SoftwareApplication', ...app, name, url: origin + '/',
      description: pages['/'].description, applicationCategory: 'EducationalApplication',
      operatingSystem: 'Cross-platform', softwareRequirements: '支持用户脚本的桌面浏览器和脚本管理器',
      author: { '@type': 'Person', name: 'Miaoz' }, inLanguage: 'zh-CN',
      softwareVersion: version, releaseNotes: origin + '/home/log', isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'CNY' },
      image: origin + '/images/home/panda.png', featureList: features.map(f => f.title),
      downloadUrl: installer, installUrl: origin + '/home/web-plugin',
      sameAs: [repository, scriptCat, greasyFork],
    })
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
}

const noindex: HeadConfig = ['meta', { name: 'robots', content: 'noindex,follow' }]

export const seo: UserConfig = {
  title: name,
  titleTemplate: false,
  description: pages['/'].description,
  cleanUrls: true,
  lastUpdated: true,
  sitemap: {
    hostname: origin,
    transformItems: items => items.filter(item => Object.hasOwn(pages, '/' + item.url)),
  },
  // Frontmatter keeps the head in sync on client-side navigation too.
  transformPageData(page) {
    const path = '/' + page.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    const meta = pages[path]
    const fm = page.frontmatter
    if (!meta) {
      fm.head = [...(fm.head || []), noindex]
      return { description: page.description || `${page.title || path} · 在浙学助手存档资料。` }
    }
    const title = meta.title.includes(name) ? meta.title : meta.title + ' | ' + name
    const description = meta.description
    const url = origin + path
    const image = origin + '/images/home/share.png'
    const head: HeadConfig[] = [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { name: 'robots', content: 'index,follow,max-image-preview:large' }],
      ['meta', { property: 'og:type', content: 'website' }],
      ['meta', { property: 'og:site_name', content: name }],
      ['meta', { property: 'og:locale', content: 'zh_CN' }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:image', content: image }],
      ['meta', { property: 'og:image:width', content: '1200' }],
      ['meta', { property: 'og:image:height', content: '630' }],
      ['meta', { property: 'og:image:alt', content: '在浙学助手与读书的小熊猫' }],
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }],
      ['meta', { name: 'twitter:image', content: image }],
      ['meta', { name: 'twitter:image:alt', content: '在浙学助手与读书的小熊猫' }],
      ['script', { type: 'application/ld+json' }, schema(path, title, description)],
    ]
    fm.head = [...(fm.head || []), ...head]
    fm.version = version
    fm.releaseUrl = releaseUrl
    return { title, description }
  },
  transformHead: ({ page }) => page === '404.md' ? [noindex] : [],
  buildEnd({ outDir }) {
    const text = [
      '# ' + name, '', '> ' + pages['/'].description, '',
      '## 使用文档', '',
      ...Object.entries(pages).map(([path, p]) => `- [${p.title}](${origin}${path})`),
      '', '## 功能', '',
      ...features.map(f => `- ${f.title}。${f.description}`),
      '', '## 常见问题', '',
      ...questions.map(q => `- [${q.title}](${origin}/home/frequently-asked-questions#${q.id}) ${q.answer}`),
      '', '## 下载与相关服务', '',
      `- [GitHub 发布记录 v${version}](${releaseUrl})`, `- [脚本安装包](${installer})`,
      `- [脚本猫](${scriptCat})`, `- [Greasy Fork](${greasyFork})`, `- [ZError 在线题库](${bank})`, '',
    ]
    writeFileSync(join(outDir, 'llms.txt'), text.join('\n'))
  },
}
