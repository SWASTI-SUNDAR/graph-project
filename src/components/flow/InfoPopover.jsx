import { COLORS } from './colors'
import { CANVAS_H } from './geometry'
import { Certainty, CheckIcon, CrossIcon } from './Icons'

// Padding (all sides), close button size and its inset from the top-right corner. The text flows around the button,
// keeping the same gap from it as the button keeps from the edges.
const PAD = 12
const CLOSE = 22
const INSET = 8
// Rounded corners, small enough that the pointer (34px in from a corner) still meets a straight edge
const RADIUS = 7

// Navy callout opened by an "i" icon. The pointer sits on one side, `at` px along it, aimed at the icon.
const pointers = {
  bottom: { className: 'top-full h-[18px] w-[40px] [clip-path:polygon(0_0,100%_0,75%_100%)]', pos: (at) => ({ left: at }) },
  right: { className: 'left-full h-[46px] w-[28px] [clip-path:polygon(0_0,100%_50%,0_100%)]', pos: (at) => ({ top: at }) },
}

// Placed by its top (y) or, for a pointer at the bottom, by its bottom edge (bottom), so the pointer's tip stays on
// its target whatever the text's height
export default function InfoPopover({ info, onClose }) {
  const { x, y, bottom, w, pointer, text, intro, bullets, recommendation, certainty } = info
  const p = pointers[pointer.side]
  const origin = pointer.side === 'bottom' ? `${pointer.at + 30}px 100%` : `100% ${pointer.at + 23}px`

  return (
    <div
      role="dialog"
      aria-label="More information"
      className="motion-safe:animate-pop-in absolute z-30 text-[12px] leading-[1.3] text-white shadow-xl"
      style={{
        left: x,
        ...(bottom != null ? { bottom: CANVAS_H - bottom } : { top: y }),
        width: w,
        padding: PAD,
        borderRadius: RADIUS,
        transformOrigin: origin,
        background: COLORS.navy,
      }}
    >
      <span aria-hidden="true" className={`absolute ${p.className}`} style={{ ...p.pos(pointer.at), background: COLORS.navy }} />

      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute grid cursor-pointer place-items-center rounded-full bg-white text-navy transition-transform hover:scale-110"
        style={{ top: INSET, right: INSET, width: CLOSE, height: CLOSE }}
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      {/* Keeps the text clear of the close button */}
      <span
        aria-hidden="true"
        className="float-right"
        style={{ width: INSET + CLOSE + INSET - PAD, height: INSET + CLOSE + INSET - PAD }}
      />

      {intro && <p>{intro}</p>}
      {bullets && (
        <ul className="list-disc pl-4">
          {bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      )}
      {text && <p className={intro ? 'mt-3' : undefined}>{text}</p>}

      {(recommendation || certainty) && (
        <div className="clear-both mt-3 flex items-center justify-between">
          {recommendation === 'against' ? <CrossIcon /> : <CheckIcon />}
          {certainty && <Certainty level={certainty} />}
        </div>
      )}
    </div>
  )
}
