export const firstYear = 2025
export const lastYear = 2060

export const pathDefaults = {
  demand2030: 190,
  demand2050: 420,
  peak2050: 55,
  heatReliefTWh: 35,
  heatReliefGW: 6,
  nuclearFirstYear: 2038,
  nuclearInterval: 4,
  keepBorssele: true,
  windTargetYear: 2050,
  solarTargetYear: 2050,
  batteryTargetYear: 2050,
  hydrogenTargetYear: 2050,
  hydrogenStorageLag: 0,
  shortageHours: 168,
  reserveSharePercent: 25,
  batteryHours2050: 4,
  hydrogenChargeHours: 300,
  electrolysisPercent2050: 70,
  hydrogenPowerPercent2050: 50,
  winterWindPercent: 5,
}

export const pathways = [
  { id: 'A', wind2050: 75, solar2050: 125, nuclear: true, carriers: false },
  { id: 'B', wind2050: 65, solar2050: 105, nuclear: true, carriers: true },
  { id: 'C', wind2050: 90, solar2050: 155, nuclear: false, carriers: false },
  { id: 'D', wind2050: 80, solar2050: 135, nuclear: false, carriers: true },
] as const

const ramp = (year: number, from: number, to: number) => Math.min(1, Math.max(0, (year - from) / (to - from)))
const interpolate = (a: number, b: number, share: number) => a + (b - a) * share

// Keep each pathway's installed endpoint fixed; change the time available to get there.
function deployed(year: number, targetYear: number, initial: number, in2030: number, final: number) {
  const referenceYear = firstYear + (year - firstYear) * (2050 - firstYear) / (targetYear - firstYear)
  return referenceYear <= 2030
    ? interpolate(initial, in2030, ramp(referenceYear, firstYear, 2030))
    : interpolate(in2030, final, ramp(referenceYear, 2030, 2050))
}

export function projectFlexibility(year: number, s: typeof pathDefaults) {
  // Netbeheer Nederland Scenario’s Editie 2025, table 3.2, Koersvaste Middenweg.
  const batteryGW = deployed(year, s.batteryTargetYear, 1, 9, 49)
  const batteryHours = interpolate(2, s.batteryHours2050, ramp(year, firstYear, 2050))
  const batteryGWh = batteryGW * batteryHours
  const electrolyserGW = deployed(year, s.hydrogenTargetYear, 0, 2, 13) // Onshore only.
  const hydrogenTurbineGW = deployed(year, s.hydrogenTargetYear, 0, 0.9, 15.2)
  const hydrogenStockTWh = deployed(year - s.hydrogenStorageLag, s.hydrogenTargetYear, 0, 0, 15)
  const electrolysisEfficiency = interpolate(0.65, s.electrolysisPercent2050 / 100, ramp(year, firstYear, 2050))
  const hydrogenPowerEfficiency = interpolate(0.45, s.hydrogenPowerPercent2050 / 100, ramp(year, firstYear, 2050))
  const allocated = s.reserveSharePercent / 100
  // The battery's quoted energy is usable at the discharge terminal; assume an 80% fill before the event.
  const batteryReserveGWh = batteryGWh * allocated * 0.8
  const batterySustainedGW = Math.min(batteryGW * allocated, batteryReserveGWh / s.shortageHours)
  // Hydrogen inventory is LHV. No fuel imports or recharging during the event.
  const hydrogenChargedGWh = Math.min(hydrogenStockTWh * 1000, electrolyserGW * s.hydrogenChargeHours * electrolysisEfficiency) * allocated
  const hydrogenSustainedGW = Math.min(hydrogenTurbineGW * allocated, hydrogenChargedGWh * hydrogenPowerEfficiency / s.shortageHours)
  return { batteryGW, batteryGWh, electrolyserGW, hydrogenTurbineGW, hydrogenStockTWh, batterySustainedGW, hydrogenSustainedGW }
}

