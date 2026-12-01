<script setup lang="ts">
import { withBase } from 'vitepress'

const features = [
  {
    key: 'answers',
    title: '题边答案',
    icon: 'M13 5h8M13 12h8M13 19h8M3 17l2 2 4-4M3 7l2 2 4-4',
    preview: '选择题旁显示正确答案',
    detail: '可点选复制的填空备选答案',
  },
  {
    key: 'automatic',
    title: '自动答题',
    icon: 'm13 2-9 12h7l-1 8 10-12h-7l1-8z',
    preview: '桌面试卷答题界面',
    detail: '自动答题的进度与停止按钮',
  },
  {
    key: 'course',
    title: '课件自动播放',
    icon: 'M10 8l6 4-6 4zM22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z',
    preview: '桌面课程播放器',
    detail: '自动播放、静音和倍速设置',
  },
  {
    key: 'editor',
    title: '粘贴解锁与验证码识别',
    icon: 'M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2M8 2h8v4H8zM9 14l2 2 4-4',
    preview: '解除粘贴限制后内容同步的编辑器',
    detail: '登录页的验证码输入框',
  },
]
</script>

<template>
  <main class="assistant-home" aria-labelledby="assistant-title">
    <header class="intro">
      <div class="brand-sticker">
        <img
          class="brand-mark"
          :src="withBase('/images/在浙学图标.png')"
          alt=""
          width="78"
          height="78"
        >
      </div>
      <h1 id="assistant-title">在浙学<span>助手</span></h1>
      <p>免费浏览器脚本，<wbr>支持<span>题库搜索</span>、<wbr><span>课件自动播放</span>和 <span>DeepSeek 答案解析</span>。</p>
      <div class="actions">
        <a class="action primary" :href="withBase('/home/web-plugin')">
          <span>安装指南</span>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M3 10.5c3.5-.6 8.1-.7 13-.5m-4.8-4.7L16 10l-4.5 4.4" />
          </svg>
        </a>
        <a
          class="action secondary"
          href="https://app.zaizhexue.top"
          target="_blank"
          rel="noreferrer"
          aria-label="题库（支持 OCS）"
        >
          <span>题库</span>
          <span class="action-tag">OCS</span>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M5 15c3.2-3.6 6.2-6.5 10-10M7 5.2l8-.2.2 7.7" />
          </svg>
        </a>
      </div>
    </header>

    <div class="feature-grid" aria-label="功能展示">
      <section v-for="feature in features" :key="feature.key" class="feature" :class="feature.key">
        <h2>
          <span class="feature-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path :d="feature.icon" /></svg>
          </span>
          {{ feature.title }}
        </h2>
        <div class="feature-art">
          <img class="preview" :src="withBase(`/images/home/${feature.key}.webp`)" :alt="feature.preview">
          <img class="detail" :src="withBase(`/images/home/${feature.key}-detail.webp`)" :alt="feature.detail">
        </div>
      </section>
    </div>
  </main>
</template>

<style scoped>
:global(.VPHome:has(.assistant-home)) {
  margin-bottom: 0;
}

.assistant-home {
  width: min(100%, 1512px);
  min-height: calc(100svh - var(--vp-nav-height) - 114px);
  margin-inline: auto;
  padding: clamp(38px, 6vw, 90px) clamp(28px, 4.2vw, 64px);
  display: grid;
  grid-template-columns: minmax(245px, .34fr) minmax(0, 1fr);
  gap: clamp(34px, 4.5vw, 70px);
  align-items: center;
}

.intro { min-width: 0; text-align: center; }

.brand-sticker {
  display: grid;
  width: fit-content;
  place-items: center;
  margin: 0 auto 29px;
  padding: 9px;
  border: 1px solid var(--paper-edge);
  border-radius: 19px 23px 17px 23px / 23px 18px 22px 19px;
  background: var(--vp-c-bg-elv) var(--paper-dots) 0 0 / 8px 8px;
  box-shadow: 3px 4px var(--paper-stack);
}

.brand-mark { width: 78px; height: 78px; }

