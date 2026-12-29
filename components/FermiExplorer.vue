<script setup lang="ts">
type Mode = 'travel' | 'galaxy' | 'signals' | 'impact' | 'survival'
const props = defineProps<{ locale: 'nl' | 'en'; mode: Mode }>()
const t = (en: string, nl: string) => props.locale === 'nl' ? nl : en
const id = useId()
const n = (v: number, digits = 0) => new Intl.NumberFormat(t('en-GB', 'nl-NL'), { maximumFractionDigits: digits }).format(v)
const power = (v: number) => 10 ** v
const year = (v: number) => n(v, 1) + t(' yr', ' jaar')
const duration = (v: number) => {
  const scale = [[1e9, t(' billion years',' miljard jaar')], [1e6, t(' million years',' miljoen jaar')]] as const
  const unit = scale.find(([x]) => Math.abs(v) >= x)
  return unit ? n(v / unit[0], 2) + unit[1] : year(v)
}
const ly = (v: number) => n(v, 1) + t(' ly', ' lj')
const decimal = (x: number) => x > 0 && x < 1e-6 ? x.toExponential(2).replace('.', t('.', ',')) : n(x, 7)
const percent = (x: number) => {
  const p = x*100
  if (p > 99.9999999 && x < 1) return '≈100%'
  if (p > 0 && p < .1) return decimal(Number(p.toPrecision(3))) + '%'
  return n(p, p >= 99.95 ? 7 : 2) + '%'
}
const speed = (x: number) => n(x * 100, 4) + '% c'
const initial = {
  distance: 3, speed: -3, count: 6, lifetime: 4, reach: 3,
  separation: 3, signalLife: 2.7, lag: 2, beta: 90, failure: 4, mission: 4
}
const v = reactive({ ...initial })
const control = (key: keyof typeof initial, label: string, value: string, min: number, max: number, step = .1) =>
  ({ key, label, value, min, max, step })
const controls = computed(() => ({
  travel: [
    control('distance', t('Distance','Afstand'), ly(power(v.distance)), 0, 5),
    control('speed', t('Cruise speed','Kruissnelheid'), speed(power(v.speed)), -5, Math.log10(.5), .01)
  ],
  galaxy: [
    control('count', t('Civilisations that arise over ten billion years','Beschavingen die in tien miljard jaar ontstaan'), n(Math.round(power(v.count))), 2, 8),
    control('lifetime', t('Detectable lifetime','Detecteerbare levensduur'), duration(Math.round(power(v.lifetime))), 2, 7),
    control('reach', t('Detection range','Detectiebereik'), ly(Math.round(power(v.reach))), 1, 5)
  ],
  signals: [
    control('separation', t('Distance between A and B','Afstand tussen A en B'), ly(separation.value), 2, 4),
    control('signalLife', t('Active lifetime of A and B','Actieve levensduur van A en B'), duration(life.value), 2, 4.3),
    control('lag', t('B starts relative to A','B begint ten opzichte van A'), (lag.value > 0 ? '+' : '') + duration(lag.value), -5, 5)
  ],
  impact: [control('beta', t('Cruise speed','Kruissnelheid'), speed(v.beta / 100), 1, 99, 1)],
  survival: [
    control('failure', t('Annual chance of irrecoverable failure','Jaarlijkse kans op onherstelbaar falen'), t('1 in ', '1 op ') + n(Math.round(power(v.failure))), 3, 7),
    control('mission', t('Elapsed time aboard','Verstreken tijd aan boord'), duration(mission.value), 2, 6)
  ]
})[props.mode])
function reset() { for (const { key } of controls.value) v[key] = initial[key] }

const travel = computed(() => {
  const d = power(v.distance)
  return [
    { label: t('Signal, one way','Signaal, enkele reis'), value: d, color: '#81d8c5' },
    { label: t('Signal and reply','Signaal en antwoord'), value: 2*d, color: '#aebae7' },
    { label: t('Spacecraft, one way','Ruimteschip, enkele reis'), value: d / power(v.speed), color: '#f3bd83' }
  ]
})
const travelWidth = (x: number) => 3 + 97 * Math.log10(x) / Math.log10(travel.value[2]!.value)
const R = 50_000, E = 26_000
const reach = computed(() => Math.round(power(v.reach)))
function areaFraction(r: number) {
  if (r >= E + R) return 1
  if (r <= R - E) return (r/R)**2
  const clip = (x: number) => Math.min(1, Math.max(-1, x))
  const a = r*r*Math.acos(clip((E*E+r*r-R*R)/(2*E*r)))
  const b = R*R*Math.acos(clip((E*E+R*R-r*r)/(2*E*R)))
  const c = .5*Math.sqrt((-E+r+R)*(E+r-R)*(E-r+R)*(E+r+R))
  return (a+b-c)/(Math.PI*R*R)
}
const galaxyCount = computed(() => power(v.count)*power(v.lifetime)/1e10)
const localCount = computed(() => galaxyCount.value*areaFraction(reach.value))
const galaxyChance = computed(() => -Math.expm1(-localCount.value))
const stars = Array.from({length: 230}, (_, i) => {
  const r = 112*Math.sqrt((i+.5)/230), theta = i*2.39996323
  return { x: 190 + r*Math.cos(theta), y: 120 + r*Math.sin(theta), r: i%19===0 ? 1.3 : .63, opacity: .2+(i*19%10)/20 }
})

