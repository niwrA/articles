import test from 'node:test'
import assert from 'node:assert/strict'
import { compareHeatRoutes, heatDefaults, pathDefaults, projectEnergyPaths, projectFlexibility } from '../utils/energyTransitionPaths.ts'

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
  const delayed = { ...pathDefaults, nuclearFirstYear: 2043 }
  assert.equal(byYear(delayed, 'A', 2042).nuclearGW, 0.5)
  assert.equal(byYear(delayed, 'A', 2043).nuclearGW, 2.15)
  const base = byYear(pathDefaults, 'A', 2060)
  const later = byYear(delayed, 'A', 2060)
  assert.equal(base.annualResidualTWh, later.annualResidualTWh)
  assert.ok(base.cumulativeTWh < later.cumulativeTWh)
  assert.deepEqual(byYear(pathDefaults, 'C', 2040), byYear(delayed, 'C', 2040))
})

test('delayed wind and solar catch up later, and annual excess does not cover a winter evening', () => {
  const delayed = { ...pathDefaults, windTargetYear: 2055, solarTargetYear: 2055, demand2050: 250 }
  assert.ok(byYear(delayed, 'C', 2030).windGW < 20)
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

test('a later wind build-out leaves solar unaffected; staged reactors and Borssele are independent', () => {
  const paced = { ...pathDefaults, windTargetYear: 2060, nuclearFirstYear: 2040, nuclearInterval: 6, keepBorssele: false }
  const compared = byYear(paced, 'A', 2040)
  assert.ok(compared.windGW < byYear(pathDefaults, 'A', 2040).windGW)
  assert.equal(compared.solarGW, byYear(pathDefaults, 'A', 2040).solarGW)
  assert.equal(byYear(paced, 'A', 2034).nuclearGW, 0)
  assert.equal(compared.nuclearGW, 1.65)
  assert.equal(byYear(paced, 'A', 2046).nuclearGW, 3.3)
  assert.equal(byYear(paced, 'C', 2046).nuclearGW, 0)
})

test('battery reserve is capped by power for a short event and by energy for a long event', () => {
  const short = projectFlexibility(2050, { ...pathDefaults, shortageHours: 2, reserveSharePercent: 100 })
  const long = projectFlexibility(2050, { ...pathDefaults, shortageHours: 168, reserveSharePercent: 100 })
  assert.equal(short.batterySustainedGW, 49)
  close(long.batterySustainedGW, 49 * 4 * 0.8 / 168)
  assert.ok(short.batterySustainedGW > short.hydrogenSustainedGW)
  assert.ok(long.batterySustainedGW < long.hydrogenSustainedGW)
})

test('hydrogen needs all three parts of the chain and can be limited by stored fuel or turbine capacity', () => {
  const settings = { ...pathDefaults, reserveSharePercent: 100 }
  assert.equal(projectFlexibility(2030, settings).hydrogenSustainedGW, 0)
  assert.equal(projectFlexibility(2050, { ...settings, hydrogenChargeHours: 0 }).hydrogenSustainedGW, 0)
  const lateCavern = projectFlexibility(2035, { ...settings, hydrogenStorageLag: 8 })
  assert.equal(lateCavern.hydrogenStockTWh, 0)
  assert.equal(lateCavern.hydrogenSustainedGW, 0)
  assert.ok(lateCavern.hydrogenTurbineGW > 0)
  const energyLimited = projectFlexibility(2050, settings)
  close(energyLimited.hydrogenSustainedGW, 13 * 300 * 0.70 * 0.50 / 168)
  const volumeLimited = projectFlexibility(2031, { ...settings, hydrogenChargeHours: 2000, shortageHours: 336 })
  close(volumeLimited.hydrogenSustainedGW, volumeLimited.hydrogenStockTWh * 1000 * (0.45 + 0.05 * 6 / 25) / 336)
  assert.equal(projectFlexibility(2050, { ...settings, shortageHours: 4 }).hydrogenSustainedGW, 15.2)
})

test('storage changes the winter balance and leaves annual generation unchanged', () => {
  const full = byYear(pathDefaults, 'A', 2050)
  const none = byYear({ ...pathDefaults, batteryTargetYear: 2060, reserveSharePercent: 0 }, 'A', 2050)
  assert.ok(full.winterAfterStorageGW < none.winterAfterStorageGW)
  assert.equal(none.winterResidualGW, none.winterAfterStorageGW)
  assert.equal(full.cleanTWh, none.cleanTWh)
  assert.ok(full.batteryGW > none.batteryGW)
})
