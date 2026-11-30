import { COLORS } from './colors'

// Icons of the graph design, drawn at its sizes (canvas px): info/tick/cross/book 22.5-23, certainty 20.5

// "Click to learn more": navy disc with a white italic i
export function InfoIcon({ size = 22.5, className = '' }) {
  return (
    <svg viewBox="0 0 22.5 22.5" width={size} height={size} className={className} aria-hidden="true">
      <circle cx="11.25" cy="11.25" r="11.25" fill={COLORS.navy} />
      <circle cx="13.3" cy="4.35" r="1.75" fill="white" />
      <path
        d="M8.5 9.3 10.1 7.5H13.3L12.05 13.2 13.3 12.5 12.95 14.5Q11.4 15.6 9.9 15.6 8.4 15.6 8.8 13.9L9.8 9.5Z"
        fill="white"
      />
    </svg>
  )
}

// The tick and cross are the ✔ / ✘ characters of the design (PowerPoint draws them from Zapf Dingbats on a Mac,
// as Aptos has no such characters), as outlines placed and sized like the design (15.5px / 14.5px)
const TICK =
  'M18.34 6.06Q18.34 6.95 17.53 7.79L17.45 7.87L12.77 12.8Q11.28 14.36 10.23 15.22Q9.19 16.07 8.75 16.07Q8.3 16.07 7.63 15.65Q6.95 15.22 6.76 14.76Q6.59 14.39 6.44 13.16Q6.29 11.93 6.29 10.5Q6.29 9.72 6.95 9.06Q7.6 8.4 8.38 8.4Q9.13 8.4 9.28 9.77Q9.29 9.93 9.3 10Q9.42 11.06 9.58 11.47Q9.74 11.89 10.01 11.89Q10.12 11.89 10.43 11.64Q10.75 11.4 11.18 10.97L15.98 6.21Q16.59 5.61 17.06 5.3Q17.54 4.99 17.87 4.99Q18.12 4.99 18.23 5.18Q18.34 5.36 18.34 5.81Z'
const CROSS =
  'M15.15 6.92Q15.11 7.02 15.06 7.11Q15 7.19 14.94 7.27L14.92 7.36Q14.05 8.23 13.25 9.13Q12.45 10.04 11.72 10.99Q12.23 11.67 12.76 12.34Q13.29 13.02 13.85 13.68Q13.72 14.09 13.58 14.27Q13.44 14.46 13.23 14.48Q13.16 14.56 13.11 14.67Q13.06 14.77 13.06 14.89V14.92Q13.01 14.96 12.89 15.06Q12.76 15.17 12.69 15.23Q12.58 15.19 12.47 15.12Q12.36 15.05 12.24 14.94Q12.16 15.08 12.03 15.2Q11.91 15.31 11.76 15.4L11.57 15.38Q11.15 14.88 10.74 14.32Q10.34 13.77 9.96 13.16Q9.29 14 8.71 14.76Q8.13 15.52 7.61 16.23L7.39 16.25L7.12 15.93L7.18 15.69L7.09 15.62Q7.02 15.64 6.95 15.67Q6.88 15.69 6.76 15.77Q6.57 15.62 6.43 15.43Q6.29 15.24 6.2 15.02Q6.24 14.91 6.31 14.77Q6.38 14.63 6.38 14.61Q6.38 14.55 6.29 14.36Q6.2 14.17 6.15 14.02Q6.72 13.32 7.35 12.58Q7.98 11.84 8.69 11.04Q8.16 10.11 7.75 9.14Q7.34 8.17 7.02 7.14Q7.12 6.98 7.25 6.84Q7.37 6.7 7.51 6.59Q7.64 6.68 7.7 6.73Q7.76 6.78 7.82 6.84Q7.88 6.81 7.93 6.77Q7.99 6.74 8.04 6.7Q8.04 6.58 8.06 6.49Q8.09 6.4 8.15 6.33L8.43 6.26Q8.7 6.44 9.52 7.72Q10.07 8.57 10.43 9.1Q11.26 8.15 12.12 7.28Q12.98 6.41 13.88 5.62Q14.06 5.7 14.2 5.83Q14.35 5.95 14.44 6.13L14.36 6.3Q14.4 6.38 14.46 6.43Q14.52 6.49 14.59 6.53H14.86Z'

// "Suggests": olive disc, navy ring, white tick
export function CheckIcon({ size = 23, className = '' }) {
  return (
    <svg viewBox="0 0 23 23" width={size} height={size} className={className} aria-hidden="true">
      <circle cx="11.5" cy="11.5" r="10.5" fill={COLORS.check} stroke={COLORS.navy} strokeWidth="2" />
      <path d={TICK} fill="white" />
    </svg>
  )
}

// "Suggests against": pale red disc, dark red ring and cross
export function CrossIcon({ size = 23, className = '' }) {
  return (
    <svg viewBox="0 0 23 23" width={size} height={size} className={className} aria-hidden="true">
      <circle cx="11.5" cy="11.5" r="10.5" fill={COLORS.crossFill} stroke={COLORS.crossLine} strokeWidth="2" />
      <path d={CROSS} fill={COLORS.crossLine} />
    </svg>
  )
}

// "Learn more": open book in a white disc with a navy ring
export function BookIcon({ size = 22.5, className = '', style }) {
  return (
    <svg viewBox="0 0 22.5 22.5" width={size} height={size} className={className} style={style} aria-hidden="true">
      <circle cx="11.25" cy="11.25" r="10.5" fill="white" stroke={COLORS.navy} strokeWidth="1.5" />
      <path d="M4.7 14.9H17.8V17H4.7Z" fill="#4e5661" />
      <path d="M5 6.1C7.3 5.4 9.6 5.6 11.1 6.6V15.7C9.6 14.9 7.3 14.7 5 15.3Z" fill="#b9bec4" stroke="#3c4854" strokeWidth=".8" />
      <path d="M17.5 6.1C15.2 5.4 12.9 5.6 11.4 6.6V15.7C12.9 14.9 15.2 14.7 17.5 15.3Z" fill="#b9bec4" stroke="#3c4854" strokeWidth=".8" />
      <path d="M6.4 8.6H9.8M6.4 10.5H9.8M6.4 12.4H9.8M12.7 8.6H16.1M12.7 10.5H16.1M12.7 12.4H16.1" stroke="#7d8794" strokeWidth=".7" />
      <path d="M11.25 5.9V16.6" stroke="#303c48" strokeWidth="1.6" />
    </svg>
  )
}

function PlusIcon({ filled, size }) {
  return (
    <svg viewBox="0 0 20.5 20.5" width={size} height={size} aria-hidden="true">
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
