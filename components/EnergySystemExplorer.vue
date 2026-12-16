<script setup lang="ts">
import { calculateEnergyScenario, type EnergyScenario } from '~/utils/energySystemScenario'

const props = withDefaults(defineProps<{ locale?: 'nl' | 'en' }>(), { locale: 'nl' })
const en = computed(() => props.locale === 'en')
const id = useId()
const initial: EnergyScenario = {
  gapGW: 5, days: 7, firmGW: 0, importsGW: 0, shiftGW: 0,
  batterySharePercent: 0, batteryRoundTripPercent: 88,
  electrolysisPercent: 70, generationPercent: 50
}
const s = reactive<EnergyScenario>({ ...initial })
const output = computed(() => calculateEnergyScenario(s))
const fmt = (n: number) => new Intl.NumberFormat(en.value ? 'en-GB' : 'nl-NL', { maximumFractionDigits: 1 }).format(n)
const reset = () => Object.assign(s, initial)
const controls = computed(() => ([
  { key: 'gapGW', label: en.value ? 'Initial shortfall' : 'Aanvankelijk tekort', min: 1, max: 10, step: .5, unit: 'GW' },
  { key: 'days', label: en.value ? 'Shortfall duration' : 'Duur tekort', min: 1, max: 30, step: 1, unit: en.value ? 'days' : 'dagen' },
  { key: 'firmGW', label: en.value ? 'Additional dependable generation' : 'Extra betrouwbaar vermogen', min: 0, max: 10, step: .5, unit: 'GW' },
  { key: 'importsGW', label: en.value ? 'Dependable imports' : 'Betrouwbare import', min: 0, max: 5, step: .25, unit: 'GW' },
  { key: 'shiftGW', label: en.value ? 'Demand avoided or shifted' : 'Vraag vermeden of verschoven', min: 0, max: 5, step: .25, unit: 'GW' },
  { key: 'batterySharePercent', label: en.value ? 'Battery share of remaining gap' : 'Batterijaandeel in resterend tekort', min: 0, max: 100, step: 5, unit: '%' }
] as const))
const efficiencies = computed(() => ([
  { key: 'batteryRoundTripPercent', label: en.value ? 'Battery round-trip efficiency' : 'Rendement batterijcyclus', min: 70, max: 95 },
  { key: 'electrolysisPercent', label: en.value ? 'Electrolysis efficiency (LHV)' : 'Rendement elektrolyse (onderwaarde)', min: 50, max: 90 },
  { key: 'generationPercent', label: en.value ? 'Hydrogen-to-electricity efficiency (LHV)' : 'Rendement waterstof naar stroom (onderwaarde)', min: 25, max: 65 }
] as const))
</script>

<template>
  <section class="energy-system" :aria-labelledby="id + '-title'">
    <header>
      <div>
        <p class="eyebrow">{{ en ? 'Scenario explorer' : 'Scenarioverkenner' }}</p>
        <h3 :id="id + '-title'">{{ en ? 'How much energy must be stored?' : 'Hoeveel energie moeten we opslaan?' }}</h3>
      </div>
      <p>{{ en ? 'Assume a constant residual electricity shortage, after existing generation. Change the circumstances and compare the required reserves.' : 'Veronderstel een constant resterend stroomtekort na bestaande opwek. Verander de omstandigheden en vergelijk de benodigde reserves.' }}</p>
    </header>
    <div class="controls">
      <label v-for="c in controls" :key="c.key">
        <span>{{ c.label }}</span>
        <output>{{ fmt(s[c.key]) }} {{ c.unit }}</output>
        <input v-model.number="s[c.key]" type="range" :min="c.min" :max="c.max" :step="c.step">
      </label>
    </div>
    <details>
      <summary>{{ en ? 'Conversion assumptions' : 'Omzettingsaannames' }}</summary>
      <div class="controls detail-controls">
        <label v-for="c in efficiencies" :key="c.key">
          <span>{{ c.label }}</span><output>{{ fmt(s[c.key]) }}%</output>
          <input v-model.number="s[c.key]" type="range" :min="c.min" :max="c.max" step="1">
        </label>
      </div>
    </details>
    <div class="results" aria-live="polite">
      <div class="headline">
        <span>{{ en ? 'Remaining electricity deficit' : 'Resterend elektriciteitstekort' }}</span>
        <strong>{{ fmt(output.remainingGWh) }} <small>GWh</small></strong>
        <p>{{ fmt(output.remainingGW) }} GW × {{ fmt(output.hours) }} {{ en ? 'hours' : 'uur' }}</p>
      </div>
      <div class="comparison-bar" role="img" :aria-label="(en ? 'Initial and remaining deficit: ' : 'Aanvankelijk en resterend tekort: ') + fmt(output.originalGWh) + ' / ' + fmt(output.remainingGWh) + ' GWh'">
        <div class="avoided" :style="{width: (1 - output.remainingGWh / output.originalGWh) * 100 + '%'}"></div>
        <div class="battery" :style="{width: output.batteryGWh / output.originalGWh * 100 + '%'}"></div>
        <div class="hydrogen" :style="{width: output.hydrogenElectricGWh / output.originalGWh * 100 + '%'}"></div>
      </div>
      <div class="legend">
        <span><i class="avoided"></i>{{ en ? 'Gap avoided' : 'Tekort vermeden' }}: {{ fmt(output.originalGWh - output.remainingGWh) }} GWh</span>
        <span><i class="battery"></i>{{ en ? 'Battery output' : 'Batterijlevering' }}: {{ fmt(output.batteryGWh) }} GWh</span>
        <span><i class="hydrogen"></i>{{ en ? 'Hydrogen output' : 'Stroom uit waterstof' }}: {{ fmt(output.hydrogenElectricGWh) }} GWh</span>
      </div>
      <div class="cards">
        <div>
          <h4>{{ en ? 'Battery' : 'Batterij' }}</h4>
          <strong>{{ fmt(output.batteryGWh) }} GWh</strong>
          <p>{{ en ? 'Usable stored electricity; discharge power' : 'Bruikbare opgeslagen elektriciteit; ontlaadvermogen' }}: {{ fmt(output.batteryGW) }} GW</p>
        </div>
        <div>
          <h4>{{ en ? 'Hydrogen' : 'Waterstof' }}</h4>
          <strong>{{ fmt(output.hydrogenGWh) }} GWh</strong>
          <p>{{ en ? 'Hydrogen energy (LHV); electric generator output' : 'Waterstofenergie (onderwaarde); elektrisch generatorvermogen' }}: {{ fmt(output.hydrogenGW) }} GW</p>
        </div>
        <div>
          <h4>{{ en ? 'Earlier charging electricity' : 'Eerder benodigde laadstroom' }}</h4>
          <strong>{{ fmt(output.chargeGWh) }} GWh</strong>
          <p>{{ en ? 'Battery charging plus electrolysis' : 'Batterij laden plus elektrolyse' }}</p>
        </div>
      </div>
      <p class="note">{{ en ? 'For scale, the four planned HyStock caverns total roughly 900 GWh of hydrogen energy; they are not reserved for electricity generation.' : 'Ter vergelijking: de vier geplande HyStock-cavernes omvatten samen circa 900 GWh waterstofenergie; die is niet uitsluitend bestemd voor elektriciteitsproductie.' }}</p>
      <p class="note">{{ en ? 'Assumptions only: constant contributions for the entire period, stores full at onset, no additional losses, recharge rate or network limitations. This is not a reliability or cost forecast. Shifted demand must still be served at another time.' : 'Aannames: constante bijdragen gedurende de hele periode, volle opslag bij aanvang, geen extra verliezen, laadvermogens- of netlimieten. Dit is geen prognose van betrouwbaarheid of kosten. Verschoven vraag moet op een ander moment alsnog worden geleverd.' }}</p>
    </div>
    <button class="reset" type="button" @click="reset">{{ en ? 'Reset assumptions' : 'Herstel aannames' }}</button>
  </section>