const separation = computed(() => Math.round(power(v.separation)))
const life = computed(() => Math.round(power(v.signalLife)))
const lag = computed(() => Math.round(v.lag * separation.value))
const d = separation, l = life, b = lag
const signalRows = computed(() => [
  { label: t('A transmits / listens','A zendt / luistert'), from: 0, to:l.value, color:'#81d8c5' },
  { label: t('B’s signal at A','Signaal van B bij A'), from:b.value+d.value, to:b.value+d.value+l.value, color:'#aebae7' },
  { label: t('B transmits / listens','B zendt / luistert'), from:b.value, to:b.value+l.value, color:'#f3bd83' },
  { label: t('A’s signal at B','Signaal van A bij B'), from:d.value, to:d.value+l.value, color:'#aebae7' }
])
const rangeStart = computed(() => Math.min(0,b.value))
const rangeEnd = computed(() => Math.max(l.value+d.value,b.value+l.value+d.value))
const onTimeline = (x: number) => 100*(x-rangeStart.value)/(rangeEnd.value-rangeStart.value)
const overlaps = (a: number,z: number,c: number,y: number) => Math.max(a,c)<Math.min(z,y)
const detections = computed(() => [
  { label:t('B can detect A','B kan A waarnemen'), possible:overlaps(d.value,d.value+l.value,b.value,b.value+l.value) },
  { label:t('A can detect B','A kan B waarnemen'), possible:overlaps(b.value+d.value,b.value+d.value+l.value,0,l.value) },
  { label:t('A can receive a reply to its own signal','A kan antwoord krijgen op het eigen signaal'), possible:overlaps(d.value,l.value-d.value,b.value,b.value+l.value) }
])

const c = 299_792_458
function motion(beta: number) {
  const gamma = 1/Math.sqrt(1-beta*beta)
  return { gamma, perKg:(gamma-1)*c*c, impact:(gamma-1)*c*c*1e-6, aboard:1000/(beta*gamma) }
}
const relativistic = computed(() => motion(v.beta / 100))
const energy = (x: number) => {
  const units = [[1e18, 'EJ'], [1e15, 'PJ'], [1e12, 'TJ'], [1e9, 'GJ'], [1e6, 'MJ']] as const
  const [base, unit] = units.find(([a]) => x >= a) ?? [1, 'J']
  return n(x/base, 2) + ' ' + unit
}
const prob = computed(() => 10 ** (-v.failure))
const mission = computed(() => Math.round(power(v.mission)))
const survival = (x: number) => Math.exp(x * Math.log1p(-prob.value))
const harmless = computed(() => survival(mission.value))
const plotX = (f: number) => 39 + 273*f
const plotY = (f: number) => 126 - 105*f
const fracImpact = (k: number) => (Math.log10(motion(k/100).impact)-6)/6
const impactCurve = Array.from({length:99},(_,i) => `${plotX(i/98)},${plotY(fracImpact(i+1)).toFixed(2)}`).join(' ')
const survivalCurve = computed(() => Array.from({length:101},(_,i) => {
  const f = i/100
  return `${plotX(f)},${plotY(survival(f*mission.value)).toFixed(2)}`
}).join(' '))
</script>

