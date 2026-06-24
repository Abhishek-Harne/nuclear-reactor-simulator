import { useClock } from '../sim/useClock'
import { pointAtT, type Point } from '../sim/path'

interface Props {
  points: Point[]
  count: number
  speed: number // cycles per second
  radius: number
  color: string
  active: boolean
  glow?: boolean
}

export default function FlowParticles({ points, count, speed, radius, color, active, glow }: Props) {
  const t = useClock(active && speed > 0)
  if (!active || count <= 0) return null

  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const phase = i / count
        const localT = ((t * speed + phase) % 1 + 1) % 1
        const p = pointAtT(points, localT)
        return (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={radius}
            fill={color}
            opacity={0.55 + 0.45 * Math.sin(localT * Math.PI)}
            style={glow ? { filter: `drop-shadow(0 0 4px ${color})` } : undefined}
          />
        )
      })}
    </>
  )
}
