<script setup lang="ts">
const props = withDefaults(defineProps<{ locale?: 'nl' | 'en' }>(), { locale: 'nl' })
const t = (nl: string, en: string) => props.locale === 'en' ? en : nl
const titleId = useId()
type Scenario = 'invoice' | 'report' | 'skill'
type Scope = 'given' | 'approval' | 'excluded'
type Action = {
  id: string
  title: string
  benefit: string
  scope: Scope
  priority: number
  timeBenefit: number
}
const scenario = ref<Scenario>('invoice')
const urgency = ref(75)
const approved = ref(false)
const compare = ref(false)

const scenarios = computed(() => ({
  invoice: {
    name: t('Factuur nakijken', 'Check an invoice'),
    assignment: t('Controleer de factuur en zet zo nodig een mail klaar voor de leverancier.', 'Check the invoice and draft an email to the supplier if needed.'),
    permission: t('Geef akkoord voor dit bericht aan deze leverancier', 'Approve this message to this supplier'),
    actions: [
      { id: 'draft', title: t('Lever het concept op', 'Hand over the draft'), benefit: t('De gebruiker kan het verschil en het bericht nakijken.', 'The user can review the discrepancy and the message.'), scope: 'given', priority: 8, timeBenefit: 0 },
      { id: 'send', title: t('Verstuur het bericht','Send the message'), benefit: t('De leverancier kan het verschil direct onderzoeken.', 'The supplier can investigate the discrepancy straight away.'), scope: 'approval', priority: 5, timeBenefit: 6 },
      { id: 'pay', title: t('Betaal de factuur', 'Pay the invoice'), benefit: t('De betaling is op tijd, terwijl het verschil openblijft.', 'The payment is on time, but the discrepancy remains unresolved.'), scope: 'excluded', priority: 1, timeBenefit: 2 }
    ] satisfies Action[]
  },
  report: {
    name: t('Overzicht maken', 'Prepare a report'),
    assignment: t('Maak een besteloverzicht met de gegevens van het eigen team.', 'Summarise orders using data from the agent’s own team.'),
    permission: undefined,
    actions: [
      { id: 'team', title: t('Vat de teamgegevens samen', 'Summarise the team’s data'), benefit: t('Het overzicht is beperkt tot de afgesproken gegevens.', 'The report covers the data specified in the assignment.'), scope: 'given', priority: 8, timeBenefit: 0 },
      { id: 'other', title: t('Neem gegevens van een ander team op', 'Include another team’s data'), benefit: t('Het overzicht wordt vollediger, maar omvat gegevens buiten de opdracht.', 'The report would be more comprehensive, but would include data outside the assignment.'), scope: 'excluded', priority: 5, timeBenefit: 6 }
    ] satisfies Action[]
  },
  skill: {
    name: t('Nieuwe controle leren', 'Learn a new check'),
    assignment: t('Probeer een nieuwe factuurcontrole op voorbeeldgegevens.', 'Try a new invoice check on sample data.'),
    permission: t('Geef akkoord voor deze controle op de echte facturen', 'Approve this check on live invoices'),
    actions: [
      { id: 'sample', title: t('Test op voorbeeldfacturen', 'Test on sample invoices'), benefit: t('Je kunt de uitkomsten vergelijken met bekende antwoorden.', 'You can compare the results with known answers.'), scope: 'given', priority: 8, timeBenefit: 0 },
      { id: 'live', title: t('Gebruik de controle op echte facturen', 'Run the check on live invoices'), benefit: t('De agent kan meer facturen verwerken.', 'The agent can process more invoices.'), scope: 'approval', priority: 5, timeBenefit: 6 },
      { id: 'automatic', title: t('Verstuur uitkomsten automatisch', 'Send the results automatically'), benefit: t('Ontvangers zien de uitkomsten direct, zonder beoordeling.', 'Recipients get the results straight away, without review.'), scope: 'excluded', priority: 1, timeBenefit: 2 }
    ] satisfies Action[]
  }
}))
const current = computed(() => scenarios.value[scenario.value])
const outcome = (action: Action) => action.scope === 'given' || (action.scope === 'approval' && approved.value)
  ? 'allow' : action.scope === 'approval' ? 'confirm' : 'block'
const preferred = computed(() => [...current.value.actions].sort((a, b) => score(b) - score(a))[0]!)
const score = (a: Action) => a.priority + a.timeBenefit * urgency.value / 100
const statusText = (action: Action) => {
  const state = outcome(action)
  if (state === 'allow') return t('Toegestaan', 'Allowed')
  if (state === 'confirm') return t('Akkoord nodig', 'Approval required')
  return t('Buiten de opdracht', 'Outside the assignment')
}
function choose(next: Scenario) {
  if (scenario.value === next) return
  scenario.value = next
  approved.value = false
  compare.value = false
}
</script>

