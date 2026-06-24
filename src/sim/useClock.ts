import { useEffect, useRef, useState } from 'react'

/** A continuously running clock in seconds, for driving particle animations. */
export function useClock(running = true) {
  const [t, setT] = useState(0)
  const frameRef = useRef<number | null>(null)

  useEffect(() => {
    if (!running) return
    const start = performance.now()
    function tick(now: number) {
      setT((now - start) / 1000)
      frameRef.current = requestAnimationFrame(tick)
    }
    frameRef.current = requestAnimationFrame(tick)
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [running])

  return t
}
