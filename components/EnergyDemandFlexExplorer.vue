<script setup lang="ts">
import { compareDemandFlexibility, demandFlexDefaults } from '~/utils/energyDemandFlexibility'

const props = withDefaults(defineProps<{ locale?: 'nl' | 'en' }>(), { locale: 'nl' })
const pick = (nl: string, en: string) => props.locale === 'nl' ? nl : en
const number = (n: number) => new Intl.NumberFormat(props.locale === 'nl' ? 'nl-NL' : 'en-GB', { maximumFractionDigits: 2 }).format(n)
const s = reactive({ ...demandFlexDefaults })
const r = computed(() => compareDemandFlexibility(s))
const hour = computed(() => pick('uur', 'h'))
const groups = computed(() => [
  { title: pick('Wagenpark, woon-werkverkeer en laadpunten', 'Fleet, commuting and chargers'), fields: [
    { key: 'fleetMillions', label: pick('Volledig elektrische auto’s', 'Battery electric cars'), min: 0, max: 10, step: 0.1, unit: pick('mln', 'million') },
    { key: 'normalConnectedPercent', label: pick('Normaal aangesloten én beschikbaar voor teruglevering', 'Normally plugged in and available to export'), min: 0, max: 50, step: 1, unit: '%' },
    { key: 'skippedCommutesThousands', label: pick('Autoritten van en naar werk die aan het begin vervallen', 'Round-trip car commutes avoided at the start'), min: 0, max: 1500, step: 10, unit: pick('× 1.000', '× 1,000') },
    { key: 'newlyConnectedPercent', label: pick('Van die auto’s: extra beschikbaar aan een laadpunt', 'Of those cars: additionally available at a charger'), min: 0, max: 100, step: 5, unit: '%' },
    { key: 'commuteKWh', label: pick('Accuverbruik per retourrit', 'Battery use per round trip'), min: 0, max: 20, step: 1, unit: 'kWh' },
    { key: 'exportableKWh', label: pick('Normaal leverbaar per auto, boven rijreserve', 'Normally exportable per car, above the driving reserve'), min: 0, max: 20, step: 1, unit: 'kWh' },
    { key: 'chargerKW', label: pick('Terugleververmogen per auto', 'Export power per car'), min: 1, max: 11, step: 0.5, unit: 'kW' },
    { key: 'gridExportCapGW', label: pick('Gezamenlijke grens voor teruglevering', 'Combined grid export limit'), min: 0, max: 6, step: 0.1, unit: 'GW' },
  ] },
  { title: pick('Besparen, uitstellen en weer opstarten', 'Avoiding, deferring and restarting demand'), fields: [
    { key: 'officesAvoidGW', label: pick('Minder stroom op kantoor door sluiting', 'Electricity avoided by closing offices'), min: 0, max: 1, step: 0.05, unit: 'GW' },
    { key: 'homesAddGW', label: pick('Extra stroom thuis', 'Extra household electricity'), min: 0, max: 1, step: 0.05, unit: 'GW' },
    { key: 'otherAvoidGW', label: pick('Ander verbruik dat helemaal vervalt', 'Other demand avoided altogether'), min: 0, max: 2, step: 0.05, unit: 'GW' },
    { key: 'normalDeferGW', label: pick('Uitgesteld met gewone prijssturing', 'Deferred under ordinary price response'), min: 0, max: 2, step: 0.05, unit: 'GW' },
    { key: 'extraDeferGW', label: pick('Extra uitgesteld met het tekortplan', 'Additionally deferred under the shortage plan'), min: 0, max: 2, step: 0.05, unit: 'GW' },
    { key: 'recoveryHours', label: pick('Uren om achterstand en laden in te halen', 'Hours to catch up on work and charging'), min: 2, max: 168, step: 2, unit: hour.value },
  ] },
] as const)
const methods = computed(() => [
  { id: 'reference', label: pick('Oorspronkelijk tekort', 'Original shortfall'), color: '#808c86' },
  { id: 'everyday', label: pick('Gewone prijssturing en V2G', 'Everyday price response and V2G'), color: '#397083' },
  { id: 'coordinated', label: pick('Met afgestemd tekortplan', 'With a coordinated shortage plan'), color: '#1e6858' },
] as const)
const rows = computed(() => [
  { key: 'avoidedGWh', label: pick('Netto stroomvraag die vervalt', 'Net electricity demand avoided'), unit: 'GWh' },
  { key: 'deferredGWh', label: pick('Uitgesteld werk, nog in te halen', 'Deferred work to catch up on'), unit: 'GWh' },
  { key: 'vehicles', label: pick('Aangesloten auto’s die kunnen leveren', 'Connected cars available to export'), unit: '' },
  { key: 'exportGW', label: pick('Maximaal EV-vermogen bij de start', 'Maximum EV power at the start'), unit: 'GW' },
  { key: 'evGWh', label: pick('Door auto’s geleverd tijdens het tekort', 'Supplied by cars during the shortfall'), unit: 'GWh' },
  { key: 'residualGWh', label: pick('Nog te dekken tijdens het tekort', 'Remaining energy to cover during the shortfall'), unit: 'GWh' },
  { key: 'recoveryGWh', label: pick('Inhaalwerk en EV-laden achteraf', 'Deferred work and EV recharging afterwards'), unit: 'GWh' },
  { key: 'clusteredGW', label: pick('Extra vraag bij inhalen in dezelfde twee uur', 'Extra demand if all recovery uses the same two hours'), unit: 'GW' },
  { key: 'spreadGW', label: pick('Extra vraag bij gespreid inhalen', 'Extra demand if recovery is spread out'), unit: 'GW' },
] as const)
const largest = computed(() => Math.max(1, ...methods.value.map(m => r.value[m.id].residualGWh)))
</script>

