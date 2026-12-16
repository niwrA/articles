import test from 'node:test'
import assert from 'node:assert/strict'
import { compareHeatRoutes, heatDefaults, pathDefaults, projectEnergyPaths } from '../utils/energyTransitionPaths.ts'

const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-8, `${actual} ≠ ${expected}`)
const byYear = (settings, id, year) => projectEnergyPaths(settings).find(p => p.id === id).years.find(row => row.year === year)

test('paths share their initial conditions and underlying demand; carriers only relieve B and D', () => {
  const paths = projectEnergyPaths(pathDefaults)
  for (const p of paths) {
    assert.deepEqual(p.years[0], paths[0].years[0])
    const row = p.years.find(r => r.year === 2050)
    assert.equal(row.referenceTWh, 420)
    assert.equal(row.electricityTWh, p.carriers ? 385 : 420)
    assert.equal(row.winterReliefGW, p.carriers ? 6 : 0)
  }
})

test('temporary delay raises cumulative demand even once all reactors come online', () => {
  const delayed = { ...pathDefaults, nuclearDelay: 5 }
  assert.equal(byYear(delayed, 'A', 2042).nuclearGW, 0.5)
  assert.equal(byYear(delayed, 'A', 2043).nuclearGW, 2.15)
  const base = byYear(pathDefaults, 'A', 2060)
  const later = byYear(delayed, 'A', 2060)
  assert.equal(base.annualResidualTWh, later.annualResidualTWh)
  assert.ok(base.cumulativeTWh < later.cumulativeTWh)
  assert.deepEqual(byYear(pathDefaults, 'C', 2040), byYear(delayed, 'C', 2040))
})

test('delayed wind and solar catch up later, and annual excess does not cover a winter evening', () => {
  const delayed = { ...pathDefaults, renewableDelay: 5, demand2050: 250 }
  assert.equal(byYear(delayed, 'C', 2035).windGW, 20)
  assert.equal(byYear(delayed, 'C', 2055).windGW, 90)
  const row = byYear(delayed, 'C', 2055)
  assert.equal(row.annualResidualTWh, 0)
  assert.ok(row.winterResidualGW > 40)
})

test('heat and batteries deliver the same service and report both grid load and charging demand', () => {
  const r = compareHeatRoutes(heatDefaults)
  close(r.totalHeatGWh, 120)
  close(r.direct.peakGW, 2.5)
  close(r.heat.peakGW, 1)
  close(r.battery.peakGW, 1)
  close(r.heat.totalElectricGWh, 24 + 72 / 0.85 / 3)
  close(r.battery.totalElectricGWh, 64)
  close(r.battery.chargeGW, 40 / 48)
  const shorter = compareHeatRoutes({ ...heatDefaults, chargeHours: 24 })
  close(shorter.heat.chargeGW, r.heat.chargeGW * 2)
  close(shorter.heat.totalElectricGWh, r.heat.totalElectricGWh)
})

test('with no storage all three heat routes use the same electricity and power', () => {
  const r = compareHeatRoutes({ ...heatDefaults, storedSharePercent: 0 })
  assert.deepEqual(r.heat, r.direct)
  assert.deepEqual(r.battery, r.direct)
})
