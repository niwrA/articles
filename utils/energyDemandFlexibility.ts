export const demandFlexDefaults = {
  gapGW: 5,
  shortageHours: 168,
  fleetMillions: 7,
  normalConnectedPercent: 10,
  skippedCommutesThousands: 250,
  newlyConnectedPercent: 25,
  commuteKWh: 6,
  exportableKWh: 6,
  chargerKW: 3,
  gridExportCapGW: 2.5,
  officesAvoidGW: 0.15,
  homesAddGW: 0.1,
  otherAvoidGW: 0.1,
  normalDeferGW: 0.1,
  extraDeferGW: 0.25,
  recoveryHours: 48,
}

export type DemandFlexSettings = typeof demandFlexDefaults

export function compareDemandFlexibility(s: DemandFlexSettings) {
  // Vehicles are distinct; a newly connected car cannot also be in the baseline pool.
  const fleet = Math.round(s.fleetMillions * 1_000_000)
  const usualVehicles = Math.floor(fleet * s.normalConnectedPercent / 100)
  const skippedCommutes = Math.min(fleet, Math.round(s.skippedCommutesThousands * 1000))
  const extraVehicles = Math.min(fleet - usualVehicles, Math.floor(skippedCommutes * s.newlyConnectedPercent / 100))
  const baselineGap = s.gapGW * s.shortageHours
  const chargeLeftGWh = skippedCommutes * s.commuteKWh / 1e6
  const dischargeEfficiency = 0.90
  const roundTripEfficiency = 0.85

  const run = (coordinated: boolean, enabled: boolean) => {
    const avoidedGW = coordinated ? s.officesAvoidGW - s.homesAddGW + s.otherAvoidGW : 0
    const adjustedGap = Math.max(0, s.gapGW - avoidedGW)
    const shiftedGW = enabled ? Math.min(adjustedGap, s.normalDeferGW + (coordinated ? s.extraDeferGW : 0)) : 0
    const gapAfterShift = (adjustedGap - shiftedGW) * s.shortageHours
    const vehicles = enabled ? usualVehicles + (coordinated ? extraVehicles : 0) : 0
    // Spare energy is at the grid connection; retained driving energy is at the battery.
    const extraStored = coordinated ? extraVehicles * s.commuteKWh * dischargeEfficiency / 1e6 : 0
    const availableGWh = vehicles * s.exportableKWh / 1e6 + extraStored
    const exportGW = Math.min(s.gridExportCapGW, vehicles * s.chargerKW / 1e6)
    const evGWh = Math.min(availableGWh, exportGW * s.shortageHours, gapAfterShift)
    const deferredGWh = shiftedGW * s.shortageHours
    const recoveryGWh = deferredGWh + evGWh / roundTripEfficiency

    return { vehicles, exportGW, availableGWh, evGWh, deferredGWh,
      // Credit only the non-EV change that affects this shortfall (possibly negative).
      avoidedGWh: (s.gapGW - adjustedGap) * s.shortageHours,
      residualGWh: Math.max(0, gapAfterShift - evGWh),
      recoveryGWh, clusteredGW: recoveryGWh / 2, spreadGW: recoveryGWh / s.recoveryHours }
  }

  return { fleet, baselineGap, skippedCommutes, extraVehicles, chargeLeftGWh,
    reference: run(false, false), everyday: run(false, true), coordinated: run(true, true) }
}