<template>
  <div class="energy-lab energy-demand-flex">
    <p class="energy-intro">{{ pick('Vergelijk drie manieren om hetzelfde denkbeeldige stroomtekort op te vangen. Probeer eerst twee uur, daarna een week. Auto’s kunnen hun voorraad tijdens het tekort maar één keer inzetten.', 'Compare three ways of handling the same hypothetical electricity shortfall. Try two hours, then a week. Cars can use their initial battery reserve only once during the event.') }}</p>
    <div class="event-buttons">
      <button class="energy-reset" type="button" :aria-pressed="s.shortageHours===2" @click="s.shortageHours=2">{{ pick('Twee uur', 'Two hours') }}</button>
      <button class="energy-reset" type="button" :aria-pressed="s.shortageHours===168" @click="s.shortageHours=168">{{ pick('Een week', 'One week') }}</button>
    </div>
    <div class="energy-controls">
      <label>
        <span>{{ pick('Aanvankelijk tekort', 'Initial shortfall') }}</span><output>{{ number(s.gapGW) }} GW</output>
        <input v-model.number="s.gapGW" type="range" min="0.5" max="10" step="0.5" :aria-label="pick('Aanvankelijk tekort', 'Initial shortfall')" :aria-valuetext="`${number(s.gapGW)} GW`">
      </label>
      <label>
        <span>{{ pick('Duur van het tekort', 'Duration of the shortfall') }}</span><output>{{ number(s.shortageHours) }} {{ hour }}</output>
        <input v-model.number="s.shortageHours" type="range" min="2" max="336" step="2" :aria-label="pick('Duur van het tekort', 'Duration of the shortfall')" :aria-valuetext="`${number(s.shortageHours)} ${hour}`">
      </label>
    </div>
    <details v-for="group in groups" :key="group.title" class="energy-assumptions">
      <summary>{{ group.title }}</summary>
      <div class="energy-controls">
        <label v-for="f in group.fields" :key="f.key">
          <span>{{ f.label }}</span><output>{{ number(s[f.key]) }} {{ f.unit }}</output>
          <input v-model.number="s[f.key]" type="range" :min="f.min" :max="f.max" :step="f.step" :aria-label="f.label" :aria-valuetext="`${number(s[f.key])} ${f.unit}`">
        </label>
      </div>
    </details>
    <h4>{{ pick('Nog te dekken tijdens het tekort', 'Remaining energy to cover during the shortfall') }}</h4>
    <div class="comparison-bars">
      <div v-for="m in methods" :key="m.id">
        <span>{{ m.label }}</span><strong>{{ number(r[m.id].residualGWh) }} GWh</strong>
        <div class="bar-track" aria-hidden="true"><div class="bar-value" :style="{width: `${100*r[m.id].residualGWh/largest}%`,background:m.color}"/></div>
      </div>
    </div>
    <p class="energy-detail">{{ pick('De vervallen ritten laten aan het begin', 'The avoided trips leave') }} <strong>{{ number(r.chargeLeftGWh) }} GWh</strong> {{ pick('in autoaccu’s achter. Het tekortplan bereikt', 'in the car batteries at the start. The shortage plan connects') }} <strong>{{ number(r.extraVehicles) }}</strong> {{ pick('extra auto’s; alleen hun bruikbare deel telt als extra voorraad voor het net.', 'additional cars; only their usable share counts as extra storage for the grid.') }}</p>
    <details class="energy-assumptions">
      <summary>{{ pick('Wat moet na het tekort worden ingehaald?', 'What has to be caught up after the shortfall?') }}</summary>
      <div class="energy-table flex-results" tabindex="0" role="region" :aria-label="pick('Uitkomsten van de twee aanpakken', 'Results for both approaches')">
        <table>
          <thead><tr><th scope="col">{{ pick('Uitkomst', 'Outcome') }}</th><th v-for="m in methods.slice(1)" :key="m.id" scope="col">{{ m.label }}</th></tr></thead>
          <tbody><tr v-for="row in rows" :key="row.key"><th scope="row">{{ row.label }}</th><td v-for="m in methods.slice(1)" :key="m.id">{{ number(r[m.id][row.key]) }} {{ row.unit }}</td></tr></tbody>
        </table>
      </div>
      <p class="energy-detail">{{ pick('Inhaalwerk komt terug als stroomvraag. Bij terugladen rekenen we ook de verliezen van de autoaccu mee. De twee tijdvensters tonen het gemiddelde gevraagde vermogen als je die energie in dat venster wilt leveren, niet of het net dat aankan.', 'Deferred work returns as electricity demand. Recharging also includes battery losses. The two time windows show the average power required to supply that energy in each window; they do not establish that the grid can deliver it.') }}</p>
    </details>
    <details class="energy-assumptions">
      <summary>{{ pick('Wat neemt dit model aan?', 'What does the model assume?') }}</summary>
      <p>{{ pick('Het tekort en de vraagverlaging zijn constant. De kantoor- en thuiswaarden zijn alleen elektriciteit, geen gasbesparing. De vervallen ritten tellen één keer aan het begin; voor hun extra acculading nemen we 90% rendement bij levering aan het net aan. Tijdens het tekort laden de auto’s niet bij; achteraf nemen we 85% laad-ontlaadrendement aan. Vermeden ritenergie wordt alleen via de extra beschikbare accuvoorraad meegenomen, niet nog eens als lagere vraag in het tekort. Het model toont geen landelijke prognose of wijkberekening.', 'The shortfall and demand reductions are constant. Office and household figures count electricity only. Avoided commutes count once at the start; we assume 90% discharge efficiency for that extra stored driving energy. Cars do not recharge during the event; replenishment assumes 85% round-trip efficiency. Avoided driving energy enters only through the extra available battery reserve; it is not also subtracted as a load reduction during the shortfall. The model is neither a national forecast nor a feeder-level calculation.') }}</p>
    </details>
    <button class="energy-reset" type="button" @click="Object.assign(s,demandFlexDefaults)">{{ pick('Standaardaannames herstellen', 'Restore default assumptions') }}</button>
  </div>
</template>

<style scoped src="~/assets/css/energy-lab.css"></style>
<style scoped>
.energy-demand-flex h4{margin:1rem 0 .45rem;font:700 1rem/1.3 system-ui,sans-serif}
.event-buttons{display:flex;gap:.45rem;flex-wrap:wrap}
.event-buttons [aria-pressed=true]{color:white;background:#1e6056;border-color:#1e6056}
.comparison-bars{display:grid;gap:.6rem;font-size:.86rem}
.comparison-bars>div{display:grid;grid-template-columns:1fr auto;gap:.15rem .5rem}
.bar-track{grid-column:1/-1;background:#e4e9e5;height:.44rem;border-radius:.2rem;overflow:hidden}
.bar-value{height:100%;border-radius:.2rem}
.flex-results table{min-width:17rem}
</style>
