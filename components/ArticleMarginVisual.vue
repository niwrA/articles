<script setup lang="ts">
const props = withDefaults(defineProps<{diagram:string;locale?:string}>(), { locale: "nl" })
type MarginSteps = { items: string[]; caption: string }
const sequences: Record<string, Record<'nl' | 'en', MarginSteps>> = {
  "migraine-research-cycle": {
    en: {
      items: ["Record an observation", "Compare rival explanations", "Run a test that can separate them"],
      caption: "Feed the result back into the shared evidence base."
    },
    nl: {
      items: ["Leg een waarneming vast", "Vergelijk mogelijke verklaringen", "Toets waar ze een andere uitkomst voorspellen"],
      caption: "Voeg het resultaat toe aan het gedeelde bewijs."
    }
  },
  "agent-permission": {
    "en": {
      "items": [
        "Can it do this?",
        "Would it help?",
        "Is it authorised?"
      ],
      "caption": "Three different questions about the same action."
    },
    "nl": {
      "items": [
        "Kan het dit?",
        "Helpt het?",
        "Mag het dit?"
      ],
      "caption": "Drie afzonderlijke vragen over dezelfde handeling."
    }
  },
  "skill-evidence": {
    "en": {
      "items": [
        "Capability: what can you do?",
        "Evidence: what shows it?",
        "Authority: what may you do?"
      ],
      "caption": "Each needs its own answer."
    },
    "nl": {
      "items": [
        "Vaardigheid: wat kun je?",
        "Bewijs: waar blijkt het uit?",
        "Bevoegdheid: wat mag je?"
      ],
      "caption": "Elke vraag vraagt een eigen antwoord."
    }
  },
  "cup-break-even": {
    "en": {
      "items": [
        "Reusable: make once, then wash per use",
        "Disposable: make and discard per use"
      ],
      "caption": "Where the totals cross depends on washing and how long the mug stays in use."
    },
    "nl": {
      "items": [
        "Herbruikbaar: één keer maken, daarna per gebruik afwassen",
        "Wegwerp: per gebruik maken en afdanken"
      ],
      "caption": "Waar de totalen elkaar kruisen hangt af van de afwas en hoe lang de mok meegaat."
    }
  },
  "sport-loop": {
    "en": {
      "items": [
        "Invest locally",
        "More reasons to play and watch",
        "A stronger base for reinvestment"
      ],
      "caption": "A possible feedback loop; the outcome depends on how funds are used."
    },
    "nl": {
      "items": [
        "Investeer lokaal",
        "Meer redenen om te spelen en te kijken",
        "Een sterkere basis om opnieuw te investeren"
      ],
      "caption": "Een mogelijke terugkoppeling. De uitkomst hangt af van de besteding."
    }
  },
  "payment-order": {
    "en": {
      "items": [
        "Reserve available funds",
        "Check delivery, cancellation or return",
        "Settle or release the reservation"
      ],
      "caption": "A proposed order-linked payment flow."
    },
    "nl": {
      "items": [
        "Reserveer beschikbaar geld",
        "Controleer levering, annulering of retour",
        "Reken af of geef de reservering vrij"
      ],
      "caption": "Een voorgestelde koppeling tussen bestelling en betaling."
    }
  },
  "accountability-chain": {
    "en": {
      "items": [
        "Detect the harm",
        "Attribute responsibility",
        "Enforce the consequence"
      ],
      "caption": "A weak link reduces deterrence even when the sanction is severe."
    },
    "nl": {
      "items": [
        "Ontdek de schade",
        "Reken verantwoordelijkheid toe",
        "Handhaaf de consequentie"
      ],
      "caption": "Een zwakke schakel vermindert de afschrikking, ook bij een zware sanctie."
    }
  }
}
const sequence = computed(() => sequences[props.diagram]?.[props.locale === 'en' ? 'en' : 'nl'])
</script>
<template>
<figure v-if="diagram === 'arbitration'" class="article-margin-fork">
        <div class="article-margin-inputs">
          <div>{{ locale === 'en' ? 'Fear' : 'Angst' }}<strong>{{ locale === 'en' ? 'Pull away' : 'Trek terug' }}</strong></div>
          <div>{{ locale === 'en' ? 'Memory' : 'Geheugen' }}<strong>{{ locale === 'en' ? 'It’s harmless' : 'Ongevaarlijk' }}</strong></div>
        </div>
        <div class="article-margin-join" aria-hidden="true"></div>
        <figcaption>{{ locale === 'en' ? 'Weigh both signals' : 'Weeg beide signalen' }}</figcaption>
      </figure>
      <figure v-else-if="diagram === 'learning'" class="article-margin-sequence">
        <ol>
          <li>{{ locale === 'en' ? 'A new situation' : 'Een nieuwe situatie' }}</li>
          <li>{{ locale === 'en' ? 'Weigh the options' : 'Weeg de mogelijkheden' }}</li>
          <li>{{ locale === 'en' ? 'Learn what works' : 'Leer wat werkt' }}</li>
          <li>{{ locale === 'en' ? 'Build a routine' : 'Bouw een routine op' }}</li>
        </ol>
        <figcaption>{{ locale === 'en' ? 'If the routine fails, weigh the options again.' : 'Werkt de routine niet meer, weeg de mogelijkheden dan opnieuw af.' }}</figcaption>
      </figure>
      <figure v-else-if="diagram === 'vote-entry'" class="article-margin-sequence">
        <ol>
          <li>{{ locale === 'en' ? 'Support spread across districts' : 'Steun verspreid over districten' }}</li>
          <li>{{ locale === 'en' ? 'Often finishes third' : 'Eindigt vaak als derde' }}</li>
          <li>{{ locale === 'en' ? 'May win no seats' : 'Kan zonder zetels blijven' }}</li>
          <li>{{ locale === 'en' ? 'Voters feel spoiler pressure' : 'Kiezers voelen de splijtstemdruk' }}</li>
        </ol>
        <figcaption>{{ locale === 'en' ? 'A tendency under single-member plurality elections, not a certainty in every election.' : 'Een tendens bij districten met één winnaar, geen zekerheid bij elke verkiezing.' }}</figcaption>
      </figure>
      <figure v-else-if="diagram === 'power-loop'" class="article-margin-sequence article-margin-loop">
        <ol>
          <li>{{ locale === 'en' ? 'Legislative gridlock' : 'Vastgelopen wetgeving' }}</li>
          <li>{{ locale === 'en' ? 'More executive action' : 'Meer uitvoerende actie' }}</li>
          <li>{{ locale === 'en' ? 'Higher stakes for the presidency' : 'Meer staat op het spel bij het presidentschap' }}</li>
          <li>{{ locale === 'en' ? 'Stronger partisan loyalty' : 'Sterkere partijloyaliteit' }}</li>
        </ol>
        <figcaption>{{ locale === 'en' ? 'This proposed feedback loop can deepen gridlock.' : 'Deze voorgestelde terugkoppeling kan de impasse verdiepen.' }}</figcaption>
      </figure>
      <figure v-else-if="diagram === 'institutional-tests'" class="article-margin-sequence">
        <ol>
          <li>{{ locale === 'en' ? 'Legislature' : 'Parlement' }}</li>
          <li>{{ locale === 'en' ? 'Courts' : 'Rechtbanken' }}</li>
          <li>{{ locale === 'en' ? 'Public officials' : 'Ambtsdragers' }}</li>
          <li>{{ locale === 'en' ? 'Security institutions' : 'Veiligheidsdiensten' }}</li>
        </ol>
        <figcaption>{{ locale === 'en' ? 'Formal checks work only when institutions act.' : 'Formele tegenmacht werkt alleen als instituties handelen.' }}</figcaption>
      </figure>
      <figure v-else-if="diagram === 'housing-dilution'" class="article-margin-sequence article-margin-quantities">
        <div>
          <span>{{ locale === 'en' ? 'One household of four' : 'Eén huishouden van vier' }}</span>
          <strong>90 m²</strong>
          <span class="quantity-bar quantity-bar--half" aria-hidden="true"></span>
        </div>
        <div>
          <span>{{ locale === 'en' ? 'Four households of one' : 'Vier eenpersoonshuishoudens' }}</span>
          <strong>180 m²</strong>
          <span class="quantity-bar" aria-hidden="true"></span>
        </div>
        <figcaption>{{ locale === 'en' ? 'Illustration: 30 m² per household plus 15 m² per resident.' : 'Rekenvoorbeeld: 30 m² per huishouden plus 15 m² per bewoner.' }}</figcaption>
      </figure>
      <figure v-else-if="diagram === 'tango-proposal'" class="article-margin-sequence">
        <ol>
          <li>{{ locale === 'en' ? 'One dancer makes a possibility felt' : 'Eén danser maakt een mogelijkheid voelbaar' }}</li>
          <li>{{ locale === 'en' ? 'The other can take up the proposal' : 'De ander kan het voorstel aannemen' }}</li>
          <li>{{ locale === 'en' ? 'Each does their part of the movement' : 'Ieder doet een deel van de beweging' }}</li>
        </ol>
        <figcaption>{{ locale === 'en' ? 'Either dancer can make the next proposal.' : 'Het volgende voorstel kan van beide dansers komen.' }}</figcaption>
      </figure>
      <figure v-else-if="diagram === 'energy-rebound'" class="article-margin-sequence article-margin-equation">
        <div>{{ locale === 'en' ? '½ the energy per task' : '½ van de energie per taak' }}</div>
        <div>× {{ locale === 'en' ? '3 times as many tasks' : '3 keer zoveel taken' }}</div>
        <div>= {{ locale === 'en' ? '1.5 times the total energy' : '1,5 keer zoveel energie in totaal' }}</div>
        <figcaption>{{ locale === 'en' ? 'An illustrative calculation, not a forecast.' : 'Een rekenvoorbeeld, geen prognose.' }}</figcaption>
      </figure>
      <figure v-else-if="diagram === 'self'" class="article-margin-sequence">
        <ol>
          <li>{{ locale === 'en' ? 'Body: what am I sensing?' : 'Lichaam: wat voel ik?' }}</li>
          <li>{{ locale === 'en' ? 'Agency: what can I do?' : 'Handelen: wat kan ik doen?' }}</li>
          <li>{{ locale === 'en' ? 'History: what have I learned?' : 'Verleden: wat heb ik geleerd?' }}</li>
        </ol>
        <figcaption>{{ locale === 'en' ? 'Examples of layers in the essay’s self-model' : 'Voorbeelden van lagen in het zelfmodel uit het essay' }}</figcaption>
      </figure>
      <figure v-else-if="diagram === 'migraine-prodrome'" class="migraine-prodrome">
        <div><span>Ubrogepant</span><strong>46%</strong><i style="width:46%" aria-hidden="true" /></div>
        <div><span>Placebo</span><strong>29%</strong><i style="width:29%" aria-hidden="true" /></div>
        <figcaption>{{ locale === 'en' ? 'No moderate or severe headache within 24 hours, among qualifying events.' : 'Geen matige of ernstige hoofdpijn binnen 24 uur, bij episodes die aan de studiecriteria voldeden.' }}</figcaption>
      </figure>
      <figure v-else-if="sequence" class="article-margin-sequence">
        <ol><li v-for="item in sequence.items" :key="item">{{ item }}</li></ol>
        <figcaption>{{ sequence.caption }}</figcaption>
      </figure>
      <figure v-else-if="diagram === 'reed-flow'" class="article-margin-sequence">
        <ol>
          <li>{{ locale === 'en' ? 'The bellows create a pressure difference' : 'De balg maakt een drukverschil' }}</li>
          <li>{{ locale === 'en' ? 'Moving air supplies energy to the reed' : 'Stromende lucht geeft energie aan de tong' }}</li>
          <li>{{ locale === 'en' ? 'The vibrating reed pulses the airflow' : 'De trillende tong laat de luchtstroom pulseren' }}</li>
        </ol>
        <figcaption>{{ locale === 'en' ? 'The pulses repeat at the frequency of the note.' : 'De pulsen herhalen zich met de frequentie van de toon.' }}</figcaption>
      </figure>
