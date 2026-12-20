<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'
import FeatureIcon from './FeatureIcon.vue'
import AnswerPreview from './AnswerPreview.vue'
import { features } from '../../assistant'

const current = ref<typeof features[number]>()
const preview = ref<HTMLDialogElement>()
function show(feature: typeof features[number]) {
  current.value = feature
  preview.value?.showModal()
}
</script>

<template>
  <div class="gallery">
    <button v-for="feature in features" :key="feature.key" class="photo" type="button" aria-haspopup="dialog" @click="show(feature)">
      <span class="backdrop" :class="feature.key">
        <FeatureIcon :name="feature.key" />
      </span>
      <span class="caption">{{ feature.title }}</span>
    </button>
  </div>
  <dialog class="feature-preview" ref="preview" aria-labelledby="preview-title" @click.self="preview?.close()" @close="current = undefined">
    <div class="preview-body">
      <header>
        <strong id="preview-title">{{ current?.title }}</strong>
        <button type="button" aria-label="关闭预览" @click="preview?.close()">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M4 4L14 14M14 4L4 14" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" />
          </svg>
        </button>
      </header>
      <template v-if="current">
        <AnswerPreview v-if="current.key === 'answers'" />
        <div v-else class="example">
          <img :src="withBase('/images/home/' + current.key + '.webp')" :alt="current.title + '示例'">
          <img v-if="current.key === 'editor'" class="inset"
            :src="withBase('/images/home/editor-detail.webp')" alt="登录页验证码">
          <div v-else class="mini inset">
            <b><img :src="withBase('/images/home/panda.png')" alt="">在浙学助手</b>
            <template v-if="current.key === 'course'">
              <span>▶ 自动播放</span>
              <span>视频静音 <em>ON</em></span>
              <span>视频倍速 <em>2×</em></span>
            </template>
            <template v-else>
              <span class="answer-progress">
                <i aria-hidden="true"></i>停止自动答题 <small>1 / 8 题</small>
              </span>
              <span>显示答案</span>
            </template>
          </div>
        </div>
      </template>
      <p v-for="feature in features" :key="feature.key" v-show="current?.key === feature.key">
        {{ feature.description }}
      </p>
    </div>
  </dialog>
</template>

