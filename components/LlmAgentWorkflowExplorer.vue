<script setup lang="ts">
import { agentWorkflowExamples, workflowRoles, workflowSteps, type WorkflowRole } from '~/assets/llm/agent-workflows'

import { agentWorkflowExamplesEn, workflowRolesEn } from '~/assets/llm/agent-workflows-en'

const props = withDefaults(defineProps<{ locale?: 'nl' | 'en' }>(), { locale: 'nl' })
const en = computed(() => props.locale === 'en')
const examples = computed(() => en.value ? agentWorkflowExamplesEn : agentWorkflowExamples)
const roleSet = computed(() => en.value ? workflowRolesEn : workflowRoles)
const selected = ref(agentWorkflowExamples[0]!.id)
const alternative = ref(false)
const index = ref(0)
const example = computed(() => examples.value.find(item => item.id === selected.value)!)
const steps = computed(() => workflowSteps(example.value, alternative.value))
const step = computed(() => steps.value[index.value]!)
const roles = computed(() => Object.entries(roleSet.value) as [WorkflowRole, { label: string; analogy: string; color: string }][])

function chooseExample(id: string) {
  selected.value = id
  alternative.value = false
  index.value = 0
}
function chooseRoute(value: boolean) {
  alternative.value = value
  index.value = Math.min(index.value, example.value.alternative.at, steps.value.length - 1)
}
function move(delta: number) {
  index.value = Math.max(0, Math.min(steps.value.length - 1, index.value + delta))
}
</script>

<template>
  <div class="workflow-lab">
    <div class="workflow-top">
      <div class="workflow-intro">
        <h3>{{ en ? 'Choose an assignment' : 'Kies een opdracht' }}</h3>
        <p>{{ en ? 'Follow information and actions through the assistant’s digital body.' : 'Volg de informatie en de handelingen door het digitale lichaam van de assistent.' }}</p>
      </div>
      <div class="scenario-grid" role="group" :aria-label="en ? 'Example assignment' : 'Voorbeeldopdracht'">
        <button v-for="item in examples" :key="item.id" type="button" class="scenario" :aria-pressed="selected === item.id" @click="chooseExample(item.id)">
          <strong>{{ item.label }}</strong>
          <span>{{ item.subtitle }}</span>
        </button>
      </div>
    </div>

    <div class="workflow-prompt">
      <span class="eyebrow">{{ en ? 'Your question' : 'Jouw vraag' }}</span>
      <p>“{{ example.prompt }}”</p>
    </div>

    <div class="route-options" role="group" :aria-label="en ? 'Task path' : 'Verloop van de opdracht'">
      <button type="button" :aria-pressed="!alternative" @click="chooseRoute(false)">{{ en ? 'Normal path' : 'Normaal verloop' }}</button>
      <button type="button" :aria-pressed="alternative" @click="chooseRoute(true)">{{ example.alternative.label }}</button>
    </div>

    <div class="workflow-progress" :aria-label="en ? 'Progress' : 'Voortgang'" role="progressbar" :aria-valuenow="index + 1" :aria-valuemax="steps.length" :aria-valuemin="0">
      <div :style="{ width: ((index + 1) / steps.length * 100) + '%' }" />
    </div>
    <div class="workflow-body">
      <nav class="step-nav" :aria-label="en ? 'Task steps' : 'Stappen in de taak'">
        <button v-for="(item, i) in steps" :key="i" type="button" :aria-current="i === index ? 'step' : undefined" @click="index = i">
          <span class="step-number">{{ i + 1 }}</span>
          <span>{{ item.title }}</span>
        </button>
      </nav>
      <section class="step-card" :aria-label="en ? 'Current step' : 'Huidige stap'">
        <div class="step-counter">{{ en ? 'Step' : 'Stap' }} {{ index + 1 }} {{ en ? 'of' : 'van' }} {{ steps.length }}</div>
        <div class="transfer" :aria-label="en ? 'Information transfer' : 'Informatieoverdracht'">
          <div class="transfer-role" :style="{ '--role-color': roleSet[step.from].color }">
            <span>{{ en ? 'From' : 'Van' }}</span>
            <strong>{{ roleSet[step.from].label }}</strong>
            <small>{{ roleSet[step.from].analogy }}</small>
          </div>
          <span class="transfer-arrow" aria-hidden="true">→</span>
          <div class="transfer-role" :style="{ '--role-color': roleSet[step.to].color }">
            <span>{{ en ? 'To' : 'Naar' }}</span>
            <strong>{{ roleSet[step.to].label }}</strong>
            <small>{{ roleSet[step.to].analogy }}</small>
          </div>
        </div>
        <h4 aria-live="polite">{{ step.title }}</h4>
        <p class="step-detail">{{ step.detail }}</p>
        <div class="step-data"><span class="eyebrow">{{ en ? 'Input' : 'Invoer' }}</span><p>{{ step.input }}</p></div>
        <div class="step-data result"><span class="eyebrow">{{ en ? 'Outcome and transfer' : 'Uitkomst en overdracht' }}</span><p>{{ step.output }}</p></div>
        <div class="step-controls">
          <button type="button" :disabled="index === 0" @click="move(-1)">{{ en ? '← Previous' : '← Vorige' }}</button>
          <button v-if="index < steps.length - 1" type="button" class="next" @click="move(1)">{{ en ? 'Next →' : 'Volgende →' }}</button>
          <button v-else type="button" class="next" @click="index = 0">{{ en ? 'Restart ↺' : 'Opnieuw ↺' }}</button>
        </div>
      </section>
    </div>
    <div class="role-strip" :aria-label="en ? 'Assistant components' : 'Onderdelen van de assistent'">
      <div v-for="[id, role] in roles" :key="id" class="role-chip" :class="{ active: id === step.from || id === step.to }" :style="{ '--role-color': role.color }">
        <span class="role-dot" /><span><strong>{{ role.label }}</strong><small>{{ role.analogy }}</small></span>
      </div>
    </div>
    <div class="workflow-insight">
      <strong>{{ en ? 'What does this example demonstrate?' : 'Wat laat dit voorbeeld zien?' }}</strong>
      <p>{{ example.insight }}</p>
    </div>
    <p class="simulation-note">{{ en ? 'Schematic simulation: no real information is retrieved or action performed.' : 'Schematische simulatie: er wordt geen echte informatie opgehaald of handeling uitgevoerd.' }}</p>
  </div>
