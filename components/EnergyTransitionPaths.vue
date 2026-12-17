<script setup lang="ts">
import { firstYear, lastYear, pathDefaults, projectEnergyPaths } from '~/utils/energyTransitionPaths'

const props = withDefaults(defineProps<{ locale?: 'en' | 'nl' }>(), { locale: 'nl' })
const pick = (nl: string, en: string) => props.locale === 'nl' ? nl : en
const format = (n: number) => new Intl.NumberFormat(props.locale === 'nl' ? 'nl-NL' : 'en-GB', { maximumFractionDigits: 1 }).format(n)
const settings = reactive({ ...pathDefaults })
const year = ref(2050)
const metrics = ['annualResidualTWh', 'cleanTWh', 'winterResidualGW', 'winterAfterStorageGW', 'cumulativeTWh'] as const
const metric = ref<typeof metrics[number]>('annualResidualTWh')
const metricGroup = useId()
const captions = computed(() => ({
  annualResidualTWh: [pick('Restvraag op jaarbasis', 'Annual residual demand'), 'TWh', pick('Elektriciteitsvraag minus potentiële binnenlandse opwek uit wind, zon en kernenergie, met nul als ondergrens. De rest kan onder meer uit andere opwek en invoer komen. Nul zegt niets over afzonderlijke uren.', 'Electricity demand minus potential domestic output from wind, solar and nuclear, floored at zero. Other generation and imports can supply the balance. Zero says nothing about individual hours.')],
  cleanTWh: [pick('Potentiële opwek', 'Potential generation'), 'TWh', pick('Jaaropwek uit wind, zon en kernenergie vóór eventuele afschakeling en opslagverliezen.', 'Annual wind, solar and nuclear output before any curtailment or storage losses.')],
  winterResidualGW: [pick('Resterend vermogen op koude avond', 'Power still needed on a cold evening'), 'GW', pick('Voorbeeld met nul zon, de gekozen windopbrengst en 80% van het kernvermogen. Wat overblijft vraagt andere opwek, opslag, invoer of extra flexibiliteit; het is geen raming van stroomuitval.', 'An example with zero solar, the selected wind output and 80% of installed nuclear capacity. The remainder needs other generation, storage, imports or extra flexibility; it is not an outage estimate.')],
  winterAfterStorageGW: [pick('Resttekort na opslag', 'Shortfall after storage'), 'GW', pick(`Resterend vermogen tijdens ${settings.shortageHours} uur, na de aangenomen inzet van batterijen en waterstof. Het model telt alleen vermogen mee dat die hele periode geleverd kan worden.`, `Power still needed during a ${settings.shortageHours}-hour event after the assumed contribution from batteries and hydrogen. Each store contributes only what it can sustain through the whole event.`)],
  cumulativeTWh: [pick('Opgetelde restvraag sinds 2026', 'Cumulative residual demand since 2026'), 'TWh', pick('De som van de restvraag per jaar sinds 2026. Zo blijven ook de gevolgen van een tijdelijke bouwvertraging zichtbaar.', 'The sum of annual residual demand from 2026 onward. This keeps the effects of temporary construction delays visible.')],
}))
const names = computed(() => [
  pick('Kernenergie + elektrificatie', 'Nuclear + electrification'),
  pick('Kernenergie + meerdere energiedragers', 'Nuclear + multiple energy carriers'),
  pick('Wind en zon + elektrificatie', 'Wind and solar + electrification'),
  pick('Wind en zon + meerdere energiedragers', 'Wind and solar + multiple energy carriers'),
])
const controls = computed(() => [
  { group: 'demand', key: 'demand2030', label: pick('Referentievraag in 2030', 'Reference demand in 2030'), min: 130, max: 250, step: 5, unit: 'TWh' },
  { group: 'demand', key: 'demand2050', label: pick('Referentievraag in 2050', 'Reference demand in 2050'), min: 250, max: 600, step: 5, unit: 'TWh' },
  { group: 'build', key: 'windTargetYear', label: pick('Eindvermogen wind bereikt in', 'Wind reaches its full build-out in'), min: 2040, max: 2060, step: 1, unit: '' },
  { group: 'build', key: 'solarTargetYear', label: pick('Eindvermogen zon bereikt in', 'Solar reaches its full build-out in'), min: 2040, max: 2060, step: 1, unit: '' },
  { group: 'build', key: 'batteryTargetYear', label: pick('Eindvermogen batterijen bereikt in', 'Battery power reaches full build-out in'), min: 2040, max: 2060, step: 1, unit: '' },
  { group: 'build', key: 'hydrogenTargetYear', label: pick('Waterstofketen op schaal in', 'Hydrogen chain reaches full scale in'), min: 2040, max: 2060, step: 1, unit: '' },
  { group: 'build', key: 'hydrogenStorageLag', label: pick('Extra vertraging waterstofopslag', 'Extra delay to hydrogen storage'), min: 0, max: 10, step: 1, unit: pick('jaar', 'yr') },
  { group: 'build', key: 'nuclearFirstYear', label: pick('Eerste nieuwe kerncentrale in A en B', 'First new reactor in A and B'), min: 2035, max: 2048, step: 1, unit: '' },
  { group: 'build', key: 'nuclearInterval', label: pick('Tijd tussen nieuwe reactoren', 'Time between new reactors'), min: 2, max: 8, step: 1, unit: pick('jaar', 'yr') },
  { group: 'winter', key: 'peak2050', label: pick('Referentiepiek in 2050', 'Reference peak in 2050'), min: 30, max: 90, step: 1, unit: 'GW' },
  { group: 'winter', key: 'heatReliefTWh', label: pick('Jaarlijkse stroomvraag overgenomen door andere energiedragers', 'Annual electricity demand served by other carriers'), min: 0, max: 75, step: 5, unit: 'TWh' },
  { group: 'winter', key: 'heatReliefGW', label: pick('Piekvraag overgenomen door andere energiedragers', 'Peak demand served by other carriers'), min: 0, max: 15, step: 1, unit: 'GW' },
  { group: 'winter', key: 'winterWindPercent', label: pick('Windproductie tijdens het tekort (% van vermogen)', 'Wind output during the shortfall (% of capacity)'), min: 0, max: 30, step: 1, unit: '%' },
  { group: 'storage', key: 'shortageHours', label: pick('Duur van het tekort', 'Shortfall duration'), min: 4, max: 336, step: 4, unit: pick('uur', 'h') },
  { group: 'storage', key: 'reserveSharePercent', label: pick('Aandeel van beide opslagsystemen gereserveerd voor dit tekort', 'Share of each storage system reserved for this shortfall'), min: 0, max: 100, step: 5, unit: '%' },
  { group: 'storage', key: 'batteryHours2050', label: pick('Batterijduur bij vol vermogen vanaf 2050', 'Battery duration at full power from 2050'), min: 2, max: 16, step: 1, unit: pick('uur', 'h') },
  { group: 'storage', key: 'hydrogenChargeHours', label: pick('Beschikbare vollasturen elektrolyse vóór het tekort', 'Electrolysis full-load hours available before the shortfall'), min: 0, max: 2000, step: 50, unit: pick('uur', 'h') },
  { group: 'storage', key: 'electrolysisPercent2050', label: pick('Elektrolyserrendement vanaf 2050', 'Electrolysis efficiency from 2050'), min: 55, max: 85, step: 1, unit: '%' },
  { group: 'storage', key: 'hydrogenPowerPercent2050', label: pick('Rendement waterstof naar stroom vanaf 2050', 'Hydrogen to power efficiency from 2050'), min: 35, max: 65, step: 1, unit: '%' },
] as const)
type Control = typeof controls.value[number]
const valueText = (c: Control) => {
  const value = settings[c.key]
  return c.unit ? `${format(value)} ${c.unit}` : String(value)
}
const otherControls = computed(() => [
  { key: 'build', title: pick('Bouwtempo per technologie', 'Build-out pace by technology') },
  { key: 'storage', title: pick('Opslag tijdens een tekort', 'Storage during a shortfall') },
  { key: 'winter', title: pick('Winterpiek en andere energiedragers', 'Winter peak and other energy carriers') },
] as const)
const paths = computed(() => projectEnergyPaths(settings))
const series = computed(() => paths.value.map((p, index) => ({
  ...p, name: names.value[index], row: p.years[year.value - firstYear]!,
  color: ['#13635b', '#26717f', '#a04725', '#84512b'][index]!,
  dash: p.carriers ? '6 4' : undefined,
})))
const timeline = computed(() => series.value.map(s => ({
  id: s.id, color: s.color, dash: s.dash, points: s.years.map(r => ({ year: r.year, value: r[metric.value] })),
})))
</script>

