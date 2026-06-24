import { useEffect, useState } from 'react'
import type { SimState } from './types'

export function useFactUnlocks(state: SimState, interactedComponents: Set<string>) {
  const [unlocked, setUnlocked] = useState<Set<string>>(new Set(['fission-basics', 'chain-reaction']))

  useEffect(() => {
    const next = new Set(unlocked)
    if (interactedComponents.has('controlRod')) next.add('control-rods')
    if (interactedComponents.has('turbine')) next.add('steam-turbine')
    if (interactedComponents.has('generator')) next.add('generator-basics')
    if (interactedComponents.has('coolant') || interactedComponents.has('vessel')) next.add('water-coolant')
    if (state.powerOutput > 10) next.add('moderator')
    if (state.powerOutput > 30) next.add('enrichment')
    if (state.scram) next.add('scram')
    if (state.reactorType === 'RBMK') next.add('void-coefficient')
    if (state.scenario === 'FUKUSHIMA') next.add('decay-heat')
    if (state.scenario === 'TMI') next.add('tmi')
    if (state.scenario === 'CHERNOBYL' && state.meltdown) next.add('chernobyl-vs-fukushima')
    if (state.fuelType === 'THORIUM') next.add('breeding')
    if (state.meltdown) next.add('waste')
    if (next.size !== unlocked.size) setUnlocked(next)
  }, [state, interactedComponents, unlocked])

  return unlocked
}
