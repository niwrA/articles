---
title: Solve Migraine
description: What migraine can teach us about organising AI, evidence and experiments around a scientific problem that matters to patients.
date: 2026-12-27
tags: [Migraine, Neuroscience, AI, Research]
translationKey: solve-migraine
featuredImage: /images/artikelen/solve-migraine/evidence-network.webp
featuredImageAlt: Coloured strands from separate groups of observations converge into a network of connected points.
featuredImageFocalPoint: 67% 50%
summary: A migraine diagnosis describes a recognisable pattern of symptoms, but the processes behind it need not be identical for everyone. Taking that possibility seriously changes how we measure attacks, interpret treatment trials and decide which experiments to run. The article proposes a shared research infrastructure where AI helps connect findings and formulate tests, and where the quality of those tests determines what we learn.
keyPoints:
  - A migraine attack can begin before pain, which complicates the distinction between an early sign and a trigger.
  - Weather associations and treatment responses can differ across people. A population average can conceal that variation, but a pattern found after the fact still needs independent validation.
  - Formal mathematics shows what cumulative research infrastructure can enable. In biomedicine, observations and experiments must still settle empirical questions.
  - A first programme could combine prospective diaries, a traceable evidence base and independent tests of whether proposed subgroups improve predictions or treatment research.
plainLanguage:
  title: How could we get better at solving migraine?
  intro: "Two people can both have migraine and still have different experiences. One notices changes hours before the pain starts; another has little warning. Those differences give researchers useful clues."
  sections:
    - heading: Study what happens before the pain
      paragraphs:
        - "If you feel tired before a headache, you might blame poor sleep. But tiredness can also be one of the first signs of the attack. Researchers need observations on headache-free days as well as days with attacks to help tell the difference."
    - heading: Look beyond the average
      paragraphs:
        - "A study reports what happens to a group overall. A strong effect in a small group can look modest when it is averaged with everyone else. Researchers then need a new study to see whether that small group really does respond differently."
    - heading: Give AI a job that can be checked
      paragraphs:
        - "AI could help scientists find disagreements between studies and propose ways to test them. Researchers would check the sources and run the experiments. The result should help the next team decide what to do."
  takeaway: "A useful goal is to make each study easier to build on, while judging progress by what changes for people with migraine."
modelComponent: migraine
modelLimitations:
  - The sliders use invented values and do not estimate personal risk or treatment response.
  - The phase guide describes possible experiences; it cannot identify an attack or tell anyone when to take medication.
outlineNotes:
  - heading: The human scale of migraine
    detail: "About 1.2 billion people were estimated to have migraine in 2021. What should a programme at that scale count as progress?"
  - heading: Anatomy of an attack
    detail: "A craving can look like a cause if you start the clock at the headache. Move the start earlier and it may be a symptom."
  - heading: What biology tells us
    detail: "A risk variant, a signal during an attack and a drug target answer three different causal questions."
  - heading: Does a change in the weather cause migraine?
    detail: "The same pressure can be reached after a steep fall or hours of calm. Those histories give researchers something to compare."
  - heading: What treatment can teach us
    detail: "46% versus 29% in a trial of recognisable prodromes. The outcome was absence of moderate or severe headache, a narrower claim than pain freedom."
    diagram: migraine-prodrome
  - heading: One diagnosis, several mechanisms?
    detail: "In the invented trial, a group that responds at 80% lifts the overall response to just 35%. Change the group’s size to see why."
  - heading: Migraine as a dynamic system
    detail: "Two moderate influences can add up differently if they also interact. Move the coupling slider to isolate the difference."
  - heading: What would it mean to solve migraine?
    detail: "Five years with fewer lost days would matter even if a universal cure never arrives. Choose outcomes that capture that progress."
  - heading: How mathematics became accessible to machines
    detail: "A library of reusable lemmas lets a proof start from earlier work. The research question is what could play that role for empirical claims."
  - heading: Could we build the equivalent for migraine?
    detail: "A common language for a symptom or outcome makes studies easier to compare. It also makes disagreements harder to overlook."
  - heading: Make the implications explicit
    detail: "Follow CGRP from a published finding to a claim and then to an open question. Each step needs its own justification."
  - heading: Which experiment should come next?
    detail: "A positive result may be common under both hypotheses. Move the prior and see which experiment separates them best."
  - heading: A feasible first programme
    detail: "Start with diaries, a small evidence base and a replication plan. Measure success on people and sites the model has never seen."
    diagram: migraine-research-cycle
  - heading: What should we optimise our intelligence for?
    detail: "A benchmark can ask whether a prediction survives an experiment and whether the answer changes life for patients."
