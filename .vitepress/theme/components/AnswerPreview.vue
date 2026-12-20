<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'
import { bank } from '../../assistant'

const feedback = ref('')
async function copyAnswer(answer: string) {
  try {
    await navigator.clipboard.writeText(answer)
    feedback.value = '已复制「' + answer + '」'
  } catch {
    feedback.value = '请手动复制「' + answer + '」'
  }
}
</script>

<template>
  <div class="sheet" role="group" aria-label="题边答案示例">
    <div class="question">
      <span class="type">单选题</span>
      <strong>哪种能源可再生？</strong>
    </div>
    <div class="choice-row">
      <div class="choices">
        <label v-for="choice in ['A. 煤炭', 'B. 太阳能', 'C. 石油']" :key="choice">
          <input type="radio" name="example-energy" :checked="choice.startsWith('B')">
          {{ choice }}
        </label>
      </div>
      <div class="note">
        <div class="note-title">正确答案</div>
        <span class="chip">B</span>
        <div class="credit">
          答案由
          <a :href="bank" target="_blank" rel="noopener noreferrer">
            <img :src="withBase('/images/home/tiku.png')" width="14" height="14" alt="">ZError题库
          </a>
          提供
        </div>
      </div>
    </div>
    <div class="question">
      <span class="type">填空题</span>
      <strong>骑行属于 <input class="blank" type="text" aria-label="填写出行方式" maxlength="8">。</strong>
    </div>
    <div class="note">
      <div class="note-title">第 1 问 <small>任选一个</small></div>
      <div class="suggestions">
        <button v-for="answer in ['绿色出行', '低碳出行']" :key="answer" class="chip" type="button"
          :aria-label="'复制答案 ' + answer" @click="copyAnswer(answer)">
          {{ answer }}
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <rect x="5.5" y="5.5" width="9" height="9" rx="2"/>
            <path d="M3 11H2.8Q1.5 11 1.5 9.5V3Q1.5 1.5 3 1.5H9.5Q11 1.5 11 3" stroke-linecap="round"/>
          </svg>
        </button>
        <small role="status">{{ feedback }}</small>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sheet {
  container-type: inline-size;
  background: white;
  margin: 18px;
  padding: clamp(16px, 4vw, 24px);
  border-radius: 16px;
  text-align: left;
  font: 15px/1.55 var(--vp-font-family-base);
  color: #2c394a;
  color-scheme: light;
}
.question {
  display: flex;
  gap: 10px;
  align-items: baseline;
  margin-bottom: 15px;
}
.question strong { font-size: 16px; font-weight: 650; }
.type {
  flex: none;
  padding: 2px 8px;
  background: #e9f3ff;
  color: #36649d;
  border-radius: 7px;
  font-weight: 600;
  font-size: 13px;
}
.choice-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 0 0 20px;
  margin-bottom: 20px;
  border-bottom: 1px solid #e1e6ed;
}
.choices { display: grid; gap: 9px; }
label { display: flex; align-items: center; gap: 9px; cursor: pointer; }
input[type="radio"] { width: 16px; height: 16px; margin: 0; accent-color: #3489e7; }
.blank {
  width: 6em;
  color: #326eae;
  text-align: center;
  border-bottom: 2px solid #a6b3c2;
}
.blank:focus { border-color: #3489e7; }
.note {
  padding: 10px 13px 12px;
  color: #735035;
  background: #fff2d3;
  border: 1px solid #ecd097;
  border-radius: 11px;
  box-shadow: 1px 2px #bc843749;
  font-size: 14px;
}
.note-title {
  font-weight: 700;
  padding-bottom: 5px;
  margin-bottom: 8px;
  border-bottom: 1px solid #d6b16d;
}
small { font-weight: 500; font-size: 12px; color: #80644b; }
.note-title small { margin-left: 6px; }
.suggestions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  color: #395516;
  background: #b7ef59;
  border: 1px solid #8db834;
  border-radius: 8px;
  box-shadow: inset 0 2px 2px #fffce480, inset 0 -2px 2px #b8813140, 0 2px 4px #72381340;
  font-weight: 650;
}
button.chip:hover { background: #b0e449; }
button.chip:active { transform: translateY(1px); box-shadow: none; }
.credit, .credit a {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 8px;
  color: #80644b;
  font-size: 12px;
}
.credit a {
  margin: 0;
  background: #dff5a5;
  border-radius: 6px;
  padding: 1px 5px;
  text-decoration: none;
  color: #46691b;
}
.credit img { border-radius: 3px; margin: 0; }
@container (max-width: 360px) {
  .question { display: block; line-height: 1.8; margin-bottom: 10px; }
  .question strong { font-size: 14px; }
  .type { margin-right: 6px; font-size: 12px; }
  .choices { display: flex; flex-wrap: wrap; justify-content: space-between; width: 100%; gap: 6px; font-size: 13px; }
  .choice-row { padding-bottom: 14px; margin-bottom: 14px; }
  label { gap: 5px; }
  .choice-row .note { width: 100%; }
  .choice-row .note-title { display: inline; border: none; margin-right: 8px; }
  .credit { margin-top: 6px; }
  .note { padding: 8px 10px 10px; }
  .suggestions { gap: 7px; }
  .suggestions small:empty { display: none; }
  .chip { padding-inline: 7px; font-size: 13px; }
}
@media (max-width: 480px) {
  .sheet { margin: 12px; padding: 14px; }
}
</style>