export function projectEnergyPaths(settings: typeof pathDefaults) {
  return pathways.map(path => {
    let cumulativeTWh = 0
    const years = Array.from({ length: lastYear - firstYear + 1 }, (_, index) => {
      const year = firstYear + index
      const early = ramp(year, 2025, 2030)
      const late = ramp(year, 2030, 2050)
      const carrierProgress = path.carriers ? late : 0
      const referenceTWh = year <= 2030 ? interpolate(132, settings.demand2030, early) : interpolate(settings.demand2030, settings.demand2050, late)
      const windGW = deployed(year, settings.windTargetYear, 12, 20, path.wind2050)
      const solarGW = deployed(year, settings.solarTargetYear, 33, 54, path.solar2050)
      const firstReactor = settings.nuclearFirstYear
      const reactorCount = year < firstReactor || !path.nuclear ? 0 : Math.min(4, 1 + Math.floor((year - firstReactor) / settings.nuclearInterval))
      const nuclearGW = (settings.keepBorssele || year < 2034 ? 0.5 : 0) + 1.65 * reactorCount
      const reliefTWh = Math.min(referenceTWh, settings.heatReliefTWh * carrierProgress)
      const electricityTWh = referenceTWh - reliefTWh
      // 1 GW × 8,760 hours / 1,000 = 8.76 TWh; use a fixed-length model year.
      const windTWh = 8.76 * windGW * 0.39
      const solarTWh = 8.76 * solarGW * 0.11
      const nuclearTWh = 8.76 * nuclearGW * 0.85
      const cleanTWh = windTWh + solarTWh + nuclearTWh
      const annualResidualTWh = Math.max(0, electricityTWh - cleanTWh)
      if (year > firstYear) cumulativeTWh += annualResidualTWh
      const peakGW = interpolate(21, settings.peak2050, ramp(year, 2025, 2050))
      const winterReliefGW = Math.min(peakGW, settings.heatReliefGW * carrierProgress)
      const windWinterGW = windGW * settings.winterWindPercent / 100
      const nuclearWinterGW = nuclearGW * 0.8
      const winterResidualGW = Math.max(0, peakGW - winterReliefGW - windWinterGW - nuclearWinterGW)
      const reserve = projectFlexibility(year, settings)
      const winterAfterStorageGW = Math.max(0, winterResidualGW - reserve.batterySustainedGW - reserve.hydrogenSustainedGW)
      return { year, windGW, solarGW, nuclearGW, windTWh, solarTWh, nuclearTWh, referenceTWh, reliefTWh,
        electricityTWh, cleanTWh, annualResidualTWh, cumulativeTWh, peakGW, winterReliefGW, windWinterGW,
        nuclearWinterGW, winterResidualGW, winterAfterStorageGW, ...reserve }

    })
    return { ...path, years }
  })
}

export const heatDefaults = {
  heatGW: 5,
  durationHours: 24,
  coldCOP: 2,
  chargeCOP: 3,
  storedSharePercent: 60,
  heatRecoveryPercent: 85,
  batteryEfficiencyPercent: 90,
  chargeHours: 48,
}

export function compareHeatRoutes(s: typeof heatDefaults) {
  const totalHeatGWh = s.heatGW * s.durationHours
  const storedHeatGWh = totalHeatGWh * s.storedSharePercent / 100
  const directElectricGWh = (totalHeatGWh - storedHeatGWh) / s.coldCOP
  const heatChargeGWh = storedHeatGWh / (s.heatRecoveryPercent / 100) / s.chargeCOP
  const batteryDeliveredGWh = storedHeatGWh / s.coldCOP
  const batteryChargeGWh = batteryDeliveredGWh / (s.batteryEfficiencyPercent / 100)
  const peakGW = directElectricGWh / s.durationHours
  return {
    totalHeatGWh,
    storedHeatGWh,
    heatToStoreGWh: storedHeatGWh / (s.heatRecoveryPercent / 100),
    batteryDeliveredGWh,
    direct: { peakGW: s.heatGW / s.coldCOP, totalElectricGWh: totalHeatGWh / s.coldCOP, chargeGW: 0 },
    heat: { peakGW, totalElectricGWh: directElectricGWh + heatChargeGWh, chargeGW: heatChargeGWh / s.chargeHours },
    battery: { peakGW, totalElectricGWh: directElectricGWh + batteryChargeGWh, chargeGW: batteryChargeGWh / s.chargeHours },
  }
}
