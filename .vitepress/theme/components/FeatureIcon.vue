<script setup lang="ts">
import { useId } from 'vue'

defineProps<{ name: 'answers' | 'automatic' | 'course' | 'editor' }>()
const id = useId()
const paint = (name: string) => `url(#${id}-${name})`
</script>

<template>
  <svg viewBox="0 0 112 112" aria-hidden="true">
    <defs>
      <linearGradient :id="id+'-paper'" x2="0" y2="1">
        <stop stop-color="#fff"/>
        <stop offset=".07" stop-color="#fffcf1"/>
        <stop offset=".86" stop-color="#fff9e9"/>
        <stop offset="1" stop-color="#f3eacb"/>
      </linearGradient>
      <linearGradient :id="id+'-butter'" x2="0" y2="1">
        <stop stop-color="#fff8c6"/>
        <stop offset=".14" stop-color="#ffefab"/>
        <stop offset=".86" stop-color="#ffe98f"/>
        <stop offset="1" stop-color="#f5cb66"/>
      </linearGradient>
      <linearGradient :id="id+'-gold'" x2="0" y2="1">
        <stop stop-color="#ffde5b"/>
        <stop offset=".57" stop-color="#ffac19"/>
        <stop offset="1" stop-color="#ec7915"/>
      </linearGradient>
      <linearGradient :id="id+'-screen'" x2=".2" y2="1">
        <stop stop-color="#252b3e"/>
        <stop offset=".16" stop-color="#374259"/>
        <stop offset="1" stop-color="#596680"/>
      </linearGradient>
      <linearGradient :id="id+'-metal'" x2="0" y2="1">
        <stop stop-color="#fdfdff"/>
        <stop offset=".75" stop-color="#eceefb"/>
        <stop offset="1" stop-color="#b7b8d4"/>
      </linearGradient>
      <linearGradient :id="id+'-spine'">
        <stop stop-color="#ffffff" stop-opacity="0"/>
        <stop offset=".48" stop-color="#bf7911" stop-opacity=".26"/>
        <stop offset=".72" stop-color="#fff" stop-opacity=".25"/>
        <stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </linearGradient>
    </defs>

    <g v-if="name === 'answers'">
      <path fill="#d7def6" d="M16 32V24Q16 15 26 16Q44 18 56 27Q68 18 86 16Q96 15 96 24V32Z"/>
      <path :fill="paint('paper')" d="M20 26Q20 16 27 17Q44 20 56 27Q73 18 85 17Q92 16 92 25V35H20Z"/>
      <path :fill="paint('butter')" stroke="#fff2b5" stroke-width="1.5" d="M10 32Q10 20 21 23L51 34Q56 36 61 34L91 23Q102 20 102 32V75Q102 84 94 87L62 100Q56 102 50 100L18 87Q10 84 10 75Z"/>
      <path :fill="paint('spine')" d="M46 32L56 35 66 32V98L56 101 46 98Z"/>
      <path class="raised" :fill="paint('gold')" d="M30 48Q32 43 35 49L38 55 44 57Q49 58 45 62L41 66 42 73Q42 78 38 75L32 71 26 73Q22 74 23 69L24 63 19 56Q17 52 22 52L28 53Z"/>
      <path class="deboss" d="M70 52L89 44M70 65L89 57M70 78L83 73" stroke="#e0b84c" stroke-width="5.5" stroke-linecap="round"/>
    </g>

    <g v-else-if="name === 'automatic'">
      <rect x="13" y="15" width="69" height="84" rx="13" :fill="paint('butter')"/>
      <rect x="13" y="13" width="69" height="82" rx="13" :fill="paint('paper')"/>
      <path class="deboss" d="M29 33H64M29 46H54" stroke="#dcd3b2" stroke-width="6" stroke-linecap="round"/>
      <path class="raised" d="M27 68L34 75 48 60" stroke="#87be33" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <g class="raised" transform="rotate(37 78 57)">
        <rect x="68" y="16" width="20" height="64" rx="6" :fill="paint('gold')"/>
        <path fill="#ffd457" d="M71 29H77V78H71Z"/>
        <rect x="68" y="16" width="20" height="14" rx="5" fill="#ff8870"/>
        <rect x="67" y="26" width="22" height="7" rx="2" :fill="paint('metal')"/>
        <path fill="#ffe1a6" d="M68 76H88L81 94Q78 99 75 94Z"/>
        <path fill="#574334" d="M73 89H83L81 94Q78 99 75 94Z"/>
      </g>
    </g>

    <g v-else-if="name === 'course'">
      <path :fill="paint('metal')" d="M44 76H68L73 94Q74 98 70 98H42Q38 98 39 94Z"/>
      <rect x="8" y="16" width="96" height="68" rx="12" :fill="paint('metal')"/>
      <rect x="14" y="22" width="84" height="47" rx="7" :fill="paint('screen')"/>
      <path class="raised" :fill="paint('paper')" d="M46 35Q46 29 52 32L71 43Q75 46 70 49L52 60Q46 63 46 57Z"/>
    </g>

    <g v-else>
      <rect x="29" y="20" width="66" height="80" rx="12" :fill="paint('butter')" transform="rotate(10 62 60)"/>
      <rect class="raised" x="15" y="18" width="74" height="80" rx="12" :fill="paint('paper')"/>
      <rect class="raised" x="30" y="11" width="44" height="14" rx="5" :fill="paint('gold')"/>
      <path class="deboss" d="M34 45H69M34 60H69M34 75H57" stroke="#dcd3b2" stroke-width="6" stroke-linecap="round"/>
    </g>
  </svg>
</template>

<style scoped>
svg { filter: drop-shadow(0 3px 1.2px #59371338) drop-shadow(0 7px 4px #38213936); }
.raised { filter: drop-shadow(0 2px 1.4px #7032094d); }
.deboss { filter: drop-shadow(0 1px 0 #fff9); }
</style>
