export const firstYear = 2025
export const lastYear = 2060

export const pathDefaults = {
  demand2030: 190,
  demand2050: 420,
  peak2050: 55,
  heatReliefTWh: 35,
  heatReliefGW: 6,
  nuclearDelay: 0,
  renewableDelay: 0,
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

export function projectEnergyPaths(settings: typeof pathDefaults) {
  return pathways.map(path => {
    let cumulativeTWh = 0
    const years = Array.from({ length: lastYear - firstYear + 1 }, (_, index) => {
      const year = firstYear + index
      const early = ramp(year, 2025, 2030)
      const late = ramp(year, 2030, 2050)
      const renewableProgress = ramp(year, 2030 + settings.renewableDelay, 2050 + settings.renewableDelay)
      const carrierProgress = path.carriers ? late : 0
      const referenceTWh = year <= 2030 ? interpolate(132, settings.demand2030, early) : interpolate(settings.demand2030, settings.demand2050, late)
      const windGW = interpolate(interpolate(12, 20, early), path.wind2050, renewableProgress)
      const solarGW = interpolate(interpolate(33, 54, early), path.solar2050, renewableProgress)
      const newNuclearGW = path.nuclear
        ? 1.65 * [2038, 2042, 2046, 2050].filter(commissioning => year >= commissioning + settings.nuclearDelay).length
        : 0
      const nuclearGW = 0.5 + newNuclearGW
      const reliefTWh = Math.min(referenceTWh, settings.heatReliefTWh * carrierProgress)
      const electricityTWh = referenceTWh - reliefTWh
      // 1 GW × 8,760 hours / 1,000 = 8.76 TWh; use a fixed-length model year.
      const cleanTWh = 8.76 * (windGW * 0.39 + solarGW * 0.11 + nuclearGW * 0.85)
      const annualResidualTWh = Math.max(0, electricityTWh - cleanTWh)
      if (year > firstYear) cumulativeTWh += annualResidualTWh
      const peakGW = interpolate(21, settings.peak2050, ramp(year, 2025, 2050))
      const winterReliefGW = Math.min(peakGW, settings.heatReliefGW * carrierProgress)
      const winterResidualGW = Math.max(0, peakGW - winterReliefGW - windGW * settings.winterWindPercent / 100 - nuclearGW * 0.8)
      return { year, windGW, solarGW, nuclearGW, referenceTWh, reliefTWh, electricityTWh, cleanTWh, annualResidualTWh, cumulativeTWh, peakGW, winterReliefGW, winterResidualGW }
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
