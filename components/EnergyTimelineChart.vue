<script setup lang="ts">
import { firstYear, lastYear } from '~/utils/energyTransitionPaths'

const props = defineProps<{
  year: number
  unit: string
  label: string
  locale: 'nl' | 'en'
  series: { id: string; color: string; dash?: string; stepped?: boolean; points: { year: number; value: number }[] }[]
}>()
const markers = [2025, 2030, 2040, 2050, 2060]
const format = (n: number) => new Intl.NumberFormat(props.locale === 'nl' ? 'nl-NL' : 'en-GB', { maximumFractionDigits: 2 }).format(n)
const tickStep = computed(() => {
  const peak = Math.max(1, ...props.series.flatMap(s => s.points.map(r => r.value)))
  const rough = peak / 4
  const base = 10 ** Math.floor(Math.log10(rough))
  return ([1, 2, 2.5, 5, 10].find(n => n * base >= rough) ?? 10) * base
})
const ticks = computed(() => [0, 1, 2, 3, 4].map(i => i * tickStep.value))
const x = (n: number) => 50 + (n - firstYear) / (lastYear - firstYear) * 410
const y = (n: number) => 198 - n / (tickStep.value * 4) * 178
const coordinates = (s: typeof props.series[number]) => s.points.flatMap((p, index) => {
  const current = `${x(p.year)},${y(p.value)}`
  const prior = s.points[index - 1]
  return s.stepped && prior ? [`${x(p.year)},${y(prior.value)}`, current] : [current]
}).join(' ')
const dots = computed(() => props.series.flatMap(s => {
  const point = s.points.find(p => p.year === props.year)
  return point ? [{ ...point, id: s.id, color: s.color }] : []
}))
</script>

<template>
  <svg class="energy-chart" viewBox="0 0 480 228" role="img" :aria-label="`${label}, ${unit}, ${firstYear}–${lastYear}`">
    <g v-for="tick in ticks" :key="tick">
      <line x1="50" x2="460" :y1="y(tick)" :y2="y(tick)" />
      <text x="44" :y="y(tick) + 4" text-anchor="end">{{ format(tick) }}</text>
    </g>
    <text x="50" y="12">{{ unit }}</text>
    <text v-for="tick in markers" :key="tick" :x="x(tick)" y="218" text-anchor="middle">{{ tick }}</text>
    <line class="energy-selected-year" :x1="x(year)" :x2="x(year)" y1="20" y2="198" />
    <polyline v-for="s in series" :key="s.id" :points="coordinates(s)" :stroke="s.color" :stroke-dasharray="s.dash" />
    <circle v-for="p in dots" :key="p.id" :cx="x(year)" :cy="y(p.value)" r="3" :fill="p.color" />
  </svg>
</template>

<style scoped>
.energy-chart{width:100%;max-width:48rem;height:auto;display:block;margin-inline:auto;overflow:visible}
.energy-chart line{stroke:#d4dcd8}
.energy-chart .energy-selected-year{stroke:#687d73;stroke-dasharray:3 3}
.energy-chart text{font:12px system-ui,sans-serif;fill:currentColor}
.energy-chart polyline{fill:none;stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round}
</style>
