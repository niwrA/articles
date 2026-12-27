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
const chartId = useId()
const phaseCurves = [
  { d: 'M 0 145 C 19 145 29 137 41 110 S 60 79 72 102 S 90 145 128 145 Z', x: 63, y: 94, color: '#496b91' },
  { d: 'M 66 145 C 87 145 94 119 100 82 S 109 40 115 56 S 126 145 166 145 Z', x: 110, y: 52, color: '#785594' },
  { d: 'M 96 145 C 128 145 143 92 167 57 S 210 8 230 36 S 262 91 276 117 S 310 145 331 145 Z', x: 205, y: 23, color: '#a25544' },
  { d: 'M 235 145 C 267 145 293 132 314 111 S 344 86 356 103 S 375 145 400 145 Z', x: 342, y: 94, color: '#44796b' }
] as const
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
const plotX = (v: number) => 35 + v * 3.15
const plotY = (v: number) => 157 - v * 1.37
const boundary = computed(() => Array.from({ length: 51 }, (_, i) => {
  const x = i * 2
  const y = (threshold - x) / (1 + coupling.value * x / 10000)
  return `${plotX(x)},${plotY(y)}`
}).join(' '))
const markerTransform = computed(() => `translate(${plotX(susceptibility.value)} ${plotY(load.value)})`)
const scoreBars = computed(() => [
  { label: t('Susceptibility', 'Vatbaarheid'), value: susceptibility.value, tone: 'group' },
  { label: t('Extra load', 'Extra belasting'), value: load.value, tone: 'combined' },
  { label: t('Interaction', 'Wederzijdse versterking'), value: interaction.value, tone: 'interaction' }
])

const prior = ref(50)
const experiments = [
  { id: 1, a: .8, b: .2, color: '#31695b' },
  { id: 2, a: .7, b: .55, color: '#785594' },
  { id: 3, a: .95, b: .45, color: '#a25544' }
]
const entropy = (p: number) => p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p)
function information(p: number, a: number, b: number) {
  return Math.max(0, entropy(p * a + (1 - p) * b) - p * entropy(a) - (1 - p) * entropy(b))
}
const gainY = (gain: number) => plotY(gain / 0.3 * 100)
const informationCurves = experiments.map(e => ({
  ...e, points: Array.from({ length: 101 }, (_, i) => `${plotX(i)},${gainY(information(i / 100, e.a, e.b)).toFixed(2)}`).join(' ')
}))
const ranked = computed(() => experiments.map(e => ({
  ...e, gain: information(prior.value / 100, e.a, e.b)
})).sort((a, b) => b.gain - a.gain || a.id - b.id))
</script>

