import { COLORS } from './colors'

// Icons of the graph design, drawn at its sizes (canvas px): info/tick/cross/book 22.5-23, certainty 20.5.
// Drawn icons use overflow="visible": their discs touch the edge of the box, which would otherwise shave off a sliver.

// "More information": the client's icon file (navy disc, white italic i)
export function InfoIcon({ size = 22.5, className = '' }) {
  return (
    <img
      src="/images/icons/more-information.png"
      alt=""
      className={`block object-contain ${className}`}
      style={{ width: size, height: size }}
    />
  )
}

// "Suggests": the client's icon file (olive disc, navy ring, white tick)
export function CheckIcon({ size = 23, className = '' }) {
  return (
    <img
      src="/images/icons/recommendation-conditional.png"
      alt=""
      className={`block object-contain ${className}`}
      style={{ width: size, height: size }}
    />
  )
}

// "Suggests against": the client's icon file (pale red disc, red ring, dark red cross)
export function CrossIcon({ size = 23, className = '' }) {
  return (
    <img
      src="/images/icons/recommendation-against-conditional.png"
      alt=""
      className={`block object-contain ${className}`}
      style={{ width: size, height: size }}
    />
  )
}

// "Learn more": open book in a white disc with a navy ring
export function BookIcon({ size = 22.5, className = '', style }) {
  return (
    <svg viewBox="0 0 22.5 22.5" width={size} height={size} className={className} style={style} overflow="visible" aria-hidden="true">
      <circle cx="11.25" cy="11.25" r="10.5" fill="white" stroke={COLORS.navy} strokeWidth="1.5" />
      <path d="M4.7 14.9H17.8V17H4.7Z" fill="#4e5661" />
      <path d="M5 6.1C7.3 5.4 9.6 5.6 11.1 6.6V15.7C9.6 14.9 7.3 14.7 5 15.3Z" fill="#b9bec4" stroke="#3c4854" strokeWidth=".8" />
      <path d="M17.5 6.1C15.2 5.4 12.9 5.6 11.4 6.6V15.7C12.9 14.9 15.2 14.7 17.5 15.3Z" fill="#b9bec4" stroke="#3c4854" strokeWidth=".8" />
      <path d="M6.4 8.6H9.8M6.4 10.5H9.8M6.4 12.4H9.8M12.7 8.6H16.1M12.7 10.5H16.1M12.7 12.4H16.1" stroke="#7d8794" strokeWidth=".7" />
      <path d="M11.25 5.9V16.6" stroke="#303c48" strokeWidth="1.6" />
    </svg>
  )
}

// Certainty dot: orange plus on a light disc (the client's plus icon), white plus when not reached
function PlusIcon({ filled, size }) {
  return (
    <svg viewBox="0 0 20.5 20.5" width={size} height={size} overflow="visible" aria-hidden="true">
      <circle cx="10.25" cy="10.25" r="10.25" fill={COLORS.plusDisc} />
      <path d="M10.25 3.25V17.25M3.25 10.25H17.25" stroke={filled ? COLORS.plus : 'white'} strokeWidth="3.8" />
    </svg>
  )
}

// Evidence certainty: `level` of `total` pluses in orange
export function Certainty({ level, total = 4, size = 20.5, gap = 5.8 }) {
  return (
    <span className="flex" style={{ gap }} role="img" aria-label={`Certainty ${level} of ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <PlusIcon key={i} filled={i < level} size={size} />
      ))}
    </span>
  )
}
