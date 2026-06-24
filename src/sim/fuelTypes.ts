import type { FuelTypeDef } from './types'

export const FUEL_TYPES: Record<string, FuelTypeDef> = {
  U235: {
    id: 'U235',
    name: 'Uranium-235',
    tagline: 'The classic reactor fuel',
    description:
      'Enriched uranium-235 is rare in nature but splits easily when struck by a neutron, releasing huge amounts of energy and more neutrons to keep the chain reaction going.',
    outputMultiplier: 1,
    stabilityModifier: 0,
    heatMultiplier: 1,
  },
  MOX: {
    id: 'MOX',
    name: 'MOX Fuel',
    tagline: 'Recycled plutonium blend',
    description:
      'Mixed-oxide fuel blends reactor-grade plutonium with uranium, reusing material recovered from spent fuel. Runs hotter and reacts slightly differently to control rods.',
    outputMultiplier: 1.08,
    stabilityModifier: -0.08,
    heatMultiplier: 1.12,
  },
  THORIUM: {
    id: 'THORIUM',
    name: 'Thorium',
    tagline: 'The abundant alternative',
    description:
      'Thorium itself does not fission, but it converts into fissile uranium-233 inside the reactor. More abundant than uranium and produces less long-lived waste, but needs a neutron source to get started.',
    outputMultiplier: 0.9,
    stabilityModifier: 0.12,
    heatMultiplier: 0.85,
  },
}

export const FUEL_TYPE_LIST = Object.values(FUEL_TYPES)
