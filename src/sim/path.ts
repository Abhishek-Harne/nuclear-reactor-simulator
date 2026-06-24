export interface Point {
  x: number
  y: number
}

export function pointAtT(points: Point[], t: number): Point {
  const clamped = Math.max(0, Math.min(1, t))
  const segments = points.length - 1
  if (segments <= 0) return points[0]
  const segLen = 1 / segments
  const segIndex = Math.min(segments - 1, Math.floor(clamped / segLen))
  const localT = (clamped - segIndex * segLen) / segLen
  const a = points[segIndex]
  const b = points[segIndex + 1]
  return { x: a.x + (b.x - a.x) * localT, y: a.y + (b.y - a.y) * localT }
}

export function pathToD(points: Point[]): string {
  return points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ')
}
