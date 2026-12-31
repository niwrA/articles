<script setup lang="ts">
import visuals from '~/assets/llm/visuals.json'
import visualsEn from '~/assets/llm/visuals-en.json'
const props = withDefaults(defineProps<{ visual: string; locale?: 'nl' | 'en' }>(), { locale: 'nl' })
const fragment = computed(() => ((props.locale === 'en' ? visualsEn : visuals) as Record<string, string>)[props.visual] || '')
const root = ref<HTMLElement>()
const format = (n: number) => n.toLocaleString(props.locale === 'en' ? 'en-GB' : 'nl-NL', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
function probabilities() {
  const input = root.value?.querySelector<HTMLInputElement>('#temperature')
  const label = root.value?.querySelector<HTMLOutputElement>('#temp-value')
  const rows = [...(root.value?.querySelectorAll<HTMLElement>('.prob-row') ?? [])]
  if (!input || !label || !rows.length) return
  const t = Number(input.value)
  const scores = rows.map(row => Number(row.dataset.logit) / t)
  const max = Math.max(...scores)
  const exponentials = scores.map(v => Math.exp(v - max))
  const total = exponentials.reduce((a, b) => a + b, 0)
  label.textContent = format(t)
  rows.forEach((row, i) => {
    const p = 100 * exponentials[i]! / total
    const fill = row.querySelector<HTMLElement>('.prob-fill')
    const pct = row.querySelector<HTMLElement>('.pct')
    if (fill) fill.style.width = `${p}%`
    if (pct) pct.textContent = `${format(p)}%`
  })
}
function workedExample(target: 'A' | 'B') {
  const example = root.value?.querySelector<HTMLElement>('.worked-example')
  if (!example) return
  const el = (key: string) => example.querySelector<HTMLElement>(`[data-work="${key}"]`)
  const wA = target === 'A' ? .9 : .1, wB = 1 - wA
  const red = Math.max(0, wA + 1 - 1.5), blue = Math.max(0, wB + 1 - 1.5)
  const setText = (key: string, value: string) => { const node = el(key); if (node) node.textContent = value }
  const setWidth = (key: string, value: number) => { const node = el(key); if (node) node.style.width = `${value * 100}%` }
  setText('target', target); setWidth('weightA', wA); setWidth('weightB', wB)
  setText('weightAText', `${Math.round(wA * 100)}%`); setText('weightBText', `${Math.round(wB * 100)}%`)
  setText('mix', `${format(wA)} × [1, 0] + ${format(wB)} × [0, 1] = [${format(wA)}; ${format(wB)}]`)
  setText('red', format(red)); setText('blue', format(blue)); setText('answer', red > blue ? (props.locale === 'en' ? 'red' : 'rood') : blue > red ? (props.locale === 'en' ? 'blue' : 'blauw') : (props.locale === 'en' ? 'undecided' : 'onbeslist'))
  example.querySelectorAll<HTMLElement>('[data-work-select]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.workSelect === target)))
}
function choose(event: MouseEvent) {
  const button = (event.target as HTMLElement)?.closest<HTMLElement>('[data-work-select]')
  if (button?.dataset.workSelect === 'A' || button?.dataset.workSelect === 'B') workedExample(button.dataset.workSelect)
}
function initialize() { probabilities(); workedExample('A') }
onMounted(initialize)
watch(fragment, () => nextTick(initialize))
</script>

<template>
  <!-- Content is a static, versioned resource derived from the author's source article. -->
  <div ref="root" class="llm-visual" @click="choose" @input="probabilities" v-html="fragment" />
</template>

<style src="~/assets/llm/visuals.css"></style>
