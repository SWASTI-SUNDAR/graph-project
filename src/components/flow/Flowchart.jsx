import { useEffect, useState } from 'react'
import CharacterBadge from './CharacterBadge'
import FlowNode from './FlowNode'
import InfoPopover from './InfoPopover'
import Legend from './Legend'
import { BookIcon } from './Icons'
import { BADGE, CANVAS_H, CANVAS_W } from './geometry'

// The two boxes also shown on the selection page: on screen from the first frame
const SHARED = new Set(['concern', 'considerations'])

// Everything else unfolds top -> bottom right after the page opens (ms)
const revealDelay = (y) => `${Math.round(250 + Math.max(0, y - 380) * 1.2)}ms`
// First y of an edge path, e.g. 'M368 380 V400' -> 380
const startY = (d) => parseFloat(d.split(' ')[1])

// Fixed-size canvas (canvas px); the page scales it with `style.transform` (see CharacterDetail)
export default function Flowchart({ flow, character, style }) {
  const { certainty, nodes, edges, learnMore, legend, infos } = flow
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
      className="absolute left-0 top-0 origin-top-left font-[Arial,Helvetica,sans-serif] text-navy"
      style={{ width: CANVAS_W, height: CANVAS_H, ...style }}
    >
      <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`} fill="none">
        <defs>
          <marker id="arrow" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0 0L6 3L0 6z" fill="#13325b" />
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
              stroke="#13325b"
              strokeWidth="2"
              markerEnd={e.arrow ? 'url(#arrow)' : undefined}
              className={isTop ? '' : 'motion-safe:animate-fade-in'}
              style={isTop ? undefined : { animationDuration: '600ms', animationDelay: revealDelay(y) }}
            />
          )
        })}
      </svg>

      <CharacterBadge character={character} certainty={certainty} revealDelay={revealDelay(390)} />

      {nodes.map((n) => (
        <FlowNode
          key={n.id}
          node={n}
          shared={SHARED.has(n.id)}
          revealDelay={revealDelay(n.y)}
          onInfo={toggleInfo}
          infoOpen={openInfo === n.info}
        />
      ))}

      {learnMore && (
        <button
          type="button"
          className="motion-safe:animate-node-in absolute flex items-center rounded-full bg-navy pl-[36px] text-[13px] font-bold text-white transition-colors hover:bg-[#1b437a]"
          style={{
            left: learnMore.x,
            top: learnMore.y,
            width: learnMore.w,
            height: learnMore.h,
            animationDelay: revealDelay(learnMore.y),
          }}
        >
          <BookIcon className="absolute left-1 top-1/2 h-[26px] w-[26px] -translate-y-1/2" />
          Learn more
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
