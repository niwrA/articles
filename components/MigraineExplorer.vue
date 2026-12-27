<script setup lang="ts">
const props = defineProps<{
  locale: 'nl' | 'en'
  mode: 'phases' | 'mixture' | 'threshold' | 'evidence' | 'experiment'
}>()
const nl = computed(() => props.locale === 'nl')
const t = (en: string, dutch: string) => nl.value ? dutch : en
const number = (value: number, digits = 0) => new Intl.NumberFormat(nl.value ? 'nl-NL' : 'en-GB', {
  maximumFractionDigits: digits
}).format(value)
const activePhase = ref(0)
const filter = ref<'all' | 'finding' | 'question'>('all')
const phaseDetails = computed(() => [
  [t('Prodrome', 'Prodroom'), t('Fatigue, yawning or cravings can appear before the headache. A symptom that arrives early can be mistaken for a trigger.', 'Vermoeidheid, gapen of trek kunnen vóór de hoofdpijn optreden. Een vroeg symptoom kan daardoor op een aanleiding lijken.')],
  [t('Aura', 'Aura'), t('Some people experience temporary visual, sensory or language symptoms. Aura can occur before or during a headache, or without one.', 'Sommige mensen ervaren tijdelijke veranderingen in zien, voelen of spreken. Aura kan vóór of tijdens de hoofdpijn optreden, of zonder hoofdpijn.')],
  [t('Headache', 'Hoofdpijn'), t('The pain may come with nausea and sensitivity to light, sound or ordinary movement. Symptoms and timing vary.', 'De pijn kan samengaan met misselijkheid en gevoeligheid voor licht, geluid of gewone bewegingen. Klachten en timing verschillen per aanval.')],
  [t('Postdrome', 'Herstelfase'), t('Fatigue or difficulty concentrating may persist after the pain subsides. Counting only the hours of headache misses this part of the burden.', 'Vermoeidheid of moeite met concentreren kan blijven nadat de pijn is afgenomen. Wie alleen de uren met hoofdpijn telt, mist dit deel van de belasting.')]
])
const claimCards = computed(() => [
  { type: 'finding', title: t('Genetic associations', 'Genetische verbanden'), body: t('A genome-wide study found migraine risk signals near genes related to the CGRP pathway. This points to a line of inquiry; it does not identify what initiates an attack.', 'Een genoomstudie vond risicosignalen bij genen die verband houden met de CGRP-route. Dat geeft een aanknopingspunt zonder de aanleiding van een aanval vast te stellen.'), ref: 4 },
  { type: 'finding', title: t('An intervention changes an outcome', 'Een ingreep verandert een uitkomst'), body: t('In the PRODROME trial, blocking the CGRP receptor changed progression to moderate or severe headache in selected attacks.', 'In de PRODROME-studie beïnvloedde blokkade van de CGRP-receptor of geselecteerde aanvallen tot matige of ernstige hoofdpijn leidden.'), ref: 11 },
  { type: 'question', title: t('Which process starts when?', 'Welk proces begint wanneer?'), body: t('Can measurements before symptoms distinguish what starts an attack from a downstream process that sustains it? Compare samples taken before, during and between attacks in the same participants.', 'Kunnen metingen vóór klachten onderscheid maken tussen het begin van de aanval en een proces dat de aanval in stand houdt? Vergelijk metingen vóór, tijdens en tussen aanvallen bij dezelfde deelnemers.') },
  { type: 'question', title: t('Who responds, and why?', 'Wie reageert, en waarom?'), body: t('Could a baseline measure predict who benefits from a CGRP intervention in a new cohort? Define the marker in advance and include a comparison group.', 'Kan een meting vooraf voorspellen wie in een nieuwe groep baat heeft bij een ingreep op CGRP? Leg de marker vooraf vast en neem een vergelijkingsgroep op.') }
])
const visibleCards = computed(() => claimCards.value.filter(card => filter.value === 'all' || card.type === filter.value))

