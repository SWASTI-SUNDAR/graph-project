import { useLayoutEffect, useState } from 'react'
import { head } from '../../data/flows'
import ArrowMarker from './ArrowMarker'
import { COLORS } from './colors'
import FlowNode from './FlowNode'
import { BADGE, SPINE_X, flowScale, headSpace } from './geometry'

// The part of the graph drawn above the character (canvas px): from the top of the Concern box down to the badge,
// centred on the spine
const TOP = Math.min(...head.nodes.map((n) => n.y))
const HALF_W = Math.max(...head.nodes.map((n) => Math.max(SPINE_X - n.x, n.x + n.w - SPINE_X)))
const LEFT = SPINE_X - HALF_W
const W = 2 * HALF_W
const H = BADGE.top - TOP

const measure = () => {
  const scale = flowScale()
  return { scale, space: headSpace(scale) }
}

// The graph's top boxes, for the selection page: same boxes, text, size and screen position as on the graph page,
// so opening a character doesn't move them. Fills the space above the cards (headSpace), drawn from its bottom.
// enter: entrance delay (ms) per node / connector id, or nothing to show it straight away.
export default function FlowHead({ ref, enter }) {
  const [{ scale, space }, setLayout] = useState(measure)

  useLayoutEffect(() => {
    const onResize = () => setLayout(measure())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const entrance = (id, cls) =>
    enter ? { className: cls, style: { animationDelay: `${enter[id]}ms` } } : {}

  return (
    <div ref={ref} className="relative mx-auto" style={{ width: W * scale, height: space }}>
      <div
        className="absolute left-0 origin-top-left"
        style={{ top: space - H * scale, width: W, height: H, transform: `scale(${scale})`, color: COLORS.navy }}
      >
        <svg className="absolute inset-0 overflow-visible" viewBox={`${LEFT} ${TOP} ${W} ${H}`} fill="none" aria-hidden="true">
          <ArrowMarker />
          {head.edges.map((e) => {
            const { className = '', style } = entrance(e.id, 'motion-safe:animate-grow-down')
            return (
              <path
                key={e.id}
                d={e.d}
                stroke={COLORS.navy}
                strokeWidth={2}
                markerEnd={e.arrow ? 'url(#flow-arrow)' : undefined}
                // Grows down from its own top
                className={`origin-top [transform-box:fill-box] ${className}`}
                style={style}
              />
            )
          })}
        </svg>

        {/* Nodes are placed in canvas px */}
        <div className="absolute" style={{ left: -LEFT, top: -TOP }}>
          {head.nodes.map((n) => (
            <FlowNode key={n.id} node={n} shared {...entrance(n.id, 'motion-safe:animate-page-in')} />
          ))}
        </div>
      </div>
    </div>
  )
}