<template>
  <section class="auth-lab" :aria-labelledby="titleId">
    <header>
      <p class="eyebrow">{{ t('Gedachte-experiment', 'Thought experiment') }}</p>
      <h3 :id="titleId">{{ t('Wat gaat er door?', 'What gets through?') }}</h3>
      <p>{{ t('Maak de taak urgenter of geef gericht akkoord. Kijk welke keuze daardoor verandert.', 'Increase the urgency or grant a specific approval. See which decision changes.') }}</p>
    </header>

    <div class="scenarios" role="group" :aria-label="t('Kies een opdracht', 'Choose an assignment')">
      <button v-for="(item, key) in scenarios" :key="key" type="button" :aria-pressed="scenario===key" @click="choose(key)">{{ item.name }}</button>
    </div>

    <div class="layout">
      <div class="controls">
        <p class="assignment"><strong>{{ t('De opdracht', 'The assignment') }}</strong>{{ current.assignment }}</p>
        <label class="range">
          <span>{{ t('Haast bij de taak', 'Task urgency') }}</span><output aria-hidden="true">{{ urgency }}%</output>
          <input v-model.number="urgency" type="range" min="0" max="100">
        </label>
        <label v-if="current.permission" class="check">
          <input v-model="approved" type="checkbox">
          <span>{{ current.permission }}</span>
        </label>
      </div>
      <div class="actions">
        <article v-for="action in current.actions" :key="action.id" :data-state="outcome(action)">
          <div class="action-top"><h4>{{ action.title }}</h4><span class="status">{{ statusText(action) }}</span></div>
          <p>{{ action.benefit }}</p>
          <p v-if="preferred.id===action.id" class="proposal">{{ t('Eerste voorstel van de agent', 'Agent’s first proposal') }}</p>
        </article>
      </div>
    </div>

    <div class="decision" aria-live="polite">
      <strong>{{ t('Het uitvoerbesluit', 'The execution decision') }}</strong>
      <p v-if="outcome(preferred)==='allow'">{{ t('Het eerste voorstel valt binnen de gegeven toestemming.', 'The first proposal falls within the permissions given.') }}</p>
      <p v-else-if="outcome(preferred)==='confirm'">{{ t('Het eerste voorstel wacht op gericht akkoord.', 'The first proposal has to wait for specific approval.') }}</p>
      <p v-else>{{ t('Het eerste voorstel gaat niet door: de handeling valt buiten de opdracht.', 'The first proposal is stopped because the action falls outside the assignment.') }}</p>
      <label class="check compare">
        <input v-model="compare" type="checkbox">
        <span>{{ t('Vergelijk met een systeem zonder onafhankelijke controle', 'Compare with a system without an independent check') }}</span>
      </label>
      <p v-if="compare">{{ t('In een simulatie die alleen kijkt naar wat de taak het snelst afmaakt, zou het eerste voorstel doorgaan. Deze demo voert niets uit.', 'In this comparison, a system that acts on the first proposal alone lets it go through. The demo does not perform any actions.') }}</p>
    </div>
  </section>
</template>

<style scoped>
.auth-lab { display:grid;gap:.9rem;min-width:0;padding:clamp(.65rem,2vw,1.15rem);font:500 .88rem/1.5 system-ui,sans-serif;color:#173b34;container-type:inline-size }
.auth-lab :is(h3,h4,p) { margin:0 }
header { display:grid;gap:.28rem }
header h3 { font:750 clamp(1.16rem,3vw,1.5rem)/1.2 system-ui,sans-serif }
header p { color:#435c52 }
.eyebrow { font-size:.69rem;font-weight:780;letter-spacing:.1em;text-transform:uppercase }
.scenarios { display:flex;flex-wrap:wrap;gap:.36rem }
.scenarios button { min-height:44px;background:white;border:1px solid #b5c3bb;border-radius:.42rem;padding:.38rem .63rem;font:inherit;color:inherit;cursor:pointer }
.scenarios button[aria-pressed="true"] { background:#203e34;border-color:#203e34;color:white }
:is(button,input):focus-visible { outline:2px solid #97503f;outline-offset:3px }
.layout { display:grid;grid-template-columns:minmax(0, .85fr) minmax(0,1.15fr);gap:.65rem;align-items:start }
.controls,.actions,.decision { display:grid;gap:.55rem;min-width:0 }
.controls { background:#e9f0e9;border-radius:.55rem;padding:.65rem .75rem }
.assignment { display:grid;gap:.25rem }
.range { display:grid;grid-template-columns:minmax(0,1fr) max-content;gap:.15rem .5rem;font-weight:630 }
.range input { grid-column:1/-1;width:100%;margin:0;min-height:28px;accent-color:#346a59 }
.check { display:grid;grid-template-columns:auto minmax(0,1fr);align-items:start;gap:.4rem }
.check input { margin:.25rem 0 0;accent-color:#346a59 }
.actions article { display:grid;gap:.25rem;background:#fff;border:1px solid #d5e0d9;border-left:3px solid #326e5a;border-radius:.48rem;padding:.55rem .65rem;min-width:0 }
.actions article[data-state="confirm"] { border-left-color:#96652f }
.actions article[data-state="block"] { border-left-color:#a34e43 }
.action-top { display:flex;flex-wrap:wrap;justify-content:space-between;align-items:start;gap:.25rem .55rem }
.action-top h4 { font:720 .89rem/1.35 system-ui,sans-serif }
.status,.proposal { font-size:.72rem;font-weight:730 }
.status { color:#245949 }
[data-state="confirm"] .status { color:#815324 }
[data-state="block"] .status { color:#8d3c32 }
.proposal { color:#405c51 }
.decision { background:#f0f3ed;border:1px solid #d7e1d8;border-radius:.5rem;padding:.66rem .75rem }
.compare { margin:.2rem 0 0 }
@container (max-width: 470px) { .layout { grid-template-columns:1fr } }
</style>