const share = ref(25)
const response = ref(80)
const placebo = 20
const average = computed(() => (share.value * response.value + (100 - share.value) * placebo) / 100)
const responseBars = computed(() => [
  { label: t('Targeted subgroup', 'Subgroep'), value: response.value, tone: 'group' },
  { label: t('Whole trial', 'Hele studie'), value: average.value, tone: 'combined' },
  { label: t('Placebo', 'Placebo'), value: placebo, tone: 'baseline' }
])

const susceptibility = ref(45)
const load = ref(30)
const coupling = ref(30)
const interaction = computed(() => coupling.value * susceptibility.value * load.value / 10000)
const total = computed(() => susceptibility.value + load.value + interaction.value)
const threshold = 100
const scale = 300
const scoreBars = computed(() => [
  { label: t('Susceptibility', 'Vatbaarheid'), value: susceptibility.value, tone: 'group' },
  { label: t('Extra load', 'Extra belasting'), value: load.value, tone: 'combined' },
  { label: t('Interaction', 'Wederzijdse versterking'), value: interaction.value, tone: 'interaction' }
])

const prior = ref(50)
const experiments = [{ id: 1, a: .8, b: .2 }, { id: 2, a: .7, b: .55 }, { id: 3, a: .95, b: .45 }]
const entropy = (p: number) => p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p)
const ranked = computed(() => experiments.map(e => {
  const p = prior.value / 100
  const mixture = p * e.a + (1 - p) * e.b
  const gain = Math.max(0, entropy(mixture) - p * entropy(e.a) - (1 - p) * entropy(e.b))
  return { ...e, gain }
}).sort((a, b) => b.gain - a.gain || a.id - b.id))
</script>

