<script setup lang="ts">
import { firstYear, projectEnergyPaths } from '~/utils/energyTransitionPaths'

const props = defineProps<{
  locale: 'nl' | 'en'
  year: number
  paths: ReturnType<typeof projectEnergyPaths>
  names: string[]
  shortageHours: number
}>()
const pick = (nl: string, en: string) => props.locale === 'nl' ? nl : en
const format = (n: number) => new Intl.NumberFormat(props.locale === 'nl' ? 'nl-NL' : 'en-GB', { maximumFractionDigits: 2 }).format(n)
const pathId = ref('A')
const view = ref<'generation' | 'winter'>('generation')
const active = computed(() => props.paths.find(p => p.id === pathId.value) ?? props.paths[0]!)
const row = computed(() => active.value.years[props.year - firstYear]!)
const milestones = [2030, 2040, 2050, 2060]

const measures = computed(() => {
  const wind = { label: pick('Wind', 'Wind'), color: '#14665d' }
  const solar = { label: pick('Zon', 'Solar'), color: '#99491b', dash: '6 4' }
  const nuclear = { label: pick('Kernenergie', 'Nuclear'), color: '#445787', dash: '12 3 2 3', stepped: true }
  return view.value === 'generation'
    ? [{ id: 'windTWh', ...wind }, { id: 'solarTWh', ...solar }, { id: 'nuclearTWh', ...nuclear }] as const
    : [
        { id: 'windWinterGW', ...wind }, { id: 'nuclearWinterGW', ...nuclear },
        { id: 'batterySustainedGW', label: pick('Batterijen', 'Batteries'), color: '#a04725', dash: '5 3' },
        { id: 'hydrogenSustainedGW', label: pick('Waterstof naar stroom', 'Hydrogen to power'), color: '#805591', dash: '2 3' },
      ] as const
})
const series = computed(() => measures.value.map(m => ({ ...m, points: active.value.years.map(r => ({ year: r.year, value: r[m.id] })) })))
const capacity = computed(() => [
  { id: 'windGW', title: pick('Wind', 'Wind'), unit: 'GW' },
  { id: 'solarGW', title: pick('Zon', 'Solar'), unit: 'GW' },
  { id: 'nuclearGW', title: pick('Kerncentrales', 'Nuclear plants'), unit: 'GW' },
  { id: 'batteryGW', title: pick('Batterijen: vermogen', 'Batteries: power'), unit: 'GW' },
  { id: 'batteryGWh', title: pick('Batterijen: opslag', 'Batteries: stored energy'), unit: 'GWh' },
  { id: 'electrolyserGW', title: pick('Elektrolyse op land', 'Onshore electrolysis'), unit: 'GW' },
  { id: 'hydrogenStockTWh', title: pick('Waterstofopslag (onderwaarde)', 'Hydrogen storage capacity (LHV)'), unit: 'TWh' },
  { id: 'hydrogenTurbineGW', title: pick('Waterstofcentrales', 'Hydrogen power plants'), unit: 'GW' },
] as const)
const unit = computed(() => view.value === 'generation' ? 'TWh' : 'GW')
</script>

<template>
  <div class="energy-lab energy-technology">
    <div class="energy-select">
      <label>
        {{ pick('Strategie voor de uitsplitsing', 'Strategy to break down') }}
        <select v-model="pathId">
          <option v-for="(p, index) of paths" :key="p.id" :value="p.id">{{ p.id }} · {{ names[index] }}</option>
        </select>
      </label>
      <label>
        {{ pick('Vergelijk per technologie', 'Compare by technology') }}
        <select v-model="view">
          <option value="generation">{{ pick('Potentiële jaaropwek (TWh)', 'Potential annual generation (TWh)') }}</option>
          <option value="winter">{{ pick('Vermogen tijdens tekort (GW)', 'Power sustained during a shortfall (GW)') }}</option>
        </select>
      </label>
    </div>
    <p v-if="view === 'generation'" class="energy-detail">{{ pick('Batterijen en waterstof verschuiven beschikbare energie in de tijd en staan daarom in de tweede grafiek.', 'Batteries and hydrogen move available energy across time, so they appear in the second chart.') }}</p>
    <p v-else class="energy-detail">{{ pick('Een tekort van', 'A shortfall lasting') }} {{ shortageHours }} {{ pick('uur, zonder zon of laden tijdens het tekort. De getoonde bijdragen gelden zolang de aangenomen omstandigheden aanhouden.', 'hours, with no solar or recharging during the event. The contributions depend on the assumed conditions holding throughout.') }}</p>
    <EnergyTimelineChart :series="series" :year="year" :unit="unit" :locale="locale"
      :label="view === 'generation' ? pick('Jaaropwek per bron', 'Annual generation by source') : pick('Vermogen per bron tijdens tekort', 'Power by source during a shortfall')" />
    <div class="energy-table">
      <table>
        <caption>{{ pick('Bijdrage per technologie in', 'Contribution by technology in') }} {{ year }}</caption>
        <tbody>
          <tr v-for="item in measures" :key="item.id">
            <th scope="row"><i :style="{ color: item.color, borderTopStyle: 'dash' in item ? 'dashed' : 'solid' }" aria-hidden="true" />{{ item.label }}</th>
            <td>{{ format(row[item.id]) }} {{ unit }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <details class="energy-assumptions">
      <summary>{{ pick('Geïnstalleerd vermogen en opslag per decennium', 'Installed power and energy storage by decade') }}</summary>
      <div class="energy-table energy-milestones" tabindex="0" role="region" :aria-label="pick('Tabel met capaciteit per jaar', 'Table of capacity by year')">
        <table>
          <thead><tr><th scope="col">{{ pick('Technologie', 'Technology') }}</th><th v-for="y in milestones" :key="y" scope="col">{{ y }}</th></tr></thead>
          <tbody>
            <tr v-for="item in capacity" :key="item.id">
              <th scope="row">{{ item.title }} ({{ item.unit }})</th>
              <td v-for="y in milestones" :key="y">{{ format(active.years[y - firstYear]![item.id]) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </details>
  </div>
</template>

<style scoped src="~/assets/css/energy-lab.css"></style>
