import { useEffect, useState } from 'react'
import CharacterBadge from './CharacterBadge'
import { COLORS } from './colors'
import FlowNode from './FlowNode'
import InfoPopover from './InfoPopover'
import Legend from './Legend'
import { BookIcon } from './Icons'
import { BADGE, CANVAS_H, CANVAS_W } from './geometry'

// The two boxes also shown on the selection page: on screen from the first frame
const SHARED = new Set(['concern', 'considerations'])

// Everything else unfolds top -> bottom right after the page opens (ms)
const revealDelay = (y) => `${Math.round(250 + Math.max(0, y - 470) * 1.2)}ms`
// First y of an edge path, e.g. 'M373 430 V477' -> 430
const startY = (d) => parseFloat(d.split(' ')[1])

// Fixed-size canvas (canvas px); the page scales it with `style.transform` (see CharacterDetail)
export default function Flowchart({ flow, character, style }) {
  const { certainty, certaintyAt, nodes, edges, learnMore, legend, infos } = flow
  const [openInfo, setOpenInfo] = useState(null)

  useEffect(() => {
    if (!openInfo) return
    const onKey = (e) => e.key === 'Escape' && setOpenInfo(null)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [openInfo])

  const toggleInfo = (key) => setOpenInfo((open) => (open === key ? null : key))

  return (
    <div
      className="absolute left-0 top-0 origin-top-left"
      style={{ width: CANVAS_W, height: CANVAS_H, color: COLORS.navy, ...style }}
    >
      <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`} fill="none">
        <defs>
          {/* 5 wide, 5.5 long; its base sits on the end of the path */}
          <marker
            id="flow-arrow"
            viewBox="0 0 5.5 5"
            refX="0"
            refY="2.5"
            markerWidth="5.5"
            markerHeight="5"
            markerUnits="userSpaceOnUse"
            orient="auto-start-reverse"
          >
            <path d="M0 0L5.5 2.5L0 5z" fill={COLORS.navy} />
          </marker>
        </defs>
        {edges.map((e, i) => {
          const y = startY(e.d)
          // Connectors above the badge are also on the selection page, so they don't fade in
          const isTop = y < BADGE.top
          return (
            <path
              key={i}
              d={e.d}
              stroke={COLORS.navy}
              strokeWidth={e.width ?? 2}
              markerStart={e.arrow === 'both' ? 'url(#flow-arrow)' : undefined}
              markerEnd={e.arrow ? 'url(#flow-arrow)' : undefined}
              className={isTop ? '' : 'motion-safe:animate-fade-in'}
              style={isTop ? undefined : { animationDuration: '600ms', animationDelay: revealDelay(y) }}
            />
          )
        })}
      </svg>

      <CharacterBadge character={character} certainty={certainty} at={certaintyAt} revealDelay={revealDelay(certaintyAt.y)} />

      {nodes.map((n) => (
        <FlowNode
          key={n.id}
          node={n}
          shared={SHARED.has(n.id)}
          revealDelay={revealDelay(n.y ?? n.cy)}
          onInfo={toggleInfo}
          infoOpen={openInfo === n.info}
        />
      ))}

      {learnMore && (
        <button
          type="button"
          className="motion-safe:animate-node-in absolute text-[13.2px] font-bold leading-4 text-white transition-[filter] hover:brightness-125"
          style={{
            left: learnMore.x,
            top: learnMore.y,
            width: learnMore.w,
            height: learnMore.h,
            borderRadius: learnMore.radius,
            background: COLORS.navy,
            animationDelay: revealDelay(learnMore.y),
          }}
        >
          <span className="relative block" style={{ top: learnMore.dy }}>
            Learn more
          </span>
          <BookIcon
            className="absolute"
            style={{ left: learnMore.icon.x - learnMore.x - 11.25, top: learnMore.icon.y - learnMore.y - 11.25 }}
          />
        </button>
      )}

      <div
        className="motion-safe:animate-node-in absolute"
        style={{ left: legend.x, top: legend.y, animationDelay: revealDelay(legend.y) }}
      >
        <Legend />
      </div>

      {openInfo && infos[openInfo] && <InfoPopover info={infos[openInfo]} onClose={() => setOpenInfo(null)} />}
    </div>
  )
}