</template>

<style scoped>
.workflow-lab { --ink:#243035; --muted:#52666b; color:var(--ink); background:#f7f9f8; padding:clamp(.65rem,2.4vw,1.25rem); border:1px solid #d9e3df; border-radius:16px; font-size:.94rem; line-height:1.55; }
.workflow-lab * { box-sizing:border-box; }
.workflow-lab :is(h3,h4,p) { margin:0; color:inherit; }
.workflow-lab button { font:inherit; color:inherit; cursor:pointer; text-align:left; border:1px solid #d6e0dd; background:#fff; border-radius:9px; transition:background .16s,border-color .16s; }
.workflow-lab button:focus-visible { outline:3px solid #829d9b; outline-offset:2px; }
.workflow-lab button:hover:not(:disabled) { border-color:#698b86; background:#eff5f2; }
.workflow-intro h3 { font-size:1.12rem; font-weight:700; margin-bottom:.3rem; }
.workflow-intro p { font-size:.88rem; color:var(--muted); }
.scenario-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:7px; margin-top:.85rem; }
.scenario { display:flex; flex-direction:column; gap:2px; padding:.65rem .75rem; min-width:0; }
.scenario strong { font-size:.9rem; line-height:1.3; }
.scenario span { color:var(--muted); font-size:.74rem; line-height:1.35; }
.workflow-lab .scenario[aria-pressed=true] { border-color:#47766d; background:#e2eee8; box-shadow:inset 3px 0 0 #47766d; }
.workflow-prompt { margin-top:1rem; padding:.8rem 1rem; background:#273e42; color:#f8fbf9; border-radius:10px; }
.workflow-prompt p { font-size:.98rem; margin-top:.2rem; }
.eyebrow { font-size:.71rem; font-weight:700; text-transform:uppercase; letter-spacing:.075em; }
.workflow-prompt .eyebrow { color:#bcd8d0; }
.route-options { display:flex; gap:7px; flex-wrap:wrap; margin-top:.85rem; }
.route-options button { padding:.45rem .7rem; font-size:.79rem; }
.route-options button[aria-pressed=true] { background:#366c67; color:white; border-color:#366c67; font-weight:650; }
.workflow-progress { background:#dce7e2; height:5px; border-radius:4px; overflow:hidden; margin:1rem 0 .85rem; }
.workflow-progress div { height:100%; background:#47766d; transition:width .25s ease; }
.workflow-body { display:grid; grid-template-columns:minmax(0, 1fr) minmax(0, 1.65fr); gap:.7rem; align-items:start; }
.step-nav { display:flex; flex-direction:column; gap:4px; }
.step-nav button { display:flex; align-items:flex-start; gap:.45rem; border-color:transparent; background:transparent; padding:.48rem .3rem; line-height:1.32; font-size:.77rem; }
.step-nav button[aria-current=step] { background:#e3ede8; border-color:#adc7bd; font-weight:650; }
.step-number { flex:none; width:1.4rem; height:1.4rem; border-radius:50%; background:#e1e9e5; color:#3e615b; display:grid; place-items:center; font-size:.69rem; font-weight:700; margin-top:-1px; }
.step-nav button[aria-current=step] .step-number { background:#366c67; color:white; }
.step-card { min-width:0; border:1px solid #d6e0dd; border-radius:11px; background:#fff; padding:clamp(.75rem,2vw,1.15rem); }
.step-counter { font-size:.74rem; font-weight:600; color:var(--muted); margin-bottom:.6rem; }
.transfer { display:grid; grid-template-columns:minmax(0,1fr) 1.4rem minmax(0,1fr); align-items:center; gap:5px; margin-bottom:1rem; }
.transfer-role { padding:.5rem .55rem; min-width:0; border-left:3px solid var(--role-color); background:#f1f4f3; border-radius:5px; display:flex; flex-direction:column; gap:1px; overflow-wrap:anywhere; }
.transfer-role > span { font-size:.67rem; text-transform:uppercase; letter-spacing:.05em; color:var(--muted); }
.transfer-role strong { color:var(--role-color); font-size:.9rem; }
.transfer-role small { font-size:.68rem; color:var(--muted); line-height:1.3; }
.transfer-arrow { text-align:center; font-size:1.25rem; color:#567b73; font-weight:700; }
.step-card h4 { font-size:1.08rem; line-height:1.35; font-weight:700; margin-bottom:.5rem; }
.step-detail { font-size:.87rem; margin-bottom:.9rem!important; }
.step-data { background:#f1f4f3; border-radius:7px; padding:.65rem .7rem; margin-top:.45rem; }
.step-data p { font-size:.82rem; margin-top:.2rem; overflow-wrap:anywhere; }
.step-data .eyebrow { color:var(--muted); }
.step-data.result { background:#e8f1ec; }
.step-controls { display:flex; justify-content:space-between; gap:.6rem; margin-top:1rem; }
.step-controls button { font-size:.77rem; padding:.5rem .65rem; }
.step-controls button.next { background:#366c67; color:white; border-color:#366c67; font-weight:600; }
.step-controls button.next:hover { background:#285a55; color:white; }
.step-controls button:disabled { opacity:.42; cursor:default; }
.role-strip { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:6px; margin:1rem 0; }
.role-chip { display:flex; gap:7px; align-items:flex-start; color:var(--muted); border:1px solid #dbe3df; border-radius:7px; padding:.4rem .45rem; min-width:0; opacity:.72; }
.role-chip.active { opacity:1; background:#fff; border-color:var(--role-color); }
.role-dot { width:8px; height:8px; background:var(--role-color); border-radius:50%; margin-top:5px; flex:none; }
.role-chip strong,.role-chip small { display:block; line-height:1.3; overflow-wrap:anywhere; }
.role-chip strong { color:var(--role-color); font-size:.78rem; }
.role-chip small { font-size:.68rem; margin-top:2px; }
.workflow-insight { border-left:3px solid #47766d; padding:.15rem .65rem; }
.workflow-insight strong { font-size:.85rem; }
.workflow-insight p { font-size:.86rem; margin-top:.2rem; }
.simulation-note { color:var(--muted)!important; font-size:.72rem; margin-top:.8rem!important; }
@media(max-width:600px) {
  .workflow-body { grid-template-columns:1fr; }
  .step-nav { display:grid; grid-template-columns:repeat(auto-fit,minmax(30px,1fr)); gap:4px; }
  .step-nav button { justify-content:center; padding:.4rem .12rem; }
  .step-nav button > span:last-child { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); }
  .step-nav .step-number { margin:0; }
  .role-strip { grid-template-columns:repeat(2,minmax(0,1fr)); }
  .scenario { padding:.55rem .5rem; }
}
@media(prefers-reduced-motion:reduce) { .workflow-lab * { transition:none; } }
</style>
