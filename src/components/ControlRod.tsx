import { useCallback, useRef } from 'react'

interface Props {
  x: number
  topY: number
  bottomY: number
  value: number // 0 fully inserted, 1 fully withdrawn
  width: number
  disabled: boolean
  onChange: (value: number) => void
  onClick: () => void
}

/** A vertical control rod the user can drag up/down to withdraw/insert. */
export default function ControlRod({ x, topY, bottomY, value, width, disabled, onChange, onClick }: Props) {
  const travel = bottomY - topY
  const draggingRef = useRef(false)
  const startRef = useRef({ y: 0, value: 0 })

  // rod is inserted from the top: withdrawn (value=1) means rod tip near topY,
  // inserted (value=0) means rod fills down to bottomY
  const rodTop = topY
  const insertionDepth = travel * (1 - value)
  const rodHeight = Math.max(40, travel - insertionDepth)

  const handlePointerMove = useCallback(
    (e: PointerEvent) => {
      if (!draggingRef.current) return
      const dy = e.clientY - startRef.current.y
      // need pixel-to-svg scale; approximate using travel in svg units vs viewport via data attr on window
      const scale = (window as any).__plantSceneScale || 1
      const deltaValue = -(dy * scale) / travel
      const next = Math.max(0, Math.min(1, startRef.current.value + deltaValue))
      onChange(next)
    },
    [onChange, travel],
  )

  const handlePointerUp = useCallback(() => {
    draggingRef.current = false
    window.removeEventListener('pointermove', handlePointerMove)
    window.removeEventListener('pointerup', handlePointerUp)
  }, [handlePointerMove])

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (disabled) return
      draggingRef.current = true
      startRef.current = { y: e.clientY, value }
      window.addEventListener('pointermove', handlePointerMove)
      window.addEventListener('pointerup', handlePointerUp)
    },
    [disabled, value, handlePointerMove, handlePointerUp],
  )

  return (
    <g
      onPointerDown={handlePointerDown}
      onClick={onClick}
      style={{ cursor: disabled ? 'default' : 'grab' }}
    >
      {/* track */}
      <rect x={x - width / 2} y={topY} width={width} height={travel} rx={width / 2} fill="#0a1424" stroke="#1d3358" strokeWidth={1} />
      {/* rod */}
      <rect
        x={x - width / 2 + 1.5}
        y={rodTop}
        width={width - 3}
        height={rodHeight}
        rx={(width - 3) / 2}
        fill="#9aa7bd"
        stroke="#dfe6f2"
        strokeWidth={0.5}
      />
      <rect
        x={x - width / 2 + 1.5}
        y={rodTop}
        width={width - 3}
        height={Math.min(14, rodHeight)}
        rx={(width - 3) / 2}
        fill="#ff5d5d"
        opacity={0.9}
      />
    </g>
  )
}