<template>
  <div class="energy-paths energy-lab">
    <p class="energy-intro">{{ pick('Vier voorbeeldpaden voor dezelfde vraag naar diensten. Pas het bouwtempo per technologie aan en kijk wat er al beschikbaar is vóór de eerste nieuwe kerncentrale op het net komt.', 'Four illustrative paths serving the same underlying needs. Change each technology’s build-out pace and see what is already available by the time the first new reactor connects to the grid.') }}</p>
    <div class="energy-controls">
      <label v-for="c in controls.filter(c => c.group === 'demand')" :key="c.key">
        <span>{{ c.label }}</span><output>{{ valueText(c) }}</output>
        <input v-model.number="settings[c.key]" type="range" :min="c.min" :max="c.max" :step="c.step" :aria-label="c.label" :aria-valuetext="valueText(c)">
      </label>
    </div>
    <details v-for="group in otherControls" :key="group.key" class="energy-assumptions">
      <summary>{{ group.title }}</summary>
      <div class="energy-controls">
        <label v-for="c in controls.filter(c => c.group === group.key)" :key="c.key">
          <span>{{ c.label }}</span><output>{{ valueText(c) }}</output>
          <input v-model.number="settings[c.key]" type="range" :min="c.min" :max="c.max" :step="c.step" :aria-label="c.label" :aria-valuetext="valueText(c)">
        </label>
      </div>
      <label v-if="group.key === 'build'" class="energy-check">
        <input v-model="settings.keepBorssele" type="checkbox">
        {{ pick('Borssele blijft na 2033 beschikbaar', 'Borssele remains available after 2033') }}
      </label>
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
    <EnergyTimelineChart :series="timeline" :year="year" :unit="captions[metric][1]" :label="captions[metric][0]" :locale="locale" />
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
    <details class="energy-assumptions energy-breakdown">
      <summary>{{ pick('Bekijk de ontwikkeling per technologie', 'See how each technology develops') }}</summary>
      <EnergyTechnologyOutlook :paths="paths" :names="names" :year="year" :shortage-hours="settings.shortageHours" :locale="locale" />
    </details>
    <details class="energy-assumptions">
      <summary>{{ pick('Waar komen de cijfers vandaan?', 'Where do the numbers come from?') }}</summary>
      <p>{{ pick('De beginsituatie is een afgeronde referentie uit Netbeheer Nederland Scenario’s Editie 2025, tabel 3.2: 132 TWh vraag, 12 GW wind, 33 GW zon en 0,5 GW kernenergie. Dat rapport verkent voor 2050 338–560 TWh totale elektriciteitsvraag, inclusief flexibele vraag voor omzetting. De vier paden hier zijn eigen rekenvoorbeelden, geen scenario’s uit dat rapport.', 'The starting point is a rounded reference from Netbeheer Nederland’s 2025 scenarios, table 3.2: 132 TWh of demand, 12 GW wind, 33 GW solar and 0.5 GW nuclear. The report explores 338–560 TWh of total electricity demand in 2050, including flexible demand for conversion. The four paths shown here are illustrative examples, separate from those in the report.') }} <a href="https://www.netbeheernederland.nl/sites/default/files/2025-05/netbeheer_nederland_scenarios_editie_2025_-_def_12-05.pdf#page=25">{{ pick('Brontabel', 'Source table') }}</a>.</p>
      <p>{{ pick('Bij het standaardtempo bereiken wind en zon 20 en 54 GW in 2030, en de onderstaande eindwaarden in 2050. Een ander bouwtempo schuift beide mijlpalen mee. A en B krijgen elk vier reactoren van 1,65 GW, standaard in 2038, 2042, 2046 en 2050. Dat is een rekenschema rond de kabinetsambitie van 7 GW in 2050, geen aangekondigde opleverkalender. C en D voegen geen reactoren toe. De jaaropbrengst gebruikt capaciteitsfactoren van 39% voor wind, 11% voor zon en 85% voor kernenergie. We rekenen een nieuwe reactor voor een heel kalenderjaar mee vanaf het gekozen jaar.', 'At the default pace, wind and solar reach 20 and 54 GW in 2030 and the endpoints below in 2050. A different pace moves both milestones. A and B each add four 1.65 GW reactors, by default in 2038, 2042, 2046 and 2050. This is an example close to the government’s 7 GW ambition for 2050, not an announced commissioning schedule. C and D add no new reactors. Annual capacity factors are 39% for wind, 11% for solar and 85% for nuclear. The calculation counts a reactor for a full calendar year from its selected commissioning year.') }} <a href="https://www.rijksoverheid.nl/actueel/nieuws/2026/12/11/kabinet-kiest-terneuzen-als-locatie-voor-nieuwe-kerncentrales">{{ pick('Kabinetsambitie', 'Government ambition') }}</a>.</p>
      <ul><li v-for="s in series" :key="s.id">{{ s.id }} · {{ s.wind2050 }} GW wind, {{ s.solar2050 }} GW {{ pick('zon', 'solar') }}.</li></ul>
      <p>{{ pick('Voor batterijen en waterstof gebruiken alle vier de varianten dezelfde referentie: de variant Koersvaste Middenweg in tabel 3.2. Bij standaard bouwtempo komt die in 2050 op 49 GW batterijen, 13 GW elektrolyse op land, 15 TWh waterstofopslag en 15,2 GW waterstofcentrales. Het bouwtempo verandert wanneer die capaciteit beschikbaar is. De benodigde leidingen, netaansluitingen en beschikbare laadstroom worden verondersteld; het rekenvoorbeeld controleert ze niet.', 'All four paths use the same storage and hydrogen reference: the Koersvaste Middenweg scenario in table 3.2. At the default pace it gives 49 GW of battery power, 13 GW of onshore electrolysis, 15 TWh of hydrogen storage and 15.2 GW of hydrogen power plants in 2050. Changing the pace changes when that capacity is available. The model assumes the necessary pipelines, grid connections and charging electricity instead of testing their availability.') }}</p>
      <p>{{ pick('De batterij begint voor 80% geladen. De waterstofreserve wordt begrensd door de beschikbare voorraadruimte én de hoeveelheid waterstof die de elektrolysers vooraf kunnen produceren. Het omzettingsrendement en het vermogen van de waterstofcentrale begrenzen de levering verder. De duur van de batterij en de omzettingsrendementen lopen tot 2050 geleidelijk naar de gekozen waarden. Het gereserveerde aandeel staat los van eventuele inzet voor industrie; er wordt tijdens het tekort niet bijgeladen. De jaarbalans telt opslag niet mee als nieuwe opwek en trekt het laadverbruik niet afzonderlijk af.', 'The battery starts 80% charged. The hydrogen reserve is limited by storage space and by how much the electrolysers can produce beforehand. Conversion efficiency and the power plants’ capacity further limit delivery. Battery duration and conversion efficiencies gradually reach their selected values in 2050. The reserved share is separate from any use by industry; there is no charging during the shortfall. The annual balance does not count storage as new generation or separately subtract its charging electricity.') }}</p>
      <p>{{ pick('B en D leveren vanaf 2030 geleidelijk meer warmte of andere diensten buiten het stroomnet. De opgegeven overname is netto: eventueel stroomgebruik voor productie of opslag is er al van afgetrokken. Het model specificeert die bronnen niet en rekent hun kosten en uitstoot niet door. Het simuleert ook geen afzonderlijke uren, netcongestie of gegarandeerde invoer.', 'From 2030, B and D gradually serve more heating or other needs outside the electricity grid. The assumed reduction is net of any electricity used to produce or store those carriers. The model does not specify those sources or estimate their costs and emissions. It also does not simulate individual hours, grid congestion or dependable imports.') }}</p>
    </details>
  </div>
</template>

<style scoped src="~/assets/css/energy-lab.css"></style>
