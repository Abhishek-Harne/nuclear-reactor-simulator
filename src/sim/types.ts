export type ReactorTypeId = 'PWR' | 'BWR' | 'PHWR' | 'RBMK' | 'EPR' | 'SMR'
export type FuelTypeId = 'U235' | 'MOX' | 'THORIUM'
export type ScenarioId = 'NORMAL' | 'CHERNOBYL' | 'FUKUSHIMA' | 'TMI'

export interface ReactorTypeDef {
  id: ReactorTypeId
  name: string
  tagline: string
  description: string
  rodCount: number
  /** how strongly withdrawing rods raises reactivity (stability) */
  reactivityGain: number
  /** how forgiving the reactor is of operator error, 0-1, higher = safer */
  stability: number
  maxTemp: number
  color: string
}

export interface FuelTypeDef {
  id: FuelTypeId
  name: string
  tagline: string
  description: string
  outputMultiplier: number
  stabilityModifier: number
  heatMultiplier: number
}

export interface SimState {
  rodPositions: number[] // 0 = fully inserted, 1 = fully withdrawn, per rod
  reactivity: number // 0 - 1+ (can exceed 1 in dangerous excursions)
  temperature: number // degrees C, ambient ~20 to >2000 meltdown
  steamProduction: number // 0-100
  powerOutput: number // MW-ish, 0-100 scale for UI
  scram: boolean
  meltdown: boolean
  reactorType: ReactorTypeId
  fuelType: FuelTypeId
  scenario: ScenarioId
  scenarioPhase: number
  scenarioFailureText: string | null
  coolingFailure: boolean
}
