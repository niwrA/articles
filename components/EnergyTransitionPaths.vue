<script setup lang="ts">
import { firstYear, lastYear, pathDefaults, projectEnergyPaths } from '~/utils/energyTransitionPaths'

const props = withDefaults(defineProps<{ locale?: 'en' | 'nl' }>(), { locale: 'nl' })
const pick = (nl: string, en: string) => props.locale === 'nl' ? nl : en
const format = (n: number) => new Intl.NumberFormat(props.locale === 'nl' ? 'nl-NL' : 'en-GB', { maximumFractionDigits: 1 }).format(n)
const settings = reactive({ ...pathDefaults })
const years = [2025, 2030, 2040, 2050, 2060]
const year = ref(2050)
const metrics = ['annualResidualTWh', 'cleanTWh', 'winterResidualGW', 'cumulativeTWh'] as const
const metric = ref<typeof metrics[number]>('annualResidualTWh')
const metricGroup = useId()
const captions = computed(() => ({
  annualResidualTWh: [pick('Restvraag op jaarbasis', 'Annual residual demand'), 'TWh', pick('Elektriciteitsvraag minus potentiële binnenlandse opwek uit wind, zon en kernenergie, met nul als ondergrens. De rest kan onder meer uit andere opwek en invoer komen. Nul zegt niets over afzonderlijke uren.', 'Electricity demand minus potential domestic output from wind, solar and nuclear, floored at zero. Other generation and imports can supply the balance. Zero says nothing about individual hours.')],
  cleanTWh: [pick('Potentiële opwek', 'Potential generation'), 'TWh', pick('Jaaropwek uit wind, zon en kernenergie vóór eventuele afschakeling en opslagverliezen.', 'Annual wind, solar and nuclear output before any curtailment or storage losses.')],
  winterResidualGW: [pick('Resterend vermogen op koude avond', 'Power still needed on a cold evening'), 'GW', pick('Voorbeeld met nul zon, de gekozen windopbrengst en 80% van het kernvermogen. Wat overblijft vraagt andere opwek, opslag, invoer of extra flexibiliteit; het is geen raming van stroomuitval.', 'An example with zero solar, the selected wind output and 80% of installed nuclear capacity. The remainder needs other generation, storage, imports or extra flexibility; it is not an outage estimate.')],
  cumulativeTWh: [pick('Opgetelde restvraag sinds 2026', 'Cumulative residual demand since 2026'), 'TWh', pick('De som van de restvraag per jaar sinds 2026. Zo blijven ook de gevolgen van een tijdelijke bouwvertraging zichtbaar.', 'The sum of annual residual demand from 2026 onward. This keeps the effects of temporary construction delays visible.')],
}))
const names = computed(() => [
  pick('Kernenergie + elektrificatie', 'Nuclear + electrification'),
  pick('Kernenergie + meerdere energiedragers', 'Nuclear + multiple energy carriers'),
  pick('Wind en zon + elektrificatie', 'Wind and solar + electrification'),
  pick('Wind en zon + meerdere energiedragers', 'Wind and solar + multiple energy carriers'),
])
const controls = computed(() => [
  { key: 'demand2030', label: pick('Referentievraag in 2030', 'Reference demand in 2030'), min: 130, max: 250, step: 5, unit: 'TWh' },
  { key: 'demand2050', label: pick('Referentievraag in 2050', 'Reference demand in 2050'), min: 250, max: 600, step: 5, unit: 'TWh' },
  { key: 'nuclearDelay', label: pick('Vertraging nieuwe kerncentrales', 'Delay to new reactors'), min: 0, max: 10, step: 1, unit: pick('jaar', 'yr') },
  { key: 'renewableDelay', label: pick('Vertraging groei wind en zon na 2030', 'Delay to wind and solar expansion after 2030'), min: 0, max: 10, step: 1, unit: pick('jaar', 'yr') },
  { key: 'peak2050', label: pick('Referentiepiek in 2050', 'Reference peak in 2050'), min: 30, max: 90, step: 1, unit: 'GW' },
  { key: 'heatReliefTWh', label: pick('Jaarlijkse stroomvraag overgenomen door andere energiedragers', 'Annual electricity demand served by other carriers'), min: 0, max: 75, step: 5, unit: 'TWh' },
  { key: 'heatReliefGW', label: pick('Piekvraag overgenomen door andere energiedragers', 'Peak demand served by other carriers'), min: 0, max: 15, step: 1, unit: 'GW' },
  { key: 'winterWindPercent', label: pick('Windproductie op de koude avond (% van vermogen)', 'Wind output on the cold evening (% of capacity)'), min: 0, max: 30, step: 1, unit: '%' },
] as const)
const paths = computed(() => projectEnergyPaths(settings))
const series = computed(() => paths.value.map((p, index) => ({
  ...p, name: names.value[index], row: p.years[year.value - firstYear]!,
  color: ['#13635b', '#26717f', '#a04725', '#84512b'][index]!,
  dash: p.carriers ? '6 4' : undefined,
})))
const tickStep = computed(() => {
  const peak = Math.max(1, ...paths.value.flatMap(p => p.years.map(r => r[metric.value])))
  const rough = peak / 4
  const base = 10 ** Math.floor(Math.log10(rough))
  return ([1, 2, 2.5, 5, 10].find(n => n * base >= rough) ?? 10) * base
})
const ticks = computed(() => [0, 1, 2, 3, 4].map(i => i * tickStep.value))
const x = (n: number) => 50 + (n - firstYear) / (lastYear - firstYear) * 410
const y = (n: number) => 198 - n / (tickStep.value * 4) * 178
const points = (rows: typeof series.value[number]['years']) => rows.map(r => `${x(r.year)},${y(r[metric.value])}`).join(' ')
</script>

