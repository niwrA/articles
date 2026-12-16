<script setup lang="ts">
import { compareHeatRoutes, heatDefaults } from '~/utils/energyTransitionPaths'

const props = withDefaults(defineProps<{ locale?: 'en' | 'nl' }>(), { locale: 'nl' })
const pick = (nl: string, en: string) => props.locale === 'nl' ? nl : en
const format = (n: number) => new Intl.NumberFormat(props.locale === 'nl' ? 'nl-NL' : 'en-GB', { maximumFractionDigits: 2 }).format(n)
const settings = reactive({ ...heatDefaults })
const result = computed(() => compareHeatRoutes(settings))
const rows = computed(() => [
  { name: pick('Warmtepomp tijdens de kou', 'Heat pump during the cold spell'), ...result.value.direct },
  { name: pick('Vooraf opgeslagen warmte', 'Heat stored in advance'), ...result.value.heat },
  { name: pick('Vooraf geladen batterij', 'Battery charged in advance'), ...result.value.battery },
])
const controls = computed(() => [
  { key: 'heatGW', label: pick('Gelijktijdige warmtevraag', 'Simultaneous heat demand'), min: 1, max: 10, step: 0.5, unit: 'GW' },
  { key: 'durationHours', label: pick('Duur van de koude periode', 'Duration of the cold spell'), min: 4, max: 168, step: 4, unit: pick('uur', 'h') },
  { key: 'storedSharePercent', label: pick('Aandeel warmte uit opslag', 'Share of heat served by storage'), min: 0, max: 100, step: 5, unit: '%' },
  { key: 'chargeHours', label: pick('Beschikbare laadtijd vóór de kou', 'Time to charge before the cold spell'), min: 4, max: 168, step: 4, unit: pick('uur', 'h') },
  { key: 'coldCOP', label: pick('Rendement warmtepomp tijdens de kou', 'Heat pump COP during the cold spell'), min: 1, max: 5, step: .1, unit: 'COP' },
  { key: 'chargeCOP', label: pick('Rendement warmtepomp bij voorladen', 'Heat pump COP when charging in advance'), min: 1, max: 5, step: .1, unit: 'COP' },
  { key: 'heatRecoveryPercent', label: pick('Teruggewonnen deel van opgeslagen warmte', 'Fraction of stored heat recovered'), min: 50, max: 100, step: 1, unit: '%' },
  { key: 'batteryEfficiencyPercent', label: pick('Batterijrendement laden en ontladen', 'Battery round-trip efficiency'), min: 60, max: 100, step: 1, unit: '%' },
] as const)
</script>

<template>
  <div class="energy-lab">
    <p class="energy-intro">{{ pick('Vergelijk drie manieren om dezelfde hoeveelheid warmte te leveren. Een buffer verlaagt de gevraagde netcapaciteit tijdens de kou, maar moet vooraf geladen worden.', 'Compare three ways to deliver the same amount of heat. A buffer lowers the grid load during the cold spell, but it has to be charged beforehand.') }}</p>
    <div class="energy-controls">
      <label v-for="c in controls" :key="c.key">
        <span>{{ c.label }}</span><output>{{ format(settings[c.key]) }} {{ c.unit }}</output>
        <input v-model.number="settings[c.key]" type="range" :min="c.min" :max="c.max" :step="c.step" :aria-label="c.label" :aria-valuetext="`${format(settings[c.key])} ${c.unit}`">
      </label>
    </div>
    <button class="energy-reset" type="button" @click="Object.assign(settings, heatDefaults)">{{ pick('Standaardaannames herstellen', 'Restore default assumptions') }}</button>
    <div class="energy-table">
      <table>
        <caption>{{ pick('Drie routes voor', 'Three routes for') }} {{ format(result.totalHeatGWh) }} GWh {{ pick('geleverde warmte', 'of delivered heat') }}</caption>
        <thead><tr><th scope="col">{{ pick('Route', 'Route') }}</th><th scope="col">{{ pick('Stroom tijdens kou', 'Grid load during cold spell') }} (GW)</th><th scope="col">{{ pick('Voorladen', 'Advance charging') }} (GW)</th><th scope="col">{{ pick('Totaal stroom', 'Total electricity') }} (GWh)</th></tr></thead>
        <tbody>
          <tr v-for="r in rows" :key="r.name"><th scope="row">{{ r.name }}</th><td>{{ format(r.peakGW) }}</td><td>{{ format(r.chargeGW) }}</td><td>{{ format(r.totalElectricGWh) }}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="energy-detail">{{ pick('Voor de warmtebuffer moet je', 'The heat store needs') }} {{ format(result.heatToStoreGWh) }} GWh {{ pick('aan warmte laden. De batterij moet tijdens de kou', 'of heat charged into it. During the cold spell, the battery must deliver') }} {{ format(result.batteryDeliveredGWh) }} GWh {{ pick('aan stroom kunnen leveren.', 'of electricity.') }}</p>
    <details class="energy-assumptions">
      <summary>{{ pick('Hoe rekent dit model?', 'How does the model work?') }}</summary>
      <p>{{ pick('We houden de warmtevraag constant tijdens de koude periode. De COP is de hoeveelheid warmte die een warmtepomp per eenheid stroom levert. De warmtebuffer gebruikt de COP tijdens het voorladen; de batterij voedt de warmtepomp tijdens de kou en gebruikt dus de COP van dat moment. Voor beide routes delen we de benodigde laadenergie door de laadtijd voor het gemiddelde laadvermogen. Of het net die laadruimte heeft, rekent dit voorbeeld niet uit; ook kosten, temperatuurverloop en beperkingen van installaties blijven buiten beschouwing.', 'Heat demand stays constant through the cold spell. The COP is the amount of heat a heat pump delivers per unit of electricity. The heat store uses the COP during advance charging. The battery powers the heat pump during the cold spell, so that route uses the cold-weather COP. For both, average charging power is charge energy divided by available charging time. The calculation does not establish whether the grid has that spare capacity; it also leaves out costs, temperature changes and equipment limits.') }}</p>
    </details>
  </div>
</template>

<style scoped src="~/assets/css/energy-lab.css"></style>
