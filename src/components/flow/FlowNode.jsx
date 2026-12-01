import { COLORS } from './colors'
import { CheckIcon, InfoIcon } from './Icons'

// The box types of the redesign's legend (all with a navy border)
const variants = {
  input: { background: COLORS.input, color: COLORS.navy },
  process: { background: 'white', color: COLORS.navy },
  threshold: { background: COLORS.threshold, color: 'white' },
  lowThreshold: { background: COLORS.lowThreshold, color: COLORS.navy },
  highThreshold: { background: COLORS.highThreshold, color: 'white' },
}

const ICON = 22.5

// Box or diamond (rounded square turned 45deg), both with a 2px navy border, and centred text; see data/flows.js.
// shared: one of the two top boxes that are also on the selection page. They are on screen from the first
// frame (the browser glides them over from that page); every other node fades in after `revealDelay`.
// className / style: extra classes and styles on the node (the selection page's entrance)
export default function FlowNode({ node, shared = false, revealDelay, onInfo, infoOpen, className = '', style }) {
  const { id, shape = 'box', variant = 'process', icon, info, lines, radius = 0, lh = 16, dx = 0, dy = 0 } = node
  const diamond = shape === 'diamond'
  // Outer box in canvas px (a diamond's box is its unturned square)
  const box = diamond
    ? { x: node.cx - node.side / 2, y: node.cy - node.side / 2, w: node.side, h: node.side }
    : { x: node.x, y: node.y, w: node.w, h: node.h }
  const r = Array.isArray(radius) ? radius : [radius, radius, radius, radius]

  return (
    <div
      className={`absolute ${shared ? '' : 'motion-safe:animate-node-in'} ${className}`}
      style={{
        left: box.x,
        top: box.y,
        width: box.w,
        height: box.h,
        ...(shared ? { viewTransitionName: `flow-${id}` } : { animationDelay: revealDelay }),
        ...style,
      }}
    >
      {diamond ? (
        <span
          className="absolute inset-0 rotate-45 border-2 border-solid"
          style={{ background: COLORS.decision, borderColor: COLORS.navy, borderRadius: node.radius }}
          aria-hidden="true"
        />
      ) : (
        <span
          className="absolute inset-0 border-2 border-solid"
          style={{
            background: variants[variant].background,
            borderColor: COLORS.navy,
            borderRadius: `${r[0]}px ${r[1]}px ${r[2]}px ${r[3]}px`,
          }}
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
          <span key={i}>
            {/* A line is one { text, bold } or several (mixed weights on one line) */}
            {(Array.isArray(line) ? line : [line]).map((part, j) => (
              <span key={j} className={part.bold ? 'font-bold' : undefined}>
                {part.text}
              </span>
            ))}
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
