import { defineConfig } from 'vitepress'
import { bank, name, repository } from './assistant'
import { seo } from './seo'

export default defineConfig({
  ...seo,
  lang: 'zh-CN',
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/images/home/panda.png' }],
    ['meta', { name: 'author', content: 'M0zey' }],
    ['meta', { name: 'theme-color', content: '#fff', media: '(prefers-color-scheme: light)' }],
    ['meta', { name: 'theme-color', content: '#302d2b', media: '(prefers-color-scheme: dark)' }],
    ['script', { defer: '', async: '', src: 'https://cn.vercount.one/js' }],
  ],
  themeConfig: {
    siteTitle: name,
    darkModeSwitchLabel: '外观',
    darkModeSwitchTitle: '切换到深色模式',
    lightModeSwitchTitle: '切换到浅色模式',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '返回顶部',
    outline: { label: '本页目录' },
    lastUpdated: { text: '最近更新' },
    docFooter: { prev: '上一页', next: '下一页' },
    logo:"/images/home/panda.png",
    nav: [
      { text: '首页', link: '/' },
      { text: '使用文档', link: '/home/about', activeMatch: '^/home/(?!log(?:[./]|$))' },
      { text: '更新日志', link: '/home/log' }
    ],
    footer: {
      message: "",
      copyright: "Copyright © 2024 M0zey 在浙学助手\n<a href='https://beian.miit.gov.cn/' target='_blank'>津ICP备2024025272号-2</a>",
    },
    sidebar: [
      {
        text: '关于',
        items: [
          { text: '简介', link: '/home/about' },
          { text: '日志', link: '/home/log' },
        ],
      },
      {
        text: '使用',
        items: [
          { text: '插件安装', link: '/home/web-plugin' },
          { text: 'ZError 在线题库', link: bank },
          { text: '学习通网课助手教程', link: 'https://docs.zerror.cc/online/API' },
          { text: '常见问题', link: '/home/frequently-asked-questions'},
        ]
      },

    ],

    socialLinks: [
      { icon: 'github', ariaLabel: 'GitHub', link: repository }
    ]
  },
})