</template>
<style scoped>
.migraine-prodrome{display:grid;gap:.45rem;margin:.5rem 0 0}.migraine-prodrome div{display:grid;grid-template-columns:1fr auto;gap:.1rem .45rem}.migraine-prodrome i{grid-column:1/-1;height:.25rem;background:#3d6c5e;border-radius:.2rem}.migraine-prodrome div:nth-child(2) i{background:#72837d}.migraine-prodrome figcaption{font-size:.85em;color:var(--muted)}

.article-margin-fork { max-inline-size: 14rem; margin: .55rem 0 0; text-align: center; font-size: .73rem; }
.article-margin-inputs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .28rem; }
.article-margin-inputs > div { background: color-mix(in srgb, var(--line) 46%, transparent); padding: .18rem; }
.article-margin-inputs strong { display: block; color: var(--ink); }
.article-margin-join { inline-size: 50%; block-size: .48rem; margin-inline: auto; border: 1px solid var(--line); border-block-start: 0; }
.article-margin-fork figcaption {
  padding: .18rem;
  background: color-mix(in srgb, var(--accent) 9%, var(--paper));
  color: var(--ink);
  font-weight: 600;
}
.article-margin-sequence { max-inline-size: 16rem; margin: .55rem 0 0; font-size: .75rem; }
.article-margin-sequence ol {
  display: grid;
  gap: 3px;
  margin: 0;
  padding: 0;
  list-style-position: inside;
}
.article-margin-sequence li {
  padding: .22rem .45rem;
  background: color-mix(in srgb, var(--line) 40%, transparent);
  color: var(--ink);
}
.article-margin-sequence li::marker { color: var(--accent); font-weight: 600; }
.article-margin-sequence figcaption { margin-block-start: .3rem; }

.article-margin-quantities > div { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: .1rem .4rem; margin-block-end: .32rem; }
.quantity-bar { grid-column: 1 / -1; inline-size: 100%; block-size: .32rem; background: var(--accent); }
.quantity-bar--half { inline-size: 50%; }
.article-margin-equation > div { padding: .14rem .4rem; }
.article-margin-equation > div:nth-child(3) { border-block-start: 1px solid var(--line); font-weight: 650; }
</style>