<template>
  <div class="migraine-explorer">
    <template v-if="mode === 'phases'">
      <p class="kind">{{ t('Clinical description', 'Klinische beschrijving') }}</p>
      <div class="choices" role="group" :aria-label="t('Attack phase', 'Fase van de aanval')">
        <button v-for="([title], index) in phaseDetails" :key="title" type="button" :aria-pressed="activePhase === index" @click="activePhase = index">{{ title }}</button>
      </div>
      <div class="result" aria-live="polite">
        <strong>{{ phaseDetails[activePhase]?.[0] }}</strong>
        <p>{{ phaseDetails[activePhase]?.[1] }}</p>
      </div>
      <p class="context">{{ t('Phases can overlap or be absent. This sequence does not identify a migraine attack.', 'Fasen kunnen overlappen of ontbreken. Je kunt met deze indeling geen aanval herkennen.') }}</p>
    </template>

    <template v-else-if="mode === 'mixture'">
      <p class="kind">{{ t('Illustration with invented percentages', 'Rekenvoorbeeld met verzonnen percentages') }}</p>
      <label class="control"><span>{{ t('Share of participants in the subgroup', 'Aandeel deelnemers in de subgroep') }}</span><output>{{ share }}%</output>
        <input v-model.number="share" type="range" min="0" max="100">
      </label>
      <label class="control"><span>{{ t('Response within the subgroup', 'Respons binnen de subgroep') }}</span><output>{{ response }}%</output>
        <input v-model.number="response" type="range" min="0" max="100">
      </label>
      <div class="result" aria-live="polite">
        <div v-for="row in responseBars" :key="row.tone" class="chart-row">
          <span>{{ row.label }}</span><strong>{{ number(row.value, 1) }}%</strong>
          <div class="track" aria-hidden="true"><div class="fill" :data-tone="row.tone" :style="{ width: row.value + '%' }" /></div>
        </div>
        <p>{{ t('Difference from placebo', 'Verschil met placebo') }}: <strong>{{ average > placebo ? '+' : '' }}{{ number(average - placebo, 1) }} {{ t('percentage points', 'procentpunt') }}</strong></p>
      </div>
      <p class="context">{{ t('In this illustration, the response outside the subgroup and to placebo stays at 20%. The average weights each group by its size.', 'In dit voorbeeld blijven de respons buiten de subgroep en de placeborespons op 20%. Iedere groep telt mee naar grootte.') }}</p>
      <button class="reset" type="button" @click="share = 25; response = 80">{{ t('Reset example', 'Beginwaarden herstellen') }}</button>
    </template>

    <template v-else-if="mode === 'threshold'">
      <p class="kind">{{ t('Conceptual model · invented units', 'Conceptueel model · verzonnen eenheden') }}</p>
      <label class="control"><span>{{ t('Baseline susceptibility', 'Uitgangsniveau vatbaarheid') }}</span><output>{{ susceptibility }}</output>
        <input v-model.number="susceptibility" type="range" min="0" max="100">
      </label>
      <label class="control"><span>{{ t('Additional load', 'Extra belasting') }}</span><output>{{ load }}</output>
        <input v-model.number="load" type="range" min="0" max="100">
      </label>
      <label class="control"><span>{{ t('Strength of interaction', 'Sterkte van de wisselwerking') }}</span><output>{{ coupling }}%</output>
        <input v-model.number="coupling" type="range" min="0" max="100">
      </label>
      <div class="result" aria-live="polite">
        <div class="track threshold-track" aria-hidden="true">
          <div v-for="row in scoreBars" :key="row.tone" class="fill" :data-tone="row.tone" :style="{ width: (100 * row.value / scale) + '%' }" />
          <span class="threshold-mark" :style="{ left: (100 * threshold / scale) + '%' }" />
        </div>
        <ul class="legend">
          <li v-for="row in scoreBars" :key="row.tone"><span :data-tone="row.tone" />{{ row.label }}: {{ number(row.value, 1) }}</li>
        </ul>
        <p><strong>{{ t('Combined score', 'Gecombineerde score') }}: {{ number(total, 1) }}.</strong> {{ total >= threshold ? t('At or above the example threshold (100).', 'Op of boven de voorbeelddrempel (100).') : t('Below the example threshold (100).', 'Onder de voorbeelddrempel (100).') }}</p>
      </div>
      <p class="context">{{ t('The interaction equals susceptibility × load × coupling fraction ÷ 100. The model makes no personal or clinical prediction.', 'De wisselwerking is vatbaarheid × belasting × versterkingsfactor als fractie ÷ 100. Het model geeft geen persoonlijke of klinische voorspelling.') }}</p>
      <button class="reset" type="button" @click="susceptibility = 45; load = 30; coupling = 30">{{ t('Reset example', 'Beginwaarden herstellen') }}</button>
    </template>

    <template v-else-if="mode === 'evidence'">
      <p class="kind">{{ t('Published results and research questions', 'Gepubliceerde uitkomsten en onderzoeksvragen') }}</p>
      <div class="choices" role="group" :aria-label="t('Evidence filter', 'Bewijs filteren')">
        <button type="button" :aria-pressed="filter === 'all'" @click="filter = 'all'">{{ t('All', 'Alles') }}</button>
        <button type="button" :aria-pressed="filter === 'finding'" @click="filter = 'finding'">{{ t('Findings', 'Bevindingen') }}</button>
        <button type="button" :aria-pressed="filter === 'question'" @click="filter = 'question'">{{ t('Open questions', 'Open vragen') }}</button>
      </div>
      <div class="claim-grid" aria-live="polite">
        <div v-for="card in visibleCards" :key="card.title" class="result claim" :class="{ question: card.type === 'question' }">
          <span class="kind">{{ card.type === 'finding' ? t('Finding', 'Bevinding') : t('Open question', 'Open vraag') }}</span>
          <strong>{{ card.title }}</strong>
          <p>{{ card.body }} <a v-if="card.ref" :href="'#ref-' + card.ref">{{ t('Reference', 'Bron') }} {{ card.ref }}</a></p>
        </div>
      </div>
    </template>

    <template v-else>
      <p class="kind">{{ t('Experiment design · invented probabilities', 'Experimenteel ontwerp · verzonnen kansen') }}</p>
      <label class="control"><span>{{ t('Starting probability of hypothesis A', 'Vooraf ingeschatte kans op hypothese A') }}</span><output>{{ prior }}%</output>
        <input v-model.number="prior" type="range" min="0" max="100">
      </label>
      <ol class="result rankings" aria-live="polite">
        <li v-for="entry in ranked" :key="entry.id">
          <div class="chart-row">
            <strong>{{ t('Experiment', 'Experiment') }} {{ entry.id }}</strong>
            <strong>{{ number(entry.gain, 3) }} {{ t('bits', 'bits') }}</strong>
            <div class="track" aria-hidden="true"><div class="fill" data-tone="combined" :style="{ width: (100 * entry.gain) + '%' }" /></div>
          </div>
          <p>{{ t('Chance of a positive result', 'Kans op een positieve uitslag') }}: A {{ number(entry.a * 100) }}% · B {{ number(entry.b * 100) }}%</p>
        </li>
      </ol>
      <p class="context">{{ t('The bars show how much uncertainty each experiment removes on average, on a fixed scale from 0 to 1 bit. At 0% or 100% the model starts with no uncertainty to remove.', 'De balken tonen hoeveel onzekerheid iedere proef gemiddeld wegneemt, op een vaste schaal van 0 tot 1 bit. Bij 0% of 100% begint het model zonder onzekerheid.') }}</p>
      <button class="reset" type="button" @click="prior = 50">{{ t('Reset example', 'Beginwaarde herstellen') }}</button>
    </template>
  </div>