<template>
  <div class="migraine-explorer">
    <template v-if="mode === 'phases'">
      <p class="kind">{{ t('Anatomy of an attack', 'Hoe een aanval verloopt') }}</p>
      <figure class="visual phase-visual">
        <svg viewBox="0 0 400 157" aria-hidden="true">
          <defs>
            <linearGradient v-for="(curve, i) in phaseCurves" :id="`${chartId}-phase-${i}`" :key="i" x2="0" y2="100%">
              <stop :stop-color="curve.color" stop-opacity=".85" />
              <stop offset="1" :stop-color="curve.color" stop-opacity=".20" />
            </linearGradient>
          </defs>
          <path class="gridline" d="M0 49H400 M0 81H400 M0 113H400" />
          <path class="axis" d="M0 145H400" />
          <path v-for="(curve, i) in phaseCurves" :key="i" :d="curve.d" :fill="`url(#${chartId}-phase-${i})`"
            :stroke="curve.color" :class="['phase-curve', { 'is-selected': activePhase === i }]" @click="activePhase = i" />
          <circle :cx="phaseCurves[activePhase]?.x" :cy="phaseCurves[activePhase]?.y" r="4" class="phase-point"
            :fill="phaseCurves[activePhase]?.color" />
        </svg>
        <div class="phase-key" role="group" :aria-label="t('Explore an attack phase', 'Verken een fase van de aanval')">
          <button v-for="([title], index) in phaseDetails" :key="title" type="button" class="phase-button"
            :style="{ '--phase-ink': phaseCurves[index]?.color }" :aria-pressed="activePhase === index" @click="activePhase = index">
            <span class="phase-dot" aria-hidden="true" />{{ title }}
          </button>
        </div>
        <figcaption class="context">{{ t('Illustrative progression. Phases can overlap or be absent; the curves don’t measure duration or severity.', 'Schematisch verloop. Fasen kunnen overlappen of ontbreken; de curves geven geen duur of ernst aan.') }}</figcaption>
      </figure>
      <div class="phase-detail" aria-live="polite" :style="{ '--phase-ink': phaseCurves[activePhase]?.color }">
        <strong>{{ phaseDetails[activePhase]?.[0] }}</strong>
        <p>{{ phaseDetails[activePhase]?.[1] }}</p>
      </div>
    </template>

    <template v-else-if="mode === 'mixture'">
      <p class="kind">{{ t('Illustration with invented percentages', 'Rekenvoorbeeld met verzonnen percentages') }}</p>
      <label class="control"><span>{{ t('Share of participants in the subgroup', 'Aandeel deelnemers in de subgroep') }}</span><output>{{ share }}%</output>
        <input v-model.number="share" type="range" min="0" max="100">
      </label>
      <label class="control"><span>{{ t('Response within the subgroup', 'Respons binnen de subgroep') }}</span><output>{{ response }}%</output>
        <input v-model.number="response" type="range" min="0" max="100">
      </label>
      <div class="visual response-visual" aria-live="polite">
        <div class="readout">
          <div><span>{{ t('Whole trial', 'Hele studie') }}</span><strong>{{ number(average, 1) }}%</strong></div>
          <div class="delta"><span>{{ t('Difference from placebo', 'Verschil met placebo') }}</span>
            <strong>{{ average > placebo ? '+' : '' }}{{ number(average - placebo, 1) }} <small>{{ t('percentage points', 'procentpunt') }}</small></strong></div>
        </div>
        <div class="chart-stack">
          <div v-for="row in responseBars" :key="row.tone" class="chart-row">
            <span>{{ row.label }}</span><strong>{{ number(row.value, 1) }}%</strong>
            <div class="track" aria-hidden="true">
              <div class="fill" :data-tone="row.tone" :style="{ width: row.value + '%' }" />
              <span class="placebo-marker" :style="{ left: placebo + '%' }" />
            </div>
          </div>
          <div class="scale-labels" aria-hidden="true"><span>0%</span><span>100%</span></div>
        </div>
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
      <div class="visual threshold-visual">
        <figure class="plot">
          <svg viewBox="0 0 375 181" aria-hidden="true">
            <rect x="35" y="20" width="315" height="137" rx="3" fill="#f3e8e1" />
            <polygon :points="`35,157 ${boundary}`" fill="#e1ede8" />
            <path class="gridline" d="M35 88.5H350 M192.5 20V157" />
            <path class="axis" d="M35 20V157H350" />
            <polyline :points="boundary" class="boundary" />
            <g :transform="markerTransform">
              <circle r="9" :fill="total >= threshold ? '#a25544' : '#31695b'" opacity=".2" />
              <circle r="4.3" :fill="total >= threshold ? '#a25544' : '#31695b'" stroke="white" stroke-width="1.5" />
            </g>
            <text x="30" y="24" text-anchor="end">100</text>
            <text x="30" y="160" text-anchor="end">0</text>
            <text x="35" y="174">0</text>
            <text x="350" y="174" text-anchor="end">100</text>
          </svg>
          <figcaption class="axis-caption">
            <span>{{ t('Horizontal: susceptibility', 'Horizontaal: vatbaarheid') }}</span>
            <span>{{ t('Vertical: additional load', 'Verticaal: extra belasting') }}</span>
          </figcaption>
        </figure>
        <div class="threshold-result" :class="{ 'is-above': total >= threshold }" aria-live="polite">
          <div class="readout">
            <div><span>{{ t('Combined score', 'Gecombineerde score') }}</span><strong>{{ number(total, 1) }}</strong></div>
            <div class="delta"><span>{{ t('Example threshold', 'Voorbeelddrempel') }}</span><strong>{{ threshold }}</strong></div>
          </div>
          <p>{{ total >= threshold ? t('At or above the threshold', 'Op of boven de drempel') : t('Below the threshold', 'Onder de drempel') }}</p>
        </div>
        <ul class="legend">
          <li v-for="row in scoreBars" :key="row.tone"><span :data-tone="row.tone" />{{ row.label }}: {{ number(row.value, 1) }}</li>
        </ul>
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
        <div v-for="card in visibleCards" :key="card.title" class="claim" :class="{ question: card.type === 'question' }">
          <span class="kind">{{ card.type === 'finding' ? t('Finding', 'Bevinding') : t('Open question', 'Open vraag') }}</span>
          <strong>{{ card.title }}</strong>
          <p>{{ card.body }} </p>
          <a v-if="card.ref" class="source" :href="'#ref-' + card.ref">{{ t('Reference', 'Bron') }} {{ card.ref }}</a>
        </div>
      </div>
    </template>

    <template v-else>
      <p class="kind">{{ t('Experiment design · invented probabilities', 'Experimenteel ontwerp · verzonnen kansen') }}</p>
      <label class="control"><span>{{ t('Starting probability of hypothesis A', 'Vooraf ingeschatte kans op hypothese A') }}</span><output>{{ prior }}%</output>
        <input v-model.number="prior" type="range" min="0" max="100">
      </label>
      <figure class="visual experiment-visual">
        <figcaption>{{ t('Expected information gain (bits)', 'Verwachte informatiewinst (bits)') }}</figcaption>
        <svg viewBox="0 0 375 181" aria-hidden="true">
          <g v-for="tick in [0, .1, .2, .3]" :key="tick">
            <line x1="35" x2="350" :y1="gainY(tick)" :y2="gainY(tick)" :class="tick === 0 ? 'axis' : 'gridline'" />
            <text x="30" :y="gainY(tick) + 4" text-anchor="end">{{ number(tick, 1) }}</text>
          </g>
          <line :x1="plotX(prior)" :x2="plotX(prior)" y1="20" y2="157" class="cursor" />
          <polyline v-for="entry in informationCurves" :key="entry.id" :points="entry.points" fill="none" :stroke="entry.color"
            :stroke-dasharray="entry.id === 2 ? '3 3' : entry.id === 3 ? '6 3' : undefined" class="curve" />
          <circle v-for="entry in ranked" :key="entry.id" :cx="plotX(prior)" :cy="gainY(entry.gain)" r="4"
            :fill="entry.color" stroke="white" stroke-width="1.4" />
          <text x="35" y="174">0%</text>
          <text x="192.5" y="174" text-anchor="middle">50%</text>
          <text x="350" y="174" text-anchor="end">100%</text>
        </svg>
        <p class="context">{{ t('Horizontal: starting probability of hypothesis A', 'Horizontaal: vooraf ingeschatte kans op hypothese A') }}</p>
      </figure>
      <ol class="rankings" :aria-label="t('Experiments ordered by expected gain', 'Experimenten op volgorde van verwachte winst')" aria-live="polite">
        <li v-for="entry in ranked" :key="entry.id" :style="{ '--experiment-ink': entry.color }">
          <div class="chart-row">
            <strong><span class="curve-key" :class="`key-${entry.id}`" aria-hidden="true" />{{ t('Experiment', 'Experiment') }} {{ entry.id }}</strong>
            <strong>{{ number(entry.gain, 3) }} bits</strong>
          </div>
          <p>{{ t('Chance of a positive result', 'Kans op een positieve uitslag') }}: A {{ number(entry.a * 100) }}% · B {{ number(entry.b * 100) }}%</p>
        </li>
      </ol>
      <p class="context">{{ t('At 0% or 100% the model starts with no uncertainty to remove. The starting probability and the two predictions determine how informative a result can be.', 'Bij 0% of 100% begint het model zonder onzekerheid. De vooraf ingeschatte kans en de twee voorspellingen bepalen hoeveel je van een uitslag kunt leren.') }}</p>
      <button class="reset" type="button" @click="prior = 50">{{ t('Reset example', 'Beginwaarde herstellen') }}</button>
    </template>
  </div>
