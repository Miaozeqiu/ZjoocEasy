// https://vitepress.dev/guide/custom-theme
import { h } from "vue";
import { withBase, type Theme } from "vitepress";
import DefaultTheme from "vitepress/theme";
import "./tailwind.css";
import "./style.css";
import './custom.css'
import Vercount from './components/Vercount.vue'

export default {
  extends: DefaultTheme,
  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      // https://vitepress.dev/guide/extending-default-theme#layout-slots
      'nav-bar-content-after': () => h('a', {
        href: withBase('/home/web-plugin'),
        class: 'game-button nav-install',
      }, '立即安装'),
      'doc-footer-before': () => h(Vercount),
    });
  },
  enhanceApp({ app, router, siteData }) {
    // ...
    app.component('Vercount', Vercount)
  },
} satisfies Theme;
