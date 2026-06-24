import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import type { SimState } from '../sim/types'
import { REACTOR_TYPES } from '../sim/reactorTypes'
import { heatColor } from '../sim/colors'
import ControlRod from './ControlRod'
import NeutronField from './NeutronField'
import FlowParticles from './FlowParticles'

const VIEW_W = 1600
const VIEW_H = 900

interface Props {
  state: SimState
  setRodPosition: (i: number, v: number) => void
  onSelectInfo: (id: string) => void
  followStage: number | null // index of stage to highlight, or null
}

const STAGE_KEYS = ['fuelRod', 'vessel', 'steamGenerator', 'pipe', 'turbine', 'generator', 'transmission', 'house']

export default function PlantScene({ state, setRodPosition, onSelectInfo, followStage }: Props) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    function updateScale() {
      if (!svgRef.current) return
      const rect = svgRef.current.getBoundingClientRect()
      ;(window as any).__plantSceneScale = VIEW_H / rect.height
    }
    updateScale()
    window.addEventListener('resize', updateScale)
    return () => window.removeEventListener('resize', updateScale)
  }, [])

  const reactorDef = REACTOR_TYPES[state.reactorType]
  const heatT = Math.min(1, state.temperature / (reactorDef.maxTemp * 0.9))
  const coreGlow = heatColor(heatT)
  const isHighlighted = (key: string) => followStage !== null && STAGE_KEYS[followStage] === key

  // layout anchors
  const vessel = { x: 110, y: 220, w: 230, h: 470 }
  const steamGen = { x: 360, y: 300, w: 70, h: 220 }
  const turbine = { cx: 760, cy: 470, r: 78 }
  const generator = { cx: 950, cy: 470, r: 60 }
  const tower = { x: 1180, topY: 250, baseY: 700 }
  const house = { x: 1430, y: 560, w: 150, h: 110 }

  const turbineSpeed = 0.05 + (state.powerOutput / 100) * 1.6
  const rodCount = state.rodPositions.length

  return (
    <svg ref={svgRef} viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="w-full h-full" preserveAspectRatio="xMidYMid meet">
      <defs>
        <radialGradient id="coreGlowGrad" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor={coreGlow} stopOpacity={0.55} />
          <stop offset="100%" stopColor={coreGlow} stopOpacity={0} />
        </radialGradient>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#050b18" />
          <stop offset="100%" stopColor="#0c1830" />
        </linearGradient>
      </defs>

      <rect x={0} y={0} width={VIEW_W} height={VIEW_H} fill="url(#skyGrad)" />
      <rect x={0} y={780} width={VIEW_W} height={120} fill="#091224" />

      {/* ---------------- REACTOR BUILDING ---------------- */}
      <g>
        <path
          d="M20,720 L20,260 Q20,140 220,100 Q420,140 420,260 L420,720 Z"
          fill="#0c1830"
          stroke={isHighlighted('vessel') ? '#3ec6ff' : '#1d3358'}
          strokeWidth={isHighlighted('vessel') ? 4 : 2}
          opacity={0.9}
        />
        <text x={220} y="745" textAnchor="middle" fill="#7da3d6" fontSize="20" fontWeight={600}>
          Reactor Building
        </text>

        {/* heat glow halo */}
        <circle cx={vessel.x + vessel.w / 2} cy={vessel.y + vessel.h / 2} r={220} fill="url(#coreGlowGrad)" />

        {/* vessel */}
        <g onClick={() => onSelectInfo('vessel')} style={{ cursor: 'pointer' }}>
          <rect
            x={vessel.x}
            y={vessel.y}
            width={vessel.w}
            height={vessel.h}
            rx={26}
            fill="#0a1424"
            stroke={isHighlighted('vessel') ? '#3ec6ff' : '#274166'}
            strokeWidth={isHighlighted('vessel') ? 4 : 2.5}
          />
          {/* coolant water tint */}
          <rect x={vessel.x + 8} y={vessel.y + 8} width={vessel.w - 16} height={vessel.h - 16} rx={20} fill="#0f2a4a" opacity={0.7} />
        </g>

        {/* fuel rods (fixed) */}
        {Array.from({ length: rodCount + 1 }).map((_, i) => {
          const fx = vessel.x + 30 + i * ((vessel.w - 60) / rodCount)
          return (
            <rect
              key={i}
              x={fx - 4}
              y={vessel.y + 30}
              width={8}
              height={vessel.h - 60}
              rx={4}
              fill="#2c4670"
              opacity={0.9}
              onClick={(e) => {
                e.stopPropagation()
                onSelectInfo('fuelRod')
              }}
              style={{ cursor: 'pointer' }}
            />
          )
        })}

        {/* fission neutrons */}
        <NeutronField
          x={vessel.x + 20}
          y={vessel.y + 20}
          width={vessel.w - 40}
          height={vessel.h - 40}
          reactivity={state.reactivity}
          glowColor={coreGlow}
        />

        {/* control rods (draggable) */}
        {state.rodPositions.map((v, i) => {
          const rx = vessel.x + 30 + (i + 0.5) * ((vessel.w - 60) / rodCount)
          return (
            <ControlRod
              key={i}
              x={rx}
              topY={vessel.y - 60}
              bottomY={vessel.y + vessel.h - 40}
              value={v}
              width={16}
              disabled={state.scram}
              onChange={(val) => setRodPosition(i, val)}
              onClick={() => onSelectInfo('controlRod')}
            />
          )
        })}

        <text x={vessel.x + vessel.w / 2} y={vessel.y - 70} textAnchor="middle" fill="#9fb6d8" fontSize="13">
          Drag rods to control the reaction
        </text>

        {/* steam generator */}
        <g onClick={() => onSelectInfo('steamGenerator')} style={{ cursor: 'pointer' }}>
          <rect
            x={steamGen.x}
            y={steamGen.y}
            width={steamGen.w}
            height={steamGen.h}
            rx={14}
            fill="#0a1424"
            stroke={isHighlighted('steamGenerator') ? '#3ec6ff' : '#274166'}
            strokeWidth={isHighlighted('steamGenerator') ? 4 : 2}
          />
          <FlowParticles
            points={[
              { x: steamGen.x + steamGen.w / 2, y: steamGen.y + steamGen.h - 10 },
              { x: steamGen.x + steamGen.w / 2, y: steamGen.y + 10 },
            ]}
            count={Math.round(2 + (state.steamProduction / 100) * 6)}
            speed={0.4 + state.steamProduction / 60}
            radius={3}
            color="#f4f8ff"
            active={state.steamProduction > 2}
          />
        </g>
      </g>

      {/* ---------------- STEAM LOOP / TURBINE / GENERATOR ---------------- */}
      <g>
        <path
          d={`M${steamGen.x + steamGen.w},${steamGen.y + 20} C ${steamGen.x + 200},${steamGen.y - 40} ${turbine.cx - 160},${turbine.cy - 120} ${turbine.cx - 10},${turbine.cy - 40}`}
          fill="none"
          stroke={isHighlighted('pipe') ? '#3ec6ff' : '#274166'}
          strokeWidth={isHighlighted('pipe') ? 16 : 12}
          strokeLinecap="round"
          onClick={() => onSelectInfo('pipe')}
          style={{ cursor: 'pointer' }}
        />
        <FlowParticles
          points={[
            { x: steamGen.x + steamGen.w, y: steamGen.y + 20 },
            { x: steamGen.x + 200, y: steamGen.y - 40 },
            { x: turbine.cx - 160, y: turbine.cy - 120 },
            { x: turbine.cx - 10, y: turbine.cy - 40 },
          ]}
          count={Math.round(3 + (state.steamProduction / 100) * 8)}
          speed={0.5 + state.steamProduction / 50}
          radius={4}
          color="#f4f8ff"
          active={state.steamProduction > 2}
          glow
        />

        {/* turbine */}
        <g onClick={() => onSelectInfo('turbine')} style={{ cursor: 'pointer' }}>
          <circle cx={turbine.cx} cy={turbine.cy} r={turbine.r} fill="#0a1424" stroke={isHighlighted('turbine') ? '#3ec6ff' : '#274166'} strokeWidth={isHighlighted('turbine') ? 4 : 3} />
          <motion.g
            style={{ originX: `${turbine.cx}px`, originY: `${turbine.cy}px` }}
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, ease: 'linear', duration: Math.max(0.3, 2.4 / Math.max(turbineSpeed, 0.05)) }}
          >
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i / 8) * Math.PI * 2
              const bx = turbine.cx + Math.cos(angle) * turbine.r * 0.85
              const by = turbine.cy + Math.sin(angle) * turbine.r * 0.85
              return <rect key={i} x={bx - 6} y={by - 18} width={12} height={36} rx={5} fill="#5fd0ff" opacity={0.85} transform={`rotate(${(angle * 180) / Math.PI + 90} ${bx} ${by})`} />
            })}
            <circle cx={turbine.cx} cy={turbine.cy} r={14} fill="#9aa7bd" />
          </motion.g>
        </g>

        {/* shaft */}
        <rect x={turbine.cx + turbine.r - 5} y={turbine.cy - 8} width={generator.cx - turbine.cx - turbine.r - generator.r + 5} height={16} fill="#5b6b86" />

        {/* generator */}
        <g onClick={() => onSelectInfo('generator')} style={{ cursor: 'pointer' }}>
          <circle cx={generator.cx} cy={generator.cy} r={generator.r} fill="#0a1424" stroke={isHighlighted('generator') ? '#ffe066' : '#274166'} strokeWidth={isHighlighted('generator') ? 4 : 3} />
          <motion.circle
            cx={generator.cx}
            cy={generator.cy}
            r={generator.r * 0.55}
            fill="none"
            stroke="#ffe066"
            strokeWidth={6}
            strokeDasharray="14 10"
            animate={{ rotate: 360 }}
            style={{ originX: `${generator.cx}px`, originY: `${generator.cy}px` }}
            transition={{ repeat: Infinity, ease: 'linear', duration: Math.max(0.3, 2.4 / Math.max(turbineSpeed, 0.05)) }}
          />
          {state.powerOutput > 15 &&
            Array.from({ length: 4 }).map((_, i) => (
              <motion.circle
                key={i}
                cx={generator.cx + Math.cos((i / 4) * Math.PI * 2) * generator.r}
                cy={generator.cy + Math.sin((i / 4) * Math.PI * 2) * generator.r}
                r={3}
                fill="#ffe066"
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.15 }}
              />
            ))}
        </g>
        <text x={(turbine.cx + generator.cx) / 2} y={turbine.cy + 130} textAnchor="middle" fill="#9fb6d8" fontSize="16" fontWeight={600}>
          Turbine + Generator
        </text>
      </g>

      {/* ---------------- TRANSMISSION / CITY / HOUSE ---------------- */}
      <g>
        {/* tower */}
        <g onClick={() => onSelectInfo('transmission')} style={{ cursor: 'pointer' }}>
          <path
            d={`M${tower.x - 50},${tower.baseY} L${tower.x - 12},${tower.topY} L${tower.x + 12},${tower.topY} L${tower.x + 50},${tower.baseY} Z`}
            fill="none"
            stroke={isHighlighted('transmission') ? '#ffe066' : '#3b5276'}
            strokeWidth={isHighlighted('transmission') ? 4 : 3}
          />
          <line x1={tower.x - 40} y1={tower.topY + 30} x2={tower.x + 40} y2={tower.topY + 30} stroke="#3b5276" strokeWidth={3} />
        </g>

        {/* wires to house */}
        <path
          d={`M${tower.x - 36} ${tower.topY + 30} Q ${(tower.x + house.x) / 2} ${tower.topY - 20} ${house.x + 20} ${house.y - 30}`}
          fill="none"
          stroke="#3b5276"
          strokeWidth={2}
        />
        <FlowParticles
          points={[
            { x: tower.x - 36, y: tower.topY + 30 },
            { x: (tower.x + house.x) / 2, y: tower.topY - 20 },
            { x: house.x + 20, y: house.y - 30 },
          ]}
          count={Math.round((state.powerOutput / 100) * 6)}
          speed={0.6 + state.powerOutput / 40}
          radius={3.5}
          color="#ffe066"
          active={state.powerOutput > 5}
          glow
        />

        {/* city skyline */}
        {[0, 1, 2, 3, 4].map((i) => {
          const bw = 36
          const bh = 60 + (i % 3) * 30
          const bx = 1170 + i * 50
          const lit = state.powerOutput > 8
          return (
            <g key={i}>
              <rect x={bx} y={780 - bh} width={bw} height={bh} fill="#0d1c34" stroke="#1d3358" />
              {Array.from({ length: Math.floor(bh / 18) }).map((_, w) => (
                <rect
                  key={w}
                  x={bx + 6}
                  y={780 - bh + 8 + w * 18}
                  width={bw - 12}
                  height={8}
                  fill={lit ? '#ffe066' : '#13213a'}
                  opacity={lit ? 0.3 + (state.powerOutput / 100) * 0.7 : 1}
                />
              ))}
            </g>
          )
        })}

        {/* house */}
        <g onClick={() => onSelectInfo('house')} style={{ cursor: 'pointer' }}>
          <polygon points={`${house.x},${house.y} ${house.x + house.w / 2},${house.y - 50} ${house.x + house.w},${house.y}`} fill="#1d3358" />
          <rect
            x={house.x}
            y={house.y}
            width={house.w}
            height={house.h}
            fill="#0d1c34"
            stroke={isHighlighted('house') ? '#ffe066' : '#1d3358'}
            strokeWidth={isHighlighted('house') ? 4 : 2}
          />
          {[0, 1].map((i) => (
            <rect
              key={i}
              x={house.x + 22 + i * 70}
              y={house.y + 30}
              width={36}
              height={36}
              fill={state.powerOutput > 5 ? '#ffe066' : '#13213a'}
              opacity={state.powerOutput > 5 ? 0.4 + (state.powerOutput / 100) * 0.6 : 1}
              style={{ filter: state.powerOutput > 40 ? 'drop-shadow(0 0 12px #ffe066)' : undefined }}
            />
          ))}
        </g>
        <text x={house.x + house.w / 2} y={house.y + house.h + 30} textAnchor="middle" fill="#9fb6d8" fontSize="16" fontWeight={600}>
          Home
        </text>
      </g>

      {state.meltdown && (
        <text x={VIEW_W / 2} y={60} textAnchor="middle" fill="#ff3b3b" fontSize="34" fontWeight={800}>
          CORE DAMAGE — TEMPERATURE CRITICAL
        </text>
      )}
    </svg>
  )
}

export { STAGE_KEYS }
