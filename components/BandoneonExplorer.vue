<script setup lang="ts">
const props = withDefaults(defineProps<{locale?: 'nl' | 'en'}>(), {locale:'en'})
const instanceId = useId()
const nl = computed(() => props.locale === 'nl')
const direction = ref<'open'|'close'>('open')
const effort = ref(45)
const octave = ref(true)
const playing = ref(false)
const failed = ref(false)
const formatter = computed(() => new Intl.NumberFormat(nl.value ? 'nl-NL' : 'en-GB', { maximumFractionDigits: 2 }))
const frequency = computed(() => direction.value === 'open' ? 220 : 261.63)
let context: AudioContext | undefined
let timer: ReturnType<typeof setTimeout> | undefined
let generation = 0
function stop() {
  generation++
  if (timer) clearTimeout(timer)
  timer = undefined
  playing.value = false
  if (context) { const old = context; context = undefined; void old.close().catch(() => {}) }
}
async function play() {
  if (effort.value === 0 || playing.value) return
  stop()
  const run = generation
  playing.value = true
  failed.value = false
  try {
    const ctx = new AudioContext()
    context = ctx
    await ctx.resume()
    if (run !== generation) return
    const now = ctx.currentTime
    const volume = ctx.createGain()
    volume.gain.setValueAtTime(0, now)
    volume.gain.linearRampToValueAtTime(effort.value / 100 * .09, now + .06)
    volume.gain.setValueAtTime(effort.value / 100 * .09, now + .95)
    volume.gain.linearRampToValueAtTime(0, now + 1.15)
    volume.connect(ctx.destination)
    for (const [ratio, level] of [[1,1],[2,octave.value ? .55 : 0]] as const) {
      if (!level) continue
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.value = frequency.value * ratio
      gain.gain.value = level
      osc.connect(gain); gain.connect(volume)
      osc.start(now); osc.stop(now + 1.16)
    }
    timer = setTimeout(stop, 1250)
  } catch {
    if (run === generation) { stop(); failed.value = true }
  }
}
watch([direction, effort, octave], stop)
onBeforeUnmount(stop)
</script>
<template>
  <section class="bandoneon-explorer">
    <svg viewBox="0 0 360 150" role="img" :aria-label="nl ? 'Schematische balg met luchtstroming' : 'Schematic bellows and airflow'">
      <rect x="30" y="25" width="48" height="100" rx="6" fill="#705344"/>
      <rect x="282" y="25" width="48" height="100" rx="6" fill="#705344"/>
      <rect x="78" y="31" width="204" height="88" fill="#8b504c"/>
      <path v-for="i in 12" :key="i" :d="'M'+(78+i*16)+' 31 l-6 10 6 68 -6 10'" fill="none" stroke="#dac6a8" stroke-width="3"/>
      <g v-for="i in 4" :key="'button'+i" fill="#f3e7d0"><circle :cx="54" :cy="35+i*16" r="4"/><circle :cx="306" :cy="35+i*16" r="4"/></g>
      <g fill="#407b9a" :opacity=".15+effort/120">
        <path v-if="direction==='open'" d="M8 70 H111 V63 L128 75 111 87 V80 H8Z M352 70 H249 V63 L232 75 249 87 V80 H352Z"/>
        <path v-else d="M128 70 H25 V63 L8 75 25 87 V80 H128Z M232 70 H335 V63 L352 75 335 87 V80 H232Z"/>
      </g>
    </svg>
    <div class="controls">
      <fieldset><legend>{{ nl?'Balgbeweging':'Bellows direction' }}</legend>
        <label><input v-model="direction" type="radio" :name="instanceId" value="open"> {{ nl?'Openen':'Opening' }}</label>
        <label><input v-model="direction" type="radio" :name="instanceId" value="close"> {{ nl?'Sluiten':'Closing' }}</label>
      </fieldset>
      <label class="effort">{{ nl?'Relatieve balginspanning':'Relative bellows effort' }}: {{ effort }}%
        <input v-model.number="effort" type="range" min="0" max="100">
      </label>
      <label><input v-model="octave" type="checkbox"> {{ nl?'Tweede tong, een octaaf hoger':'Second reed, one octave higher' }}</label>
      <p aria-live="polite">{{ nl ? 'Voorbeeldtoon' : 'Example note' }}: {{ direction === 'open' ? 'A3' : 'C4' }} · {{ formatter.format(frequency) }} Hz<span v-if="octave"> + {{ formatter.format(2*frequency) }} Hz</span></p>
      <div class="actions"><button type="button" :disabled="playing || effort === 0" @click="play">{{ nl?'Luister':'Listen' }}</button><button type="button" :disabled="!playing" @click="stop">Stop</button></div>
      <p v-if="failed" role="status">{{ nl?'Audio is niet beschikbaar in deze browser.':'Audio is unavailable in this browser.' }}</p>
      <small>{{ nl?'Illustratieve synthetische tonen, geen echte knopindeling of fysisch bandoneonmodel. De schuif voor balginspanning verandert alleen het volume.':'Illustrative synthetic tones, not an actual button layout or physical bandoneon model. The effort control changes volume only.' }}</small>
    </div>
  </section>
</template>
<style scoped>
.bandoneon-explorer{padding:1rem;color:#203a36;max-width:620px;margin-inline:auto}
svg{width:100%;height:auto;max-height:200px}
.controls{display:grid;gap:.8rem;font:inherit}
fieldset{border:1px solid #bec9c4;padding:.6rem;display:flex;flex-wrap:wrap;gap:1rem}
.effort{display:grid;gap:.3rem}
.controls p{margin:0}
.actions{display:flex;gap:.5rem}
button{border:1px solid #879b90;background:#fff;color:#203a36;padding:.5rem 1rem;border-radius:.3rem;min-height:44px}
button:disabled{opacity:.5}
small{color:#53645c;line-height:1.5}
</style>
