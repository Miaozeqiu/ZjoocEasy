<script setup lang="ts">
import { withBase } from 'vitepress'
import { bank } from '../../assistant'
import FeatureGallery from './FeatureGallery.vue'
</script>

<template>
  <main class="assistant-home">
    <header class="intro">
      <div class="copy">
        <h1>在浙学<span>助手</span></h1>
        <p>免费浏览器脚本，支持题库搜索与课件连播</p>
        <div class="actions">
          <a class="game-button" :href="withBase('/home/web-plugin')">安装指南</a>
          <a class="game-button cream" :href="bank" target="_blank" rel="noopener noreferrer" aria-label="题库（支持 OCS）">
            在线题库
            <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
              <path d="M4 16 16 4M5 4H16V15" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
      <div class="mascot">
        <img :src="withBase('/images/home/reading.webp')" alt="" width="1254" height="1254" fetchpriority="high">
      </div>
    </header>
    <section class="showcase" aria-labelledby="features-heading">
      <h2 id="features-heading">功能展示</h2>
      <FeatureGallery />
    </section>
  </main>
</template>

<style scoped>
.assistant-home {
  background: url('/images/home/study.svg') center top repeat, var(--vp-c-bg);
  text-align: center;
}
.intro {
  background: linear-gradient(160deg, #fff4d1, #ffe293);
  height: clamp(340px, 33.333vw, 680px);
  display: flex;
  justify-content: center;
  align-items: center;
  gap: min(9vw, 176px);
  border-bottom: 6px solid #fffaf0;
  box-shadow: 0 3px 8px #65401124;
}
.mascot {
  position: relative;
  height: 89%;
  aspect-ratio: 1;
}
.mascot::before {
  content: '';
  position: absolute;
  inset: 91% 7% -2%;
  background: radial-gradient(ellipse, #ac5a163b, transparent 70%);
}
.mascot img {
  position: relative;
  width: auto;
  height: 100%;
}
.copy {
  padding-bottom: 1%;
  color: #643919;
}
h1, h2 {
  font: 900 clamp(56px, 7.15vw, 154px)/1.25 var(--display);
  letter-spacing: .015em;
}
h1 {
  color: #673518;
  paint-order: stroke fill;
  -webkit-text-stroke: .095em #fffdf1;
  filter: drop-shadow(0 .05em #e5ad57) drop-shadow(0 .045em .05em #ad570f47);
}
h1 span { color: #f87919; }
p {
  font-size: clamp(15px, 1.45vw, 28px);
  line-height: 1.6;
  font-weight: 700;
  margin: min(1.1vw, 22px) auto min(2.1vw, 42px);
}
.actions {
  display: flex;
  justify-content: center;
  gap: clamp(14px, 1.45vw, 32px);
}
.actions a {
  width: clamp(144px, 14vw, 272px);
  font-size: clamp(20px, 1.8vw, 36px);
  height: 2.65em;
}
.showcase { padding: clamp(32px, 3vw, 62px) 4% 5.5%; }
h2 {
  font-size: clamp(34px, 3.4vw, 64px);
  margin-bottom: clamp(34px, 3vw, 56px);
  text-shadow: 0 .075em var(--vp-c-bg-elv);
}
@media (max-width: 900px) {
  .intro { height: 310px; gap: 6vw; }
  h1 { font-size: 6.9vw; }
  p { font-size: 1.95vw; margin: 12px 0 20px; }
  .actions a { font-size: 18px; width: 128px; }
}
@media (max-width: 700px) {
  .intro {
    height: auto;
    flex-direction: column;
    gap: 24px;
    padding: 32px 10px 16px;
  }
  .copy { padding: 0; }
  h1 { font-size: min(13.8vw, 70px); }
  p { font-size: clamp(12px, 3.5vw, 17px); margin: 10px 0 16px; }
  .mascot { height: min(56vw, 282px); }
  .showcase { padding: 24px 4% 44px; }
  h2 { font-size: 30px; margin-bottom: 26px; }
}
</style>
