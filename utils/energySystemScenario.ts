export interface EnergyScenario {
  gapGW: number
  days: number
  firmGW: number
  importsGW: number
  shiftGW: number
  batterySharePercent: number
  batteryRoundTripPercent: number
  electrolysisPercent: number
  generationPercent: number
}

export function calculateEnergyScenario(s: EnergyScenario) {
  const hours = s.days * 24
  const gap = Math.max(0, s.gapGW)
  const remainingGW = Math.max(0, gap - s.firmGW - s.importsGW - s.shiftGW)
  const originalGWh = gap * hours
  const remainingGWh = remainingGW * hours
  const fraction = Math.min(1, Math.max(0, s.batterySharePercent / 100))
  const batteryGWh = remainingGWh * fraction
  const batteryGW = remainingGW * fraction
  const hydrogenElectricGWh = remainingGWh - batteryGWh
  const hydrogenGW = remainingGW - batteryGW
  const hydrogenGWh = hydrogenElectricGWh / (s.generationPercent / 100)
  const batteryChargeGWh = batteryGWh / (s.batteryRoundTripPercent / 100)
  const hydrogenChargeGWh = hydrogenGWh / (s.electrolysisPercent / 100)
  const fourHourGWh = gap * 4
  return { hours, originalGWh, remainingGW, remainingGWh, batteryGW, batteryGWh,
    hydrogenGW, hydrogenElectricGWh, hydrogenGWh, batteryChargeGWh, hydrogenChargeGWh,
    chargeGWh: batteryChargeGWh + hydrogenChargeGWh, fourHourGWh }
}
