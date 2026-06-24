import type { ScenarioId } from './types'

export interface ScenarioDef {
  id: ScenarioId
  name: string
  intro: string
  requiresReactor?: 'RBMK'
  explainer: string
}

export const SCENARIOS: Record<ScenarioId, ScenarioDef> = {
  NORMAL: {
    id: 'NORMAL',
    name: 'Normal Operations',
    intro: 'Run the plant under normal conditions. Adjust the control rods to find a stable, efficient power level.',
    explainer: '',
  },
  CHERNOBYL: {
    id: 'CHERNOBYL',
    name: 'Chernobyl, 1986',
    intro:
      'You are running an RBMK reactor. Try withdrawing most of the control rods and pushing power up quickly — watch what happens when steam builds up with rods still withdrawn.',
    requiresReactor: 'RBMK',
    explainer:
      'In 1986, operators at Chernobyl ran a test with most control rods withdrawn and power very low. The RBMK design had a "positive void coefficient": as water turned to steam, reactivity rose instead of falling. Power surged uncontrollably in seconds, rupturing fuel channels and causing a steam explosion that destroyed the reactor — releasing radioactive material directly into the atmosphere because the plant had no robust containment building.',
  },
  FUKUSHIMA: {
    id: 'FUKUSHIMA',
    name: 'Fukushima Daiichi, 2011',
    intro:
      'An earthquake has triggered an automatic SCRAM. A tsunami then knocks out the cooling system. Even though the chain reaction has stopped, decay heat keeps building — you must restore cooling before the core overheats.',
    explainer:
      'After the 2011 earthquake, reactors at Fukushima Daiichi automatically shut down (SCRAM) as designed. But the following tsunami flooded backup generators, cutting power to the cooling pumps. Leftover "decay heat" from fission products kept heating the fuel with no way to remove it, leading to core damage and hydrogen explosions — even though the chain reaction itself had already stopped.',
  },
  TMI: {
    id: 'TMI',
    name: 'Three Mile Island, 1979',
    intro:
      'A relief valve is stuck open, draining cooling water, but the control room indicator misleadingly shows it as closed. Watch the real temperature reading, not just the obvious indicator, and respond carefully.',
    explainer:
      'At Three Mile Island, a stuck-open relief valve drained cooling water from the reactor. A faulty indicator told operators the valve was shut, so they misdiagnosed the problem and reduced cooling further, partially uncovering and damaging the core. The containment building held, and there were no significant offsite health effects — but it remains the most serious commercial nuclear accident in U.S. history.',
  },
}