draft: false
---

A computer solves a mathematics problem that most of us could not even begin. We can check the answer, award a score and watch the scores improve. Now imagine applying some of that ambition to migraine, a condition that repeatedly interrupts the lives of hundreds of millions of people. What would it mean for a system to make progress on that problem? It would need to uncover something about attacks that survives a new study and eventually makes a difference to the people who have them.

Mathematics offers a useful example precisely because verification works so differently there. A proof can be checked against explicit rules. In migraine research, the observations can be incomplete, the same symptom can arise by more than one route and an explanation can fit one group beautifully and fail in the next. The proposal here is to organise research around those difficulties. Before trying to solve migraine, we should work out which parts of it are the same problem.

## The human scale of migraine

The Global Burden of Disease study estimated that roughly 1.2 billion people had migraine in 2021. Migraine is a recurrent neurological disorder. Pain can come with nausea, sensitivity to light or sound, and trouble thinking or functioning. There is also the time spent recovering, rearranging commitments and wondering whether the next attack will arrive at work or halfway through a journey. Access to diagnosis and existing care remains uneven.[1,2]

The International Classification of Headache Disorders distinguishes migraine with and without aura. A person can have both kinds of attack, and aura can occur without a subsequent headache. Chronic migraine is defined by a pattern over time: headache on at least 15 days a month for more than three months, with at least eight days per month meeting specified migraine criteria. These definitions are useful for clinical work and research. Whether people with the same clinical label share a mechanism is a separate question.[3]

## Anatomy of an attack

The headache is often the easiest point in an attack to mark on a clock. The process may already be under way. In the prodrome, someone might yawn, feel tired, notice neck discomfort or crave a particular food. Some people experience aura, involving transient visual, sensory or language symptoms. After the headache recedes, fatigue and difficulty concentrating can linger. The phases can overlap and some are absent altogether.[2,3]

That timing changes how we interpret a diary. If a craving precedes the headache, eating the food will precede it too. Both could be part of a process already in motion. It takes more than temporal order relative to pain to identify what initiated an attack. A study interested in causation has to decide whose clock it is using and where it might have started too late.

:::ModelDisclosure{title="Explore the phases of an attack" description="Step through possible symptoms before, during and after a migraine headache." locale="en"}
::MigraineExplorer{locale="en" mode="phases"}
::
:::

## What biology tells us

An analysis of 102,084 migraine cases identified 123 genetic loci associated with susceptibility. Some signals were shared across migraine with and without aura, while others appeared more specific to a subtype. A separate study found rare variants that added to the picture. The results make a single uniform mechanism less plausible, but they do not let us assign an individual’s attacks to a pathway on the basis of a genetic test.[4,5]

Cortical spreading depolarisation, a slowly spreading wave of altered activity in the cortex, is a leading explanation for aura. The trigeminovascular system, which includes sensory pathways around the coverings of the brain, is implicated in the headache process. CGRP, a signalling peptide, is important enough that drugs aimed at it or its receptor can help some people. Other contexts matter too: attack probability varies around menstruation for some people, and the timing of that relationship has been investigated with prospective diaries.[2,6,7]

These observations sit at different points in an explanation. An association helps identify a candidate. A signal seen before pain may help establish a sequence. An intervention can show that changing part of the system changes an outcome, even if it acts downstream of whatever set the attack in motion. Keeping those roles apart makes it easier to see which part of the causal account still needs a test.

## Does a change in the weather cause migraine?

A 2025 systematic review and meta-analysis included 31 studies and found associations between migraine attacks and temperature and atmospheric pressure. The pooled result for humidity did not clearly differ from no association. The underlying studies used different ways of defining exposure and outcome, so the results do not give a universal risk increase per degree or per hectopascal. They also leave open whether the weather itself is causal.[8]

An earlier Berlin study connected diaries from 100 people with weather measurements at four-hour intervals. The pooled analysis found no significant association. In individual analyses with correction for multiple testing, 13 participants had significant associations, and the direction and type of relationship varied. Even for those selected participants, discrimination using weather and time of day was modest. Thirteen out of a hundred is a result from this sample and analysis, not a population estimate of weather sensitivity.[9]