<style scoped>
.gallery {
  display: grid;
  max-width: 1360px;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(18px, 2.1vw, 36px);
  margin-inline: auto;
  container-type: inline-size;
}
.photo {
  display: block;
  position: relative;
  background: radial-gradient(#b7987920 .55px, transparent .9px) 0 0/7px 9px, #fff;
  border-radius: 1.55cqw;
  padding: 4.8% 4.8% 0;
  box-shadow: inset 0 -3px 3px #c5bdac59, 0 4px 5px #4d36131c, 0 10px 16px #48301420;
  transition: transform .18s ease, box-shadow .18s ease;
}
.photo::after {
  content: '';
  position: absolute;
  width: 39%;
  height: 14.5%;
  top: -6%;
  left: 30.5%;
  border-radius: 2px;
  background: radial-gradient(#9e591c24 .65px, transparent .9px) 0 0/5px 6px,
    linear-gradient(#ffd490ee, #ffd99aea 40%, #ffcd82ed);
  box-shadow: 0 2px 3px #77400a38, inset 0 1px 1px #fff6;
}
.backdrop {
  position: relative;
  isolation: isolate;
  display: grid;
  place-items: center;
  aspect-ratio: 1.92;
  border-radius: .82cqw;
  box-shadow: inset 0 0 1.9cqw #502b8a29, inset 0 1px 3px #5f41232b;
  overflow: hidden;
}
.backdrop::before {
  content: '';
  position: absolute;
  inset: -40%;
  z-index: -1;
  opacity: .12;
  background-size: 15% auto;
  transform: rotate(-17deg);
}
.answers { background-color: #76aaf8; }
.answers::before {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='70'%3E%3Cpath fill='white' d='M14 21Q14 17 18 18L33 23V53L18 48Q14 47 14 43ZM56 21Q56 17 52 18L37 23V53L52 48Q56 47 56 43Z'/%3E%3C/svg%3E");
}
.automatic { background-color: #c6dd36; }
.automatic::before {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='70'%3E%3Cpath fill='none' stroke='white' stroke-width='11' stroke-linecap='round' stroke-linejoin='round' d='M16 36L30 49 54 22'/%3E%3C/svg%3E");
}
.course { background-color: #9f8be7; }
.course::before {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='70'%3E%3Cpath fill='white' d='M20 20Q20 12 28 16L54 31Q61 35 54 39L28 54Q20 58 20 50Z'/%3E%3C/svg%3E");
}
.editor { background-color: #ff8153; }
.editor::before { background: repeating-linear-gradient(65deg, #fff 0 2.5%, transparent 2.5% 7%); }
.backdrop svg { width: 37%; }
.caption {
  display: grid;
  place-items: center;
  height: 5cqw;
  font: 900 1.55cqw/1.25 var(--display);
  color: #766e65;
  white-space: nowrap;
}
@media (hover:hover) {
  .photo:hover { transform: translateY(-5px); box-shadow: 0 7px 5px #4d361318, 0 14px 20px #48301429; }
  .photo:hover .caption { color: #cd631d; }
}
.photo:active { transform: translateY(2px); }
:global(html:has(.feature-preview[open])) { overflow: hidden; }
dialog {
  width: min(92vw, 550px);
  max-height: 90dvh;
  margin: auto;
  border: none;
  padding: 0;
  background: #ffe397;
  color: #623e25;
  border-radius: 26px;
  box-shadow: 0 4px 0 #da9a3c, 0 16px 44px #351c1266;
}
dialog::backdrop { background: #2e201e82; }
.preview-body { padding-bottom: 18px; }
header {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px 12px 22px;
  background: linear-gradient(#ffdf75,#ffcd49);
  font: 900 clamp(17px,4.5vw,23px)/1.3 var(--display);
}
header button {
  display: grid;
  place-items: center;
  flex: none;
  padding: 0;
  background: #ffefbf;
  color: #a25318;
  border-radius: 13px;
  width: 34px;
  height: 34px;
  box-shadow: 0 3px 4px #94551255;
}
.example { position: relative; margin: 18px; container-type: inline-size; }
.example > img { margin: 0; width: 100%; border-radius: 14px; }
.example .inset {
  position: absolute;
  right: 4%;
  bottom: 8%;
  width: 43%;
  box-shadow: 0 5px 14px #35240b47;
  border-radius: 3cqw;
}
.mini {
  display: grid;
  padding: 1.4cqw;
  gap: 1.4cqw;
  background: linear-gradient(#ffd14f 20%,#ffe497 20%);
  text-align: center;
  font: 800 2.7cqw/1.4 var(--display);
}
.mini b { display: flex; align-items: center; gap: 2cqw; }
.mini img { width: 5cqw; border-radius: 1cqw; }
.mini span { background: #ffefce; padding: 1.5cqw; border-radius: 2cqw; box-shadow: 0 .5cqw 1cqw #89471357; }
.mini span:first-of-type { background: #b6ee5a; color: #39581a; }
.mini span.answer-progress {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1cqw;
  position: relative;
  padding-bottom: 2.5cqw;
  color: #a5581b;
  background: linear-gradient(#fff19b, #ffdf67);
}
.answer-progress small { color: #46691b; font-size: .87em; }
.answer-progress i {
  display: grid;
  place-items: center;
  width: 4cqw;
  height: 4cqw;
  border-radius: 50%;
  background: linear-gradient(#ffb32a, #ec7911);
  box-shadow: inset 0 .2cqw .2cqw #fff0a1, 0 .3cqw 0 #bf6117;
}
.answer-progress i::before {
  content: '';
  width: 72%;
  height: 72%;
  background: #fffbd8;
  clip-path: polygon(51% 4%, 87% 4%, 64% 39%, 94% 39%, 34% 98%, 44% 56%, 12% 56%);
}
.answer-progress::after {
  content: '';
  position: absolute;
  inset: auto 8% 1.1cqw;
  height: .85cqw;
  border-radius: 1cqw;
  box-shadow: inset 0 .2cqw .3cqw #ad601e66;
  background: linear-gradient(to right, #91cf28 12.5%, #e9b54c 12.5%);
}
@media (prefers-reduced-motion: no-preference) {
  .answer-progress i { animation: flash-pop 310ms ease-out; }
}
@keyframes flash-pop {
  36% { transform: translateY(-.4cqw) scale(1.12) rotate(-9deg); }
  75% { transform: scale(.96) rotate(3deg); }
}
.mini em { color: #315e96; font-style: normal; margin-left: 7cqw; }
.preview-body p { text-align: left; margin: 0 22px; line-height: 1.7; font-weight: 600; font-size: 15px; }
@container (max-width: 830px) {
  .photo { border-radius: 3.1cqw; }
  .backdrop { border-radius: 1.6cqw; }
  .caption { font-size: clamp(12px, 3.55cqw, 21px); height: 10.5cqw; }
}
@container (max-width: 315px) {
  .caption { font-size: 3.8cqw; height: 13cqw; }
}
@media (max-width: 925px) {
  .gallery { grid-template-columns: repeat(2, minmax(0,1fr)); max-width: 650px; gap: 32px 4%; }
}
:global(.vp-doc .gallery) { grid-template-columns: repeat(2,minmax(0,1fr)); gap: 32px 5%; margin-top: 34px; }
</style>