<template>
  <div class="fermi-lab">
    <div class="lab-controls">
      <label v-for="item in controls" :key="item.key">
        <span>{{ item.label }}</span>
        <span class="lab-value">{{ item.value }}</span>
        <input v-model.number="v[item.key]" type="range" :min="item.min" :max="item.max" :step="item.step"
          :aria-label="item.label" :aria-valuetext="item.value">
      </label>
    </div>

    <div v-if="mode === 'travel'" class="sky travel" aria-live="polite">
      <div v-for="row in travel" :key="row.label" class="lane">
        <span>{{ row.label }}</span><strong>{{ duration(row.value) }}</strong>
        <div class="line" aria-hidden="true"><i :style="{width: travelWidth(row.value) + '%', background:row.color}" /></div>
      </div>
      <p>{{ t('Logarithmic time scale. Travel assumes a constant speed and omits acceleration and braking.', 'Logaritmische tijdschaal. De reisberekening gaat uit van constante snelheid, zonder versnellen of afremmen.') }}</p>
    </div>

    <template v-else-if="mode === 'galaxy'">
      <figure class="sky sky-figure">
        <svg viewBox="0 0 380 240" aria-hidden="true">
          <defs><clipPath :id="id+'-disc'"><circle cx="190" cy="120" r="112" /></clipPath></defs>
          <circle cx="190" cy="120" r="112" fill="#222f4b" stroke="#6980a2" />
          <circle cx="190" cy="120" r="56" fill="none" stroke="#51637f" stroke-dasharray="3 5" />
          <circle v-for="(star,i) in stars" :key="i" :cx="star.x" :cy="star.y" :r="star.r" :opacity="star.opacity" fill="#d2def2" />
          <circle :cx="190+112*E/R" cy="120" :r="112*reach/R" :clip-path="'url(#'+id+'-disc)'"
            fill="#70ddbc" fill-opacity=".29" stroke="#85e5c7" stroke-width="1.25" />
          <circle cx="190" cy="120" r="2.2" fill="#eadbaf" />
          <circle :cx="190+112*E/R" cy="120" r="3" fill="#fff5c9" stroke="#171e2b" stroke-width=".8" />
        </svg>
        <figcaption>{{ t('Face-on model of the Milky Way. The bright marker is Earth; green shows the part of the disc within range. The stars are decorative.', 'Bovenaanzicht van de Melkweg in het model. De heldere stip is de aarde; groen toont het deel van de schijf binnen bereik. De sterren zijn illustratief.') }}</figcaption>
      </figure>
      <div class="lab-metrics" aria-live="polite">
        <div><span>{{ t('Expected in the galaxy','Verwacht in de Melkweg') }}</span><strong>{{ decimal(galaxyCount) }}</strong></div>
        <div><span>{{ t('Expected within range','Verwacht binnen bereik') }}</span><strong>{{ decimal(localCount) }}</strong></div>
        <div><span>{{ t('Chance of at least one within range','Kans op minstens één binnen bereik') }}</span><strong>{{ localCount > 20 ? '≈100%' : percent(galaxyChance) }}</strong></div>
      </div>
      <p class="lab-note">{{ t('Hypothetical model with perfect detection inside the selected range. Expected counts need not be whole numbers.', 'Hypothetisch model met perfecte detectie binnen het gekozen bereik. Verwachtingswaarden hoeven geen hele getallen te zijn.') }}</p>
    </template>

    <template v-else-if="mode === 'signals'">
      <div class="sky timeline">
        <div v-for="row in signalRows" :key="row.label" class="lane">
          <span>{{ row.label }}</span><strong>{{ n(row.from) }} → {{ year(row.to) }}</strong>
          <div class="line" aria-hidden="true"><i :style="{ marginLeft:onTimeline(row.from)+'%', width:(onTimeline(row.to)-onTimeline(row.from))+'%', background:row.color }" /></div>
        </div>
        <p>{{ t('All four lanes share the same timeline; A starts at year zero.', 'Alle vier de banen delen dezelfde tijdlijn; A begint in jaar nul.') }}</p>
      </div>
      <div class="signal-results" aria-live="polite">
        <div v-for="item in detections" :key="item.label"><span>{{ item.label }}</span><strong :data-possible="item.possible">{{ item.possible ? t('Yes','Ja') : t('No','Nee') }}</strong></div>
      </div>
    </template>

    <template v-else>
      <figure class="sky sky-figure">
        <svg viewBox="0 0 335 150" aria-hidden="true">
          <path d="M39 21H312 M39 56H312 M39 91H312" class="plot-grid" />
          <path d="M39 21V126H312" class="plot-axis" />
          <polyline :points="mode === 'impact' ? impactCurve : survivalCurve" class="plot-curve" />
          <circle :cx="mode === 'impact' ? plotX((v.beta-1)/98) : plotX(1)" :cy="mode === 'impact' ? plotY(fracImpact(v.beta)) : plotY(harmless)" r="4" fill="#f3bd83" />
          <text x="34" y="25" text-anchor="end">{{ mode === 'impact' ? '1 TJ' : '100%' }}</text>
          <text x="34" y="130" text-anchor="end">{{ mode === 'impact' ? '1 MJ' : '0%' }}</text>
          <text x="39" y="143">{{ mode === 'impact' ? '1% c' : year(0) }}</text>
          <text x="312" y="143" text-anchor="end">{{ mode === 'impact' ? '99% c' : duration(mission) }}</text>
        </svg>
        <figcaption>{{ mode === 'impact' ? t('Collision energy of a 1 mg particle versus cruise speed. Energy is on a logarithmic scale.', 'Botsingsenergie van een deeltje van 1 mg tegenover de kruissnelheid. De energieschaal is logaritmisch.') : t('Chance of reaching each point in the mission without irrecoverable failure.', 'Kans om elk moment van de missie zonder onherstelbaar falen te bereiken.') }}</figcaption>
      </figure>
      <div v-if="mode === 'impact'" class="lab-metrics" aria-live="polite">
        <div><span>{{ t('Impact of a 1 mg particle','Impact van een deeltje van 1 mg') }}</span><strong>{{ energy(relativistic.impact) }}</strong></div>
        <div><span>{{ t('Kinetic energy per kg of ship','Bewegingsenergie per kg schip') }}</span><strong>{{ energy(relativistic.perKg) }}</strong></div>
        <div><span>{{ t('Time aboard across 1,000 ly','Tijd aan boord over 1.000 lj') }}</span><strong>{{ duration(relativistic.aboard) }}</strong></div>
      </div>
      <div v-else class="lab-metrics" aria-live="polite">
        <div><span>{{ t('Annual reliability','Jaarlijkse betrouwbaarheid') }}</span><strong>{{ percent(1-prob) }}</strong></div>
        <div><span>{{ t('Mission completed','Missie voltooid') }}</span><strong>{{ harmless === 0 ? '≈0%' : percent(harmless) }}</strong></div>
        <div><span>{{ t('Irrecoverable failure','Onherstelbaar falen') }}</span><strong>{{ percent(-Math.expm1(mission*Math.log1p(-prob))) }}</strong></div>
      </div>
    </template>
    <button class="lab-reset" type="button" @click="reset">{{ t('Reset model','Beginwaarden herstellen') }}</button>
  </div>
