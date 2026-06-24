import { useMemo } from 'react'
import { useClock } from '../sim/useClock'

interface Props {
  x: number
  y: number
  width: number
  height: number
  reactivity: number // 0-1.5ish
  glowColor: string
}

interface Seed {
  fx: number
  fy: number
  px: number
  py: number
  r: number
}

export default function NeutronField({ x, y, width, height, reactivity, glowColor }: Props) {
  const count = Math.round(4 + Math.min(reactivity, 1.4) * 26)
  const speed = 0.6 + Math.min(reactivity, 1.4) * 2.2
  const t = useClock(true)

  const seeds = useMemo<Seed[]>(
    () =>
      Array.from({ length: 60 }, () => ({
        fx: 0.4 + Math.random() * 1.4,
        fy: 0.4 + Math.random() * 1.4,
        px: Math.random() * Math.PI * 2,
        py: Math.random() * Math.PI * 2,
        r: 1.5 + Math.random() * 1.8,
      })),
    [],
  )

  return (
    <g>
      {seeds.slice(0, count).map((s, i) => {
        const nx = x + width / 2 + Math.sin(t * speed * s.fx + s.px) * (width / 2 - 6)
        const ny = y + height / 2 + Math.cos(t * speed * s.fy + s.py) * (height / 2 - 6)
        return (
          <circle
            key={i}
            cx={nx}
            cy={ny}
            r={s.r}
            fill={glowColor}
            opacity={0.85}
            style={{ filter: `drop-shadow(0 0 ${3 + reactivity * 4}px ${glowColor})` }}
          />
        )
      })}
    </g>
  )
}