</template>

<style scoped>
.migraine-explorer {
  --surface: #fff;
  --green: #31695b;
  --blue: #466a7e;
  --rust: #97503f;
  --grey: #677570;
  --line: #d7e1da;
  display: grid;
  min-width: 0;
  gap: .9rem;
  padding: .2rem clamp(.35rem, 1.65vw, .75rem);
  color: var(--ink, #152c26);
  font: 500 .9rem/1.5 system-ui, sans-serif;
}
.migraine-explorer :is(p, ul, ol, figure) { margin: 0; }
.kind { font-size: .69rem; font-weight: 780; letter-spacing: .1em; color: #3e5750; text-transform: uppercase; }
.context { color: #475b54; font-size: .79rem; }
.visual {
  min-width: 0;
  display: grid;
  gap: .75rem;
  padding: clamp(.65rem, 2.2vw, 1.15rem);
  border: 1px solid var(--line);
  border-radius: .8rem;
  background: linear-gradient(155deg, #fff 50%, #f3f7f3);
}
.visual svg { display: block; width: 100%; height: auto; overflow: visible; }
.visual svg text { fill: #40564f; font: 500 13px system-ui, sans-serif; }
.axis, .gridline { fill: none; stroke: #8d9e95; stroke-width: 1; }
.gridline { stroke: #d5dfd8; }
.boundary { fill: none; stroke: #546962; stroke-width: 1.5; stroke-dasharray: 4 3; }
.cursor { stroke: #60736a; stroke-width: 1.2; stroke-dasharray: 3 3; }
.curve { stroke-width: 2; stroke-linejoin: round; }
.phase-visual { background: linear-gradient(155deg, #fff 42%, #f8f6f0); gap: .35rem; }
.phase-curve { stroke-width: .8; opacity: .68; cursor: pointer; transition: opacity .16s ease, stroke-width .16s ease; }
.phase-curve.is-selected { stroke-width: 1.55; opacity: 1; }
.phase-point { stroke: #fff; stroke-width: 1.4; pointer-events: none; }
.phase-key { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: .25rem; }
button {
  color: inherit;
  font: inherit;
  border: 1px solid #b5c3bb;
  border-radius: .45rem;
  background: var(--surface);
  min-height: 44px;
  padding: .43rem .75rem;
  cursor: pointer;
}
button[aria-pressed="true"] { background: #203e34; color: #fff; border-color: #203e34; }
:is(button, input):focus-visible { outline: 2px solid #97503f; outline-offset: 3px; }
button.phase-button {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-content: center;
  align-items: center;
  gap: .12rem .32rem;
  min-width: 0;
  padding: .32rem .15rem;
  font-size: clamp(.64rem, 2.55vw, .84rem);
  font-weight: 680;
  border-color: transparent;
  background: transparent;
  color: var(--phase-ink, var(--ink));
}
button.phase-button[aria-pressed="true"] { border-color: var(--phase-ink); background: #fff; }
.phase-dot { width: .43rem; height: .43rem; flex: 0 0 .43rem; border-radius: 50%; background: currentColor; }
.phase-detail {
  display: grid;
  gap: .2rem;
  padding: .65rem .85rem;
  border-left: 3px solid var(--phase-ink);
  border-radius: .2rem .55rem .55rem .2rem;
  background: #fff;
}
.phase-detail strong { color: var(--phase-ink); }
.choices { display: flex; flex-wrap: wrap; gap: .35rem; }
.control, .chart-row { display: grid; grid-template-columns: minmax(0, 1fr) max-content; gap: .18rem .65rem; align-items: center; }
.control { font-weight: 630; }
.control output {
  min-width: 2.9rem;
  padding: .16rem .38rem;
  border-radius: .35rem;
  background: #e7efe8;
  color: #254c40;
  text-align: center;
}
.control output, .chart-row strong, .readout strong { font-variant-numeric: tabular-nums; }
.control input { grid-column: 1/-1; width: 100%; height: 28px; accent-color: var(--green); margin: 0; cursor: pointer; }
.readout { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .55rem; }
.readout > div { display: flex; flex-direction: column; justify-content: space-between; gap: .15rem; min-width: 0; }
.readout > div > span { color: #495e55; font-size: .75rem; }
.readout strong { color: #244e41; font-size: clamp(1.35rem, 4vw, 2rem); line-height: 1.05; letter-spacing: -.035em; }
.delta { border-left: 1px solid var(--line); padding-left: .65rem; }
.delta small { font-size: .73rem; font-weight: 600; letter-spacing: normal; }
.chart-stack { display: grid; gap: .45rem; }
.track { grid-column: 1/-1; position: relative; display: flex; background: #e4ebe6; height: .63rem; border-radius: .2rem; }
.fill { height: 100%; border-radius: .2rem; background: var(--grey); transition: width .14s ease; }
[data-tone="group"] { background: var(--blue); }
[data-tone="combined"] { background: var(--green); }
[data-tone="interaction"] { background: var(--rust); }
.placebo-marker { position: absolute; height: .95rem; top: -.16rem; border-left: 1px dashed #354d43; }
.scale-labels { display: flex; justify-content: space-between; color: #475b54; font-size: .67rem; }
.threshold-visual, .experiment-visual { background: var(--surface); }
.axis-caption { display: flex; flex-wrap: wrap; gap: .15rem .65rem; color: #475b54; font-size: .72rem; }
.threshold-result { display: grid; gap: .45rem; padding: .67rem .8rem; border-radius: .5rem; background: #e1ede8; }
.threshold-result.is-above { background: #f3e8e1; }
.threshold-result.is-above .readout > div:first-child strong { color: #854334; }
.threshold-result p { font-size: .8rem; }
.legend { display: flex; flex-wrap: wrap; gap: .25rem .75rem; list-style: none; padding: 0; font-size: .75rem; }
.legend li { margin: 0; }
.legend li span { display: inline-block; width: .53rem; height: .53rem; border-radius: .14rem; margin-right: .25rem; }
.reset { justify-self: start; font-size: .78rem; }
.claim-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr)); gap: .55rem; }
.claim {
  display: grid;
  align-content: start;
  gap: .35rem;
  padding: .75rem .85rem;
  border: 1px solid #cbded3;
  border-top: 3px solid var(--green);
  border-radius: .6rem;
  background: linear-gradient(158deg, #ebf4ee, #fff 75%);
}
.claim.question { border-color: #e4d7ce; border-top-color: var(--rust); background: linear-gradient(158deg, #f8ede7, #fff 75%); }
.claim.question .kind { color: #854334; }
.claim .source { justify-self: start; font-size: .8rem; }
.experiment-visual figcaption { color: #40564f; font-size: .8rem; font-weight: 700; }
.rankings { display: grid; gap: .45rem; padding-inline-start: 1.45rem; list-style: decimal; }
.rankings li { margin: 0; padding: .45rem .6rem; border: 1px solid var(--line); border-radius: .45rem; background: #fff; }
.rankings li::marker { color: #475b54; font-weight: 700; }
.rankings li p { font-size: .76rem; margin-top: .2rem; }
.curve-key { display: inline-block; vertical-align: middle; width: .9rem; margin-right: .3rem; border-top: 2px solid var(--experiment-ink); }
.key-2 { border-top-style: dotted; }
.key-3 { border-top-style: dashed; }
@media (prefers-reduced-motion: reduce) {
  .phase-curve, .fill { transition: none; }
}
</style>