Suppose the pressure outside is 1,000 hectopascals on two mornings. On one it has been steady. On the other it has fallen sharply overnight. A prospective Dutch cohort could combine time-stamped diaries with hourly KNMI observations to ask whether the level, the direction or rate of change, or the recent history improves predictions. Researchers could choose the primary comparisons in advance, retain periods without attacks, and test the results on later observations or at another site. A weather station would still be a proxy for exposure; temperature, light, behaviour, sleep and the early stages of an attack could complicate the interpretation.[10]

## What treatment can teach us

Existing acute and preventive treatments already make a difference for many people. They also give researchers a way to ask what happens when a pathway is changed at a particular moment. The randomised crossover PRODROME trial enrolled adults able to recognise a qualifying prodrome. Within 24 hours, no moderate or severe headache developed after 46% of events treated with ubrogepant versus 29% with placebo. The endpoint allows mild headache, and the selected participants limit generalisation. The study was funded by AbbVie. It offers evidence that intervening before pain can change the course of some attacks; it cannot tell someone whether their own early symptoms are a reliable warning.[6,11]

CGRP is also not the only plausible target. In a phase 2 trial of a PACAP antibody, the higher studied dose reduced migraine days by an average of 6.2 in the first four weeks, compared with 4.2 with placebo. The estimated difference was two days, with uncertainty around the size of the effect. The result motivates further research. It does not show that there is a separate, identifiable type of migraine caused by PACAP.[12]

## One diagnosis, several mechanisms?

There are several ways for people with similar symptoms to differ. They could have distinct pathways, different combinations of overlapping processes, or different degrees of susceptibility along a continuum. The same person might also have attacks that begin differently on different days. Those possibilities call for competing models of the population rather than a search for a single definitive set of subtypes.

ADHD offers a limited analogy. A common clinical definition can encompass different patterns of performance on tasks involving attention, timing or reward. Researchers have explored ways of describing that variation without presuming that a statistical group corresponds to a biological subtype. Migraine and ADHD require their own evidence. What transfers is the methodological question: when does grouping people together hide a difference that matters?[13]

Imagine a trial in which a quarter of participants belong to a group that responds to a treatment 80% of the time. Everyone else responds 20% of the time, the same as placebo in this invented example. The overall response is 35%, and the difference from placebo is 15 percentage points. The trial average is correct. Its value for the next person depends on whether the more responsive group can be identified in advance. Looking for it after a trial can suggest a hypothesis; another trial has to test it.

:::ModelDisclosure{title="How much can a trial average hide?" description="Change the size and response of a hypothetical subgroup and compare it with the trial average." locale="en"}
::MigraineExplorer{locale="en" mode="mixture"}
::
:::

## Migraine as a dynamic system

One possibility is that the probability of an attack changes with the state of the nervous system. Two exposures that are usually tolerated could matter when they coincide, or during a period of higher susceptibility. At a different moment, the same exposures might have little effect. This is a way to frame a testable model, and it leaves room for other explanations, including a gradual change in risk without a sharp threshold.

The illustration gives susceptibility and additional load invented units. It then lets those quantities reinforce each other. Crossing the line is a property of the formula. A real study would have to find quantities it could measure, compare the model against simpler alternatives and test whether the interaction predicts anything on future observations.

:::ModelDisclosure{title="Explore the idea of a threshold" description="See what changes when susceptibility and an additional load reinforce each other." locale="en"}
::MigraineExplorer{locale="en" mode="threshold"}
::
:::

## What would it mean to solve migraine?

A first milestone could be to give people fewer days of disabling symptoms with treatments they can access and tolerate. Another could be to predict certain attacks early enough for a useful intervention, with few enough false alarms that people still trust the warning. A deeper goal would be to understand why attacks arise and why an intervention helps one person but not another. Each goal has a different test, and people with migraine should have a say in which outcomes matter most.

## How mathematics became accessible to machines

Formal proof assistants gave mathematicians ways to express a proof so a computer could check it. Lean’s Mathlib made more of those checked definitions and results available as reusable components. The Liquid Tensor Experiment used this infrastructure to formalise an advanced result; Polymath, working in a different way, had already illustrated how open collaboration could combine many partial contributions into a solution. The later success of AI systems on competition problems drew on a field where many tasks could be clearly stated and their answers assessed.[14,15,16,17]

