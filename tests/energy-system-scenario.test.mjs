import test from 'node:test'
import assert from 'node:assert/strict'
import { calculateEnergyScenario } from '../utils/energySystemScenario.ts'

const base = { gapGW:5, days:7, firmGW:0, importsGW:0, shiftGW:0,
  batterySharePercent:0, batteryRoundTripPercent:88, electrolysisPercent:70, generationPercent:50 }
test('seven-day hydrogen-only reference calculation', () => {
  const r = calculateEnergyScenario(base)
  assert.equal(r.remainingGWh,840)
  assert.equal(r.hydrogenGWh,1680)
  assert.equal(r.chargeGWh,2400)
  assert.equal(r.hydrogenGW,5)
})
test('2 GW dependable contribution lowers reserve need', () => {
  const r = calculateEnergyScenario({ ...base, shiftGW:2 })
  assert.equal(r.remainingGW,3)
  assert.equal(r.remainingGWh,504)
})
test('energy and discharge power split across storage routes', () => {
  const r = calculateEnergyScenario({ ...base, batterySharePercent:50 })
  assert.equal(r.batteryGWh,420)
  assert.equal(r.hydrogenElectricGWh,420)
  assert.equal(r.hydrogenGWh,840)
  assert.equal(r.batteryGW,2.5)
  assert.equal(r.hydrogenGW,2.5)
  assert.ok(Math.abs(r.chargeGWh - (420/.88 + 840/.7)) < 1e-8)
})
test('zero or negative residual demand does not generate negative reserves', () => {
  const r = calculateEnergyScenario({ ...base, firmGW:6, shiftGW:2 })
  assert.equal(r.remainingGWh,0)
  assert.equal(r.chargeGWh,0)
})