h1 {
  color: var(--vp-c-text-1);
  font: 400 clamp(61px, 6.1vw, 90px) / 1.04 var(--paper-display);
  letter-spacing: -.035em;
  white-space: nowrap;
}

h1 span { display: block; color: var(--vp-c-brand-1); }

.intro p {
  max-width: 21em;
  margin: 26px auto 0;
  color: var(--vp-c-text-2);
  font-size: 16px;
  line-height: 1.8;
  text-wrap: balance;
}

.intro p span { white-space: nowrap; }

.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 24px;
}

.action {
  --ink: #63564d;
  --action-shadow: #b39b7a;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 46px;
  padding: 0 10px;
  border: 1.5px solid var(--ink);
  border-radius: 10px 14px 10px 13px / 13px 9px 14px 10px;
  background: radial-gradient(#8f795730 .55px, transparent .75px) 0 0 / 7px 7px var(--action-fill);
  box-shadow: 2px 3px 0 var(--action-shadow), inset 0 1px #ffffff7a;
  color: #514238;
  font: 17px / 1 var(--paper-display);
  white-space: nowrap;
  transition: background-color 120ms ease, box-shadow 120ms ease, transform 120ms ease;
}

.action svg { width: 16px; height: 16px; flex: 0 0 16px; }
.primary { --action-fill: #dce8d0; --action-hover: #e7f0df; }
.secondary {
  --action-fill: #f6e5b7;
  --action-hover: #fbefcb;
  border-radius: 13px 9px 12px 9px / 9px 13px 10px 12px;
}
.action:hover { background-color: var(--action-hover); }
.action:active { box-shadow: 1px 1px 0 var(--action-shadow); transform: translate(1px, 2px); }
.action:focus-visible { outline: 2px dashed var(--vp-c-brand-1); outline-offset: 5px; }

.action-tag {
  padding: 2px 4px;
  border: 1px solid #b29a71;
  border-radius: 5px 4px 6px 4px;
  background: #fff7df;
  color: #695334;
  font: 650 10px / 1 var(--vp-font-family-base);
}

.feature-grid {
  display: grid;
  grid-template-columns: minmax(0, .89fr) minmax(28px, .14fr) minmax(0, 1fr);
  gap: 16px;
}

.feature {
  --card-tint: color-mix(in srgb, var(--card-pigment) 36%, transparent);
  position: relative;
  isolation: isolate;
  min-width: 0;
  height: clamp(234px, 23vw, 340px);
  overflow: hidden;
  padding: 18px 20px;
  border: 1.5px solid var(--paper-edge);
  border-radius: 19px 22px 17px 24px / 23px 17px 23px 19px;
  background:
    var(--paper-dots) 0 0 / 8px 8px,
    var(--card-art),
    linear-gradient(139deg, var(--card-light), var(--card-paper));
  color: var(--vp-c-text-1);
  box-shadow: 3px 4px var(--paper-stack), 0 11px 24px #57402b13;
}

.feature:nth-child(even) { border-radius: 24px 18px 23px 17px / 18px 23px 17px 24px; }

h2 {
  display: flex;
  align-items: center;
  gap: 9px;
  padding-bottom: 9px;
  border-bottom: 1px dashed var(--paper-rule);
  font: 400 clamp(20px, 1.9vw, 28px) / 1.15 var(--paper-display);
}

.feature-icon {
  display: grid;
  flex: 0 0 32px;
  width: 32px;
  height: 32px;
  place-items: center;
  border-radius: 7px 9px 6px 8px / 9px 6px 9px 7px;
  background: var(--icon);
  color: #fff;
  box-shadow: 1px 2px #64513a38;
}

.feature-icon svg { width: 20px; height: 20px; }

.action svg, .feature-icon svg {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.feature-art {
  position: absolute;
  inset: 77px 0 0;
  pointer-events: none;
}

.feature-art img {
  position: absolute;
  display: block;
  max-width: none;
  border: 1px solid #a28b71;
  border-radius: 10px 13px 9px 12px;
  background: #fffaf0;
  box-shadow: 1px 2px #9c79594d, 0 8px 18px #46311c26;
}

.feature-art .detail {
  box-shadow: 2px 3px #9c795978, 0 9px 18px #46311c26;
  transform: rotate(var(--detail-tilt, -1.25deg));
}

.answers {
  grid-column: 1;
  --icon: #91642e;
  --card-light: #fff5dc;
  --card-paper: #f2e0b2;
  --card-pigment: #d7ab54;
  --card-art: radial-gradient(ellipse at 100% 105%, var(--card-tint) 0 35%, transparent 35.5%);
}

.answers .preview { width: 73%; left: 5.5%; top: 0; }
.answers .detail { width: 48%; right: 4.5%; bottom: 9%; }

.automatic {
  grid-column: 2 / -1;
  --icon: #4c7043;
  --card-light: #edf4df;
  --card-paper: #d3e1c2;
  --card-pigment: #8cac70;
  --card-art: linear-gradient(151deg, transparent 69%, var(--card-tint) 69.3% 100%);
  --detail-tilt: 1.1deg;
}

.automatic .preview { width: 82%; left: 5%; top: 0; }
.automatic .detail { width: 47%; right: 4%; bottom: 12%; }

.course {
  grid-column: 1 / 3;
  --icon: #2e6979;
  --card-light: #e7f2ef;
  --card-paper: #cde2e3;
  --card-pigment: #71aeb0;
  --card-art: radial-gradient(ellipse at 102% 25%, var(--card-tint) 0 25%, transparent 26%);
}

.course .preview { width: 88%; left: 4.7%; top: 0; border-color: #15384750; }
.course .detail { width: 38%; right: 4.5%; bottom: 9%; }

.editor {
  grid-column: 3;
  --icon: #a34e53;
  --card-light: #fff0e7;
  --card-paper: #f3d8d0;
  --card-pigment: #d99791;
  --card-art: radial-gradient(ellipse at 108% 93%, var(--card-tint) 0 33%, transparent 34%);
  --detail-tilt: 1deg;
}

.editor .preview { width: 89%; left: 5%; top: 11%; }
.editor .detail { width: 47%; right: 4%; top: 0; }

:global(.dark .assistant-home .feature) {
  --card-tint: color-mix(in srgb, var(--card-pigment) 20%, transparent);
  background:
    var(--paper-dots) 0 0 / 8px 8px,
    var(--card-art),
    linear-gradient(139deg,
      color-mix(in srgb, var(--card-light) 17%, var(--vp-c-bg)),
      color-mix(in srgb, var(--card-pigment) 23%, var(--vp-c-bg)));
}

@media (max-width: 1050px) {
  .assistant-home { grid-template-columns: minmax(215px, .35fr) minmax(0, 1fr); }
  .brand-sticker { margin-bottom: 22px; }
  .brand-mark { width: 66px; height: 66px; }
  .actions { gap: 10px; }
  .action { padding-inline: 8px; }
  .feature { padding: 15px 17px; }
  .feature-art { top: 67px; }
  .feature-icon { flex-basis: 29px; width: 29px; height: 29px; }
  .feature-icon svg { width: 18px; height: 18px; }
}

@media (max-width: 860px) {
  .assistant-home { grid-template-columns: minmax(0, 1fr); gap: 34px; padding-top: 42px; }
  h1 { font-size: clamp(43px, 8vw, 66px); }
  h1 span { display: inline; }
  .intro p { max-width: 25em; margin: 16px auto 0; }
  .actions { margin-top: 20px; }
  .feature { height: clamp(240px, 40vw, 310px); }
}

@media (max-width: 660px) {
  .assistant-home { padding: 36px 20px 46px; }
  .intro p { font-size: 15px; }
  .feature-grid { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .feature { grid-column: auto; height: clamp(234px, 69vw, 290px); }
  h2 { font-size: clamp(19px, 6vw, 22px); }
}

@media (prefers-reduced-motion: reduce) {
  .action { transition: none; }
  .action:active { transform: none; }
}
</style>
