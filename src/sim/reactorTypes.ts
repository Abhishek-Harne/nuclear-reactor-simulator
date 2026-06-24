import type { ReactorTypeDef } from './types'

export const REACTOR_TYPES: Record<string, ReactorTypeDef> = {
  PWR: {
    id: 'PWR',
    name: 'Pressurized Water Reactor',
    tagline: 'The dependable workhorse',
    description:
      'Water is kept under high pressure so it heats the core without boiling. A separate steam generator makes the steam that spins the turbine. Most stable design in wide use today.',
    rodCount: 7,
    reactivityGain: 1,
    stability: 0.85,
    maxTemp: 1400,
    color: '#3ec6ff',
  },
  BWR: {
    id: 'BWR',
    name: 'Boiling Water Reactor',
    tagline: 'Steam straight from the source',
    description:
      'Water boils directly inside the reactor vessel, and that steam goes straight to the turbine. Simpler plumbing, slightly less forgiving than a PWR.',
    rodCount: 7,
    reactivityGain: 1.1,
    stability: 0.75,
    maxTemp: 1300,
    color: '#5fd0ff',
  },
  PHWR: {
    id: 'PHWR',
    name: 'Pressurized Heavy-Water Reactor',
    tagline: 'Runs on natural uranium',
    description:
      'Uses heavy water (deuterium oxide) to slow neutrons so efficiently it can run on natural, unenriched uranium. Steady and fuel-flexible.',
    rodCount: 8,
    reactivityGain: 0.9,
    stability: 0.8,
    maxTemp: 1350,
    color: '#4ad6c9',
  },
  RBMK: {
    id: 'RBMK',
    name: 'RBMK',
    tagline: 'Powerful, but unforgiving',
    description:
      'A graphite-moderated design that can have a dangerous "positive void coefficient" — under certain conditions, making steam can increase reactivity instead of reducing it. This design failed catastrophically at Chernobyl in 1986.',
    rodCount: 9,
    reactivityGain: 1.6,
    stability: 0.35,
    maxTemp: 1600,
    color: '#ff8a3c',
  },
  EPR: {
    id: 'EPR',
    name: 'European Pressurized Reactor',
    tagline: 'Modern and heavily safeguarded',
    description:
      'A modern evolution of the PWR with multiple redundant safety systems and a core catcher in case of the worst-case meltdown. Built to very high safety margins.',
    rodCount: 8,
    reactivityGain: 0.85,
    stability: 0.95,
    maxTemp: 1400,
    color: '#3ddc84',
  },
  SMR: {
    id: 'SMR',
    name: 'Small Modular Reactor',
    tagline: 'Compact and future-focused',
    description:
      'A much smaller reactor, often factory-built, designed for passive safety: if everything fails, physics alone should keep it from melting down.',
    rodCount: 5,
    reactivityGain: 0.95,
    stability: 0.9,
    maxTemp: 1200,
    color: '#c084fc',
  },
}

export const REACTOR_TYPE_LIST = Object.values(REACTOR_TYPES)
