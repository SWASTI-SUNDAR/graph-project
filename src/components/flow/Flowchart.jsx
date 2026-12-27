import { useEffect, useState } from 'react'
import { head } from '../../data/flows'
import ArrowMarker from './ArrowMarker'
import CharacterBadge from './CharacterBadge'
import { COLORS } from './colors'
import FlowHead from './FlowHead'
import FlowNode from './FlowNode'
import InfoPopover from './InfoPopover'
import Legend from './Legend'
import LearnMore, { preloadLearnMore } from '../modals/LearnMore'
import { BookIcon } from './Icons'
import { BADGE, CANVAS_H, CANVAS_W } from './geometry'

// The top boxes and their connectors are drawn by FlowHead (the selection page's own), not by the chart
const HEAD = new Set(head.nodes.map((n) => n.id))

// Everything else unfolds top -> bottom as soon as the page opens (ms), one row after another
const revealDelay = (y) => `${Math.round(Math.max(0, y - 470) * 1.8)}ms`
// First y of an edge path, e.g. 'M373 430 V477' -> 430
const startY = (d) => parseFloat(d.split(' ')[1])

// Fixed-size canvas (canvas px), shown at `scale`. Goes in a box of the scaled size (see CharacterDetail).
// The top boxes and the character are not drawn in the canvas: they're the selection page's own pieces (FlowHead and
// the card's art), at exactly the size and spot they have there, so opening a character doesn't change them at all.
export default function Flowchart({ flow, character, scale }) {
  const { certainty, certaintyAt, nodes, edges, learnMore, legend, infos } = flow
  const [openInfo, setOpenInfo] = useState(null)
  const [learnMoreOpen, setLearnMoreOpen] = useState(false)

  useEffect(() => {
    if (!openInfo) return
    const onKey = (e) => e.key === 'Escape' && setOpenInfo(null)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [openInfo])

  const toggleInfo = (key) => setOpenInfo((open) => (open === key ? null : key))

  return (
    <>
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: CANVAS_W, height: CANVAS_H, color: COLORS.navy, transform: `scale(${scale})` }}
      >
        <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`} fill="none">
          <ArrowMarker />
          {edges.map((e, i) => {
            const y = startY(e.d)
            // Connectors above the character belong to FlowHead
            if (y < BADGE.top) return null
            return (
              <path
                key={i}
                d={e.d}
                stroke={COLORS.navy}
                strokeWidth={2}
                markerStart={e.arrow === 'both' ? 'url(#flow-arrow)' : undefined}
                markerEnd={e.arrow ? 'url(#flow-arrow)' : undefined}
                className="motion-safe:animate-line-in"
                style={{ animationDelay: revealDelay(y) }}
              />
            )
          })}
        </svg>

        {nodes
          .filter((n) => !HEAD.has(n.id))
          .map((n) => (
            <FlowNode
              key={n.id}
              node={n}
              revealDelay={revealDelay(n.y ?? n.cy)}
              onInfo={toggleInfo}
              infoOpen={openInfo === n.info}
            />
          ))}

        {learnMore && (
          <button
            type="button"
            onClick={() => setLearnMoreOpen(true)}
            onPointerEnter={preloadLearnMore}
            onFocus={preloadLearnMore}
            className="motion-safe:animate-node-in absolute cursor-pointer text-[13.2px] font-bold leading-4 text-white transition-[filter] hover:brightness-125"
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
          style={{
            left: legend.x,
            top: legend.y,
            animationDelay: revealDelay(legend.y),
          }}
        >
          <Legend />
        </div>

        {openInfo && infos[openInfo] && <InfoPopover info={infos[openInfo]} onClose={() => setOpenInfo(null)} />}
      </div>

      {learnMoreOpen && <LearnMore character={character.id} onClose={() => setLearnMoreOpen(false)} />}
      <FlowHead onChart />
      <CharacterBadge
        character={character}
        certainty={certainty}
        at={certaintyAt}
        scale={scale}
        revealDelay={revealDelay(certaintyAt.y)}
      />
    </>
  )
}
