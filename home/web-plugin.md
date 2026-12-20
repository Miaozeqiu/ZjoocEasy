<script setup>
import { installer, greasyFork, scriptCat } from '../.vitepress/assistant'
</script>

# 安装在浙学助手

在电脑上先安装脚本管理器，再安装在浙学助手。下面以 Microsoft Edge 和脚本猫为例。已安装并启用脚本管理器的用户可以直接[安装助手](#install)。

## 1. 安装脚本猫

在 Edge 的「扩展」菜单中打开扩展商店，搜索「脚本猫」，点击「获取」并确认添加扩展。

<div class="pic">
  <img src="/images/安装浏览器扩展.png" alt="从 Edge 扩展菜单进入扩展商店" width="1449" height="590" />
</div>

<div class="pic">
  <img src="/images/安装脚本猫.png" alt="扩展商店中的脚本猫和获取按钮" width="1413" height="225" loading="lazy" />
</div>

## 2. 允许运行用户脚本

打开「管理扩展」，按脚本猫提示开启「开发人员模式」。进入脚本猫的「详细信息」，如果有「允许用户脚本」选项，请将它打开。

<div class="pic">
  <img src="/images/打开开发人员模式.png" alt="在管理扩展页面找到开发人员模式" width="1782" height="849" loading="lazy" />
</div>

<div class="pic">
  <img src="/images/打开开发者模式2.png" alt="打开脚本猫的详细信息" width="1846" height="587" loading="lazy" />
</div>

<div class="pic">
  <img src="/images/允许用户脚本.png" alt="在脚本猫详情中开启允许用户脚本" width="1214" height="893" loading="lazy" />
</div>

## 3. 安装助手 {#install}

点击<a :href="installer">从 GitHub 安装最新版在浙学助手</a>，在脚本猫弹出的页面中确认安装。

也可以从<a :href="scriptCat">脚本猫</a>或 <a :href="greasyFork">Greasy Fork</a> 安装。任选一个来源即可，避免重复运行。

## 4. 确认面板显示

打开或刷新在浙学课程页面，看到带有小熊猫图标的助手面板就表示安装成功。如果没有看到面板，点击网页空白处，按 **Shift+F9** 展开面板并重置位置。

课件自动播放无需登录助手。使用题边答案或自动答题时，打开助手设置，按提示向「未耕之地」公众号发送面板显示的验证码，完成助手登录。

[查看功能演示](./about.md) · [排查面板不显示的问题](./frequently-asked-questions.md#panel)
