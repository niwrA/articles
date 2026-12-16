# Energy transition: article and Capability Studio pilot

This is a reviewable first draft, not a normative statement of Dutch energy policy or a validated national energy model.

- Manuscripts: [NL](../../content/articles/de-energietransitie-is-een-systeem.md) and [EN](../../content/articles-en/the-energy-transition-is-a-system.md).
- [Claims register](claims.json): provisional source observations, published model results, explicit numerical assumptions, hypotheses and author judgement. These records are not independently reviewed.
- [Portable workspace](workspace.json): draft semantic types, energy-system comparison and editorial capabilities, author and reader journeys. This is a standalone workspace file (import JSON in Capability Studio). It does not redefine the site's repository-level functional specification.
- [Work board](work.json): draft project work, with actual first artifacts in Verification and subsequent review work pending. Import through the project's Work board where supported; no artificial software realization or release evidence.
- [Calculator](../../utils/energySystemScenario.ts) and [test cases](../../tests/energy-system-scenario.test.mjs): a conditional constant-shortfall calculation, not an adequacy forecast.

This experiment tests the adaptive activity foundation outside pure software development. Research, structuring an argument, editorial review, preparing publication and following up on fresh evidence are distinct functions with explicit information dependencies. Research can loop as findings change; the journey is a data-flow view, not a mandatory sequential execution schedule. The present portable model does not have a dedicated claim/evidence graph; the JSON register is a companion artifact, not invented schema fields. A future generalized knowledge-work extension might support claim validity, source versions, conflicting evidence, independent review, argument dependencies, and change impact (including both translations and model assumptions). Validate the usefulness of the current experiment before proposing schema changes.

Both articles currently use draft flags and deliberately have no cover image. Cover and independent editorial/source review are work items; no live publication is intended until the author approves. The calculator is connected to both reading modes, but a full site build and interactive browser check remain to be done.
