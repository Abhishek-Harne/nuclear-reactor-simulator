import { useEffect, useRef, useState } from 'react'
import { useReactorSim } from './sim/useReactorSim'
import { useFactUnlocks } from './sim/useFactUnlocks'
import { REACTOR_TYPE_LIST, REACTOR_TYPES } from './sim/reactorTypes'
import { FUEL_TYPE_LIST } from './sim/fuelTypes'
import { COMPONENT_INFO } from './sim/componentInfo'
import { SCENARIOS } from './sim/scenarios'
import type { ScenarioId } from './sim/types'
import PlantScene, { STAGE_KEYS } from './components/PlantScene'
import ReadoutBar from './components/ReadoutBar'
import SelectorPills from './components/SelectorPills'
import InfoPanel from './components/InfoPanel'
import ScenarioPanel from './components/ScenarioPanel'
import FactsPanel from './components/FactsPanel'
import { heatColor } from './sim/colors'

function App() {
  const { state, setRodPosition, scram, setReactorType, setFuelType, setScenario, restoreCooling } = useReactorSim()
  const [selectedInfoId, setSelectedInfoId] = useState<string | null>(null)
  const [interacted, setInteracted] = useState<Set<string>>(new Set())
  const [followIndex, setFollowIndex] = useState<number | null>(null)
  const followTimer = useRef<number | null>(null)

  const unlockedFacts = useFactUnlocks(state, interacted)
  const reactorDef = REACTOR_TYPES[state.reactorType]
  const heatT = Math.min(1, state.temperature / (reactorDef.maxTemp * 0.9))

  const handleSelectInfo = (id: string) => {
    setSelectedInfoId(id)
    setInteracted((prev) => new Set(prev).add(id))
  }

  function startFollowEnergy() {
    if (followTimer.current) window.clearInterval(followTimer.current)
    setFollowIndex(0)
    let i = 0
    followTimer.current = window.setInterval(() => {
      i += 1
      if (i >= STAGE_KEYS.length) {
        if (followTimer.current) window.clearInterval(followTimer.current)
        setFollowIndex(null)
        return
      }
      setFollowIndex(i)
    }, 900)
  }

  useEffect(() => {
    return () => {
      if (followTimer.current) window.clearInterval(followTimer.current)
    }
  }, [])

  return (
    <div className="flex h-screen w-screen flex-col lg:flex-row overflow-hidden">
      {/* Scene */}
      <div className="relative flex-1 min-h-[55vh] lg:min-h-0">
        <ScenarioPanel state={state} onRestoreCooling={restoreCooling} />
        <PlantScene
          state={state}
          setRodPosition={setRodPosition}
          onSelectInfo={handleSelectInfo}
          followStage={followIndex}
        />
        <InfoPanel info={selectedInfoId ? COMPONENT_INFO[selectedInfoId] : null} onClose={() => setSelectedInfoId(null)} />

        <div className="absolute top-4 right-4 z-40 flex items-center gap-2">
          <FactsPanel unlockedIds={unlockedFacts} />
        </div>

        <div className="absolute bottom-4 left-4 z-40 flex flex-col gap-2">
          <button
            onClick={startFollowEnergy}
            className="rounded-full bg-cyan-500/90 px-5 py-2.5 text-sm font-bold text-[#03101f] shadow-lg hover:bg-cyan-400"
          >
            ⚡ Follow Energy
          </button>
        </div>
      </div>

      {/* Side panel */}
      <div className="w-full lg:w-[380px] flex-shrink-0 overflow-y-auto border-t lg:border-t-0 lg:border-l border-white/10 bg-[#070f1f] p-5 space-y-6">
        <header>
          <h1 className="text-xl font-bold text-cyan-200">Reactor Quest</h1>
          <p className="text-xs text-slate-400">How Nuclear Energy Becomes Electricity</p>
        </header>

        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-slate-300">Reactor Status</h2>
          <ReadoutBar label="Reactivity" value={state.reactivity * 100} max={150} color="#3ec6ff" unit="%" />
          <ReadoutBar label="Core Temperature" value={state.temperature} max={reactorDef.maxTemp} color={heatColor(heatT)} unit="°C" />
          <ReadoutBar label="Steam Production" value={state.steamProduction} max={100} color="#f4f8ff" unit="%" />
          <ReadoutBar label="Power Output" value={state.powerOutput} max={100} color="#ffe066" unit=" MW" />
        </section>

        <section>
          <button
            onClick={scram}
            disabled={state.scram}
            className="w-full rounded-xl bg-red-600 py-4 text-base font-extrabold uppercase tracking-wide text-white shadow-[0_0_25px_rgba(255,59,59,0.5)] hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            🛑 Emergency SCRAM
          </button>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-semibold text-slate-300">Reactor Type</h2>
          <SelectorPills
            options={REACTOR_TYPE_LIST}
            selected={state.reactorType}
            onSelect={(id) => setReactorType(id as never)}
            disabled={state.scenario !== 'NORMAL'}
          />
          <p className="text-xs text-slate-400 leading-relaxed">
            {reactorDef.tagline} — {reactorDef.description}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-semibold text-slate-300">Fuel Type</h2>
          <SelectorPills options={FUEL_TYPE_LIST} selected={state.fuelType} onSelect={(id) => setFuelType(id as never)} />
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-semibold text-slate-300">Historical Scenarios</h2>
          <SelectorPills
            options={Object.values(SCENARIOS).map((s) => ({ id: s.id, name: s.name }))}
            selected={state.scenario}
            onSelect={(id) => setScenario(id as ScenarioId)}
          />
        </section>
      </div>
    </div>
  )
}

export default App