The part worth borrowing is cumulative work. With a good library, a mathematician can reuse a lemma, see what it depends on and improve the library for whoever comes next. For migraine, a comparable resource would need to preserve disagreements and uncertainty. A finding from one clinical trial remains a finding about the trial’s participants, methods and outcomes, even after it has been accurately transcribed into a database.

## Could we build the equivalent for migraine?

Some of the pieces are already in place. ICHD-3 supplies shared clinical definitions. The International Headache Genetics Consortium brings together genetic studies. Open Targets links therapeutic targets to evidence, and OMOP gives collaborators a common schema across different health databases. FAIR principles help explain how data and metadata can be made reusable, including where access must be governed.[3,18,19,20,21]

An equivalent of a lemma might be a carefully scoped claim: in a specified population, an intervention changed a specified outcome, under stated conditions, with a reported uncertainty. A rival study could qualify it or find a different result. Keeping the record versioned and linked to its sources would let a clinician or researcher see where the disagreement comes from. Papers would remain the authoritative records; the shared layer would help people find, compare and test their implications.

## Make the implications explicit

Take CGRP. Genetic associations near genes related to the pathway and clinical trials of interventions provide different kinds of evidence. A system could show where those lines converge and where they stop: whether CGRP activity changes before a particular attack, why the response to treatment varies and whether a proposed marker improves prediction. An evidence graph is useful if it keeps the original observation, the inference and the open question distinct.[4,6,11]

:::ModelDisclosure{title="Trace the evidence for CGRP" description="Compare reported findings with the questions they leave open." locale="en"}
::MigraineExplorer{locale="en" mode="evidence"}
::
:::

## Which experiment should come next?

An AI system could suggest hypotheses, find studies that disagree and turn an explanation into a prediction. A second pass could identify plausible alternatives and evidence that would count against each one. The research team would check the sources, judge how feasible and ethical the experiments are, and weigh the value of an answer for patients. The 2026 Co-Scientist paper gives examples of AI-generated biomedical hypotheses followed up in the laboratory. Whether such a system adds value to migraine research remains to be demonstrated.[22]

A study that is likely to yield a positive result under either of two hypotheses may do little to tell them apart. Another might produce less striking headlines but update our beliefs much more. In the example below, change the starting weight you give hypothesis A. The ranking reflects the expected reduction in uncertainty from a binary result, assuming the invented probabilities are right. Real choices also have to account for cost, feasibility, safety and the consequences of being wrong.

:::ModelDisclosure{title="Choose a more informative experiment" description="Adjust the starting preference for one hypothesis and see how the expected information changes." locale="en"}
::MigraineExplorer{locale="en" mode="experiment"}
::
:::

## A feasible first programme

Start with a narrow question: do prospectively recorded attack trajectories, environmental exposures and treatment responses help identify patterns that recur in a different cohort? Patient organisations, clinicians and researchers could agree on shared measures and a protocol, then build a small, auditable set of claims about early symptoms and response. With consent and appropriate oversight, multiple sites could collect both attack and attack-free observations. The analysis would compare personal baselines, overlapping patterns and distinct groups rather than deciding in advance which sort of answer should emerge.

Progress would be visible in three places: whether extracted claims agree with the original studies, whether findings hold up on new participants and future observations, and whether a resulting prediction or intervention makes life better for patients. A model that mainly identifies the hospital, device or diary used in its training would fail that test. Independent teams should be able to replicate the work, and negative results should remain discoverable so the next team does not start over.

Patients would need a meaningful role in governance. Detailed diaries, locations and health records can reveal sensitive information even after direct identifiers are removed. A programme can publish definitions, analyses and sufficiently aggregated results while keeping individual records under local control where appropriate. Its oversight should cover access, consent, conflicts of interest and the incentives to publish findings that do not support the original hypothesis.

## What should we optimise our intelligence for?

A mathematical benchmark rewards a correct answer to a stated problem. A migraine research programme could reward a different achievement: a prediction made in advance, tested independently and useful enough to change a decision. A system that makes the next experiment easier to design and harder to misinterpret would already be doing valuable work.

We may never find one intervention that resolves every form of migraine. Fewer attacks, better access to care and earlier, more reliable relief would still change many lives. *Solve Migraine* is a proposal to aim computational capability at that kind of progress. The test is whether organising intelligence differently helps us learn together, and whether what we learn helps the people whose problem we started with.