</template>

<style scoped>
.energy-system{margin:2rem 0;padding:clamp(1rem,3vw,1.8rem);border:1px solid var(--line,#c9d1c9);border-radius:12px;background:var(--paper,#f4f6f1);color:var(--ink,#26332d);font-family:inherit}
header{margin-bottom:1.4rem} header h3{margin:.25rem 0 .6rem;font-size:clamp(1.45rem,3vw,2rem)} header p{margin:0;font-size:.95rem;line-height:1.55}.eyebrow{font-size:.72rem!important;letter-spacing:.1em;text-transform:uppercase;font-weight:750;color:var(--accent,#2f6957)}
.controls{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.9rem 1.4rem}label{min-width:0;display:grid;grid-template-columns:1fr auto;gap:.45rem .8rem;align-items:center;font-size:.88rem}label output{font-variant-numeric:tabular-nums;font-weight:700;white-space:nowrap}input{grid-column:1/-1;width:100%;margin:0;accent-color:var(--accent,#2f6957);cursor:pointer}details{margin:1rem 0;border-top:1px solid var(--line,#c9d1c9);padding-top:.8rem}summary{cursor:pointer;font-size:.9rem;font-weight:650}.detail-controls{padding-top:.9rem}
.results{border-top:1px solid var(--line,#c9d1c9);padding-top:1.1rem}.headline span{font-size:.87rem;font-weight:650}.headline strong{display:block;font-size:clamp(2rem,4vw,2.8rem);line-height:1.25;font-variant-numeric:tabular-nums}.headline small{font-size:1rem}.headline p{margin:0 0 .9rem;font-size:.9rem}.comparison-bar{display:flex;height:1.05rem;border-radius:4px;overflow:hidden;background:#d7dfd9}.avoided{background:#75a889}.battery{background:#557db1}.hydrogen{background:#9568a9}.legend{display:flex;flex-wrap:wrap;gap:.35rem 1rem;margin:.75rem 0 1.2rem;font-size:.78rem}.legend span{display:inline-flex;align-items:center;gap:.35rem}.legend i{width:.65rem;height:.65rem;border-radius:2px;display:inline-block}
.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.6rem}.cards>div{border:1px solid var(--line,#c9d1c9);border-radius:6px;padding:.65rem;min-width:0}.cards h4{font-size:.8rem;margin:0 0 .35rem;line-height:1.25}.cards strong{font-size:clamp(1.15rem,2.4vw,1.5rem);font-variant-numeric:tabular-nums;display:block}.cards p,.note{font-size:.78rem;line-height:1.5;margin:.4rem 0 0}.note{margin-top:.9rem}.reset{margin-top:1.1rem;border:1px solid var(--line,#c9d1c9);border-radius:5px;padding:.5rem .85rem;color:inherit;background:transparent;font:inherit;font-size:.85rem;cursor:pointer}
@media(max-width:600px){.controls,.cards{grid-template-columns:1fr}.cards>div{display:block}.energy-system{padding:1rem}.legend{flex-direction:column}}
</style>
