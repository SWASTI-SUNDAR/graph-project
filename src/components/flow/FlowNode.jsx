import { COLORS } from './colors'
import { CheckIcon, InfoIcon } from './Icons'

const variants = {
  white: { background: 'white', borderColor: COLORS.navy, color: COLORS.navy },
  yellow: { background: COLORS.concern, borderColor: COLORS.navy, color: COLORS.navy },
  muted: { background: COLORS.mutedFill, borderColor: COLORS.mutedLine, color: COLORS.mutedText },
  orange: { background: COLORS.orange, borderColor: COLORS.navy, color: 'white' },
  lavender: { background: COLORS.lavender, borderColor: COLORS.navy, color: 'white' },
}

const ICON = 22.5

// Box (rounded, 2px border) or diamond (rounded square turned 45deg) with centred text, see data/flows.js.
// shared: one of the two top boxes that are also on the selection page. They are on screen from the first
// frame (the browser glides them over from that page); every other node fades in after `revealDelay`.
export default function FlowNode({ node, shared = false, revealDelay, onInfo, infoOpen }) {
  const { id, shape = 'box', variant = 'white', icon, info, lines, radius = 0, lh = 16, dx = 0, dy = 0 } = node
  const diamond = shape === 'diamond'
  // Outer box in canvas px (a diamond's box is its unturned square)
  const box = diamond
    ? { x: node.cx - node.side / 2, y: node.cy - node.side / 2, w: node.side, h: node.side }
    : { x: node.x, y: node.y, w: node.w, h: node.h }
  const r = Array.isArray(radius) ? radius : [radius, radius, radius, radius]

  return (
    <div
      className={`absolute ${shared ? '' : 'motion-safe:animate-node-in'}`}
      style={{
        left: box.x,
        top: box.y,
        width: box.w,
        height: box.h,
        ...(shared ? { viewTransitionName: `flow-${id}` } : { animationDelay: revealDelay }),
      }}
    >
      {diamond ? (
        <span
          className="absolute inset-0 rotate-45"
          style={{ background: COLORS.diamond, borderRadius: node.radius }}
          aria-hidden="true"
        />
      ) : (
        <span
          className="absolute inset-0 border-2 border-solid"
          style={{ ...variants[variant], borderRadius: `${r[0]}px ${r[1]}px ${r[2]}px ${r[3]}px` }}
          aria-hidden="true"
        />
      )}

      <p
        className="absolute inset-0 flex flex-col items-center justify-center whitespace-nowrap text-center text-[13.2px]"
        style={{
          color: diamond ? COLORS.navy : variants[variant].color,
          lineHeight: `${lh}px`,
          transform: dx || dy ? `translate(${dx}px, ${dy}px)` : undefined,
        }}
      >
        {lines.map((line, i) => (
          <span key={i} className={line.bold ? 'font-bold' : undefined}>
            {line.text}
          </span>
        ))}
      </p>

      {icon && (
        <span
          className="absolute z-10"
          style={{ left: icon.x - box.x - ICON / 2, top: icon.y - box.y - ICON / 2, width: ICON, height: ICON }}
        >
          {icon.type === 'check' ? (
            <CheckIcon size={ICON} />
          ) : info ? (
            <button
              type="button"
              onClick={() => onInfo?.(info)}
              aria-label="More info"
              aria-expanded={infoOpen}
              className="block rounded-full transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              <InfoIcon size={ICON} className="block" />
            </button>
          ) : (
            <InfoIcon size={ICON} className="block" />
          )}
        </span>
      )}
    </div>
  )
}