## References

1. GBD 2021 Headache Collaborators (2025). [Global, regional, and national burden of headache disorders, 1990–2021, with forecasts to 2050](https://pmc.ncbi.nlm.nih.gov/articles/PMC12629824/).
2. Ferrari, M. D., et al. (2022). [Migraine](https://doi.org/10.1038/s41572-021-00328-4). Nature Reviews Disease Primers. See also: WHO, [Migraine and other headache disorders](https://www.who.int/news-room/fact-sheets/detail/headache-disorders/).
3. International Headache Society. ICHD-3: [Migraine without aura](https://ichd-3.org/1-migraine/1-1-migraine-without-aura/), [Migraine with aura](https://ichd-3.org/1-migraine/1-2-migraine-with-aura/) and [Chronic migraine](https://ichd-3.org/1-migraine/1-3-chronic-migraine/).
4. Hautakangas, H., et al. (2022). [Genome-wide analysis of 102,084 migraine cases identifies 123 risk loci and subtype-specific risk alleles](https://doi.org/10.1038/s41588-021-00990-0). Nature Genetics.
5. Bjornsdottir, G., et al. (2023). [Rare variants with large effects provide functional insights into the pathology of migraine subtypes, with and without aura](https://doi.org/10.1038/s41588-023-01538-0). Nature Genetics.
6. [Calcitonin gene-related peptide-targeted therapy in migraine: current role and future perspectives](https://www.sciencedirect.com/science/article/pii/S0140673625001096) (2025). The Lancet.
7. MacGregor, E. A., et al. (2006). [Incidence of migraine relative to menstrual cycle phases of rising and falling estrogen](https://doi.org/10.1212/01.wnl.0000233888.18228.19). Neurology.
8. Li, S., et al. (2025). [Association between weather conditions and migraine: a systematic review and meta-analysis](https://pubmed.ncbi.nlm.nih.gov/40246758/). Journal of Neurology.
9. Hoffmann, J., et al. (2015). [The influence of weather on migraine — are migraine attacks predictable?](https://onlinelibrary.wiley.com/doi/full/10.1002/acn3.139) Annals of Clinical and Translational Neurology.
10. KNMI. [Uurgegevens van het weer in Nederland](https://www.knmi.nl/nederland-nu/klimatologie/uurgegevens).
11. Dodick, D. W., et al. (2023). [Ubrogepant for the treatment of migraine attacks during the prodrome](https://pubmed.ncbi.nlm.nih.gov/37979595/). The Lancet.
12. Ashina, M., et al. (2024). [A monoclonal antibody to PACAP for migraine prevention](https://www.nejm.org/doi/10.1056/NEJMoa2314577). New England Journal of Medicine.
13. Karalunas, S. L., & Nigg, J. T. (2020). [Heterogeneity and subtyping in attention-deficit/hyperactivity disorder](https://doi.org/10.1016/j.biopsych.2019.11.002). Biological Psychiatry.
14. The mathlib Community (2020). [The Lean Mathematical Library](https://doi.org/10.1145/3372885.3373824). Proceedings of CPP.
15. Commelin, J. (2022). [Completion of the Liquid Tensor Experiment](https://leanprover-community.github.io/blog/posts/lte-final/).
16. Gowers, T., & Nielsen, M. (2009). [Massively collaborative mathematics](https://doi.org/10.1038/461879a). Nature.
17. Google DeepMind (2024). [AI achieves silver-medal standard solving International Mathematical Olympiad problems](https://deepmind.google/blog/ai-solves-imo-problems-at-silver-medal-level/).
18. [International Headache Genetics Consortium](https://www.headachegenetics.org/home).
19. [Open Targets Platform: Target–disease evidence](https://platform-docs.opentargets.org/evidence).
20. OHDSI. [OMOP Common Data Model](https://ohdsi.github.io/CommonDataModel/).
21. Wilkinson, M. D., et al. (2016). [The FAIR Guiding Principles for scientific data management and stewardship](https://doi.org/10.1038/sdata.2016.18). Scientific Data.
22. Gottweis, J., et al. (2026). [Accelerating scientific discovery with Co-Scientist](https://doi.org/10.1038/s41586-026-10644-y). Nature.
