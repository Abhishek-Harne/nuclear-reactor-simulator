import { useCallback, useEffect, useRef, useState } from 'react'
import { REACTOR_TYPES } from './reactorTypes'
import { FUEL_TYPES } from './fuelTypes'
import type { FuelTypeId, ReactorTypeId, ScenarioId, SimState } from './types'

const AMBIENT_TEMP = 20

function makeInitialRods(count: number): number[] {
  // start half-withdrawn so the reactor is idling
  return Array.from({ length: count }, () => 0.5)
}

function initialState(reactorType: ReactorTypeId, fuelType: FuelTypeId): SimState {
  const def = REACTOR_TYPES[reactorType]
  return {
    rodPositions: makeInitialRods(def.rodCount),
    reactivity: 0.3,
    temperature: AMBIENT_TEMP,
    steamProduction: 0,
    powerOutput: 0,
    scram: false,
    meltdown: false,
    reactorType,
    fuelType,
    scenario: 'NORMAL',
    scenarioPhase: 0,
    scenarioFailureText: null,
    coolingFailure: false,
  }
}

export function useReactorSim() {
  const [state, setState] = useState<SimState>(() => initialState('PWR', 'U235'))
  const frameRef = useRef<number | null>(null)
  const lastTickRef = useRef<number>(performance.now())

  useEffect(() => {
    function tick(now: number) {
      const dt = Math.min((now - lastTickRef.current) / 1000, 0.2)
      lastTickRef.current = now
      setState((prev) => stepSim(prev, dt))
      frameRef.current = requestAnimationFrame(tick)
    }
    frameRef.current = requestAnimationFrame(tick)
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [])

  const setRodPosition = useCallback((index: number, value: number) => {
    setState((prev) => {
      if (prev.scram) return prev
      const rods = [...prev.rodPositions]
      rods[index] = Math.max(0, Math.min(1, value))
      return { ...prev, rodPositions: rods }
    })
  }, [])

  const setAllRods = useCallback((value: number) => {
    setState((prev) => {
      if (prev.scram) return prev
      return { ...prev, rodPositions: prev.rodPositions.map(() => Math.max(0, Math.min(1, value))) }
    })
  }, [])

  const scram = useCallback(() => {
    setState((prev) => ({
      ...prev,
      scram: true,
      rodPositions: prev.rodPositions.map(() => 0),
    }))
    // auto-clear the scram lock after a few seconds so the user can resume play
    setTimeout(() => {
      setState((prev) => ({ ...prev, scram: false }))
    }, 4000)
  }, [])

  const setReactorType = useCallback((id: ReactorTypeId) => {
    setState((prev) => initialState(id, prev.fuelType))
  }, [])

  const setFuelType = useCallback((id: FuelTypeId) => {
    setState((prev) => ({ ...prev, fuelType: id }))
  }, [])

  const setScenario = useCallback((id: ScenarioId) => {
    setState((prev) => ({
      ...initialState(prev.reactorType, prev.fuelType),
      scenario: id,
      reactorType: id === 'CHERNOBYL' ? 'RBMK' : prev.reactorType,
      rodPositions:
        id === 'CHERNOBYL'
          ? makeInitialRods(REACTOR_TYPES.RBMK.rodCount).map(() => 0.9)
          : makeInitialRods(REACTOR_TYPES[prev.reactorType].rodCount).map(() => 0.5),
    }))

    if (id === 'FUKUSHIMA') {
      // earthquake triggers automatic scram, tsunami knocks out cooling shortly after
      setTimeout(() => {
        setState((prev) => ({ ...prev, scram: true, rodPositions: prev.rodPositions.map(() => 0) }))
      }, 1500)
      setTimeout(() => {
        setState((prev) => ({ ...prev, scram: false, coolingFailure: true }))
      }, 4000)
    }
  }, [])

  const restoreCooling = useCallback(() => {
    setState((prev) => ({ ...prev, coolingFailure: false }))
  }, [])

  const reset = useCallback(() => {
    setState((prev) => initialState(prev.reactorType, prev.fuelType))
  }, [])

  return { state, setRodPosition, setAllRods, scram, setReactorType, setFuelType, setScenario, restoreCooling, reset }
}

function stepSim(prev: SimState, dt: number): SimState {
  const reactorDef = REACTOR_TYPES[prev.reactorType]
  const fuelDef = FUEL_TYPES[prev.fuelType]

  const avgRod = prev.rodPositions.reduce((a, b) => a + b, 0) / prev.rodPositions.length

  // Target reactivity driven by rod withdrawal. RBMK can behave unusually
  // when overheated (positive void coefficient) during the Chernobyl scenario.
  let targetReactivity = avgRod * reactorDef.reactivityGain * (1 + fuelDef.stabilityModifier * -1 + 0.3)
  targetReactivity = Math.max(0, targetReactivity)

  let voidBoost = 0
  if (prev.scenario === 'CHERNOBYL' && prev.reactorType === 'RBMK' && prev.steamProduction > 70 && avgRod > 0.8) {
    voidBoost = (prev.steamProduction - 70) * 0.01
  }
  targetReactivity += voidBoost

  const reactivityRate = prev.scram ? 8 : 1.5
  const reactivity = lerpTowards(prev.reactivity, targetReactivity, dt * reactivityRate)

  const heatMultiplier = fuelDef.heatMultiplier
  const coolingEfficiency = prev.coolingFailure ? 0.12 : 1
  // decay heat: even after SCRAM, fission products keep generating heat for a while
  const decayHeat = prev.scenario === 'FUKUSHIMA' && prev.coolingFailure ? 0.22 : 0
  const targetTemp =
    AMBIENT_TEMP + (reactivity + decayHeat) * reactorDef.maxTemp * heatMultiplier * coolingEfficiency

  const tempRate = prev.coolingFailure ? 0.25 : 0.6
  const temperature = lerpTowards(prev.temperature, targetTemp, dt * tempRate)

  const steamTarget = clamp(((temperature - AMBIENT_TEMP) / (reactorDef.maxTemp * heatMultiplier)) * 100, 0, 100)
  const steamProduction = lerpTowards(prev.steamProduction, steamTarget, dt * 1.2)

  const powerTarget = clamp(steamProduction * fuelDef.outputMultiplier, 0, 100)
  const powerOutput = lerpTowards(prev.powerOutput, powerTarget, dt * 1.0)

  const meltdown = temperature > reactorDef.maxTemp * 1.05 * heatMultiplier

  return {
    ...prev,
    reactivity,
    temperature,
    steamProduction,
    powerOutput,
    meltdown,
  }
}

function lerpTowards(current: number, target: number, factor: number) {
  const f = clamp(factor, 0, 1)
  return current + (target - current) * f
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v))
}
