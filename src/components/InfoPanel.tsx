import { AnimatePresence, motion } from 'framer-motion'
import type { ComponentInfo } from '../sim/componentInfo'

interface Props {
  info: ComponentInfo | null
  onClose: () => void
}

export default function InfoPanel({ info, onClose }: Props) {
  return (
    <AnimatePresence>
      {info && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[min(90vw,480px)] rounded-2xl border border-cyan-400/30 bg-[#0c1830]/95 p-5 shadow-[0_0_40px_rgba(62,198,255,0.25)] backdrop-blur"
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-semibold text-cyan-200">{info.title}</h3>
            <button
              onClick={onClose}
              className="rounded-full px-2 text-slate-400 hover:text-white hover:bg-white/10"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-200">{info.text}</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