</template>

<style scoped>
.migraine-explorer{--surface:#fff;--green:#31695b;--blue:#466a7e;--rust:#97503f;--grey:#677570;display:grid;gap:.8rem;color:var(--ink,#152c26);font:500 .92rem/1.5 system-ui,sans-serif}
.migraine-explorer :is(p,ul,ol){margin:0}
.kind{font-size:.72rem;font-weight:750;letter-spacing:.07em;color:#3e5750;text-transform:uppercase}
.choices{display:flex;flex-wrap:wrap;gap:.42rem}
button{color:inherit;font:inherit;border:1px solid #aebeb6;border-radius:.3rem;background:var(--surface);padding:.5rem .75rem;min-height:44px;cursor:pointer}
button[aria-pressed="true"]{background:#203e34;color:white;border-color:#203e34}
:is(button,input):focus-visible{outline:2px solid #97503f;outline-offset:3px}
.result{display:grid;gap:.55rem;min-width:0;background:var(--surface);padding:.85rem 1rem;border:1px solid #d5ded8;border-radius:.3rem}
.context{color:#485d55;font-size:.83rem}
.control,.chart-row{display:grid;grid-template-columns:minmax(0,1fr) max-content;gap:.1rem .75rem;align-items:center}
.control output,.chart-row strong{font-variant-numeric:tabular-nums}
.control input{grid-column:1/-1;width:100%;height:28px;accent-color:var(--green);margin:0;cursor:pointer}
.track{grid-column:1/-1;position:relative;display:flex;background:#e4e9e5;height:.65rem;border-radius:.2rem}
.fill{height:100%;border-radius:.2rem;background:var(--grey)}
[data-tone="group"]{background:var(--blue)}[data-tone="combined"]{background:var(--green)}[data-tone="interaction"]{background:var(--rust)}
.threshold-mark{position:absolute;width:0;border-left:2px solid #182a24;height:1.05rem;top:-.2rem}
.legend{display:flex;flex-wrap:wrap;gap:.28rem .8rem;list-style:none;padding:0;font-size:.78rem}
.legend li{margin:0}.legend li span{display:inline-block;width:.58rem;height:.58rem;border-radius:.12rem;margin-right:.3rem}
.reset{justify-self:start}
.claim-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));gap:.55rem}
.claim{align-content:start;border-inline-start:3px solid var(--green)}
.claim.question{border-inline-start-color:var(--rust)}
.rankings{padding-inline-start:2rem;list-style:decimal}
.rankings li{padding:.35rem 0;margin:0}
.rankings li p{font-size:.79rem;margin-top:.3rem}
</style>
