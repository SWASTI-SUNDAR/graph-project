import { COLORS } from './colors'
import { Certainty, CheckIcon, CrossIcon } from './Icons'

// Navy callout opened by an "i" icon. The pointer sits on one side, `at` px along it, aimed at the icon.
const pointers = {
  bottom: { className: 'top-full h-[18px] w-[40px] [clip-path:polygon(0_0,100%_0,75%_100%)]', pos: (at) => ({ left: at }) },
  right: { className: 'left-full h-[46px] w-[28px] [clip-path:polygon(0_0,100%_50%,0_100%)]', pos: (at) => ({ top: at }) },
}

export default function InfoPopover({ info, onClose }) {
  const { x, y, w, pointer, text, intro, bullets, recommendation, certainty } = info
  const p = pointers[pointer.side]
  const origin = pointer.side === 'bottom' ? `${pointer.at + 30}px 100%` : `100% ${pointer.at + 23}px`

  return (
    <div
      role="dialog"
      aria-label="More information"
      className="motion-safe:animate-pop-in absolute z-30 px-3 pb-3 pt-2.5 text-[12px] leading-[1.3] text-white shadow-xl"
      style={{ left: x, top: y, width: w, transformOrigin: origin, background: COLORS.navy }}
    >
      <span aria-hidden="true" className={`absolute ${p.className}`} style={{ ...p.pos(pointer.at), background: COLORS.navy }} />

      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-2 top-2 grid h-[22px] w-[22px] place-items-center rounded-full bg-white text-navy transition-transform hover:scale-110"
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      {intro && <p className="pr-6">{intro}</p>}
      {bullets && (
        <ul className="list-disc pl-4">
          {bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      )}
      {text && <p className={intro ? 'mt-3' : 'pr-6'}>{text}</p>}

      {(recommendation || certainty) && (
        <div className="mt-3 flex items-center justify-between">
          {recommendation === 'against' ? <CrossIcon /> : <CheckIcon />}
          {certainty && <Certainty level={certainty} />}
        </div>
      )}
    </div>
  )
}
