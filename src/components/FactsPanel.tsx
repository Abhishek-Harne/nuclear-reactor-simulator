import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FACTS } from '../sim/facts'

interface Props {
  unlockedIds: Set<string>
}

const CATEGORIES = ['Beginner', 'Intermediate', 'Advanced', 'Expert'] as const

export default function FactsPanel({ unlockedIds }: Props) {
  const [open, setOpen] = useState(false)
  const unlockedCount = FACTS.filter((f) => unlockedIds.has(f.id)).length

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-white/10"
      >
        📖 Facts ({unlockedCount}/{FACTS.length})
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            className="fixed right-0 top-0 z-50 h-full w-[min(90vw,380px)] overflow-y-auto bg-[#0a1424]/97 border-l border-white/10 p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-cyan-200">Things You've Learned</h2>
              <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-white">
                ✕
              </button>
            </div>
            {CATEGORIES.map((cat) => {
              const factsInCat = FACTS.filter((f) => f.category === cat)
              return (
                <div key={cat} className="mb-5">
                  <h3 className="text-xs uppercase tracking-wide text-slate-400 mb-2">{cat}</h3>
                  <div className="space-y-2">
                    {factsInCat.map((f) => {
                      const unlocked = unlockedIds.has(f.id)
                      return (
                        <div
                          key={f.id}
                          className={`rounded-lg border p-3 text-sm ${
                            unlocked ? 'border-cyan-400/30 bg-cyan-400/5 text-slate-100' : 'border-white/5 bg-white/[0.02] text-slate-500'
                          }`}
                        >
                          <p className="font-medium">{unlocked ? f.title : '🔒 Locked'}</p>
                          {unlocked && <p className="mt-1 text-xs text-slate-300">{f.text}</p>}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