<template>
  <div class="energy-paths energy-lab">
    <p class="energy-intro">{{ pick('Vier voorbeeldpaden voor dezelfde vraag naar diensten. Schuif met de vraag of probeer vijf jaar bouwvertraging en kijk wanneer de paden uiteenlopen.', 'Four illustrative paths serving the same underlying needs. Change demand or try a five-year construction delay and see when the paths diverge.') }}</p>
    <div class="energy-controls">
      <label v-for="c in controls.slice(0, 4)" :key="c.key">
        <span>{{ c.label }}</span><output>{{ format(settings[c.key]) }} {{ c.unit }}</output>
        <input v-model.number="settings[c.key]" type="range" :min="c.min" :max="c.max" :step="c.step" :aria-label="c.label" :aria-valuetext="`${format(settings[c.key])} ${c.unit}`">
      </label>
    </div>
    <details class="energy-assumptions">
      <summary>{{ pick('Aannames over winterpiek en andere energiedragers', 'Winter peak and other energy carriers') }}</summary>
      <div class="energy-controls">
        <label v-for="c in controls.slice(4)" :key="c.key">
          <span>{{ c.label }}</span><output>{{ format(settings[c.key]) }} {{ c.unit }}</output>
          <input v-model.number="settings[c.key]" type="range" :min="c.min" :max="c.max" :step="c.step" :aria-label="c.label" :aria-valuetext="`${format(settings[c.key])} ${c.unit}`">
        </label>
      </div>
    </details>
    <button class="energy-reset" type="button" @click="Object.assign(settings, pathDefaults)">{{ pick('Standaardaannames herstellen', 'Restore default assumptions') }}</button>
    <fieldset class="energy-metrics">
      <legend>{{ pick('Toon in de grafiek', 'Show in the chart') }}</legend>
      <div>
        <label v-for="m in metrics" :key="m">
          <input v-model="metric" type="radio" :name="metricGroup" :value="m">
          <span>{{ captions[m][0] }}</span>
        </label>
      </div>
    </fieldset>
    <p class="energy-detail">{{ captions[metric][2] }}</p>
    <svg class="energy-chart" viewBox="0 0 480 228" role="img" :aria-label="`${captions[metric][0]}, ${captions[metric][1]}, ${firstYear}–${lastYear}`">
      <g v-for="tick in ticks" :key="tick">
        <line x1="50" x2="460" :y1="y(tick)" :y2="y(tick)" />
        <text x="44" :y="y(tick) + 4" text-anchor="end">{{ format(tick) }}</text>
      </g>
      <text x="50" y="12">{{ captions[metric][1] }}</text>
      <text v-for="tick in years" :key="tick" :x="x(tick)" y="218" text-anchor="middle">{{ tick }}</text>
      <line class="energy-selected-year" :x1="x(year)" :x2="x(year)" y1="20" y2="198" />
      <polyline v-for="s in series" :key="s.id" :points="points(s.years)" :stroke="s.color" :stroke-dasharray="s.dash" />
      <circle v-for="s in series" :key="`dot-${s.id}`" :cx="x(year)" :cy="y(s.row[metric])" r="3" :fill="s.color" />
    </svg>
    <label class="energy-year">
      {{ pick('Bekijk het jaar', 'Inspect year') }} <output>{{ year }}</output>
      <input v-model.number="year" type="range" :min="firstYear" :max="lastYear" step="1">
    </label>
    <div class="energy-table">
      <table>
        <caption>{{ pick('Uitkomsten voor', 'Results for') }} {{ year }}</caption>
        <thead><tr><th scope="col">{{ pick('Strategie', 'Strategy') }}</th><th scope="col">{{ pick('Stroomvraag', 'Electricity demand') }} (TWh)</th><th scope="col">{{ captions[metric][0] }} ({{ captions[metric][1] }})</th></tr></thead>
        <tbody>
          <tr v-for="s in series" :key="s.id">
            <th scope="row"><i :style="{ color: s.color, borderTopStyle: s.dash ? 'dashed' : 'solid' }" aria-hidden="true" />{{ s.id }} · {{ s.name }}</th>
            <td>{{ format(s.row.electricityTWh) }}</td><td>{{ format(s.row[metric]) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <details class="energy-assumptions">
      <summary>{{ pick('Waar komen de cijfers vandaan?', 'Where do the numbers come from?') }}</summary>
      <p>{{ pick('De beginsituatie is een afgeronde referentie uit Netbeheer Nederland Scenario’s Editie 2025, tabel 3.2: 132 TWh vraag, 12 GW wind, 33 GW zon en 0,5 GW kernenergie. Dat rapport verkent voor 2050 338–560 TWh totale elektriciteitsvraag, inclusief flexibele vraag voor omzetting. De vier paden hier zijn eigen rekenvoorbeelden, geen scenario’s uit dat rapport.', 'The starting point is a rounded reference from Netbeheer Nederland’s 2025 scenarios, table 3.2: 132 TWh of demand, 12 GW wind, 33 GW solar and 0.5 GW nuclear. The report explores 338–560 TWh of total electricity demand in 2050, including flexible demand for conversion. The four paths shown here are illustrative examples, separate from those in the report.') }} <a href="https://www.netbeheernederland.nl/sites/default/files/2025-05/netbeheer_nederland_scenarios_editie_2025_-_def_12-05.pdf#page=25">{{ pick('Brontabel', 'Source table') }}</a>.</p>
      <p>{{ pick('Wind en zon groeien in alle paden tot 20 en 54 GW in 2030 en daarna lineair naar de waarden hieronder. A en B krijgen elk 1,65 GW nieuw kernvermogen in 2038, 2042, 2046 en 2050, plus eventuele vertraging. Voor de jaaropbrengst nemen we 39% voor wind, 11% voor zon en 85% voor kernenergie aan. De bestaande 0,5 GW blijft in alle paden beschikbaar als rekenaanname. Na 2050 blijft de vraag gelijk; vertraagde bouw kan nog doorlopen.', 'Wind and solar reach 20 and 54 GW in all paths by 2030, then grow linearly toward the values below. A and B each add 1.65 GW of nuclear capacity in 2038, 2042, 2046 and 2050, plus any delay. Annual capacity factors are 39% for wind, 11% for solar and 85% for nuclear. The existing 0.5 GW stays available in every path as a modelling assumption. Demand stays flat after 2050 while delayed construction can continue.') }}</p>
      <ul><li v-for="s in series" :key="s.id">{{ s.id }} · {{ s.wind2050 }} GW {{ pick('wind', 'wind') }}, {{ s.solar2050 }} GW {{ pick('zon', 'solar') }}.</li></ul>
      <p>{{ pick('B en D leveren vanaf 2030 geleidelijk meer warmte of andere diensten buiten het stroomnet. De opgegeven overname is netto: eventueel stroomgebruik voor productie of opslag is er al van afgetrokken. Het model specificeert die bronnen niet en rekent hun kosten en uitstoot niet door. Het simuleert ook geen afzonderlijke uren, netcongestie of gegarandeerde invoer.', 'From 2030, B and D gradually serve more heating or other needs outside the electricity grid. The assumed reduction is net of any electricity used to produce or store those carriers. The model does not specify those sources or estimate their costs and emissions. It also does not simulate individual hours, grid congestion or dependable imports.') }}</p>
    </details>
  </div>
</template>

<style scoped src="~/assets/css/energy-lab.css"></style>
