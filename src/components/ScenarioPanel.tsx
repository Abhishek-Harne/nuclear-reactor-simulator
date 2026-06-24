import { motion } from 'framer-motion'
import type { ScenarioId, SimState } from '../sim/types'
import { SCENARIOS } from '../sim/scenarios'

interface Props {
  state: SimState
  onRestoreCooling: () => void
}

export default function ScenarioPanel({ state, onRestoreCooling }: Props) {
  if (state.scenario === 'NORMAL') return null
  const def = SCENARIOS[state.scenario as ScenarioId]

  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute top-4 left-1/2 -translate-x-1/2 z-40 w-[min(92vw,640px)] rounded-xl border border-orange-400/30 bg-[#190f08]/90 p-4 shadow-lg backdrop-blur"
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-semibold text-orange-300">{def.name}</h3>
        {state.coolingFailure && (
          <button
            onClick={onRestoreCooling}
            className="rounded-md bg-cyan-500 px-3 py-1 text-xs font-bold text-navy hover:bg-cyan-400 animate-pulse"
          >
            Restore Cooling
          </button>
        )}
      </div>
      <p className="mt-1 text-sm text-orange-100/90">{def.intro}</p>
      {state.meltdown && (
        <div className="mt-3 rounded-md bg-red-500/20 border border-red-400/40 p-3 text-sm text-red-100">
          <p className="font-semibold mb-1">What actually happened?</p>
          <p>{def.explainer}</p>
        </div>
      )}
    </motion.div>
  )
}
