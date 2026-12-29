import test from 'node:test'
import assert from 'node:assert/strict'
import { compareDemandFlexibility, demandFlexDefaults } from '../utils/energyDemandFlexibility.ts'

const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-8, `${actual} ≠ ${expected}`)

test('seven million cars with 10% available can export 2.1 GW for two hours', () => {
  const cases = compareDemandFlexibility({ ...demandFlexDefaults, shortageHours: 2, skippedCommutesThousands: 0 })
  assert.equal(cases.everyday.vehicles, 700_000)
  close(cases.everyday.exportGW, 2.1)
  close(cases.everyday.evGWh, 4.2)
  close(cases.everyday.residualGWh, 10 - 0.2 - 4.2)
})

test('only the newly connected cars add their retained commuting energy to available reserve', () => {
  const cases = compareDemandFlexibility({ ...demandFlexDefaults, skippedCommutesThousands: 100, newlyConnectedPercent: 25 })
  close(cases.chargeLeftGWh, 0.6)
  assert.equal(cases.extraVehicles, 25_000)
  close(cases.coordinated.availableGWh - cases.everyday.availableGWh, 25_000 * (6 + 6 * 0.9) / 1e6)
  close(cases.coordinated.avoidedGWh, (0.15 - 0.1 + 0.1) * 168)
})

test('a week does not refill the fleet, and load returning has a separate recovery window', () => {
  const cases = compareDemandFlexibility(demandFlexDefaults)
  const { evGWh, availableGWh, deferredGWh, recoveryGWh, residualGWh, avoidedGWh, clusteredGW, spreadGW } = cases.coordinated
  close(evGWh, availableGWh)
  close(recoveryGWh, deferredGWh + evGWh / 0.85)
  close(cases.baselineGap, avoidedGWh + deferredGWh + evGWh + residualGWh)
  close(clusteredGW, recoveryGWh / 2)
  close(spreadGW, recoveryGWh / 48)
})

test('higher home electricity increases the gap; grid export can be the binding limit', () => {
  const cases = compareDemandFlexibility({ ...demandFlexDefaults, shortageHours: 2,
    gridExportCapGW: 0.2, officesAvoidGW: 0.1, homesAddGW: 0.6, otherAvoidGW: 0 })
  close(cases.coordinated.avoidedGWh, -1)
  close(cases.coordinated.evGWh, 0.4)
  assert.ok(cases.coordinated.residualGWh > cases.everyday.residualGWh)
})

test('newly connected cars cannot exceed the remaining fleet or export more than the residual demand', () => {
  const cases = compareDemandFlexibility({ ...demandFlexDefaults, fleetMillions: 0.1,
    normalConnectedPercent: 50, skippedCommutesThousands: 150, newlyConnectedPercent: 100,
    gapGW: 0.5, shortageHours: 2, extraDeferGW: 2 })
  assert.equal(cases.skippedCommutes, 100000)
  assert.equal(cases.extraVehicles, 50000)
  assert.equal(cases.coordinated.evGWh, 0)
  assert.equal(cases.coordinated.residualGWh, 0)
})
