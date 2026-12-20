<script setup>
import { features, greasyFork, scriptCat, repository, questions } from '../.vitepress/assistant'
import FeatureGallery from '../.vitepress/theme/components/FeatureGallery.vue'
</script>

<div align="center">

<img class="about-panda" alt="" src="/images/home/panda.png" width="92" height="92" />

<div style="display: flex; justify-content: center; align-items: center; gap: 10px;">
    <h1>在浙学助手</h1>
    <a :href="repository" aria-label="在 GitHub 查看在浙学助手" style="min-width:76px">
        <img src="https://img.shields.io/github/stars/Miaozeqiu/ZjoocEasyJS?style=social" alt="GitHub Stars"/>
    </a>
</div>

在浙学助手是用于在浙学平台的免费桌面浏览器脚本。

[安装指南](./web-plugin.md) · <a :href="$frontmatter.releaseUrl">GitHub v{{ $frontmatter.version }}</a> · <a :href="scriptCat">脚本猫</a> · <a :href="greasyFork">Greasy Fork</a>

<a :href="greasyFork"><img src="/images/greasy_fork.png" alt="Greasy Fork" width="40" height="40" /></a>

<div style="display: flex; justify-content: flex-start; justify-content: center; margin-top: 0px" >

<img alt="Greasy Fork 今日安装" src="https://img.shields.io/badge/dynamic/json?color=orange&label=%E4%BB%8A%E6%97%A5%E5%AE%89%E8%A3%85&query=$.daily_installs&url=https://greasyfork.org/scripts/520141.json" style="margin:2px" height="20"/>
<img alt="Greasy Fork 总共安装" src="https://img.shields.io/badge/dynamic/json?color=red&label=%E6%80%BB%E5%85%B1%E5%AE%89%E8%A3%85&query=$.total_installs&url=https://greasyfork.org/scripts/520141.json" style="margin:2px" height="20"/>

</div>
<a :href="scriptCat"><img src="https://scriptcat.org/assets/logo.png" alt="脚本猫" width="45" height="45" style="margin-top:15px"/></a>
<div style="display: flex; justify-content: flex-start; justify-content: center; margin-top: 8px" >
<img alt="脚本猫今日安装" src="https://img.shields.io/badge/dynamic/json?color=orange&label=%E4%BB%8A%E6%97%A5%E5%AE%89%E8%A3%85&query=$.data.today_install&url=https%3A%2F%2Fscriptcat.org%2Fapi%2Fv2%2Fscripts%2F2522" style="margin:2px" height="20"/>

<img alt="脚本猫总共安装" src="https://img.shields.io/badge/dynamic/json?color=red&label=%E6%80%BB%E5%85%B1%E5%AE%89%E8%A3%85&query=$.data.total_install&url=https%3A%2F%2Fscriptcat.org%2Fapi%2Fv2%2Fscripts%2F2522" style="margin:2px" height="20"/>

</div>
</div>

## 功能演示

<FeatureGallery />

<ul>
  <li v-for="feature in features" :key="feature.key">
    <strong>{{ feature.title }}</strong>　{{ feature.description }}
  </li>
</ul>

## 使用前须知

使用课件自动播放无需登录助手。要查看参考答案或使用自动答题，请先在助手设置中登录。按 **F9** 显示或隐藏面板，按 **Shift+F9** 展开面板并重置位置。

在浙学助手只适用于在浙学平台。其他平台可使用 [OCS 网课助手](https://docs.ocsjs.com/)，并按[题库配置说明](./frequently-asked-questions.md#ocs)设置题库。

## 常见问题

<ul>
  <li v-for="q in questions.filter(q => ['panel', 'playback', 'watch-progress'].includes(q.id))" :key="q.id">
    <a :href="'/home/frequently-asked-questions#' + q.id">{{ q.title }}</a>
  </li>
</ul>

[查看全部常见问题](./frequently-asked-questions.md)

## 交流分享

加入我们的社群：[QQ群(893430736)](https://qm.qq.com/q/478bMeB3zi)、[QQ频道(pd31204123)](https://pd.qq.com/s/51jqhjhn9)
