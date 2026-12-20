<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { questions } from '../.vitepress/assistant'

function openLinkedQuestion() {
  const details = document.getElementById(window.location.hash.slice(1))
  if (details instanceof HTMLDetailsElement && details.classList.contains('faq-card')) {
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

<details v-for="question in questions" :key="question.id" :id="question.id" class="faq-card">
  <summary>
    <span>{{ question.title }}</span>
    <span class="faq-toggle" aria-hidden="true"></span>
  </summary>
  <div class="faq-answer">
    <p>{{ question.answer }}</p>
    <a v-if="question.link" :href="question.link">{{ question.label }}</a>
    <div v-if="question.id === 'watch-progress'" class="faq-gallery">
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
  border: 1px solid var(--vp-c-divider);
  border-radius: 18px;
  background: var(--vp-c-bg-elv);
  box-shadow: var(--lift);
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
  background: color-mix(in srgb, var(--honey) 61%, var(--vp-c-bg-elv));
  color: var(--vp-c-text-1);
  font-size: clamp(15px, 2.4vw, 17px);
  font-weight: 600;
  line-height: 1.55;
}

.faq-card > summary::-webkit-details-marker { display: none; }

.faq-card > summary:hover,
.faq-card[open] > summary {
  background-color: color-mix(in srgb, var(--honey) 83%, var(--vp-c-bg-elv));
}

.faq-card > summary:focus-visible {
  outline: 2px dashed var(--vp-c-brand-1);
  outline-offset: -5px;
}

.faq-toggle {
  position: relative;
  width: 28px;
  height: 27px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-elv);
  box-shadow: 0 2px 3px #633c1233;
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
  border-top: 1px solid var(--vp-c-divider);
}

.faq-answer p { margin: 0 0 14px; line-height: 1.8; }

.faq-answer p:last-child { margin-bottom: 0; }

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
  border: 1px solid var(--vp-c-divider);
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
