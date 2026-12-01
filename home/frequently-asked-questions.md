<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const question = ref<HTMLDetailsElement>()

function openLinkedQuestion() {
  const details = question.value
  if (details && window.location.hash === '#' + details.id) {
    details.open = true
  }
}

onMounted(() => {
  openLinkedQuestion()
  window.addEventListener('hashchange', openLinkedQuestion)
})
onUnmounted(() => window.removeEventListener('hashchange', openLinkedQuestion))
</script>

# 常见问题

<details ref="question" id="watch-progress" class="faq-card">
  <summary>
    <span>任务点都已完成，为什么还没满分？</span>
    <span class="faq-toggle" aria-hidden="true"></span>
  </summary>
  <div class="faq-answer">
    <p>视频播放结束后，如果观看时长仍显示为 0，任务点即使已完成，分数也可能未满。可以重新观看该视频，再打开进度详情确认观看时长是否更新。</p>
    <div class="faq-gallery">
      <figure>
        <img src="/images/查看详情.png" alt="课程页面上的查看详情入口" width="2011" height="1842" loading="lazy">
        <figcaption>查看详情</figcaption>
      </figure>
      <figure>
        <img src="/images/进度详情.png" alt="观看时长所在的进度详情页面" width="2062" height="1929" loading="lazy">
        <figcaption>进度详情</figcaption>
      </figure>
    </div>
  </div>
</details>

<style scoped>
.faq-card {
  margin-top: 24px;
  overflow: hidden;
  border: 1px solid var(--paper-rule);
  border-radius: var(--paper-radius);
  background: var(--vp-c-bg-elv);
  box-shadow: 2px 3px var(--paper-stack);
  scroll-margin-top: 84px;
}

.faq-card > summary {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 28px;
  align-items: center;
  gap: 12px;
  margin: 0;
  padding: 17px 18px;
  cursor: pointer;
  list-style: none;
  background: var(--paper-dots) 0 0 / 8px 8px,
    color-mix(in srgb, var(--paper-yellow) 61%, var(--vp-c-bg-elv));
  color: var(--vp-c-text-1);
  font-size: clamp(15px, 2.4vw, 17px);
  font-weight: 600;
  line-height: 1.55;
}

.faq-card > summary::-webkit-details-marker { display: none; }

.faq-card > summary:hover,
.faq-card[open] > summary {
  background-color: color-mix(in srgb, var(--paper-yellow) 83%, var(--vp-c-bg-elv));
}

.faq-card > summary:focus-visible {
  outline: 2px dashed var(--vp-c-brand-1);
  outline-offset: -5px;
}

.faq-toggle {
  position: relative;
  width: 28px;
  height: 27px;
  border: 1px solid var(--paper-edge);
  border-radius: 7px 8px 6px 9px;
  background: var(--vp-c-bg-elv);
  box-shadow: 1px 2px var(--paper-stack);
  color: var(--vp-c-text-2);
}

.faq-toggle::before,
.faq-toggle::after {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 10px;
  height: 1.5px;
  border-radius: 3px;
  background: currentColor;
  transform: translate(-50%, -50%);
  content: '';
}

.faq-toggle::after { transform: translate(-50%, -50%) rotate(90deg); }
.faq-card[open] .faq-toggle::after { display: none; }

.faq-answer {
  padding: 16px 18px 18px;
  border-top: 1px dashed var(--paper-rule);
}

.faq-answer p { margin: 0 0 14px; line-height: 1.8; }

.faq-gallery {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: start;
  gap: 12px;
}

.faq-answer figure { margin: 0; }
.faq-answer img {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--paper-rule);
  border-radius: 9px;
}

.faq-answer figcaption {
  margin-top: 5px;
  color: var(--vp-c-text-2);
  font-size: 13px;
}

@media (max-width: 540px) {
  .faq-card > summary { padding: 12px 14px; }
  .faq-answer { padding-inline: 14px; }
  .faq-gallery { grid-template-columns: 1fr; }
}
</style>