</template>

<style scoped>
.fermi-lab{display:grid;min-width:0;gap:.85rem;padding:.7rem clamp(.55rem,2vw,1.05rem);font:500 .9rem/1.5 system-ui,sans-serif;color:#192e28}
.fermi-lab :is(figure,p){margin:0}.lab-controls{display:grid;gap:.45rem}.lab-controls label,.lane,.signal-results>div{display:grid;grid-template-columns:minmax(0,1fr) max-content;gap:.22rem .65rem;align-items:center}
.lab-controls label{font-weight:620}.lab-controls input{grid-column:1/-1;width:100%;margin:0;min-height:28px;accent-color:#346a59;cursor:pointer}
.lab-value{background:#e5eee7;color:#244b3e;font-weight:720;border-radius:.35rem;padding:.16rem .38rem;font-variant-numeric:tabular-nums}
.sky{padding:clamp(.65rem,2vw,1rem);min-width:0;border-radius:.72rem;background:linear-gradient(145deg,#172137,#222c43);color:#eaf1f8;display:grid;gap:.65rem}
.sky :is(figcaption,p){color:#c6d5e8;font-size:.78rem}.sky svg{width:100%;display:block;max-height:300px;overflow:visible}.sky svg text{fill:#e2edfa;font:500 10px system-ui,sans-serif}
.plot-grid,.plot-axis,.plot-curve{fill:none;stroke:#596981;stroke-width:1}.plot-axis{stroke:#aebdd4}.plot-curve{stroke:#81d8c5;stroke-width:2.4;stroke-linejoin:round}
.lane{font-size:.78rem}.lane strong{white-space:nowrap;font-variant-numeric:tabular-nums}.line{grid-column:1/-1;background:#3a465e;border-radius:.18rem;height:.53rem}.line i{display:block;border-radius:inherit;height:100%}
.lab-metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,8.6rem),1fr));gap:.45rem}
.lab-metrics>div,.signal-results>div{border:1px solid #d5e0d9;background:#fff;border-radius:.48rem;padding:.55rem .65rem}
.lab-metrics>div{display:grid;align-content:space-between;gap:.2rem}.lab-metrics span{font-size:.76rem;color:#40574d}.lab-metrics strong{font-size:clamp(1.05rem,3vw,1.45rem);line-height:1.15;color:#255c4b;font-variant-numeric:tabular-nums}
.signal-results{display:grid;gap:.32rem}.signal-results strong{color:#8f4936}.signal-results strong[data-possible="true"]{color:#22614d}
.lab-note{font-size:.78rem;color:#475c54}.lab-reset{justify-self:start;min-height:44px;background:white;border:1px solid #b5c3bb;border-radius:.45rem;padding:.45rem .7rem;font:inherit;font-size:.8rem;cursor:pointer;color:inherit}
:is(button,input):focus-visible{outline:2px solid #97503f;outline-offset:3px}
</style>
